import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearAdminSession,
  generateId,
  loadAdminSession,
  loadInstituteData,
  resetInstituteData,
  saveAdminSession,
  saveInstituteData,
} from '../services/dataService';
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

interface InstituteContextValue {
  data: InstituteData;
  route: RouteState;
  navigate: (page: RouteKey, param?: string) => void;
  preselectedCourseId: string | null;
  setPreselectedCourseId: (courseId: string | null) => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Admin auth (demo mode)
  adminSession: { email: string; signedInAt: string } | null;
  signInAdmin: (email: string) => void;
  signOutAdmin: () => void;

  // Public submissions
  submitEnquiry: (payload: Omit<AdmissionEnquiry, 'id' | 'submittedAt' | 'status'>) => void;
  submitContactMessage: (payload: Omit<ContactMessage, 'id' | 'submittedAt' | 'status'>) => void;

  // CMS Mutations
  updateHero: (hero: HeroBanner) => void;
  updateContact: (contact: ContactInfo) => void;
  upsertCourse: (course: Course) => void;
  deleteCourse: (id: string) => void;
  upsertDepartment: (dept: Department) => void;
  deleteDepartment: (id: string) => void;
  upsertFaculty: (member: FacultyMember) => void;
  deleteFaculty: (id: string) => void;
  upsertNotice: (notice: Notice) => void;
  deleteNotice: (id: string) => void;
  upsertNewsEvent: (event: NewsEvent) => void;
  deleteNewsEvent: (id: string) => void;
  upsertGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  upsertTestimonial: (item: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  updateEnquiryStatus: (id: string, status: AdmissionEnquiry['status']) => void;
  deleteEnquiry: (id: string) => void;
  updateContactMessageStatus: (id: string, status: ContactMessage['status']) => void;
  deleteContactMessage: (id: string) => void;
  resetAllData: () => void;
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
  const [data, setData] = useState<InstituteData>(() => loadInstituteData());
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | null>(null);
  const [adminSession, setAdminSession] = useState<{ email: string; signedInAt: string } | null>(() =>
    loadAdminSession(),
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const persist = useCallback((updater: (prev: InstituteData) => InstituteData) => {
    setData((prev) => {
      const next = updater(prev);
      saveInstituteData(next);
      return next;
    });
  }, []);

  const pushToast = useCallback((message: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = generateId('toast');
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3800);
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

  const signInAdmin = useCallback((email: string) => {
    const session = saveAdminSession(email);
    setAdminSession(session);
    pushToast('Signed in to Demo Admin Portal.', 'success');
  }, [pushToast]);

  const signOutAdmin = useCallback(() => {
    clearAdminSession();
    setAdminSession(null);
    pushToast('Signed out of Admin Portal.', 'info');
  }, [pushToast]);

  const submitEnquiry = useCallback(
    (payload: Omit<AdmissionEnquiry, 'id' | 'submittedAt' | 'status'>) => {
      const entry: AdmissionEnquiry = {
        ...payload,
        id: generateId('enq'),
        submittedAt: new Date().toISOString(),
        status: 'New',
      };
      persist((prev) => ({ ...prev, enquiries: [entry, ...prev.enquiries] }));
    },
    [persist],
  );

  const submitContactMessage = useCallback(
    (payload: Omit<ContactMessage, 'id' | 'submittedAt' | 'status'>) => {
      const entry: ContactMessage = {
        ...payload,
        id: generateId('msg'),
        submittedAt: new Date().toISOString(),
        status: 'Unread',
      };
      persist((prev) => ({ ...prev, contactMessages: [entry, ...prev.contactMessages] }));
    },
    [persist],
  );

  const upsertById = <T extends { id: string }>(list: T[], item: T): T[] => {
    const exists = list.some((entry) => entry.id === item.id);
    if (exists) {
      return list.map((entry) => (entry.id === item.id ? item : entry));
    }
    return [item, ...list];
  };

  const value: InstituteContextValue = {
    data,
    route,
    navigate,
    preselectedCourseId,
    setPreselectedCourseId,
    toasts,
    pushToast,
    dismissToast,
    adminSession,
    signInAdmin,
    signOutAdmin,
    submitEnquiry,
    submitContactMessage,
    updateHero: (hero) => {
      persist((prev) => ({ ...prev, hero }));
      pushToast('Homepage banner updated.');
    },
    updateContact: (contact) => {
      persist((prev) => ({ ...prev, contact }));
      pushToast('Contact information saved.');
    },
    upsertCourse: (course) => {
      persist((prev) => ({ ...prev, courses: upsertById(prev.courses, course) }));
      pushToast(`Saved course: ${course.name}`);
    },
    deleteCourse: (id) => {
      persist((prev) => ({ ...prev, courses: prev.courses.filter((c) => c.id !== id) }));
      pushToast('Course removed.', 'info');
    },
    upsertDepartment: (dept) => {
      persist((prev) => ({ ...prev, departments: upsertById(prev.departments, dept) }));
      pushToast(`Saved department: ${dept.name}`);
    },
    deleteDepartment: (id) => {
      persist((prev) => ({ ...prev, departments: prev.departments.filter((d) => d.id !== id) }));
      pushToast('Department removed.', 'info');
    },
    upsertFaculty: (member) => {
      persist((prev) => ({ ...prev, faculty: upsertById(prev.faculty, member) }));
      pushToast(`Saved faculty profile: ${member.name}`);
    },
    deleteFaculty: (id) => {
      persist((prev) => ({ ...prev, faculty: prev.faculty.filter((f) => f.id !== id) }));
      pushToast('Faculty profile removed.', 'info');
    },
    upsertNotice: (notice) => {
      persist((prev) => ({ ...prev, notices: upsertById(prev.notices, notice) }));
      pushToast('Notice saved.');
    },
    deleteNotice: (id) => {
      persist((prev) => ({ ...prev, notices: prev.notices.filter((n) => n.id !== id) }));
      pushToast('Notice deleted.', 'info');
    },
    upsertNewsEvent: (event) => {
      persist((prev) => ({ ...prev, newsEvents: upsertById(prev.newsEvents, event) }));
      pushToast('Event entry saved.');
    },
    deleteNewsEvent: (id) => {
      persist((prev) => ({ ...prev, newsEvents: prev.newsEvents.filter((e) => e.id !== id) }));
      pushToast('Event removed.', 'info');
    },
    upsertGalleryItem: (item) => {
      persist((prev) => ({ ...prev, gallery: upsertById(prev.gallery, item) }));
      pushToast('Gallery photo saved.');
    },
    deleteGalleryItem: (id) => {
      persist((prev) => ({ ...prev, gallery: prev.gallery.filter((g) => g.id !== id) }));
      pushToast('Gallery photo deleted.', 'info');
    },
    upsertTestimonial: (item) => {
      persist((prev) => ({ ...prev, testimonials: upsertById(prev.testimonials, item) }));
      pushToast('Testimonial saved.');
    },
    deleteTestimonial: (id) => {
      persist((prev) => ({ ...prev, testimonials: prev.testimonials.filter((t) => t.id !== id) }));
      pushToast('Testimonial removed.', 'info');
    },
    updateEnquiryStatus: (id, status) => {
      persist((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
      }));
      pushToast(`Enquiry marked as ${status}.`);
    },
    deleteEnquiry: (id) => {
      persist((prev) => ({ ...prev, enquiries: prev.enquiries.filter((e) => e.id !== id) }));
      pushToast('Enquiry removed.', 'info');
    },
    updateContactMessageStatus: (id, status) => {
      persist((prev) => ({
        ...prev,
        contactMessages: prev.contactMessages.map((m) => (m.id === id ? { ...m, status } : m)),
      }));
      pushToast(`Message marked as ${status}.`);
    },
    deleteContactMessage: (id) => {
      persist((prev) => ({
        ...prev,
        contactMessages: prev.contactMessages.filter((m) => m.id !== id),
      }));
      pushToast('Message removed.', 'info');
    },
    resetAllData: () => {
      const fresh = resetInstituteData();
      setData(fresh);
      pushToast('Reset all content to verified SVKP Institute defaults.', 'info');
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
