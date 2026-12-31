import React from 'react';
import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { SvkpCrest } from './SvkpCrest';

export const Footer: React.FC = () => {
  const { data, navigate } = useInstitute();
  const { contact, departments } = data;
  const year = new Date().getFullYear();

  const socialItems = [
    { label: 'Facebook', url: contact.socialLinks.facebook },
    { label: 'Instagram', url: contact.socialLinks.instagram },
    { label: 'LinkedIn', url: contact.socialLinks.linkedin },
    { label: 'YouTube', url: contact.socialLinks.youtube },
  ].filter((s) => s.url.trim().length > 0);

  return (
    <footer className="bg-[#0B1B33] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <SvkpCrest variant="light" className="w-10 h-10 shrink-0" />
              <div>
                <div className="font-display text-lg font-semibold text-white leading-tight">
                  {contact.instituteShortName}
                </div>
                <div className="font-mono text-[11px] text-[#E6CFA0] mt-0.5">
                  GTU Code {contact.gtuCode} · Est. {contact.establishedYear}
                </div>
              </div>
            </button>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              {contact.instituteFullName} is an AICTE-approved, GTU-affiliated diploma engineering
              institution situated at {contact.campusName}, Kadi, Mehsana, Gujarat.
            </p>
            {socialItems.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-4 text-xs">
                {socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-300 hover:text-[#E6CFA0] transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-xs text-slate-400">
                Social profile links can be added in Admin Dashboard → Contact Information.
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold text-[#E6CFA0] tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', page: 'home' as const },
                { label: 'About Us', page: 'about' as const },
                { label: 'Courses Offered', page: 'courses' as const },
                { label: 'Faculty Directory', page: 'faculty' as const },
                { label: 'Facilities', page: 'facilities' as const },
                { label: 'Photo Gallery', page: 'gallery' as const },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate(link.page)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold text-[#E6CFA0] tracking-wide mb-4">
              Important Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('admission')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Admission Enquiry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('student-corner')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Student Corner
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('news-events')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  News & Events
                </button>
              </li>
              <li>
                <a
                  href="https://www.gtu.ac.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  GTU Portal <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://gujdiploma.admissions.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  ACPDC Gujarat <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('admin')}
                  className="text-[#E6CFA0] hover:underline transition-colors cursor-pointer"
                >
                  Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold text-[#E6CFA0] tracking-wide mb-4">
              Departments
            </h3>
            <ul className="space-y-2.5 text-sm">
              {departments.map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => navigate('departments', dept.slug)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {dept.shortName} Engg.
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold text-[#E6CFA0] tracking-wide mb-4">
              Contact Campus
            </h3>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E6CFA0] shrink-0 mt-0.5" />
                <span>
                  {contact.addressLine1}, {contact.addressLine2}, {contact.cityDistrictState} –{' '}
                  {contact.pincode}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E6CFA0] shrink-0 mt-0.5" />
                <span className="tabular-nums">
                  {contact.phone}
                  {contact.admissionPhone ? ` / ${contact.admissionPhone}` : ''}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E6CFA0] shrink-0 mt-0.5" />
                <a href={`mailto:${contact.email}`} className="hover:text-white break-all">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Globe className="w-3.5 h-3.5 text-[#E6CFA0] shrink-0 mt-0.5" />
                <a
                  href={contact.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  www.svkpinstitute.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {contact.instituteFullName}. All rights reserved.
          </p>
          <p className="text-slate-400">
            {contact.approval} · {contact.affiliation}
          </p>
        </div>
      </div>
    </footer>
  );
};
