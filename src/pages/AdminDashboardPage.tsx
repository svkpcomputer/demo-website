import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  Building2,
  Calendar,
  Download,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { exportCsv, generateId } from '../services/dataService';
import { CAMPUS_IMAGES } from '../data/seedData';
import type {
  Course,
  Department,
  FacultyMember,
  GalleryCategory,
  GalleryItem,
  NewsCategory,
  NewsEvent,
  Notice,
} from '../types/institute';

type AdminTab =
  | 'overview'
  | 'banner'
  | 'courses'
  | 'departments'
  | 'faculty'
  | 'notices'
  | 'events'
  | 'gallery'
  | 'enquiries'
  | 'contact'
  | 'firebase';

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'banner', label: 'Homepage Banner', icon: Sparkles },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'departments', label: 'Departments', icon: Building2 },
  { id: 'faculty', label: 'Faculty', icon: Users },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'events', label: 'News & Events', icon: Calendar },
  { id: 'gallery', label: 'Gallery Images', icon: ImageIcon },
  { id: 'enquiries', label: 'Enquiries & Inbox', icon: Inbox },
  { id: 'contact', label: 'Contact Info', icon: Phone },
  { id: 'firebase', label: 'Firebase Guide', icon: Settings },
];

export const AdminDashboardPage: React.FC = () => {
  const {
    data,
    adminSession,
    signInAdmin,
    signOutAdmin,
    updateHero,
    updateContact,
    upsertCourse,
    deleteCourse,
    upsertDepartment,
    deleteDepartment,
    upsertFaculty,
    deleteFaculty,
    upsertNotice,
    deleteNotice,
    upsertNewsEvent,
    deleteNewsEvent,
    upsertGalleryItem,
    deleteGalleryItem,
    updateEnquiryStatus,
    deleteEnquiry,
    updateContactMessageStatus,
    deleteContactMessage,
    resetAllData,
    navigate,
  } = useInstitute();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [loginEmail, setLoginEmail] = useState('admin@svkpinstitute.com');
  const [loginPassword, setLoginPassword] = useState('svkp2026');
  const [loginError, setLoginError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Forms / Editing States
  const [heroDraft, setHeroDraft] = useState(data.hero);
  const [contactDraft, setContactDraft] = useState(data.contact);

  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [editingFaculty, setEditingFaculty] = useState<FacultyMember | null>(null);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  const [editingEvent, setEditingEvent] = useState<NewsEvent | null>(null);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);

  if (!adminSession) {
    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (!loginEmail.trim() || !loginPassword.trim()) {
        setLoginError('Enter both email and passcode.');
        return;
      }
      if (loginEmail.trim().toLowerCase() === 'admin@svkpinstitute.com' && loginPassword === 'svkp2026') {
        setLoginError('');
        signInAdmin(loginEmail.trim());
      } else {
        setLoginError('Use demo credentials: admin@svkpinstitute.com / svkp2026');
      }
    };

    return (
      <div className="bg-[#F8F9FB] py-16 lg:py-24 px-6">
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#0F2544] text-[#E6CFA0] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-medium text-[#0F2544] leading-tight">
                Admin Portal
              </h1>
              <p className="text-xs text-slate-500">SVKP Institute Content Management</p>
            </div>
          </div>

          <div className="mb-6 bg-[#FAF5EB] border border-[#E6CFA0] rounded-lg p-3.5 text-xs text-[#6B4A10] leading-relaxed">
            <strong>Demo Mode Active:</strong> Changes persist locally in your browser using{' '}
            <code className="font-mono">localStorage</code> because Firebase setup was skipped.
            Connect Firebase Auth &amp; Firestore anytime using the in-dashboard setup guide.
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="adm-email" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                Administrator Email
              </label>
              <input
                id="adm-email"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
              />
            </div>
            <div>
              <label htmlFor="adm-pass" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                Demo Passcode
              </label>
              <input
                id="adm-pass"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
              />
            </div>
            {loginError && <p className="text-xs text-red-700">{loginError}</p>}

            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Sign In to Dashboard
            </button>
          </form>

          <p className="mt-4 text-[11px] text-slate-500 text-center font-mono">
            admin@svkpinstitute.com · svkp2026
          </p>
        </div>
      </div>
    );
  }

  const handleSelectTab = (next: AdminTab) => {
    setTab(next);
    if (next === 'banner') setHeroDraft(data.hero);
    if (next === 'contact') setContactDraft(data.contact);
  };

  return (
    <div className="bg-[#F3F6FA] min-h-[calc(100vh-72px)]">
      {/* Top Admin Bar */}
      <div className="bg-[#0F2544] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-medium">
              SVKP Institute Admin Dashboard
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Demo CMS Mode · Signed in as <span className="font-mono text-[#E6CFA0]">{adminSession.email}</span>
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-3 py-1.5 rounded-md border border-white/25 text-xs font-medium hover:bg-white/10 cursor-pointer"
            >
              View Live Site
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/25 text-xs font-medium hover:bg-white/10 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
            </button>
            <button
              type="button"
              onClick={signOutAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#B9872A] hover:bg-[#9E6E1B] text-white text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="bg-white border border-slate-200 rounded-xl p-2 flex lg:flex-col gap-1 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F2544] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F2544]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'enquiries' && data.enquiries.length > 0 && (
                    <span
                      className={`ml-auto font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#E6CFA0]' : 'text-[#9E6E1B]'
                      }`}
                    >
                      {data.enquiries.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace Panel */}
        <main className="lg:col-span-9 space-y-6">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Courses', value: data.courses.length, target: 'courses' as AdminTab },
                  { label: 'Departments', value: data.departments.length, target: 'departments' as AdminTab },
                  { label: 'Faculty Profiles', value: data.faculty.length, target: 'faculty' as AdminTab },
                  { label: 'Notices', value: data.notices.length, target: 'notices' as AdminTab },
                  { label: 'News & Events', value: data.newsEvents.length, target: 'events' as AdminTab },
                  { label: 'Gallery Photos', value: data.gallery.length, target: 'gallery' as AdminTab },
                  { label: 'Admission Enquiries', value: data.enquiries.length, target: 'enquiries' as AdminTab },
                  { label: 'Contact Messages', value: data.contactMessages.length, target: 'enquiries' as AdminTab },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => handleSelectTab(stat.target)}
                    className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-[#0F2544]/40 transition-colors cursor-pointer"
                  >
                    <div className="font-mono text-2xl font-medium text-[#0F2544] tabular-nums">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">{stat.label}</div>
                  </button>
                ))}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="font-display text-xl font-medium text-[#0F2544] mb-2">
                  Content Verification Checklist
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Verified institutional facts from <span className="font-medium">svkpinstitute.com</span> and
                  GTU records are already populated (GTU Code 971, Meghna Campus address, 5 diploma
                  branches, hostel capacities 250/300, Principal Dilip Patel). Items marked{' '}
                  <span className="font-medium text-[#9E6E1B]">Editable Placeholder</span> should be
                  replaced with official photographs, staff rosters, notices, and event records.
                </p>
              </div>
            </div>
          )}

          {/* HOMEPAGE BANNER */}
          {tab === 'banner' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium text-[#0F2544] mb-6">
                Update Homepage Banner
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateHero(heroDraft);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#0F2544] mb-1">Top Kicker Text</label>
                  <input
                    type="text"
                    value={heroDraft.badgeText}
                    onChange={(e) => setHeroDraft({ ...heroDraft, badgeText: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2544] mb-1">Hero Headline</label>
                  <input
                    type="text"
                    value={heroDraft.headline}
                    onChange={(e) => setHeroDraft({ ...heroDraft, headline: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2544] mb-1">Welcome Message</label>
                  <textarea
                    rows={2}
                    value={heroDraft.welcomeText}
                    onChange={(e) => setHeroDraft({ ...heroDraft, welcomeText: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2544] mb-1">Subheadline</label>
                  <textarea
                    rows={2}
                    value={heroDraft.subheadline}
                    onChange={(e) => setHeroDraft({ ...heroDraft, subheadline: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2544] mb-1">Banner Image URL</label>
                  <input
                    type="text"
                    value={heroDraft.imageUrl}
                    onChange={(e) => setHeroDraft({ ...heroDraft, imageUrl: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md font-mono text-xs"
                  />
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <label className="inline-flex items-center gap-2 text-sm text-[#0F2544] font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={heroDraft.admissionBannerVisible}
                      onChange={(e) =>
                        setHeroDraft({ ...heroDraft, admissionBannerVisible: e.target.checked })
                      }
                    />
                    Show Admission Notification Strip below Hero
                  </label>
                  <input
                    type="text"
                    value={heroDraft.admissionBannerText}
                    onChange={(e) =>
                      setHeroDraft({ ...heroDraft, admissionBannerText: e.target.value })
                    }
                    className="mt-2 w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-sm font-semibold cursor-pointer"
                >
                  Save Banner Changes
                </button>
              </form>
            </div>
          )}

          {/* COURSES MANAGER */}
          {tab === 'courses' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-medium text-[#0F2544]">Manage Courses</h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingCourse({
                      id: generateId('course'),
                      slug: `program-${Date.now().toString(36)}`,
                      name: '',
                      departmentId: data.departments[0]?.id || 'dept-comp',
                      departmentName: data.departments[0]?.name || 'Computer Engineering',
                      degreeType: 'After 10th Diploma (Polytechnic)',
                      duration: '3 Years (6 Semesters)',
                      intake: '60 Seats',
                      eligibility: 'Passed SSC (10th) Examination as per ACPDC Gujarat norms.',
                      gtuCode: '971',
                      summary: '',
                      details: '',
                      careerAreas: ['Diploma Engineer'],
                      curriculumHighlights: ['Core GTU Diploma Syllabus'],
                      admissionInfo: 'Follow ACPDC Gujarat counselling norms.',
                      imageUrl: CAMPUS_IMAGES.computerLab,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Course
                </button>
              </div>

              <div className="divide-y divide-slate-200">
                {data.courses.map((course) => (
                  <div key={course.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#0F2544]">{course.name}</div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums">
                        {course.departmentName} · {course.duration} · {course.intake}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingCourse(course)}
                        className="p-2 rounded-md border border-slate-200 hover:border-[#0F2544] text-[#0F2544] cursor-pointer"
                        aria-label={`Edit ${course.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCourse(course.id)}
                        className="p-2 rounded-md border border-slate-200 hover:border-red-600 text-red-700 cursor-pointer"
                        aria-label={`Delete ${course.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DEPARTMENTS MANAGER */}
          {tab === 'departments' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-medium text-[#0F2544]">Manage Departments</h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingDept({
                      id: generateId('dept'),
                      slug: `dept-${Date.now().toString(36)}`,
                      name: '',
                      shortName: '',
                      code: '',
                      intake: '60 Seats',
                      introduction: '',
                      hodName: '',
                      hodDesignation: 'Head of Department',
                      hodQualification: '',
                      hodEmail: data.contact.email,
                      hodIsPlaceholder: false,
                      laboratories: [{ name: 'Department Laboratory', description: 'Practical training lab.' }],
                      activities: ['Add department activities.'],
                      studentProjects: ['Add student projects.'],
                      imageUrl: CAMPUS_IMAGES.workshop,
                      galleryImages: [CAMPUS_IMAGES.workshop],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Department
                </button>
              </div>
              <div className="divide-y divide-slate-200">
                {data.departments.map((dept) => (
                  <div key={dept.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#0F2544]">{dept.name}</div>
                      <div className="text-xs text-slate-500">
                        Code: {dept.code} · Intake: {dept.intake} · HOD: {dept.hodName}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingDept(dept)}
                        className="p-2 rounded-md border border-slate-200 hover:border-[#0F2544] text-[#0F2544] cursor-pointer"
                        aria-label={`Edit ${dept.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDepartment(dept.id)}
                        className="p-2 rounded-md border border-slate-200 hover:border-red-600 text-red-700 cursor-pointer"
                        aria-label={`Delete ${dept.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FACULTY MANAGER */}
          {tab === 'faculty' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-medium text-[#0F2544]">Manage Faculty</h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingFaculty({
                      id: generateId('fac'),
                      name: '',
                      designation: 'Lecturer',
                      departmentId: data.departments[0]?.id || 'dept-computer',
                      departmentName: data.departments[0]?.name || 'Computer Engineering',
                      qualification: '',
                      experience: '',
                      specialization: '',
                      email: '',
                      imageUrl: '',
                      isPlaceholder: false,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Faculty
                </button>
              </div>
              <div className="divide-y divide-slate-200">
                {data.faculty.map((member) => (
                  <div key={member.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#0F2544]">{member.name}</div>
                      <div className="text-xs text-slate-500">
                        {member.designation} · {member.departmentName}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingFaculty(member)}
                        className="p-2 rounded-md border border-slate-200 hover:border-[#0F2544] text-[#0F2544] cursor-pointer"
                        aria-label={`Edit ${member.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteFaculty(member.id)}
                        className="p-2 rounded-md border border-slate-200 hover:border-red-600 text-red-700 cursor-pointer"
                        aria-label={`Delete ${member.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NOTICES MANAGER */}
          {tab === 'notices' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-medium text-[#0F2544]">Manage Notices</h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingNotice({
                      id: generateId('notice'),
                      title: '',
                      date: new Date().toISOString().slice(0, 10),
                      category: 'Notice',
                      description: '',
                      attachmentUrl: '',
                      isNew: true,
                      isPlaceholder: false,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Notice
                </button>
              </div>
              <div className="divide-y divide-slate-200">
                {data.notices.map((notice) => (
                  <div key={notice.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#0F2544]">{notice.title}</div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums">
                        {notice.category} · {notice.date}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingNotice(notice)}
                        className="p-2 rounded-md border border-slate-200 hover:border-[#0F2544] text-[#0F2544] cursor-pointer"
                        aria-label={`Edit ${notice.title}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteNotice(notice.id)}
                        className="p-2 rounded-md border border-slate-200 hover:border-red-600 text-red-700 cursor-pointer"
                        aria-label={`Delete ${notice.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NEWS & EVENTS MANAGER */}
          {tab === 'events' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-medium text-[#0F2544]">Manage News &amp; Events</h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingEvent({
                      id: generateId('event'),
                      title: '',
                      date: new Date().toISOString().slice(0, 10),
                      category: 'College Events',
                      location: 'Meghna Campus, Kadi',
                      summary: '',
                      description: '',
                      imageUrl: CAMPUS_IMAGES.seminarHall,
                      isPlaceholder: false,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Event
                </button>
              </div>
              <div className="divide-y divide-slate-200">
                {data.newsEvents.map((ev) => (
                  <div key={ev.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#0F2544]">{ev.title}</div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums">
                        {ev.date} · {ev.category} · {ev.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingEvent(ev)}
                        className="p-2 rounded-md border border-slate-200 hover:border-[#0F2544] text-[#0F2544] cursor-pointer"
                        aria-label={`Edit ${ev.title}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteNewsEvent(ev.id)}
                        className="p-2 rounded-md border border-slate-200 hover:border-red-600 text-red-700 cursor-pointer"
                        aria-label={`Delete ${ev.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY MANAGER */}
          {tab === 'gallery' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-medium text-[#0F2544]">Manage Gallery Images</h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingGallery({
                      id: generateId('gal'),
                      title: '',
                      category: 'Campus',
                      caption: '',
                      date: String(new Date().getFullYear()),
                      imageUrl: CAMPUS_IMAGES.hero,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Image
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.gallery.map((item) => (
                  <div key={item.id} className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="aspect-[16/10] bg-slate-100">
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0F2544] truncate">{item.title}</div>
                        <div className="text-[11px] text-slate-500">{item.category}</div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingGallery(item)}
                          className="p-1.5 text-[#0F2544] hover:bg-slate-100 rounded cursor-pointer"
                          aria-label={`Edit ${item.title}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteGalleryItem(item.id)}
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer"
                          aria-label={`Delete ${item.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ENQUIRIES & MESSAGES */}
          {tab === 'enquiries' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                      Admission Enquiries ({data.enquiries.length})
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Entries submitted via the Admission Enquiry Form appear here live.
                    </p>
                  </div>
                  {data.enquiries.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        exportCsv(
                          'svkp-admission-enquiries.csv',
                          ['Date', 'Student Name', 'Mobile', 'Email', 'Course', 'Qualification', 'Status', 'Message'],
                          data.enquiries.map((e) => [
                            new Date(e.submittedAt).toLocaleDateString(),
                            e.studentName,
                            e.mobile,
                            e.email,
                            e.courseName,
                            e.qualification,
                            e.status,
                            e.message,
                          ]),
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 text-xs font-medium text-[#0F2544] hover:border-[#0F2544] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Export CSV
                    </button>
                  )}
                </div>

                {data.enquiries.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6 text-center">
                    No admission enquiries submitted yet. Test the form on the Admission page to see live entries here.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F3F6FA] border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Student</th>
                          <th className="py-2.5 px-3 font-semibold">Contact</th>
                          <th className="py-2.5 px-3 font-semibold">Course</th>
                          <th className="py-2.5 px-3 font-semibold">Status</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {data.enquiries.map((enq) => (
                          <tr key={enq.id}>
                            <td className="py-3 px-3">
                              <div className="font-semibold text-[#0F2544]">{enq.studentName}</div>
                              <div className="text-slate-500">{enq.qualification}</div>
                            </td>
                            <td className="py-3 px-3 tabular-nums">
                              <div>{enq.mobile}</div>
                              <div className="text-slate-500">{enq.email}</div>
                            </td>
                            <td className="py-3 px-3">
                              <div className="font-medium text-[#0F2544]">{enq.courseName}</div>
                              {enq.message && <div className="text-slate-500 truncate max-w-[200px]">{enq.message}</div>}
                            </td>
                            <td className="py-3 px-3">
                              <select
                                value={enq.status}
                                onChange={(e) =>
                                  updateEnquiryStatus(
                                    enq.id,
                                    e.target.value as 'New' | 'Contacted' | 'Counselled' | 'Closed',
                                  )
                                }
                                className="px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Counselled">Counselled</option>
                                <option value="Closed">Closed</option>
                              </select>
                            </td>
                            <td className="py-3 px-3 text-right">
                              <button
                                type="button"
                                onClick={() => deleteEnquiry(enq.id)}
                                className="text-red-700 hover:underline cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Contact Messages */}
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="font-display text-2xl font-medium text-[#0F2544] mb-4">
                  Contact Messages ({data.contactMessages.length})
                </h2>
                {data.contactMessages.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4 text-center">No contact messages yet.</p>
                ) : (
                  <div className="divide-y divide-slate-200">
                    {data.contactMessages.map((msg) => (
                      <div key={msg.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="text-xs space-y-1">
                          <div className="font-semibold text-[#0F2544]">
                            {msg.subject} — {msg.name}
                          </div>
                          <div className="text-slate-500 tabular-nums">
                            {msg.email} {msg.phone ? `· ${msg.phone}` : ''}
                          </div>
                          <p className="text-slate-700 leading-relaxed">{msg.message}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={msg.status}
                            onChange={(e) =>
                              updateContactMessageStatus(
                                msg.id,
                                e.target.value as 'Unread' | 'Read' | 'Replied',
                              )
                            }
                            className="px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                          >
                            <option value="Unread">Unread</option>
                            <option value="Read">Read</option>
                            <option value="Replied">Replied</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteContactMessage(msg.id)}
                            className="text-xs text-red-700 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CONTACT INFO */}
          {tab === 'contact' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium text-[#0F2544] mb-6">
                Manage Contact Information
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateContact(contactDraft);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2544] mb-1">Office Phone</label>
                    <input
                      type="text"
                      value={contactDraft.phone}
                      onChange={(e) => setContactDraft({ ...contactDraft, phone: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2544] mb-1">Admission Mobile</label>
                    <input
                      type="text"
                      value={contactDraft.admissionPhone}
                      onChange={(e) =>
                        setContactDraft({ ...contactDraft, admissionPhone: e.target.value })
                      }
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2544] mb-1">Official Email</label>
                    <input
                      type="email"
                      value={contactDraft.email}
                      onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2544] mb-1">Office Hours</label>
                    <input
                      type="text"
                      value={contactDraft.officeHours}
                      onChange={(e) =>
                        setContactDraft({ ...contactDraft, officeHours: e.target.value })
                      }
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2544] mb-1">Address Line 1</label>
                  <input
                    type="text"
                    value={contactDraft.addressLine1}
                    onChange={(e) =>
                      setContactDraft({ ...contactDraft, addressLine1: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2544] mb-1">Facebook URL</label>
                    <input
                      type="url"
                      value={contactDraft.socialLinks.facebook}
                      onChange={(e) =>
                        setContactDraft({
                          ...contactDraft,
                          socialLinks: { ...contactDraft.socialLinks, facebook: e.target.value },
                        })
                      }
                      placeholder="https://facebook.com/..."
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2544] mb-1">Instagram URL</label>
                    <input
                      type="url"
                      value={contactDraft.socialLinks.instagram}
                      onChange={(e) =>
                        setContactDraft({
                          ...contactDraft,
                          socialLinks: { ...contactDraft.socialLinks, instagram: e.target.value },
                        })
                      }
                      placeholder="https://instagram.com/..."
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-md"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-sm font-semibold cursor-pointer"
                >
                  Save Contact Information
                </button>
              </form>
            </div>
          )}

          {/* FIREBASE SETUP GUIDE */}
          {tab === 'firebase' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                Connecting Firebase Later (Auth, Firestore &amp; Storage)
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                This application uses a clean repository adapter in{' '}
                <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                  src/services/dataService.ts
                </code>
                . When you are ready to move from browser demo storage to live cloud persistence:
              </p>
              <ol className="list-decimal pl-5 space-y-3 text-sm text-slate-700 leading-relaxed">
                <li>
                  Create a Firebase project in the Firebase Console and enable{' '}
                  <strong>Authentication</strong> (Google or Email/Password),{' '}
                  <strong>Cloud Firestore</strong>, and <strong>Firebase Storage</strong>.
                </li>
                <li>
                  Install the Firebase SDK: <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">npm install firebase</code>.
                </li>
                <li>
                  Add your client configuration environment variables (<code className="font-mono text-xs">VITE_FIREBASE_API_KEY</code>,{' '}
                  <code className="font-mono text-xs">VITE_FIREBASE_PROJECT_ID</code>, etc.) in a{' '}
                  <code className="font-mono text-xs">.env.local</code> file.
                </li>
                <li>
                  Replace the <code className="font-mono text-xs">localStorage</code> helpers in{' '}
                  <code className="font-mono text-xs">src/services/dataService.ts</code> with Firestore
                  collection calls for <code className="font-mono text-xs">courses</code>,{' '}
                  <code className="font-mono text-xs">departments</code>,{' '}
                  <code className="font-mono text-xs">faculty</code>,{' '}
                  <code className="font-mono text-xs">notices</code>,{' '}
                  <code className="font-mono text-xs">newsEvents</code>,{' '}
                  <code className="font-mono text-xs">gallery</code>,{' '}
                  <code className="font-mono text-xs">enquiries</code>, and{' '}
                  <code className="font-mono text-xs">contactMessages</code>.
                </li>
                <li>
                  Configure Firestore security rules allowing public read for catalog collections,
                  public create for <code className="font-mono text-xs">enquiries</code> and{' '}
                  <code className="font-mono text-xs">contactMessages</code>, and admin-only writes
                  everywhere else.
                </li>
              </ol>
            </div>
          )}
        </main>
      </div>

      {/* Reset Confirmation Modal */}
      {confirmReset && (
        <ModalShell title="Reset Demo Content?" onClose={() => setConfirmReset(false)}>
          <p className="text-sm text-slate-600 leading-relaxed">
            This clears all local edits, added records, and demo enquiries, restoring the verified
            SVKP Institute starting content.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-md border border-slate-300 text-xs font-medium text-[#0F2544] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                resetAllData();
                setConfirmReset(false);
              }}
              className="px-4 py-2 rounded-md bg-red-700 hover:bg-red-800 text-white text-xs font-semibold cursor-pointer"
            >
              Reset All Data
            </button>
          </div>
        </ModalShell>
      )}

      {/* Course Edit Modal */}
      {editingCourse && (
        <ModalShell title="Save Course" onClose={() => setEditingCourse(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingCourse.name.trim()) return;
              upsertCourse({
                ...editingCourse,
                slug: editingCourse.slug || editingCourse.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              });
              setEditingCourse(null);
            }}
            className="space-y-3"
          >
            <Field label="Course Name" value={editingCourse.name} onChange={(v) => setEditingCourse({ ...editingCourse, name: v })} required />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Duration" value={editingCourse.duration} onChange={(v) => setEditingCourse({ ...editingCourse, duration: v })} />
              <Field label="Intake" value={editingCourse.intake} onChange={(v) => setEditingCourse({ ...editingCourse, intake: v })} />
            </div>
            <Field label="Department Name" value={editingCourse.departmentName} onChange={(v) => setEditingCourse({ ...editingCourse, departmentName: v })} />
            <Field label="Eligibility" value={editingCourse.eligibility} onChange={(v) => setEditingCourse({ ...editingCourse, eligibility: v })} />
            <TextAreaField label="Summary" value={editingCourse.summary} onChange={(v) => setEditingCourse({ ...editingCourse, summary: v })} />
            <TextAreaField label="Full Details" value={editingCourse.details} onChange={(v) => setEditingCourse({ ...editingCourse, details: v })} />
            <ModalActions onCancel={() => setEditingCourse(null)} />
          </form>
        </ModalShell>
      )}

      {/* Department Edit Modal */}
      {editingDept && (
        <ModalShell title="Save Department" onClose={() => setEditingDept(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingDept.name.trim()) return;
              upsertDepartment(editingDept);
              setEditingDept(null);
            }}
            className="space-y-3"
          >
            <Field label="Department Name" value={editingDept.name} onChange={(v) => setEditingDept({ ...editingDept, name: v })} required />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Short Name" value={editingDept.shortName} onChange={(v) => setEditingDept({ ...editingDept, shortName: v })} />
              <Field label="Code" value={editingDept.code} onChange={(v) => setEditingDept({ ...editingDept, code: v })} />
            </div>
            <Field label="Intake" value={editingDept.intake} onChange={(v) => setEditingDept({ ...editingDept, intake: v })} />
            <Field label="HOD Name" value={editingDept.hodName} onChange={(v) => setEditingDept({ ...editingDept, hodName: v, hodIsPlaceholder: false })} />
            <Field label="HOD Qualification" value={editingDept.hodQualification} onChange={(v) => setEditingDept({ ...editingDept, hodQualification: v })} />
            <TextAreaField label="Introduction" value={editingDept.introduction} onChange={(v) => setEditingDept({ ...editingDept, introduction: v })} />
            <ModalActions onCancel={() => setEditingDept(null)} />
          </form>
        </ModalShell>
      )}

      {/* Faculty Edit Modal */}
      {editingFaculty && (
        <ModalShell title="Save Faculty Member" onClose={() => setEditingFaculty(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingFaculty.name.trim()) return;
              upsertFaculty({ ...editingFaculty, isPlaceholder: false });
              setEditingFaculty(null);
            }}
            className="space-y-3"
          >
            <Field label="Full Name" value={editingFaculty.name} onChange={(v) => setEditingFaculty({ ...editingFaculty, name: v })} required />
            <Field label="Designation" value={editingFaculty.designation} onChange={(v) => setEditingFaculty({ ...editingFaculty, designation: v })} />
            <Field label="Department Name" value={editingFaculty.departmentName} onChange={(v) => setEditingFaculty({ ...editingFaculty, departmentName: v })} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Qualification" value={editingFaculty.qualification} onChange={(v) => setEditingFaculty({ ...editingFaculty, qualification: v })} />
              <Field label="Experience" value={editingFaculty.experience} onChange={(v) => setEditingFaculty({ ...editingFaculty, experience: v })} />
            </div>
            <Field label="Photo URL (Optional)" value={editingFaculty.imageUrl} onChange={(v) => setEditingFaculty({ ...editingFaculty, imageUrl: v })} />
            <ModalActions onCancel={() => setEditingFaculty(null)} />
          </form>
        </ModalShell>
      )}

      {/* Notice Edit Modal */}
      {editingNotice && (
        <ModalShell title="Save Notice" onClose={() => setEditingNotice(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingNotice.title.trim()) return;
              upsertNotice({ ...editingNotice, isPlaceholder: false });
              setEditingNotice(null);
            }}
            className="space-y-3"
          >
            <Field label="Notice Title" value={editingNotice.title} onChange={(v) => setEditingNotice({ ...editingNotice, title: v })} required />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Date" type="date" value={editingNotice.date} onChange={(v) => setEditingNotice({ ...editingNotice, date: v })} />
              <div>
                <label className="block text-xs font-semibold text-[#0F2544] mb-1">Category</label>
                <select
                  value={editingNotice.category}
                  onChange={(e) => setEditingNotice({ ...editingNotice, category: e.target.value as Notice['category'] })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                >
                  <option value="Notice">Notice</option>
                  <option value="Academic">Academic</option>
                  <option value="Examination">Examination</option>
                  <option value="Admission">Admission</option>
                  <option value="Circular">Circular</option>
                </select>
              </div>
            </div>
            <TextAreaField label="Description" value={editingNotice.description} onChange={(v) => setEditingNotice({ ...editingNotice, description: v })} />
            <Field label="Attachment URL (Optional)" value={editingNotice.attachmentUrl} onChange={(v) => setEditingNotice({ ...editingNotice, attachmentUrl: v })} />
            <ModalActions onCancel={() => setEditingNotice(null)} />
          </form>
        </ModalShell>
      )}

      {/* Event Edit Modal */}
      {editingEvent && (
        <ModalShell title="Save News / Event" onClose={() => setEditingEvent(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingEvent.title.trim()) return;
              upsertNewsEvent({ ...editingEvent, isPlaceholder: false });
              setEditingEvent(null);
            }}
            className="space-y-3"
          >
            <Field label="Event Title" value={editingEvent.title} onChange={(v) => setEditingEvent({ ...editingEvent, title: v })} required />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Date" type="date" value={editingEvent.date} onChange={(v) => setEditingEvent({ ...editingEvent, date: v })} />
              <div>
                <label className="block text-xs font-semibold text-[#0F2544] mb-1">Category</label>
                <select
                  value={editingEvent.category}
                  onChange={(e) => setEditingEvent({ ...editingEvent, category: e.target.value as NewsCategory })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                >
                  {['Latest News', 'College Events', 'Technical Activities', 'Workshops', 'Seminars', 'Cultural Activities', 'Sports Events', 'Announcements'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <Field label="Location" value={editingEvent.location} onChange={(v) => setEditingEvent({ ...editingEvent, location: v })} />
            <Field label="Image URL" value={editingEvent.imageUrl} onChange={(v) => setEditingEvent({ ...editingEvent, imageUrl: v })} />
            <TextAreaField label="Summary" value={editingEvent.summary} onChange={(v) => setEditingEvent({ ...editingEvent, summary: v })} />
            <TextAreaField label="Full Description" value={editingEvent.description} onChange={(v) => setEditingEvent({ ...editingEvent, description: v })} />
            <ModalActions onCancel={() => setEditingEvent(null)} />
          </form>
        </ModalShell>
      )}

      {/* Gallery Edit Modal */}
      {editingGallery && (
        <ModalShell title="Save Gallery Image" onClose={() => setEditingGallery(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingGallery.title.trim()) return;
              upsertGalleryItem(editingGallery);
              setEditingGallery(null);
            }}
            className="space-y-3"
          >
            <Field label="Title" value={editingGallery.title} onChange={(v) => setEditingGallery({ ...editingGallery, title: v })} required />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0F2544] mb-1">Category</label>
                <select
                  value={editingGallery.category}
                  onChange={(e) => setEditingGallery({ ...editingGallery, category: e.target.value as GalleryCategory })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                >
                  {['Campus', 'Laboratories', 'Events', 'Workshops', 'Sports', 'Cultural Activities', 'Student Activities'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <Field label="Year / Date" value={editingGallery.date} onChange={(v) => setEditingGallery({ ...editingGallery, date: v })} />
            </div>
            <Field label="Image URL" value={editingGallery.imageUrl} onChange={(v) => setEditingGallery({ ...editingGallery, imageUrl: v })} />
            <TextAreaField label="Caption" value={editingGallery.caption} onChange={(v) => setEditingGallery({ ...editingGallery, caption: v })} />
            <ModalActions onCancel={() => setEditingGallery(null)} />
          </form>
        </ModalShell>
      )}
    </div>
  );
};

const ModalShell: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({
  title,
  onClose,
  children,
}) => (
  <div
    className="fixed inset-0 z-50 bg-[#081426]/75 flex items-center justify-center p-4"
    onClick={onClose}
    role="dialog"
    aria-modal="true"
  >
    <div
      className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 mb-5">
        <h3 className="font-display text-xl font-medium text-[#0F2544]">{title}</h3>
        <button type="button" onClick={onClose} aria-label="Close modal" className="text-slate-500 hover:text-[#0F2544] cursor-pointer">
          <X className="w-5 h-5" />
        </button>
      </div>
      {children}
    </div>
  </div>
);

const Field: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  required?: boolean;
}> = ({ label, value, onChange, type = 'text', required }) => (
  <div>
    <label className="block text-xs font-semibold text-[#0F2544] mb-1">{label}</label>
    <input
      type={type}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
    />
  </div>
);

const TextAreaField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
}> = ({ label, value, onChange }) => (
  <div>
    <label className="block text-xs font-semibold text-[#0F2544] mb-1">{label}</label>
    <textarea
      rows={3}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none resize-none"
    />
  </div>
);

const ModalActions: React.FC<{ onCancel: () => void }> = ({ onCancel }) => (
  <div className="pt-3 flex justify-end gap-3">
    <button
      type="button"
      onClick={onCancel}
      className="px-4 py-2 rounded-md border border-slate-300 text-xs font-medium text-[#0F2544] cursor-pointer"
    >
      Cancel
    </button>
    <button
      type="submit"
      className="px-5 py-2 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-xs font-semibold cursor-pointer"
    >
      Save Changes
    </button>
  </div>
);
