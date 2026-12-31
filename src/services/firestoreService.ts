import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { INITIAL_INSTITUTE_DATA } from '../data/seedData';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  AdmissionEnquiry,
  ContactInfo,
  ContactMessage,
  Course,
  Department,
  FacultyMember,
  GalleryItem,
  HeroBanner,
  NewsEvent,
  Notice,
} from '../types/institute';

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string' && val.length > 0) {
    return val;
  }
  return new Date().toISOString();
}

export interface PublicFirestoreSnapshot {
  hero?: HeroBanner;
  contact?: ContactInfo;
  courses: Course[];
  departments: Department[];
  faculty: FacultyMember[];
  notices: Notice[];
  newsEvents: NewsEvent[];
  gallery: GalleryItem[];
  hasRemoteData: boolean;
}

export async function fetchPublicInstituteData(): Promise<PublicFirestoreSnapshot> {
  try {
    const [
      heroSnap,
      contactSnap,
      coursesSnap,
      deptsSnap,
      facultySnap,
      noticesSnap,
      eventsSnap,
      gallerySnap,
    ] = await Promise.all([
      getDoc(doc(db, 'siteConfig', 'hero')),
      getDoc(doc(db, 'siteConfig', 'contact')),
      getDocs(collection(db, 'courses')),
      getDocs(collection(db, 'departments')),
      getDocs(collection(db, 'faculty')),
      getDocs(collection(db, 'notices')),
      getDocs(collection(db, 'newsEvents')),
      getDocs(collection(db, 'gallery')),
    ]);

    const courses = coursesSnap.docs.map((d) => {
      const { updatedAt: _u, ...rest } = d.data();
      return { ...rest, id: d.id } as Course;
    });
    const departments = deptsSnap.docs.map((d) => {
      const { updatedAt: _u, ...rest } = d.data();
      return { ...rest, id: d.id } as Department;
    });
    const faculty = facultySnap.docs.map((d) => {
      const { updatedAt: _u, ...rest } = d.data();
      return { ...rest, id: d.id } as FacultyMember;
    });
    const notices = noticesSnap.docs
      .map((d) => {
        const { updatedAt: _u, ...rest } = d.data();
        return { ...rest, id: d.id } as Notice;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const newsEvents = eventsSnap.docs
      .map((d) => {
        const { updatedAt: _u, ...rest } = d.data();
        return { ...rest, id: d.id } as NewsEvent;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const gallery = gallerySnap.docs.map((d) => {
      const { updatedAt: _u, ...rest } = d.data();
      return { ...rest, id: d.id } as GalleryItem;
    });

    let hero: HeroBanner | undefined;
    if (heroSnap.exists()) {
      const { updatedAt: _u, ...rest } = heroSnap.data();
      hero = rest as HeroBanner;
    }

    let contact: ContactInfo | undefined;
    if (contactSnap.exists()) {
      const { updatedAt: _u, ...rest } = contactSnap.data();
      contact = rest as ContactInfo;
    }

    const hasRemoteData = Boolean(
      hero ||
        contact ||
        courses.length ||
        departments.length ||
        faculty.length ||
        notices.length ||
        newsEvents.length ||
        gallery.length,
    );

    return {
      hero,
      contact,
      courses,
      departments,
      faculty,
      notices,
      newsEvents,
      gallery,
      hasRemoteData,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'siteConfig/public');
  }
}

export async function fetchAdminPrivateInbox(): Promise<{
  enquiries: AdmissionEnquiry[];
  contactMessages: ContactMessage[];
}> {
  try {
    const [enqSnap, msgSnap] = await Promise.all([
      getDocs(collection(db, 'enquiries')),
      getDocs(collection(db, 'contactMessages')),
    ]);

    const enquiries = enqSnap.docs
      .map((d) => {
        const raw = d.data();
        return {
          id: d.id,
          studentName: String(raw.studentName ?? ''),
          mobile: String(raw.mobile ?? ''),
          email: String(raw.email ?? ''),
          courseId: String(raw.courseId ?? ''),
          courseName: String(raw.courseName ?? ''),
          qualification: String(raw.qualification ?? ''),
          message: String(raw.message ?? ''),
          status: (raw.status as AdmissionEnquiry['status']) || 'New',
          submittedAt: timestampToIso(raw.createdAt),
        } satisfies AdmissionEnquiry;
      })
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));

    const contactMessages = msgSnap.docs
      .map((d) => {
        const raw = d.data();
        return {
          id: d.id,
          name: String(raw.name ?? ''),
          email: String(raw.email ?? ''),
          phone: String(raw.phone ?? ''),
          subject: String(raw.subject ?? ''),
          message: String(raw.message ?? ''),
          status: (raw.status as ContactMessage['status']) || 'Unread',
          submittedAt: timestampToIso(raw.createdAt),
        } satisfies ContactMessage;
      })
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));

    return { enquiries, contactMessages };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enquiries');
  }
}

// Keep unused imports guard satisfied cleanly
export { limit, orderBy };

export async function checkIsAdminInFirestore(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function saveHeroToFirestore(hero: HeroBanner): Promise<void> {
  try {
    await setDoc(doc(db, 'siteConfig', 'hero'), {
      badgeText: hero.badgeText.slice(0, 200),
      headline: hero.headline.slice(0, 200),
      subheadline: hero.subheadline.slice(0, 600),
      welcomeText: hero.welcomeText.slice(0, 600),
      imageUrl: hero.imageUrl.slice(0, 1000),
      admissionBannerVisible: Boolean(hero.admissionBannerVisible),
      admissionBannerText: hero.admissionBannerText.slice(0, 300),
      primaryCtaLabel: hero.primaryCtaLabel.slice(0, 60),
      secondaryCtaLabel: hero.secondaryCtaLabel.slice(0, 60),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteConfig/hero');
  }
}

export async function saveContactToFirestore(contact: ContactInfo): Promise<void> {
  try {
    await setDoc(doc(db, 'siteConfig', 'contact'), {
      instituteShortName: contact.instituteShortName.slice(0, 80),
      instituteFullName: contact.instituteFullName.slice(0, 200),
      campusName: contact.campusName.slice(0, 100),
      addressLine1: contact.addressLine1.slice(0, 200),
      addressLine2: contact.addressLine2.slice(0, 200),
      cityDistrictState: contact.cityDistrictState.slice(0, 160),
      pincode: contact.pincode.slice(0, 12),
      phone: contact.phone.slice(0, 40),
      admissionPhone: contact.admissionPhone.slice(0, 40),
      alternatePhone: contact.alternatePhone.slice(0, 40),
      email: contact.email.slice(0, 150),
      website: contact.website.slice(0, 200),
      gtuCode: contact.gtuCode.slice(0, 20),
      affiliation: contact.affiliation.slice(0, 200),
      approval: contact.approval.slice(0, 200),
      instituteType: contact.instituteType.slice(0, 200),
      establishedYear: contact.establishedYear.slice(0, 10),
      officeHours: contact.officeHours.slice(0, 160),
      mapEmbedUrl: contact.mapEmbedUrl.slice(0, 1000),
      distances: contact.distances.slice(0, 10),
      socialLinks: contact.socialLinks,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteConfig/contact');
  }
}

export async function saveCourseToFirestore(course: Course): Promise<void> {
  try {
    await setDoc(doc(db, 'courses', course.id), {
      id: course.id,
      slug: course.slug.slice(0, 128),
      name: course.name.slice(0, 160),
      departmentId: course.departmentId.slice(0, 128),
      departmentName: course.departmentName.slice(0, 120),
      degreeType: course.degreeType.slice(0, 120),
      duration: course.duration.slice(0, 80),
      intake: course.intake.slice(0, 60),
      eligibility: course.eligibility.slice(0, 400),
      gtuCode: course.gtuCode.slice(0, 40),
      summary: course.summary.slice(0, 500),
      details: course.details.slice(0, 2500),
      careerAreas: course.careerAreas.slice(0, 15),
      curriculumHighlights: course.curriculumHighlights.slice(0, 15),
      admissionInfo: course.admissionInfo.slice(0, 500),
      imageUrl: course.imageUrl.slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `courses/${course.id}`);
  }
}

export async function deleteCourseFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'courses', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `courses/${id}`);
  }
}

export async function saveDepartmentToFirestore(dept: Department): Promise<void> {
  try {
    await setDoc(doc(db, 'departments', dept.id), {
      id: dept.id,
      slug: dept.slug.slice(0, 128),
      name: dept.name.slice(0, 140),
      shortName: dept.shortName.slice(0, 60),
      code: dept.code.slice(0, 20),
      intake: dept.intake.slice(0, 60),
      introduction: dept.introduction.slice(0, 1500),
      hodName: dept.hodName.slice(0, 140),
      hodDesignation: dept.hodDesignation.slice(0, 120),
      hodQualification: dept.hodQualification.slice(0, 200),
      hodEmail: dept.hodEmail.slice(0, 150),
      hodIsPlaceholder: Boolean(dept.hodIsPlaceholder),
      laboratories: dept.laboratories.slice(0, 20),
      activities: dept.activities.slice(0, 20),
      studentProjects: dept.studentProjects.slice(0, 20),
      imageUrl: dept.imageUrl.slice(0, 1000),
      galleryImages: dept.galleryImages.slice(0, 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `departments/${dept.id}`);
  }
}

export async function deleteDepartmentFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'departments', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `departments/${id}`);
  }
}

export async function saveFacultyToFirestore(member: FacultyMember): Promise<void> {
  try {
    await setDoc(doc(db, 'faculty', member.id), {
      id: member.id,
      name: member.name.slice(0, 140),
      designation: member.designation.slice(0, 120),
      departmentId: member.departmentId.slice(0, 128),
      departmentName: member.departmentName.slice(0, 120),
      qualification: member.qualification.slice(0, 200),
      experience: member.experience.slice(0, 80),
      specialization: member.specialization.slice(0, 240),
      email: member.email.slice(0, 150),
      imageUrl: member.imageUrl.slice(0, 1000),
      isPlaceholder: Boolean(member.isPlaceholder),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `faculty/${member.id}`);
  }
}

export async function deleteFacultyFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'faculty', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `faculty/${id}`);
  }
}

export async function saveNoticeToFirestore(notice: Notice): Promise<void> {
  try {
    await setDoc(doc(db, 'notices', notice.id), {
      id: notice.id,
      title: notice.title.slice(0, 240),
      date: notice.date.slice(0, 30),
      category: notice.category,
      description: notice.description.slice(0, 2000),
      attachmentUrl: notice.attachmentUrl.slice(0, 1000),
      isNew: Boolean(notice.isNew),
      isPlaceholder: Boolean(notice.isPlaceholder),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `notices/${notice.id}`);
  }
}

export async function deleteNoticeFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'notices', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `notices/${id}`);
  }
}

export async function saveNewsEventToFirestore(event: NewsEvent): Promise<void> {
  try {
    await setDoc(doc(db, 'newsEvents', event.id), {
      id: event.id,
      title: event.title.slice(0, 240),
      date: event.date.slice(0, 30),
      category: event.category,
      location: event.location.slice(0, 160),
      summary: event.summary.slice(0, 500),
      description: event.description.slice(0, 2500),
      imageUrl: event.imageUrl.slice(0, 1000),
      isPlaceholder: Boolean(event.isPlaceholder),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `newsEvents/${event.id}`);
  }
}

export async function deleteNewsEventFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'newsEvents', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `newsEvents/${id}`);
  }
}

export async function saveGalleryItemToFirestore(item: GalleryItem): Promise<void> {
  try {
    await setDoc(doc(db, 'gallery', item.id), {
      id: item.id,
      title: item.title.slice(0, 180),
      category: item.category,
      caption: item.caption.slice(0, 500),
      date: item.date.slice(0, 40),
      imageUrl: item.imageUrl.slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `gallery/${item.id}`);
  }
}

export async function deleteGalleryItemFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
  }
}

export async function createEnquiryInFirestore(entry: AdmissionEnquiry): Promise<void> {
  try {
    await setDoc(doc(db, 'enquiries', entry.id), {
      id: entry.id,
      studentName: entry.studentName.slice(0, 140),
      mobile: entry.mobile.slice(0, 20),
      email: entry.email.slice(0, 160),
      courseId: entry.courseId.slice(0, 128),
      courseName: entry.courseName.slice(0, 180),
      qualification: entry.qualification.slice(0, 140),
      message: entry.message.slice(0, 1500),
      status: 'New',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `enquiries/${entry.id}`);
  }
}

export async function updateEnquiryStatusInFirestore(
  id: string,
  status: AdmissionEnquiry['status'],
): Promise<void> {
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
  }
}

export async function deleteEnquiryFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `enquiries/${id}`);
  }
}

export async function createContactMessageInFirestore(entry: ContactMessage): Promise<void> {
  try {
    await setDoc(doc(db, 'contactMessages', entry.id), {
      id: entry.id,
      name: entry.name.slice(0, 140),
      email: entry.email.slice(0, 160),
      phone: entry.phone.slice(0, 25),
      subject: entry.subject.slice(0, 200),
      message: entry.message.slice(0, 2000),
      status: 'Unread',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `contactMessages/${entry.id}`);
  }
}

export async function updateContactMessageStatusInFirestore(
  id: string,
  status: ContactMessage['status'],
): Promise<void> {
  try {
    await updateDoc(doc(db, 'contactMessages', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `contactMessages/${id}`);
  }
}

export async function deleteContactMessageFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `contactMessages/${id}`);
  }
}

/**
 * Explicit admin-triggered seed function (never called automatically on mount).
 * Uploads the initial verified SVKP Institute catalog into Firestore in a single batch.
 */
export async function seedDefaultsToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    const seed = INITIAL_INSTITUTE_DATA;

    batch.set(doc(db, 'siteConfig', 'hero'), {
      ...seed.hero,
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'siteConfig', 'contact'), {
      ...seed.contact,
      updatedAt: serverTimestamp(),
    });

    for (const c of seed.courses) {
      batch.set(doc(db, 'courses', c.id), { ...c, updatedAt: serverTimestamp() });
    }
    for (const d of seed.departments) {
      batch.set(doc(db, 'departments', d.id), { ...d, updatedAt: serverTimestamp() });
    }
    for (const f of seed.faculty) {
      batch.set(doc(db, 'faculty', f.id), { ...f, updatedAt: serverTimestamp() });
    }
    for (const n of seed.notices) {
      batch.set(doc(db, 'notices', n.id), { ...n, updatedAt: serverTimestamp() });
    }
    for (const e of seed.newsEvents) {
      batch.set(doc(db, 'newsEvents', e.id), { ...e, updatedAt: serverTimestamp() });
    }
    for (const g of seed.gallery) {
      batch.set(doc(db, 'gallery', g.id), { ...g, updatedAt: serverTimestamp() });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch/seedDefaults');
  }
}
