import React, { useState } from 'react';
import { CheckCircle2, Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { useInstitute } from '../context/InstituteContext';
import { PageHeader } from '../components/PageHeader';

export const ContactPage: React.FC = () => {
  const { data, submitContactMessage, pushToast } = useInstitute();
  const { contact } = data;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Enter a valid email address.';
    if (subject.trim().length < 2) next.subject = 'Please add a subject.';
    if (message.trim().length < 5) next.message = 'Please write at least 5 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0 || submitting) return;

    setSubmitting(true);
    try {
      await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setSubmitted(true);
      pushToast('Message delivered to the campus office.');
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch {
      pushToast('Could not send message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F8F9FB]">
      <PageHeader
        kicker="Reach Meghna Campus, Kadi"
        title="Contact Us"
        subtitle="Connect with Shree Vasudevbhai and Kantibhai Patel Institute of Engineering (SVKPIE) for admissions, academic enquiries, or official correspondence."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Contact Us' }]}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Official Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-medium text-[#0F2544] pb-4 border-b border-slate-200">
                Institute Details
              </h2>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0F2544]">Campus Address</div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                    <br />
                    {contact.cityDistrictState} – {contact.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Phone className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                <div className="tabular-nums">
                  <div className="font-semibold text-[#0F2544]">Telephone</div>
                  <p className="text-slate-600 mt-0.5">Office: {contact.phone}</p>
                  {contact.admissionPhone && (
                    <p className="text-slate-600">Admission: {contact.admissionPhone}</p>
                  )}
                  {contact.alternatePhone && (
                    <p className="text-slate-600">Alternate: {contact.alternatePhone}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Mail className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0F2544]">Email</div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[#0F2544] hover:text-[#9E6E1B] mt-0.5 block break-all"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Globe className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0F2544]">Official Website</div>
                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0F2544] hover:text-[#9E6E1B] mt-0.5 block"
                  >
                    {contact.website}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-[#9E6E1B] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0F2544]">Office Hours</div>
                  <p className="text-slate-600 mt-0.5">{contact.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-display text-lg font-medium text-[#0F2544] mb-3">
                Distances to Campus
              </h3>
              <dl className="grid grid-cols-3 gap-4 text-center">
                {contact.distances.map((item) => (
                  <div key={item.city} className="bg-[#F3F6FA] rounded-lg p-3">
                    <dt className="text-xs text-slate-600">{item.city}</dt>
                    <dd className="font-mono text-sm font-medium text-[#0F2544] mt-0.5 tabular-nums">
                      {item.distance}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium text-[#0F2544]">Send a Message</h2>
              <p className="mt-1 text-sm text-slate-600">
                Have a question for the administration or a specific department? Write to us below.
              </p>

              {submitted ? (
                <div className="mt-8 bg-[#F3F6FA] border border-[#0F2544]/20 rounded-xl p-8 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#0F2544] mx-auto mb-3" />
                  <h3 className="font-display text-xl font-medium text-[#0F2544]">
                    Message Delivered
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Your enquiry has been logged in the Admin Dashboard inbox. Thank you for
                    contacting SVKP Institute.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 px-4 py-2 rounded-md bg-[#0F2544] text-white text-xs font-medium cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                        Subject *
                      </label>
                      <input
                        id="c-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-700">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-semibold text-[#0F2544] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0F2544] outline-none resize-none"
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-md bg-[#0F2544] hover:bg-[#17345E] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Map */}
        <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-96">
          <iframe
            title="SVKP Institute Campus Map"
            src={contact.mapEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};
