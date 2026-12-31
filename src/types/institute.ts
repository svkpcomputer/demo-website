export type RouteKey =
  | 'home'
  | 'about'
  | 'courses'
  | 'course-detail'
  | 'departments'
  | 'faculty'
  | 'facilities'
  | 'admission'
  | 'student-corner'
  | 'news-events'
  | 'gallery'
  | 'contact'
  | 'admin';

export interface RouteState {
  page: RouteKey;
  param?: string;
}

export interface HeroBanner {
  badgeText: string;
  headline: string;
  subheadline: string;
  welcomeText: string;
  imageUrl: string;
  admissionBannerVisible: boolean;
  admissionBannerText: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export interface ContactInfo {
  instituteShortName: string;
  instituteFullName: string;
  campusName: string;
  addressLine1: string;
  addressLine2: string;
  cityDistrictState: string;
  pincode: string;
  phone: string;
  admissionPhone: string;
  alternatePhone: string;
  email: string;
  website: string;
  gtuCode: string;
  affiliation: string;
  approval: string;
  instituteType: string;
  establishedYear: string;
  officeHours: string;
  mapEmbedUrl: string;
  distances: { city: string; distance: string }[];
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
}

export interface Course {
  id: string;
  slug: string;
  name: string;
  departmentId: string;
  departmentName: string;
  degreeType: string;
  duration: string;
  intake: string;
  eligibility: string;
  gtuCode: string;
  summary: string;
  details: string;
  careerAreas: string[];
  curriculumHighlights: string[];
  admissionInfo: string;
  imageUrl: string;
}

export interface Department {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  code: string;
  intake: string;
  introduction: string;
  hodName: string;
  hodDesignation: string;
  hodQualification: string;
  hodEmail: string;
  hodIsPlaceholder: boolean;
  laboratories: { name: string; description: string }[];
  activities: string[];
  studentProjects: string[];
  imageUrl: string;
  galleryImages: string[];
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  departmentId: string;
  departmentName: string;
  qualification: string;
  experience: string;
  specialization: string;
  email: string;
  imageUrl: string;
  isPlaceholder: boolean;
}

export interface Facility {
  id: string;
  title: string;
  category: string;
  capacityOrSpec: string;
  description: string;
  highlights: string[];
  imageUrl: string;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Notice' | 'Academic' | 'Examination' | 'Admission' | 'Circular';
  description: string;
  attachmentUrl: string;
  isNew: boolean;
  isPlaceholder?: boolean;
}

export type NewsCategory =
  | 'Latest News'
  | 'College Events'
  | 'Technical Activities'
  | 'Workshops'
  | 'Seminars'
  | 'Cultural Activities'
  | 'Sports Events'
  | 'Announcements';

export interface NewsEvent {
  id: string;
  title: string;
  date: string;
  category: NewsCategory;
  location: string;
  summary: string;
  description: string;
  imageUrl: string;
  isPlaceholder?: boolean;
}

export type GalleryCategory =
  | 'Campus'
  | 'Laboratories'
  | 'Events'
  | 'Workshops'
  | 'Sports'
  | 'Cultural Activities'
  | 'Student Activities';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  date: string;
  imageUrl: string;
}

export interface StudentResource {
  id: string;
  title: string;
  section: 'Academic Calendar' | 'Examination' | 'Results' | 'Time Table' | 'Study Materials' | 'Downloads' | 'Important Links';
  description: string;
  updatedAt: string;
  url: string;
  isExternal?: boolean;
  isPlaceholder?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  branch: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface AdmissionEnquiry {
  id: string;
  studentName: string;
  mobile: string;
  email: string;
  courseId: string;
  courseName: string;
  qualification: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'Contacted' | 'Counselled' | 'Closed';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'Unread' | 'Read' | 'Replied';
}

export interface InstituteData {
  hero: HeroBanner;
  contact: ContactInfo;
  courses: Course[];
  departments: Department[];
  faculty: FacultyMember[];
  facilities: Facility[];
  notices: Notice[];
  newsEvents: NewsEvent[];
  gallery: GalleryItem[];
  studentResources: StudentResource[];
  testimonials: Testimonial[];
  enquiries: AdmissionEnquiry[];
  contactMessages: ContactMessage[];
}
