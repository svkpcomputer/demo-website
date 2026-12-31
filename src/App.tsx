import React from 'react';
import { X } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { InstituteProvider, useInstitute } from './context/InstituteContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { FacultyPage } from './pages/FacultyPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { StudentCornerPage } from './pages/StudentCornerPage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const AppShell: React.FC = () => {
  const { route, toasts, dismissToast } = useInstitute();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'courses':
        return <CoursesPage />;
      case 'course-detail':
        return <CourseDetailPage />;
      case 'departments':
        return <DepartmentsPage />;
      case 'faculty':
        return <FacultyPage />;
      case 'facilities':
        return <FacilitiesPage />;
      case 'admission':
        return <AdmissionPage />;
      case 'student-corner':
        return <StudentCornerPage />;
      case 'news-events':
        return <NewsEventsPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#142033]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-lg shadow-lg border text-sm font-medium ${
                toast.tone === 'error'
                  ? 'bg-red-900 text-white border-red-700'
                  : 'bg-[#0F2544] text-white border-white/15'
              }`}
            >
              <span>{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <InstituteProvider>
        <AppShell />
      </InstituteProvider>
    </ErrorBoundary>
  );
}
