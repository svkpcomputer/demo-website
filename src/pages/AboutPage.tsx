import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  const { data, route, navigate } = useInstitute();
  const { contact, hero, facilities, courses } = data;
  const principal = data.faculty.find((f) => f.id === 'fac-principal');

  useEffect(() => {
    if (route.param) {
      const el = document.getElementById(route.param);
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }, [route.param]);

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker={`GTU Code ${contact.gtuCode} · Established ${contact.establishedYear}`}
        title="About SVKP Institute"
        subtitle="Shree Vasudevbhai and Kantibhai Patel Institute of Engineering (SVKPIE), Meghna Campus, Kadi — committed to practical diploma engineering education in Gujarat."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'About Us' }]}
      />

      {/* Section Jump Links */}
      <div className="bg-white border-b border-slate-200 sticky top-16 lg:top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex items-center gap-6 overflow-x-auto text-sm">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'history', label: 'History & Management' },
            { id: 'vision', label: 'Vision & Mission' },
            { id: 'objectives', label: 'Objectives' },
            { id: 'principal', label: "Principal's Message" },
            { id: 'achievements', label: 'Achievements' },
          ].map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="whitespace-nowrap shrink-0 text-slate-600 hover:text-[#0F2544] font-medium transition-colors cursor-pointer"
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-20">
        {/* Institute Introduction & Overview Table */}
        <section id="overview" className="scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#9E6E1B] mb-2">Institute Introduction</p>
            <h2 className="font-display text-3xl font-medium text-[#0F2544]">
              Shree Vasudevbhai &amp; Kantibhai Patel Institute of Engineering
            </h2>
            <p className="mt-5 text-[15px] text-slate-600 leading-relaxed">
              Located at {contact.campusName} on Kadi-Kalyanpura Road, Nani Kadi, Dist. Mehsana,
              SVKP Institute is an unaided private / self-financed technical institution dedicated
              to serving students from both rural and urban communities across north and central
              Gujarat.
            </p>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
              The campus is well-connected by road to major regional hubs — Gandhinagar (35 km),
              Mehsana (36 km), and Ahmedabad (40 km) — offering students an accessible academic
              setting with on-campus hostel accommodation, core engineering workshops, and GTU
              curriculum delivery.
            </p>

            <div className="mt-8 rounded-xl overflow-hidden border border-slate-200 bg-slate-200 aspect-[16/9]">
              <SafeImage
                src={hero.imageUrl}
                alt="SVKP Institute Campus"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-medium text-[#0F2544] pb-4 border-b border-slate-200">
                Institute Overview
              </h3>
              <dl className="divide-y divide-slate-100 text-sm">
                {[
                  { label: 'Institute Name', value: contact.instituteFullName },
                  { label: 'GTU Institute Code', value: contact.gtuCode },
                  { label: 'Year Established', value: contact.establishedYear },
                  { label: 'Approval Body', value: contact.approval },
                  { label: 'University Affiliation', value: contact.affiliation },
                  { label: 'Institute Type', value: contact.instituteType },
                  { label: 'Programs Offered', value: `${courses.length} Diploma Engineering Branches` },
                  { label: 'Campus Address', value: `${contact.addressLine1}, ${contact.addressLine2}, ${contact.cityDistrictState} – ${contact.pincode}` },
                  { label: 'Hostel Capacity', value: 'Boys: 250 · Girls: 300 (On-Campus)' },
                ].map((row) => (
                  <div key={row.label} className="py-3.5 grid grid-cols-12 gap-3">
                    <dt className="col-span-5 text-slate-500 font-medium">{row.label}</dt>
                    <dd className="col-span-7 text-[#0F2544] font-medium tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* History & Management */}
        <section id="history" className="scroll-mt-36 border-t border-slate-200 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#9E6E1B] mb-2">History of the Institute</p>
            <h2 className="font-display text-3xl font-medium text-[#0F2544]">
              Founded in {contact.establishedYear} to widen access to technical education
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
              SVKP Institute was established in 2013 at Meghna Campus, Nani Kadi, to bring
              AICTE-approved polytechnic engineering education closer to students in Kadi taluka
              and surrounding districts. Since its inception, the institute has built programs across
              five foundational disciplines: Automobile, Civil, Computer, Electrical, and Mechanical
              Engineering.
            </p>
            <p className="mt-4 text-sm text-slate-500 bg-[#FAF5EB] border border-[#E6CFA0] rounded-lg p-4">
              Editable Note: Additional historical milestones, trust registration numbers, and
              founding dates can be added directly by the institute administrator without altering
              verified facts.
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#9E6E1B] mb-2">Management Information</p>
            <h2 className="font-display text-3xl font-medium text-[#0F2544]">
              Trust &amp; Governance
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
              The institute operates under its sponsoring educational trust at Meghna Campus, Kadi.
              Detailed governing body records, trustee names, and management messages should be
              populated directly from official trust resolutions to ensure complete accuracy.
            </p>
            <div className="mt-6 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 text-sm">
              {[
                { role: 'Chairman / Managing Trustee', holder: '[Editable Placeholder — Update with official trust record]' },
                { role: 'Secretary / Treasurer', holder: '[Editable Placeholder — Update with official trust record]' },
                { role: 'Principal / Head of Institution', holder: principal?.name || 'Dilip Patel' },
              ].map((item) => (
                <div key={item.role} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-medium text-[#0F2544]">{item.role}</span>
                  <span className="text-slate-600">{item.holder}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision, Mission & Objectives */}
        <section id="vision" className="scroll-mt-36 border-t border-slate-200 pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#0F2544] text-white rounded-xl p-8 lg:p-10">
              <p className="font-mono text-xs text-[#E6CFA0] mb-3">Vision Statement</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium leading-snug">
                To emerge as a prominent and leading center for technical education, innovation, and
                practical learning.
              </h2>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-8 lg:p-10">
              <p className="font-mono text-xs text-[#9E6E1B] mb-3">Mission Statement</p>
              <p className="text-base sm:text-lg text-[#0F2544] leading-relaxed font-display">
                To serve society and industries by fostering comprehensive technical knowledge,
                essential workshop skills, and professional attitudes — producing competent
                engineers, technocrats, and entrepreneurs capable of improving the quality of life.
              </p>
            </div>
          </div>

          <div id="objectives" className="scroll-mt-36 mt-12">
            <h3 className="font-display text-2xl font-medium text-[#0F2544] mb-6">
              Core Institutional Objectives
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  num: '01.',
                  title: 'Strong Engineering Fundamentals',
                  body: 'Deliver GTU-aligned theoretical and practical instruction across all five diploma branches.',
                },
                {
                  num: '02.',
                  title: 'Hands-On Workshop Competency',
                  body: 'Train students on industry-relevant machines, instruments, and software tools through lab coursework.',
                },
                {
                  num: '03.',
                  title: 'Rural & Urban Access',
                  body: 'Support aspiring technical learners across Mehsana and neighboring districts with hostel and campus support.',
                },
                {
                  num: '04.',
                  title: 'Ethical & Professional Discipline',
                  body: 'Encourage workplace safety, teamwork, responsibility, and lifelong technical learning habits.',
                },
                {
                  num: '05.',
                  title: 'Industry & D2D Readiness',
                  body: 'Prepare graduates both for technical employment and Diploma-to-Degree (D2D) engineering progression.',
                },
                {
                  num: '06.',
                  title: 'Holistic Campus Development',
                  body: 'Balance engineering academics with sports, seminars, cultural participation, and student support services.',
                },
              ].map((obj) => (
                <div key={obj.num} className="bg-white border border-slate-200 rounded-xl p-6">
                  <span className="font-mono text-xs text-[#9E6E1B]">{obj.num}</span>
                  <h4 className="mt-2 font-display text-lg font-medium text-[#0F2544]">{obj.title}</h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{obj.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Principal's Message */}
        <section id="principal" className="scroll-mt-36 border-t border-slate-200 pt-16">
          <div className="bg-white border border-slate-200 rounded-xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <SafeImage
                  src={principal?.imageUrl}
                  alt={principal?.name || 'Principal, SVKP Institute'}
                  fallbackLabel="Principal Portrait — Upload Official Photo in Admin Dashboard"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-xl font-medium text-[#0F2544]">
                  {principal?.name || 'Dilip Patel'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Principal · {contact.instituteShortName}
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#9E6E1B] mb-2">From the Principal&apos;s Desk</p>
              <h2 className="font-display text-3xl font-medium text-[#0F2544] mb-6">
                Principal&apos;s Message
              </h2>
              <p className="text-[15px] text-slate-700 leading-relaxed">
                Dear Students, Parents, and Well-wishers,
              </p>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                Welcome to Shree Vasudevbhai and Kantibhai Patel Institute of Engineering (SVKPIE).
                Our commitment is to provide a disciplined, practical, and student-focused learning
                environment where diploma learners build lasting technical competence and personal
                integrity.
              </p>
              <p className="mt-4 text-sm text-slate-500 bg-[#FAF5EB] border border-[#E6CFA0] rounded-lg p-4">
                Editable Placeholder: Replace this text with the Principal&apos;s signed official
                welcome letter and verified portrait photo from the Admin Dashboard → Faculty
                Directory.
              </p>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="scroll-mt-36 border-t border-slate-200 pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs text-[#9E6E1B] mb-2">Recognition &amp; Records</p>
              <h2 className="font-display text-3xl font-medium text-[#0F2544]">
                Institute Achievements
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('facilities')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2544] hover:text-[#9E6E1B] cursor-pointer"
            >
              Explore Campus Facilities <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="font-mono text-xs text-slate-500">Approval &amp; Affiliation</p>
              <h3 className="mt-2 font-display text-xl font-medium text-[#0F2544]">
                AICTE Approved · GTU Code 971
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Operating continuously since 2013 under Gujarat Technological University affiliation
                with five established diploma engineering branches.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="font-mono text-xs text-slate-500">Residential Capacity</p>
              <h3 className="mt-2 font-display text-xl font-medium text-[#0F2544]">
                550+ Hostel Student Capacity
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Dedicated separate on-campus accommodation for boys (250) and girls (300) supporting
                learners across Gujarat.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="font-mono text-xs text-[#9E6E1B]">Editable Placeholder</p>
              <h3 className="mt-2 font-display text-xl font-medium text-[#0F2544]">
                GTU Rankers, Awards &amp; Placements
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Publish verified university merit ranks, project competition awards, and annual
                placement highlights directly via the Admin Dashboard.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-xl overflow-hidden border border-slate-200 aspect-[21/7] bg-slate-200">
            <SafeImage
              src={facilities[5]?.imageUrl || hero.imageUrl}
              alt="SVKP Institute Seminar Hall"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
