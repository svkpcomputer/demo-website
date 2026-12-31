import React, { useMemo } from 'react';
import { ArrowRight, Mail, UserRound, Wrench } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const DepartmentsPage: React.FC = () => {
  const { data, route, navigate, setPreselectedCourseId } = useInstitute();

  const activeDept = useMemo(() => {
    if (!route.param) return data.departments[0];
    return (
      data.departments.find((d) => d.slug === route.param || d.id === route.param) ||
      data.departments[0]
    );
  }, [data.departments, route.param]);

  const deptFaculty = useMemo(
    () => data.faculty.filter((f) => f.departmentId === activeDept?.id),
    [data.faculty, activeDept],
  );

  const deptCourse = useMemo(
    () => data.courses.find((c) => c.departmentId === activeDept?.id),
    [data.courses, activeDept],
  );

  if (!activeDept) return null;

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker={`Academic Departments · GTU Code ${data.contact.gtuCode}`}
        title={activeDept.name}
        subtitle={activeDept.introduction}
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Departments' },
          { label: activeDept.shortName },
        ]}
      />

      {/* Department Selector Tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-16 lg:top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex items-center gap-2 overflow-x-auto">
          {data.departments.map((dept) => {
            const active = dept.id === activeDept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => navigate('departments', dept.slug)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F2544] text-white'
                    : 'text-slate-600 hover:text-[#0F2544] hover:bg-slate-100'
                }`}
              >
                {dept.shortName} Engineering
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-16">
        {/* Intro & HOD Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
              <SafeImage
                src={activeDept.imageUrl}
                alt={`${activeDept.name} Department at SVKP Institute`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex-1">
              <p className="font-mono text-xs text-[#9E6E1B] mb-2">Department Profile</p>
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                {activeDept.name}
              </h2>
              <p className="mt-2 font-mono text-xs text-slate-500 tabular-nums">
                Code: {activeDept.code} · Intake: {activeDept.intake}
              </p>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                {activeDept.introduction}
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E6ECF5] text-[#0F2544] flex items-center justify-center shrink-0">
                    <UserRound className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{activeDept.hodDesignation}</div>
                    <div className="text-sm font-semibold text-[#0F2544]">{activeDept.hodName}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{activeDept.hodQualification}</div>
                    {activeDept.hodEmail && (
                      <a
                        href={`mailto:${activeDept.hodEmail}`}
                        className="mt-1 inline-flex items-center gap-1 text-xs text-[#9E6E1B] hover:underline"
                      >
                        <Mail className="w-3 h-3" /> {activeDept.hodEmail}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {deptCourse && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('course-detail', deptCourse.slug)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-medium hover:bg-[#17345E] cursor-pointer"
                  >
                    Course Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreselectedCourseId(deptCourse.id);
                      navigate('admission', 'enquiry');
                    }}
                    className="px-4 py-2 rounded-md border border-slate-300 text-[#0F2544] text-xs font-medium hover:border-[#0F2544] cursor-pointer"
                  >
                    Admission Enquiry
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Laboratories */}
        <section>
          <p className="font-mono text-xs text-[#9E6E1B] mb-2">Practical Facilities</p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#0F2544] mb-6">
            Department Laboratories &amp; Workshops
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeDept.laboratories.map((lab) => (
              <div key={lab.name} className="bg-white border border-slate-200 rounded-xl p-6">
                <Wrench className="w-5 h-5 text-[#9E6E1B] mb-3" strokeWidth={1.6} />
                <h3 className="font-display text-lg font-medium text-[#0F2544]">{lab.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{lab.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Activities & Student Projects */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <p className="font-mono text-xs text-[#9E6E1B] mb-2">Co-Curricular</p>
            <h3 className="font-display text-2xl font-medium text-[#0F2544] mb-4">
              Department Activities
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed list-disc pl-5">
              {activeDept.activities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <p className="font-mono text-xs text-[#9E6E1B] mb-2">Capstone Work</p>
            <h3 className="font-display text-2xl font-medium text-[#0F2544] mb-4">
              Student Projects
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed list-disc pl-5">
              {activeDept.studentProjects.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Faculty Members for This Department */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs text-[#9E6E1B] mb-1">Academic Team</p>
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                Faculty Members
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('faculty')}
              className="text-xs font-semibold text-[#0F2544] hover:text-[#9E6E1B] cursor-pointer"
            >
              View Full Faculty Directory
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {deptFaculty.map((member) => (
              <div key={member.id} className="bg-white border border-slate-200 rounded-xl p-6 flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  <SafeImage
                    src={member.imageUrl}
                    alt={member.name}
                    fallbackLabel={member.name.slice(0, 2).toUpperCase()}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#0F2544]">{member.name}</h3>
                  <p className="text-xs text-[#9E6E1B] mt-0.5">{member.designation}</p>
                  <p className="text-xs text-slate-500 mt-1">{member.qualification}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Department Gallery */}
        <section>
          <h2 className="font-display text-2xl font-medium text-[#0F2544] mb-6">
            Department Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {activeDept.galleryImages.map((img, i) => (
              <div key={`${img}-${i}`} className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                <SafeImage src={img} alt={`${activeDept.name} Gallery ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
