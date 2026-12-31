import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Phone, Mail } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';

interface FormErrors {
  studentName?: string;
  mobile?: string;
  email?: string;
  courseId?: string;
  qualification?: string;
}

export const AdmissionPage: React.FC = () => {
  const { data, route, preselectedCourseId, setPreselectedCourseId, submitEnquiry, pushToast } =
    useInstitute();

  const [studentName, setStudentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [courseId, setCourseId] = useState(preselectedCourseId || data.courses[0]?.id || '');
  const [qualification, setQualification] = useState('10th (SSC) Passed');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedCourseId) {
      setCourseId(preselectedCourseId);
      setPreselectedCourseId(null);
    }
  }, [preselectedCourseId, setPreselectedCourseId]);

  useEffect(() => {
    if (route.param === 'enquiry') {
      window.setTimeout(() => {
        document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [route.param]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (studentName.trim().length < 2) {
      next.studentName = 'Please enter the student full name.';
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!courseId) {
      next.courseId = 'Please select a preferred diploma course.';
    }
    if (!qualification.trim()) {
      next.qualification = 'Please enter your current qualification.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      const course = data.courses.find((c) => c.id === courseId);
      await submitEnquiry({
        studentName: studentName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        courseId,
        courseName: course?.name || 'Diploma Engineering',
        qualification: qualification.trim(),
        message: message.trim(),
      });

      setSubmitted(true);
      pushToast('Admission enquiry saved to the database.');
      setStudentName('');
      setMobile('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch {
      pushToast('Could not submit enquiry. Please verify connection and try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker={`ACPDC / GTU Institute Code ${data.contact.gtuCode}`}
        title="Admissions"
        subtitle="Guidance on the After-10th Diploma Engineering admission process, eligibility norms, required documents, and branch enquiries at SVKP Institute, Kadi."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Admission' }]}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-16">
        {/* Process Steps */}
        <section>
          <p className="font-mono text-xs text-[#9E6E1B] mb-2">How to Apply</p>
          <h2 className="font-display text-3xl font-medium text-[#0F2544] mb-8">
            Admission Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01.',
                title: 'Submit Enquiry or ACPDC Registration',
                desc: 'Register on the official ACPDC Gujarat diploma portal and reach out to SVKP Institute (GTU Code 971).',
              },
              {
                step: '02.',
                title: 'Counselling & Branch Selection',
                desc: 'Choose among Automobile, Civil, Computer, Electrical, or Mechanical Engineering based on merit & interest.',
              },
              {
                step: '03.',
                title: 'Document Verification',
                desc: 'Visit Meghna Campus with original SSC marksheet, school leaving certificate, and category documents.',
              },
              {
                step: '04.',
                title: 'Seat Confirmation & Orientation',
                desc: 'Complete admission confirmation and fee formalities as prescribed by the institute and GTU guidelines.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white border border-slate-200 rounded-xl p-6">
                <span className="font-mono text-xs text-[#9E6E1B]">{item.step}</span>
                <h3 className="mt-2 font-display text-lg font-medium text-[#0F2544]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Courses Table + Eligibility + Required Docs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-6 border-b border-slate-200">
                <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                  Available Courses &amp; Intake
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Verify exact annual intake matrix with the admission desk and ACPDC notifications.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F3F6FA] border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="py-3 px-5 font-semibold">Course Name</th>
                      <th className="py-3 px-5 font-semibold">Duration</th>
                      <th className="py-3 px-5 font-semibold text-right">Intake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.courses.map((course) => (
                      <tr key={course.id}>
                        <td className="py-3.5 px-5 font-medium text-[#0F2544]">{course.name}</td>
                        <td className="py-3.5 px-5 text-slate-600 tabular-nums whitespace-nowrap">
                          {course.duration}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono text-[#0F2544] tabular-nums whitespace-nowrap">
                          {course.intake}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-xl font-medium text-[#0F2544]">
                  Eligibility Criteria
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Candidates must have passed the Secondary School Certificate (10th / SSC)
                  examination from Gujarat Secondary and Higher Secondary Education Board (GSEB) or
                  an equivalent recognized board, meeting ACPDC Gujarat diploma admission norms.
                  Students seeking lateral entry (C2D) should confirm eligibility with the campus
                  admission office.
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <h3 className="font-display text-xl font-medium text-[#0F2544] mb-4">
                  Required Documents Checklist
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  {[
                    'SSC (10th) Marksheet (Original + Copies)',
                    'School Leaving Certificate (LC)',
                    'Trial / Passing Certificate',
                    'Passport-size Photographs',
                    'Aadhaar Card / Identity Proof',
                    'Caste / Category Certificate (if applicable)',
                    'Income Certificate (for scholarship, if applicable)',
                    'ACPDC Allotment / Registration Slip (if applicable)',
                  ].map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <FileText className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <h3 className="font-display text-xl font-medium text-[#0F2544] mb-2">
                  Important Instructions
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                  <li>Always rely on official ACPDC Gujarat and GTU notifications for merit dates.</li>
                  <li>Carry original documents alongside two self-attested photocopy sets during verification.</li>
                  <li>Outstation students requiring hostel accommodation (Boys: 250 · Girls: 300) should inform the desk during counselling.</li>
                </ul>
              </div>
            </section>
          </div>

          {/* Admission Enquiry Form */}
          <div className="lg:col-span-5" id="enquiry-form">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 sticky top-24">
              <p className="font-mono text-xs text-[#9E6E1B] mb-1">Online Form</p>
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">
                Admission Enquiry Form
              </h2>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Submit your details below. Enquiries are saved directly into the SVKP Institute Admin
                Dashboard for follow-up.
              </p>

              {submitted ? (
                <div className="mt-6 bg-[#F3F6FA] border border-[#0F2544]/20 rounded-xl p-6 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#0F2544] mx-auto mb-3" />
                  <h3 className="font-display text-xl font-medium text-[#0F2544]">
                    Enquiry Received
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you for your interest in SVKP Institute. Our admission team will contact
                    you using the mobile number or email provided.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-medium cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="enq-name" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                      Student Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
                    />
                    {errors.studentName && (
                      <p className="mt-1 text-xs text-red-700">{errors.studentName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enq-mobile" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="enq-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none tabular-nums"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-700">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enq-email" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@example.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enq-course" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                      Course Selection *
                    </label>
                    <select
                      id="enq-course"
                      value={courseId}
                      onChange={(e) => setCourseId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#0F2544] outline-none"
                    >
                      {data.courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    {errors.courseId && (
                      <p className="mt-1 text-xs text-red-700">{errors.courseId}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enq-qual" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                      Qualification *
                    </label>
                    <input
                      id="enq-qual"
                      type="text"
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      placeholder="e.g., 10th (SSC) Passed, ITI, 12th"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
                    />
                    {errors.qualification && (
                      <p className="mt-1 text-xs text-red-700">{errors.qualification}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enq-msg" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                      Message (Optional)
                    </label>
                    <textarea
                      id="enq-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about hostel availability, campus visit, or document requirements..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Admission Enquiry
                  </button>
                </form>
              )}

              <div className="mt-6 pt-5 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2 tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-[#9E6E1B]" />
                  <span>
                    {data.contact.phone} · {data.contact.admissionPhone}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#9E6E1B]" />
                  <span>{data.contact.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
