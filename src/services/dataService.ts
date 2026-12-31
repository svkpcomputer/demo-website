import { INITIAL_INSTITUTE_DATA } from '../data/seedData';
import type { InstituteData } from '../types/institute';

const STORAGE_KEY = 'svkp_institute_cms_v1';
const AUTH_STORAGE_KEY = 'svkp_institute_admin_session_v1';

/**
 * Local Demo Mode persistence adapter.
 * Swap these functions with Firebase Firestore (`getDoc`/`setDoc`/`collection`/`addDoc`),
 * Firebase Auth (`signInWithPopup` / `signInWithEmailAndPassword`), and Firebase Storage
 * (`uploadBytes` / `getDownloadURL`) when connecting a live Firebase project.
 */
export function loadInstituteData(): InstituteData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return structuredClone(INITIAL_INSTITUTE_DATA);
    }
    const parsed = JSON.parse(raw) as Partial<InstituteData>;
    return {
      hero: parsed.hero ?? INITIAL_INSTITUTE_DATA.hero,
      contact: {
        ...INITIAL_INSTITUTE_DATA.contact,
        ...(parsed.contact ?? {}),
        socialLinks: {
          ...INITIAL_INSTITUTE_DATA.contact.socialLinks,
          ...(parsed.contact?.socialLinks ?? {}),
        },
        distances: parsed.contact?.distances ?? INITIAL_INSTITUTE_DATA.contact.distances,
      },
      courses: Array.isArray(parsed.courses) ? parsed.courses : INITIAL_INSTITUTE_DATA.courses,
      departments: Array.isArray(parsed.departments) ? parsed.departments : INITIAL_INSTITUTE_DATA.departments,
      faculty: Array.isArray(parsed.faculty) ? parsed.faculty : INITIAL_INSTITUTE_DATA.faculty,
      facilities: Array.isArray(parsed.facilities) ? parsed.facilities : INITIAL_INSTITUTE_DATA.facilities,
      notices: Array.isArray(parsed.notices) ? parsed.notices : INITIAL_INSTITUTE_DATA.notices,
      newsEvents: Array.isArray(parsed.newsEvents) ? parsed.newsEvents : INITIAL_INSTITUTE_DATA.newsEvents,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : INITIAL_INSTITUTE_DATA.gallery,
      studentResources: Array.isArray(parsed.studentResources)
        ? parsed.studentResources
        : INITIAL_INSTITUTE_DATA.studentResources,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : INITIAL_INSTITUTE_DATA.testimonials,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : INITIAL_INSTITUTE_DATA.enquiries,
      contactMessages: Array.isArray(parsed.contactMessages)
        ? parsed.contactMessages
        : INITIAL_INSTITUTE_DATA.contactMessages,
    };
  } catch {
    return structuredClone(INITIAL_INSTITUTE_DATA);
  }
}

export function saveInstituteData(data: InstituteData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Gracefully ignore storage quota issues in restricted browsing modes
  }
}

export function resetInstituteData(): InstituteData {
  const fresh = structuredClone(INITIAL_INSTITUTE_DATA);
  saveInstituteData(fresh);
  return fresh;
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function loadAdminSession(): { email: string; signedInAt: string } | null {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as { email: string; signedInAt: string };
  } catch {
    return null;
  }
}

export function saveAdminSession(email: string): { email: string; signedInAt: string } {
  const session = { email, signedInAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }
  return session;
}

export function clearAdminSession(): void {
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function exportCsv(filename: string, headers: string[], rows: string[][]): void {
  const escape = (cell: string) => `"${String(cell ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
