import React, { useMemo, useState } from 'react';
import { Mail, Search, UserRound } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const FacultyPage: React.FC = () => {
  const { data } = useInstitute();
  const [selectedDept, setSelectedDept] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.faculty.filter((member) => {
      const deptMatch = selectedDept === 'all' || member.departmentId === selectedDept;
      const textMatch =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.designation.toLowerCase().includes(q) ||
        member.departmentName.toLowerCase().includes(q) ||
        member.qualification.toLowerCase().includes(q);
      return deptMatch && textMatch;
    });
  }, [data.faculty, selectedDept, query]);

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker="Academic Leadership & Staff"
        title="Faculty Directory"
        subtitle="Meet the leadership and department heads at SVKP Institute. Placeholder entries can be updated with verified staff details and photographs through the Admin Dashboard."
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Academics' },
          { label: 'Faculty' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200 mb-10">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedDept('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                selectedDept === 'all'
                  ? 'bg-[#0F2544] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2544]'
              }`}
            >
              All ({data.faculty.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedDept('admin')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                selectedDept === 'admin'
                  ? 'bg-[#0F2544] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2544]'
              }`}
            >
              Administration
            </button>
            {data.departments.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => setSelectedDept(dept.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                  selectedDept === dept.id
                    ? 'bg-[#0F2544] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2544]'
                }`}
              >
                {dept.shortName}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, role, branch..."
              aria-label="Search faculty directory"
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-md focus:border-[#0F2544] outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <UserRound className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-[#0F2544]">No matching faculty records found.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedDept('all');
                setQuery('');
              }}
              className="mt-4 text-xs font-semibold text-[#9E6E1B] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-100">
                  <SafeImage
                    src={member.imageUrl}
                    alt={member.name}
                    fallbackLabel={member.isPlaceholder ? 'Photo Placeholder — Upload via Admin' : member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="font-mono text-[11px] text-slate-500">
                    {member.departmentName}
                    {member.isPlaceholder && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#9E6E1B]">Editable Placeholder</span>
                      </>
                    )}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-medium text-[#0F2544]">
                    {member.name}
                  </h2>
                  <p className="text-sm font-medium text-[#9E6E1B] mt-0.5">{member.designation}</p>

                  <dl className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600 flex-1">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Qualification</dt>
                      <dd className="font-medium text-right text-[#0F2544]">{member.qualification}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Experience</dt>
                      <dd className="font-medium text-right text-[#0F2544] tabular-nums">
                        {member.experience || '—'}
                      </dd>
                    </div>
                  </dl>

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs text-[#0F2544] hover:text-[#9E6E1B]"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {member.email}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
