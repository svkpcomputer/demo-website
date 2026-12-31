import React, { useState } from 'react';
import { Bell, ExternalLink, FileText } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';

const TABS = [
  'All Notices',
  'Academic Calendar',
  'Examination',
  'Results',
  'Time Table',
  'Study Materials',
  'Downloads',
  'Important Links',
] as const;

type StudentTab = (typeof TABS)[number];

export const StudentCornerPage: React.FC = () => {
  const { data } = useInstitute();
  const [activeTab, setActiveTab] = useState<StudentTab>('All Notices');

  const filteredResources =
    activeTab === 'All Notices'
      ? data.studentResources
      : data.studentResources.filter((r) => r.section === activeTab);

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker="Academic Resources & Circulars"
        title="Student Corner"
        subtitle="Central access to student notices, academic calendar, GTU examination updates, results, timetables, study materials, and official Gujarat technical education portals."
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Academics' },
          { label: 'Student Corner' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        {/* Interactive Tabs */}
        <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200 mb-10">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-[#0F2544] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2544]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Student Notices Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-5">
              <Bell className="w-4 h-4 text-[#9E6E1B]" />
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">Student Notices</h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {data.notices.map((notice) => (
                <article key={notice.id} className="p-5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 tabular-nums">
                    <span>{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.date}</span>
                    {notice.isPlaceholder && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#9E6E1B]">Editable</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#0F2544] leading-snug">
                    {notice.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {notice.description}
                  </p>
                  {notice.attachmentUrl && (
                    <a
                      href={notice.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2544] hover:text-[#9E6E1B]"
                    >
                      Open Attachment <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Resources, Downloads & Official Portals */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-5">
              <FileText className="w-4 h-4 text-[#9E6E1B]" />
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                {activeTab === 'All Notices' ? 'Portals, Downloads & Schedules' : activeTab}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filteredResources.map((res) => (
                <div
                  key={res.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-[11px] text-slate-500">
                      {res.section} ·{' '}
                      <span className={res.isPlaceholder ? 'text-[#9E6E1B]' : 'text-[#0F2544]'}>
                        {res.updatedAt}
                      </span>
                    </p>
                    <h3 className="mt-2 font-display text-lg font-medium text-[#0F2544] leading-snug">
                      {res.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {res.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    {res.url ? (
                      <a
                        href={res.url}
                        target={res.isExternal ? '_blank' : undefined}
                        rel={res.isExternal ? 'noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2544] hover:text-[#9E6E1B]"
                      >
                        Open Official Link <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">
                        Upload document link via Admin Dashboard
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
