import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const CourseDetailPage: React.FC = () => {
  const { data, route, navigate, setPreselectedCourseId } = useInstitute();
  const course =
    data.courses.find((c) => c.slug === route.param || c.id === route.param) || data.courses[0];
  const dept = data.departments.find((d) => d.id === course?.departmentId);

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-[#0F2544]">Course not found</h1>
        <button
          type="button"
          onClick={() => navigate('courses')}
          className="mt-6 px-5 py-2.5 rounded-md bg-[#0F2544] text-white text-sm font-medium cursor-pointer"
        >
          Back to Courses
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker={`${course.gtuCode} · ${course.degreeType}`}
        title={course.name}
        subtitle={course.summary}
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Courses', page: 'courses' },
          { label: course.departmentName },
        ]}
        action={
          <button
            type="button"
            onClick={() => {
              setPreselectedCourseId(course.id);
              navigate('admission', 'enquiry');
            }}
            className="px-6 py-2.5 rounded-md bg-[#B9872A] hover:bg-[#9E6E1B] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Apply Now
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <button
          type="button"
          onClick={() => navigate('courses')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F2544] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Courses
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
              <SafeImage
                src={course.imageUrl}
                alt={course.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">Program Overview</h2>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">{course.details}</p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium text-[#0F2544] mb-4">
                Curriculum Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.curriculumHighlights.map((item) => (
                  <div
                    key={item}
                    className="bg-white border border-slate-200 rounded-lg p-4 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {dept && (
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                    Associated Laboratories
                  </h2>
                  <button
                    type="button"
                    onClick={() => navigate('departments', dept.slug)}
                    className="text-xs font-semibold text-[#0F2544] hover:text-[#9E6E1B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    Visit Department Page <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                  {dept.laboratories.map((lab) => (
                    <div key={lab.name} className="p-5">
                      <h3 className="text-base font-semibold text-[#0F2544]">{lab.name}</h3>
                      <p className="mt-1 text-sm text-slate-600">{lab.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="font-display text-2xl font-medium text-[#0F2544] mb-4">
                Career &amp; Progression Areas
              </h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {course.careerAreas.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Specification Panel */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sticky top-24">
              <h3 className="font-display text-xl font-medium text-[#0F2544] pb-4 border-b border-slate-200">
                Program Facts
              </h3>
              <dl className="divide-y divide-slate-100 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="font-medium text-[#0F2544] tabular-nums">{course.duration}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Approved Intake</dt>
                  <dd className="font-medium text-[#0F2544] tabular-nums">{course.intake}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Department</dt>
                  <dd className="font-medium text-[#0F2544] text-right">{course.departmentName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Affiliation</dt>
                  <dd className="font-medium text-[#0F2544] text-right">GTU (Code {data.contact.gtuCode})</dd>
                </div>
              </dl>

              <div className="mt-5 pt-5 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-[#0F2544] mb-1.5">Eligibility</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{course.eligibility}</p>
              </div>

              <div className="mt-4">
                <h4 className="text-xs font-semibold text-[#0F2544] mb-1.5">Admission Note</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{course.admissionInfo}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPreselectedCourseId(course.id);
                  navigate('admission', 'enquiry');
                }}
                className="mt-6 w-full py-2.5 px-4 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Admission Enquiry
              </button>
              <a
                href="https://syllabus.gtu.ac.in/"
                target="_blank"
                rel="noreferrer"
                className="mt-3 block w-full py-2.5 px-4 rounded-md border border-slate-300 text-center text-xs font-medium text-[#0F2544] hover:border-[#0F2544] transition-colors"
              >
                Open Official GTU Syllabus
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
