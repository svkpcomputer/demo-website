import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, GraduationCap, Users } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const CoursesPage: React.FC = () => {
  const { data, navigate, setPreselectedCourseId } = useInstitute();
  const [selectedDept, setSelectedDept] = useState<string>('all');

  const filtered = useMemo(() => {
    if (selectedDept === 'all') return data.courses;
    return data.courses.filter((c) => c.departmentId === selectedDept);
  }, [data.courses, selectedDept]);

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker={`Academics · GTU Code ${data.contact.gtuCode}`}
        title="Courses Offered"
        subtitle="Explore our AICTE-approved, 3-year After-10th Diploma Engineering programs affiliated with Gujarat Technological University."
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Academics' },
          { label: 'Courses' },
        ]}
        action={
          <button
            type="button"
            onClick={() => navigate('admission', 'enquiry')}
            className="px-5 py-2.5 rounded-md bg-[#B9872A] hover:bg-[#9E6E1B] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Apply for Admission
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        {/* Interactive Department Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-slate-200 mb-10">
          <button
            type="button"
            onClick={() => setSelectedDept('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              selectedDept === 'all'
                ? 'bg-[#0F2544] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2544]'
            }`}
          >
            All Programs ({data.courses.length})
          </button>
          {data.departments.map((dept) => (
            <button
              key={dept.id}
              type="button"
              onClick={() => setSelectedDept(dept.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedDept === dept.id
                  ? 'bg-[#0F2544] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F2544]'
              }`}
            >
              {dept.shortName}
            </button>
          ))}
        </div>

        {/* Courses List */}
        <div className="space-y-8">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-[#0F2544]/40 transition-colors"
            >
              <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-slate-200">
                <SafeImage
                  src={course.imageUrl}
                  alt={course.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#9E6E1B]">
                    {course.gtuCode} · {course.degreeType}
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#0F2544]">
                    {course.name}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {course.details}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-100 text-sm">
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-slate-500">Duration</div>
                        <div className="font-medium text-[#0F2544] tabular-nums">{course.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Users className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-slate-500">Approved Intake*</div>
                        <div className="font-medium text-[#0F2544] tabular-nums">{course.intake}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-slate-500">Department</div>
                        <div className="font-medium text-[#0F2544]">{course.departmentName}</div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-600">
                    <strong className="text-[#0F2544]">Eligibility:</strong> {course.eligibility}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('course-detail', course.slug)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    View Full Course Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreselectedCourseId(course.id);
                      navigate('admission', 'enquiry');
                    }}
                    className="px-5 py-2.5 rounded-md border border-slate-300 hover:border-[#0F2544] text-[#0F2544] text-sm font-medium transition-colors cursor-pointer"
                  >
                    Enquire for This Branch
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-500">
          *Intake capacities reflect publicly listed GTU / SVKP Institute records and remain subject
          to annual AICTE &amp; ACPDC Gujarat approval. Administrators can update intake counts via
          the Admin Dashboard.
        </p>
      </div>
    </div>
  );
};
