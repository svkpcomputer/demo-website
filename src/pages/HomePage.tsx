import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  MapPin,
  Phone,
  Mail,
  X,
  ChevronRight,
  BookOpen,
  Compass,
  Award,
  Home,
} from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { SafeImage } from '../components/SafeImage';

export const HomePage: React.FC = () => {
  const { data, navigate, setPreselectedCourseId } = useInstitute();
  const { hero, contact, courses, departments, facilities, notices, newsEvents, gallery, testimonials } = data;
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; caption: string } | null>(null);

  const handleApplyCourse = (courseId?: string) => {
    if (courseId) setPreselectedCourseId(courseId);
    navigate('admission', 'enquiry');
  };

  return (
    <div className="bg-[#F8F9FB]">
      {/* Hero Section */}
      <section className="relative bg-[#0B1B33] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={hero.imageUrl}
            alt="SVKP Institute Meghna Campus, Kadi"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081426]/95 via-[#0B1B33]/80 to-[#0B1B33]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/90 via-transparent to-[#081426]/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 sm:py-24 lg:py-32">
          <div className="max-w-3xl animate-settle">
            <p className="font-mono text-xs sm:text-[13px] tracking-wide text-[#E6CFA0] mb-5">
              {hero.badgeText}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-white leading-[1.09]">
              {hero.headline}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {hero.welcomeText}
            </p>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-2xl">
              {hero.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleApplyCourse()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B9872A] hover:bg-[#9E6E1B] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {hero.primaryCtaLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('courses')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/35 bg-white/5 hover:bg-white/15 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {hero.secondaryCtaLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Optional Admin-Controlled Admission Notification Strip */}
        {hero.admissionBannerVisible && (
          <div className="relative bg-[#0F2544]/95 border-t border-white/15">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
              <p className="text-slate-100">
                <span className="font-mono text-[#E6CFA0] mr-2">Notice ·</span>
                {hero.admissionBannerText}
              </p>
              <button
                type="button"
                onClick={() => navigate('admission')}
                className="text-[#E6CFA0] hover:text-white font-medium whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
              >
                View Admission Process <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Institutional Fact Strip (Verified Facts Only) */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y-0 lg:divide-x divide-slate-200">
            <div className="lg:pr-6">
              <div className="font-mono text-2xl sm:text-3xl font-medium text-[#0F2544] tabular-nums">
                {contact.gtuCode}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">GTU Institute Code</div>
            </div>
            <div className="lg:px-6">
              <div className="font-mono text-2xl sm:text-3xl font-medium text-[#0F2544] tabular-nums">
                {courses.length}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">Diploma Engineering Branches</div>
            </div>
            <div className="lg:px-6">
              <div className="font-mono text-2xl sm:text-3xl font-medium text-[#0F2544] tabular-nums">
                250 / 300
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">Boys &amp; Girls Hostel Capacity</div>
            </div>
            <div className="lg:pl-6">
              <div className="font-mono text-2xl sm:text-3xl font-medium text-[#0F2544] tabular-nums">
                {contact.establishedYear}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 mt-1">Established at Meghna Campus</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Our Institute + Vision & Mission */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-mono text-xs text-[#9E6E1B] tracking-wide mb-3">
              About Our Institute
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0F2544] leading-[1.15]">
              Practical technical education rooted in Kadi, Gujarat
            </h2>
            <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Shree Vasudevbhai and Kantibhai Patel Institute of Engineering (SVKPIE) operates from
              Meghna Campus along Kadi-Kalyanpura Road, Nani Kadi. Approved by AICTE and affiliated
              with Gujarat Technological University (GTU Code 971), the institute serves students
              from both rural and urban communities across Mehsana, Gandhinagar, and Ahmedabad.
            </p>
            <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              With five core diploma engineering departments, dedicated laboratories, a central
              library, and separate on-campus hostels, the institute prepares students for
              industrial careers and higher engineering studies.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-200">
              <div>
                <h3 className="font-display text-lg font-medium text-[#0F2544]">Our Vision</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  To emerge as a prominent center for technical education, innovation, and
                  practical engineering excellence serving society.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-medium text-[#0F2544]">Our Mission</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  To build technical knowledge, applied workshop skills, and professional attitudes
                  that shape competent engineers, technocrats, and entrepreneurs.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2544] hover:text-[#9E6E1B] transition-colors cursor-pointer"
              >
                Read Institute Profile &amp; Principal&apos;s Message
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
              <SafeImage
                src={facilities[1]?.imageUrl || hero.imageUrl}
                alt="SVKP Institute Central Library and Academic Environment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Offered */}
      <section className="bg-white border-y border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs text-[#9E6E1B] tracking-wide mb-2">
                Academic Programs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0F2544]">
                Diploma Courses Offered
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl">
                Three-year After-10th Polytechnic Diploma Engineering programs affiliated with
                Gujarat Technological University (GTU).
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2544] hover:text-[#9E6E1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All Programs <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <article
                key={course.id}
                className="group bg-[#F8F9FB] border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#0F2544]/40 transition-colors"
              >
                <div className="aspect-[16/10] bg-slate-200 overflow-hidden">
                  <SafeImage
                    src={course.imageUrl}
                    alt={course.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {course.duration} · {course.intake}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#0F2544] leading-snug">
                    {course.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {course.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => navigate('course-detail', course.slug)}
                      className="text-sm font-semibold text-[#0F2544] hover:text-[#9E6E1B] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Program Details <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyCourse(course.id)}
                      className="text-xs font-medium text-slate-600 hover:text-[#0F2544] cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* Clean Admission Pathway Card */}
            <div className="bg-[#0F2544] text-white rounded-xl p-7 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] text-[#E6CFA0] tracking-wide">
                  Admissions Guidance
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
                  Need help choosing a diploma branch?
                </h3>
                <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                  Speak with the SVKP Institute admission office for ACPDC eligibility details,
                  document checklists, and campus visits at Meghna Campus, Kadi.
                </p>
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => handleApplyCourse()}
                  className="w-full py-2.5 px-4 rounded-md bg-[#B9872A] hover:bg-[#9E6E1B] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit Admission Enquiry
                </button>
                <p className="mt-3 text-xs text-slate-300 text-center tabular-nums">
                  Desk: {contact.phone} · {contact.admissionPhone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose SVKP Institute & Departments */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Why Choose Us */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#9E6E1B] tracking-wide mb-2">
              Why Choose SVKP Institute
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0F2544] leading-[1.15]">
              Built for hands-on engineering readiness
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Positioned conveniently near Ahmedabad (40 km), Gandhinagar (35 km), and Mehsana
              (36 km), SVKPIE combines accessible tuition with disciplined technical training.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  icon: Award,
                  title: 'AICTE Approved & GTU Affiliated',
                  desc: 'Recognized diploma engineering curriculum under Gujarat Technological University (Institute Code 971).',
                },
                {
                  icon: Compass,
                  title: 'Workshop-Centred Learning',
                  desc: 'Dedicated departmental laboratories and machining workshops for all five engineering branches.',
                },
                {
                  icon: Home,
                  title: 'On-Campus Hostel Support',
                  desc: 'Separate hostel facilities accommodating 250 boys and 300 girls within Meghna Campus.',
                },
                {
                  icon: BookOpen,
                  title: 'Regional Industrial Access',
                  desc: 'Proximity to Kadi, Mehsana, and Ahmedabad industrial corridors for practical exposure and D2D pathways.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 pb-6 border-b border-slate-200 last:border-b-0 last:pb-0">
                  <div className="w-10 h-10 rounded-lg bg-[#E6ECF5] text-[#0F2544] flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#0F2544]">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Departments Quick Directory */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex items-end justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="font-mono text-xs text-[#9E6E1B]">Departments</p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#0F2544]">
                    Academic Divisions
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('departments')}
                  className="text-xs font-semibold text-[#0F2544] hover:text-[#9E6E1B] inline-flex items-center gap-1 cursor-pointer"
                >
                  All Departments <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-slate-200">
                {departments.map((dept, index) => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => navigate('departments', dept.slug)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span className="font-mono text-xs text-slate-400 tabular-nums pt-1 shrink-0">
                        0{index + 1}.
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-display text-lg font-medium text-[#0F2544] group-hover:text-[#9E6E1B] transition-colors">
                          {dept.name}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                          {dept.intake} · {dept.laboratories.length} Core Labs / Workshops
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F2544] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* College Facilities Showcase */}
      <section className="bg-[#0F2544] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs text-[#E6CFA0] tracking-wide mb-2">
                Campus Infrastructure
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-white">
                Facilities at Meghna Campus
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('facilities')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E6CFA0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore All Facilities <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.slice(0, 4).map((facility) => (
              <div
                key={facility.id}
                className="bg-white/[0.04] border border-white/10 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-800">
                  <SafeImage
                    src={facility.imageUrl}
                    alt={facility.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="font-mono text-[11px] text-[#E6CFA0]">
                    {facility.capacityOrSpec}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-medium text-white">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed flex-1">
                    {facility.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News / Announcements & Events Split */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Student Notices & Announcements */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-xs text-[#9E6E1B] mb-1">Latest Updates</p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#0F2544]">
                  Notices &amp; Announcements
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('student-corner')}
                className="text-xs font-semibold text-[#0F2544] hover:text-[#9E6E1B] whitespace-nowrap cursor-pointer"
              >
                All Notices
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {notices.slice(0, 4).map((notice) => (
                <div key={notice.id} className="p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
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
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {notice.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Events and Activities */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-xs text-[#9E6E1B] mb-1">Campus Happenings</p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#0F2544]">
                  Events &amp; Activities
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('news-events')}
                className="text-xs font-semibold text-[#0F2544] hover:text-[#9E6E1B] whitespace-nowrap cursor-pointer"
              >
                View All Events
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {newsEvents.slice(0, 4).map((event) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => navigate('news-events')}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden text-left hover:border-[#0F2544]/40 transition-colors flex flex-col cursor-pointer"
                >
                  <div className="aspect-[16/9] bg-slate-200 overflow-hidden">
                    <SafeImage src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      <span>{event.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.category}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-medium text-[#0F2544] leading-snug">
                      {event.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {event.summary}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Preview */}
      <section className="bg-white border-y border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs text-[#9E6E1B] mb-2">Campus Media</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0F2544]">
                Photo Gallery
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Representative visuals — replace with official SVKP Institute photographs anytime from the Admin Dashboard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2544] hover:text-[#9E6E1B] whitespace-nowrap cursor-pointer"
            >
              Open Full Gallery <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {gallery.slice(0, 6).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxImage({ src: item.imageUrl, title: item.title, caption: item.caption })}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 text-left cursor-pointer"
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081426]/85 via-[#081426]/40 to-transparent p-4 pt-10">
                  <p className="text-[11px] font-mono text-[#E6CFA0]">{item.category}</p>
                  <p className="text-sm font-medium text-white leading-snug">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Testimonials Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs text-[#9E6E1B] mb-2">Student Voices</p>
            <h2 className="font-display text-3xl font-medium text-[#0F2544]">
              Student &amp; Alumni Testimonials
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Placeholder slots ready for verified quotes via Admin Dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between"
            >
              <p className="font-display italic text-lg text-[#0F2544] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-slate-100">
                <div className="text-sm font-semibold text-[#0F2544]">{item.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {item.branch} · {item.role}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Contact & Campus Connectivity Band */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#9E6E1B] mb-2">Visit Meghna Campus</p>
              <h2 className="font-display text-3xl font-medium text-[#0F2544]">
                Contact Information
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Reach out to our admission and administrative offices for programme inquiries,
                campus tours, or document verification.
              </p>

              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                  <span>
                    {contact.addressLine1}, {contact.addressLine2}, {contact.cityDistrictState} –{' '}
                    {contact.pincode}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                  <span className="tabular-nums">
                    Office: {contact.phone} · Admission: {contact.admissionPhone}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                  <a href={`mailto:${contact.email}`} className="hover:text-[#0F2544] font-medium">
                    {contact.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                  <span>
                    Connectivity:{' '}
                    {contact.distances.map((d) => `${d.city} (${d.distance})`).join(' · ')}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="px-5 py-2.5 rounded-md bg-[#0F2544] text-white text-sm font-medium hover:bg-[#17345E] transition-colors cursor-pointer"
                >
                  Open Contact Form
                </button>
                <button
                  type="button"
                  onClick={() => navigate('admission', 'enquiry')}
                  className="px-5 py-2.5 rounded-md border border-slate-300 text-[#0F2544] text-sm font-medium hover:border-[#0F2544] transition-colors cursor-pointer"
                >
                  Admission Enquiry
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-80 sm:h-96">
                <iframe
                  title="SVKP Institute Meghna Campus Location Map"
                  src={contact.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-[#081426]/90 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#081426]/80 text-white flex items-center justify-center hover:bg-[#081426] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[72vh] overflow-hidden bg-slate-100">
              <SafeImage
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="w-full h-full max-h-[72vh] object-contain"
              />
            </div>
            <div className="p-5 bg-white">
              <h3 className="font-display text-lg font-medium text-[#0F2544]">
                {lightboxImage.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
