import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, ShieldCheck, X } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import type { RouteKey } from '../types/institute';
import { SvkpCrest } from './SvkpCrest';

interface NavDropdownItem {
  label: string;
  description: string;
  page: RouteKey;
  param?: string;
}

interface NavGroup {
  id: string;
  label: string;
  page?: RouteKey;
  items?: NavDropdownItem[];
}

export const Header: React.FC = () => {
  const { route, navigate, data } = useInstitute();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('academics');
  const navRef = useRef<HTMLDivElement>(null);

  const navGroups: NavGroup[] = [
    { id: 'home', label: 'Home', page: 'home' },
    {
      id: 'about',
      label: 'About Us',
      items: [
        { label: 'Institute Overview', description: 'Introduction, GTU code & heritage', page: 'about', param: 'overview' },
        { label: 'History & Management', description: 'Est. 2013 at Meghna Campus, Kadi', page: 'about', param: 'history' },
        { label: 'Vision & Mission', description: 'Core objectives and values', page: 'about', param: 'vision' },
        { label: "Principal's Message", description: 'Leadership note from the desk', page: 'about', param: 'principal' },
        { label: 'Achievements', description: 'Milestones and institutional records', page: 'about', param: 'achievements' },
      ],
    },
    {
      id: 'academics',
      label: 'Academics',
      items: [
        { label: 'Courses Offered', description: '5 AICTE-approved diploma programs', page: 'courses' },
        { label: 'Departments', description: 'Auto, Civil, Computer, Electrical, Mechanical', page: 'departments' },
        { label: 'Faculty Directory', description: 'Meet our leadership and faculty', page: 'faculty' },
        { label: 'Student Corner', description: 'Notices, calendar, GTU results & links', page: 'student-corner' },
      ],
    },
    {
      id: 'campus',
      label: 'Campus Life',
      items: [
        { label: 'Facilities & Hostels', description: 'Labs, library, hostels & seminar hall', page: 'facilities' },
        { label: 'Photo Gallery', description: 'Campus, workshops and student life', page: 'gallery' },
        { label: 'News & Events', description: 'Announcements, workshops and seminars', page: 'news-events' },
      ],
    },
    { id: 'admission', label: 'Admission', page: 'admission' },
    { id: 'contact', label: 'Contact', page: 'contact' },
  ];

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const handleNav = (page: RouteKey, param?: string) => {
    navigate(page, param);
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const isActive = (group: NavGroup) => {
    if (group.page && route.page === group.page) return true;
    if (group.items) {
      return group.items.some((item) => item.page === route.page || (route.page === 'course-detail' && item.page === 'courses'));
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Institutional Brand */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer focus-visible:rounded-md"
        >
          <SvkpCrest className="w-8 h-8 lg:w-9 lg:h-9 shrink-0" />
          <span className="font-display text-lg lg:text-xl font-semibold tracking-tight text-[#0F2544] whitespace-nowrap shrink-0">
            {data.contact.instituteShortName}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation with Accessible Dropdowns */}
        <nav ref={navRef} className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {navGroups.map((group) => {
            const active = isActive(group);
            if (!group.items) {
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleNav(group.page!)}
                  className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#0F2544] border-[#9E6E1B]'
                      : 'text-slate-600 border-transparent hover:text-[#0F2544] hover:border-slate-300'
                  }`}
                >
                  {group.label}
                </button>
              );
            }

            const isOpen = openDropdown === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  className={`flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    active || isOpen
                      ? 'text-[#0F2544] border-[#9E6E1B]'
                      : 'text-slate-600 border-transparent hover:text-[#0F2544] hover:border-slate-300'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="bg-white border border-slate-200 rounded-lg shadow-lg py-2">
                      {group.items.map((item) => (
                        <button
                          key={`${item.page}-${item.label}`}
                          type="button"
                          role="menuitem"
                          onClick={() => handleNav(item.page, item.param)}
                          className="w-full text-left px-4 py-2.5 hover:bg-[#F3F6FA] transition-colors cursor-pointer"
                        >
                          <div className="text-sm font-medium text-[#0F2544]">{item.label}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{item.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Admin Portal Icon */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('admin')}
            aria-label="Open Admin Dashboard"
            title="Admin Dashboard"
            className={`hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-md border transition-colors cursor-pointer shrink-0 ${
              route.page === 'admin'
                ? 'bg-[#0F2544] text-white border-[#0F2544]'
                : 'bg-white text-slate-600 border-slate-200 hover:border-[#0F2544] hover:text-[#0F2544]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => handleNav('admission', 'enquiry')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#0F2544] text-white text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#17345E] transition-colors cursor-pointer"
          >
            Admission Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-200 text-[#0F2544] hover:bg-slate-50 cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation exposing every requested section */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto shadow-xl">
          <div className="px-5 py-4 space-y-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="w-full text-left py-2.5 text-sm font-medium text-[#0F2544] border-b border-slate-100"
            >
              Home
            </button>

            {navGroups
              .filter((g) => g.items)
              .map((group) => {
                const expanded = mobileExpanded === group.id;
                return (
                  <div key={group.id} className="border-b border-slate-100">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : group.id)}
                      className="w-full flex items-center justify-between py-2.5 text-sm font-medium text-[#0F2544]"
                    >
                      <span>{group.label}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                    {expanded && (
                      <div className="pb-2 pl-3 space-y-1">
                        {group.items!.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => handleNav(item.page, item.param)}
                            className="w-full text-left py-2 text-sm text-slate-600 hover:text-[#0F2544]"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

            <button
              type="button"
              onClick={() => handleNav('admission')}
              className="w-full text-left py-2.5 text-sm font-medium text-[#0F2544] border-b border-slate-100"
            >
              Admission
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full text-left py-2.5 text-sm font-medium text-[#0F2544] border-b border-slate-100"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="w-full text-left py-2.5 text-sm font-medium text-[#9E6E1B] border-b border-slate-100 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Dashboard
            </button>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleNav('admission', 'enquiry')}
                className="w-full py-2.5 rounded-md bg-[#0F2544] text-white text-sm font-medium"
              >
                Admission Enquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
