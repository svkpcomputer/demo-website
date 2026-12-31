import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { INITIAL_INSTITUTE_DATA } from '../data/seedData';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  googleProvider,
  testConnection,
} from '../lib/firebase';
import { generateId } from '../services/dataService';
import {
  checkIsAdminInFirestore,
  createContactMessageInFirestore,
  createEnquiryInFirestore,
  deleteContactMessageFromFirestore,
  deleteCourseFromFirestore,
  deleteDepartmentFromFirestore,
  deleteEnquiryFromFirestore,
  deleteFacultyFromFirestore,
  deleteGalleryItemFromFirestore,
  deleteNewsEventFromFirestore,
  deleteNoticeFromFirestore,
  fetchAdminPrivateInbox,
  fetchPublicInstituteData,
  saveContactToFirestore,
  saveCourseToFirestore,
  saveDepartmentToFirestore,
  saveFacultyToFirestore,
  saveGalleryItemToFirestore,
  saveHeroToFirestore,
  saveNewsEventToFirestore,
  saveNoticeToFirestore,
  seedDefaultsToFirestore,
  updateContactMessageStatusInFirestore,
  updateEnquiryStatusInFirestore,
} from '../services/firestoreService';
import type {
  AdmissionEnquiry,
  ContactInfo,
  ContactMessage,
  Course,
  Department,
  FacultyMember,
  GalleryItem,
  HeroBanner,
  InstituteData,
  NewsEvent,
  Notice,
  RouteKey,
  RouteState,
  Testimonial,
} from '../types/institute';

interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface AdminUserSession {
  uid: string;
  email: string;
  displayName: string;
  isAdmin: boolean;
}

interface InstituteContextValue {
  data: InstituteData;
  isLoadingData: boolean;
  dbConnected: boolean;
  dbHasSeededData: boolean;
  authReady: boolean;
  route: RouteState;
  navigate: (page: RouteKey, param?: string) => void;
  preselectedCourseId: string | null;
  setPreselectedCourseId: (courseId: string | null) => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Firebase Google Admin Auth
  adminSession: AdminUserSession | null;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshData: () => Promise<void>;
  seedDatabaseDefaults: () => Promise<void>;

  // Public submissions (Firestore)
  submitEnquiry: (payload: Omit<AdmissionEnquiry, 'id' | 'submittedAt' | 'status'>) => Promise<void>;
  submitContactMessage: (payload: Omit<ContactMessage, 'id' | 'submittedAt' | 'status'>) => Promise<void>;

  // CMS Mutations (Admin Firestore writes)
  updateHero: (hero: HeroBanner) => Promise<void>;
  updateContact: (contact: ContactInfo) => Promise<void>;
  upsertCourse: (course: Course) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  upsertDepartment: (dept: Department) => Promise<void>;
  deleteDepartment: (id: string) => Promise<void>;
  upsertFaculty: (member: FacultyMember) => Promise<void>;
  deleteFaculty: (id: string) => Promise<void>;
  upsertNotice: (notice: Notice) => Promise<void>;
  deleteNotice: (id: string) => Promise<void>;
  upsertNewsEvent: (event: NewsEvent) => Promise<void>;
  deleteNewsEvent: (id: string) => Promise<void>;
  upsertGalleryItem: (item: GalleryItem) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  upsertTestimonial: (item: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  updateEnquiryStatus: (id: string, status: AdmissionEnquiry['status']) => Promise<void>;
  deleteEnquiry: (id: string) => Promise<void>;
  updateContactMessageStatus: (id: string, status: ContactMessage['status']) => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;
}

const VALID_PAGES: RouteKey[] = [
  'home',
  'about',
  'courses',
  'course-detail',
  'departments',
  'faculty',
  'facilities',
  'admission',
  'student-corner',
  'news-events',
  'gallery',
  'contact',
  'admin',
];

function parseHashRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home' };
  const [pagePart, paramPart] = raw.split('/');
  if (VALID_PAGES.includes(pagePart as RouteKey)) {
    return { page: pagePart as RouteKey, param: paramPart ? decodeURIComponent(paramPart) : undefined };
  }
  return { page: 'home' };
}

const PAGE_TITLES: Record<RouteKey, string> = {
  home: 'SVKP Institute — Shree Vasudevbhai & Kantibhai Patel Institute of Engineering',
  about: 'About Us | SVKP Institute, Kadi',
  courses: 'Courses & Academics | SVKP Institute, Kadi',
  'course-detail': 'Program Details | SVKP Institute, Kadi',
  departments: 'Departments | SVKP Institute, Kadi',
  faculty: 'Faculty Directory | SVKP Institute, Kadi',
  facilities: 'Infrastructure & Facilities | SVKP Institute, Kadi',
  admission: 'Admissions | SVKP Institute, Kadi',
  'student-corner': 'Student Corner | SVKP Institute, Kadi',
  'news-events': 'News & Events | SVKP Institute, Kadi',
  gallery: 'Photo Gallery | SVKP Institute, Kadi',
  contact: 'Contact Us | SVKP Institute, Kadi',
  admin: 'Admin Dashboard | SVKP Institute',
};

const InstituteContext = createContext<InstituteContextValue | null>(null);

export const InstituteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<InstituteData>(() => structuredClone(INITIAL_INSTITUTE_DATA));
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [dbConnected, setDbConnected] = useState<boolean>(false);
  const [dbHasSeededData, setDbHasSeededData] = useState<boolean>(false);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [adminSession, setAdminSession] = useState<AdminUserSession | null>(null);
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((message: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = generateId('toast');
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const navigate = useCallback((page: RouteKey, param?: string) => {
    const nextHash = param ? `#/${page}/${encodeURIComponent(param)}` : page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute({ page, param });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route.page] ?? PAGE_TITLES.home;
  }, [route.page]);

  const loadPublic = useCallback(async () => {
    setIsLoadingData(true);
    try {
      const remote = await fetchPublicInstituteData();
      setDbHasSeededData(remote.hasRemoteData);
      setData((prev) => ({
        ...prev,
        hero: remote.hero ?? prev.hero,
        contact: remote.contact
          ? {
              ...INITIAL_INSTITUTE_DATA.contact,
              ...remote.contact,
              socialLinks: {
                ...INITIAL_INSTITUTE_DATA.contact.socialLinks,
                ...(remote.contact.socialLinks ?? {}),
              },
              distances: remote.contact.distances ?? INITIAL_INSTITUTE_DATA.contact.distances,
            }
          : prev.contact,
        courses: remote.courses.length ? remote.courses : prev.courses,
        departments: remote.departments.length ? remote.departments : prev.departments,
        faculty: remote.faculty.length ? remote.faculty : prev.faculty,
        notices: remote.notices.length ? remote.notices : prev.notices,
        newsEvents: remote.newsEvents.length ? remote.newsEvents : prev.newsEvents,
        gallery: remote.gallery.length ? remote.gallery : prev.gallery,
      }));
    } catch {
      // Keep verified static seed visible if Firestore read encounters an offline/rules error
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  const loadAdminInbox = useCallback(async () => {
    try {
      const inbox = await fetchAdminPrivateInbox();
      setData((prev) => ({
        ...prev,
        enquiries: inbox.enquiries,
        contactMessages: inbox.contactMessages,
      }));
    } catch {
      pushToast('Could not load private enquiries from Firestore.', 'error');
    }
  }, [pushToast]);

  // Boot connection check + initial public fetch
  useEffect(() => {
    let active = true;
    (async () => {
      const ok = await testConnection();
      if (active) setDbConnected(ok);
      await loadPublic();
    })();
    return () => {
      active = false;
    };
  }, [loadPublic]);

  // Firebase Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAdminSession(null);
        setAuthReady(true);
        return;
      }

      const email = user.email ?? '';
      const verifiedBootstrapped =
        user.emailVerified && email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
      const allowlisted = verifiedBootstrapped ? true : await checkIsAdminInFirestore(user.uid);
      const isAdmin = Boolean(user.emailVerified && allowlisted);

      setAdminSession({
        uid: user.uid,
        email,
        displayName: user.displayName || email,
        isAdmin,
      });
      setAuthReady(true);

      if (isAdmin) {
        await loadAdminInbox();
      }
    });
    return unsub;
  }, [loadAdminInbox]);

  const signInWithGoogle = useCallback(async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const user = cred.user;
      const email = user.email ?? '';
      const isAdmin =
        user.emailVerified &&
        (email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase() ||
          (await checkIsAdminInFirestore(user.uid)));

      if (isAdmin) {
        pushToast(`Signed in to Firebase Admin as ${email}.`, 'success');
      } else {
        pushToast('Signed in, but this account is not allowlisted as an admin.', 'info');
      }
    } catch (error) {
      console.error('Google Sign-In failed:', error);
      pushToast('Google Sign-In was cancelled or failed.', 'error');
    }
  }, [pushToast]);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
    setData((prev) => ({ ...prev, enquiries: [], contactMessages: [] }));
    pushToast('Signed out of Firebase.', 'info');
  }, [pushToast]);

  const refreshData = useCallback(async () => {
    await loadPublic();
    if (adminSession?.isAdmin) {
      await loadAdminInbox();
    }
    pushToast('Synced latest records from Firestore.', 'info');
  }, [loadPublic, loadAdminInbox, adminSession, pushToast]);

  const seedDatabaseDefaults = useCallback(async () => {
    await seedDefaultsToFirestore();
    setDbHasSeededData(true);
    await loadPublic();
    pushToast('Default SVKP Institute records uploaded to Firestore.', 'success');
  }, [loadPublic, pushToast]);

  const upsertLocal = <T extends { id: string }>(list: T[], item: T): T[] => {
    const exists = list.some((entry) => entry.id === item.id);
    return exists ? list.map((entry) => (entry.id === item.id ? item : entry)) : [item, ...list];
  };

  const value: InstituteContextValue = {
    data,
    isLoadingData,
    dbConnected,
    dbHasSeededData,
    authReady,
    route,
    navigate,
    preselectedCourseId,
    setPreselectedCourseId,
    toasts,
    pushToast,
    dismissToast,
    adminSession,
    signInWithGoogle,
    signOutAdmin,
    refreshData,
    seedDatabaseDefaults,

    submitEnquiry: async (payload) => {
      const entry: AdmissionEnquiry = {
        ...payload,
        id: generateId('enq'),
        submittedAt: new Date().toISOString(),
        status: 'New',
      };
      await createEnquiryInFirestore(entry);
      if (adminSession?.isAdmin) {
        setData((prev) => ({ ...prev, enquiries: [entry, ...prev.enquiries] }));
      }
    },

    submitContactMessage: async (payload) => {
      const entry: ContactMessage = {
        ...payload,
        id: generateId('msg'),
        submittedAt: new Date().toISOString(),
        status: 'Unread',
      };
      await createContactMessageInFirestore(entry);
      if (adminSession?.isAdmin) {
        setData((prev) => ({ ...prev, contactMessages: [entry, ...prev.contactMessages] }));
      }
    },

    updateHero: async (hero) => {
      await saveHeroToFirestore(hero);
      setData((prev) => ({ ...prev, hero }));
      setDbHasSeededData(true);
      pushToast('Homepage banner saved to Firestore.');
    },

    updateContact: async (contact) => {
      await saveContactToFirestore(contact);
      setData((prev) => ({ ...prev, contact }));
      setDbHasSeededData(true);
      pushToast('Contact information saved to Firestore.');
    },

    upsertCourse: async (course) => {
      await saveCourseToFirestore(course);
      setData((prev) => ({ ...prev, courses: upsertLocal(prev.courses, course) }));
      setDbHasSeededData(true);
      pushToast(`Saved course to Firestore: ${course.name}`);
    },

    deleteCourse: async (id) => {
      await deleteCourseFromFirestore(id);
      setData((prev) => ({ ...prev, courses: prev.courses.filter((c) => c.id !== id) }));
      pushToast('Course deleted from Firestore.', 'info');
    },

    upsertDepartment: async (dept) => {
      await saveDepartmentToFirestore(dept);
      setData((prev) => ({ ...prev, departments: upsertLocal(prev.departments, dept) }));
      setDbHasSeededData(true);
      pushToast(`Saved department to Firestore: ${dept.name}`);
    },

    deleteDepartment: async (id) => {
      await deleteDepartmentFromFirestore(id);
      setData((prev) => ({ ...prev, departments: prev.departments.filter((d) => d.id !== id) }));
      pushToast('Department deleted from Firestore.', 'info');
    },

    upsertFaculty: async (member) => {
      await saveFacultyToFirestore(member);
      setData((prev) => ({ ...prev, faculty: upsertLocal(prev.faculty, member) }));
      setDbHasSeededData(true);
      pushToast(`Saved faculty profile: ${member.name}`);
    },

    deleteFaculty: async (id) => {
      await deleteFacultyFromFirestore(id);
      setData((prev) => ({ ...prev, faculty: prev.faculty.filter((f) => f.id !== id) }));
      pushToast('Faculty profile deleted from Firestore.', 'info');
    },

    upsertNotice: async (notice) => {
      await saveNoticeToFirestore(notice);
      setData((prev) => ({ ...prev, notices: upsertLocal(prev.notices, notice) }));
      setDbHasSeededData(true);
      pushToast('Notice saved to Firestore.');
    },

    deleteNotice: async (id) => {
      await deleteNoticeFromFirestore(id);
      setData((prev) => ({ ...prev, notices: prev.notices.filter((n) => n.id !== id) }));
      pushToast('Notice deleted from Firestore.', 'info');
    },

    upsertNewsEvent: async (event) => {
      await saveNewsEventToFirestore(event);
      setData((prev) => ({ ...prev, newsEvents: upsertLocal(prev.newsEvents, event) }));
      setDbHasSeededData(true);
      pushToast('Event saved to Firestore.');
    },

    deleteNewsEvent: async (id) => {
      await deleteNewsEventFromFirestore(id);
      setData((prev) => ({ ...prev, newsEvents: prev.newsEvents.filter((e) => e.id !== id) }));
      pushToast('Event deleted from Firestore.', 'info');
    },

    upsertGalleryItem: async (item) => {
      await saveGalleryItemToFirestore(item);
      setData((prev) => ({ ...prev, gallery: upsertLocal(prev.gallery, item) }));
      setDbHasSeededData(true);
      pushToast('Gallery photo saved to Firestore.');
    },

    deleteGalleryItem: async (id) => {
      await deleteGalleryItemFromFirestore(id);
      setData((prev) => ({ ...prev, gallery: prev.gallery.filter((g) => g.id !== id) }));
      pushToast('Gallery photo deleted from Firestore.', 'info');
    },

    upsertTestimonial: (item) => {
      setData((prev) => ({ ...prev, testimonials: upsertLocal(prev.testimonials, item) }));
      pushToast('Testimonial updated locally.');
    },

    deleteTestimonial: (id) => {
      setData((prev) => ({ ...prev, testimonials: prev.testimonials.filter((t) => t.id !== id) }));
      pushToast('Testimonial removed.', 'info');
    },

    updateEnquiryStatus: async (id, status) => {
      await updateEnquiryStatusInFirestore(id, status);
      setData((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
      }));
      pushToast(`Enquiry marked as ${status}.`);
    },

    deleteEnquiry: async (id) => {
      await deleteEnquiryFromFirestore(id);
      setData((prev) => ({ ...prev, enquiries: prev.enquiries.filter((e) => e.id !== id) }));
      pushToast('Enquiry deleted from Firestore.', 'info');
    },

    updateContactMessageStatus: async (id, status) => {
      await updateContactMessageStatusInFirestore(id, status);
      setData((prev) => ({
        ...prev,
        contactMessages: prev.contactMessages.map((m) => (m.id === id ? { ...m, status } : m)),
      }));
      pushToast(`Message marked as ${status}.`);
    },

    deleteContactMessage: async (id) => {
      await deleteContactMessageFromFirestore(id);
      setData((prev) => ({
        ...prev,
        contactMessages: prev.contactMessages.filter((m) => m.id !== id),
      }));
      pushToast('Message deleted from Firestore.', 'info');
    },
  };

  return <InstituteContext.Provider value={value}>{children}</InstituteContext.Provider>;
};

export function useInstitute(): InstituteContextValue {
  const ctx = useContext(InstituteContext);
  if (!ctx) {
    throw new Error('useInstitute must be used inside InstituteProvider');
  }
  return ctx;
}
