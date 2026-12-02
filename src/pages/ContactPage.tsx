import { useState, FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Train,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { CLINIC_INFO } from '../data/clinicInfo';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSent(true);
    }
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Crea Dental in Marylebone via telephone, WhatsApp concierge enquiry, or online message form. View opening hours and clinic directions."
      />
      <PageHero
        eyebrow="Concierge & Location"
        title="Contact Crea Dental"
        description="Reach our reception team by phone, WhatsApp, or online enquiry for consultation questions, accessibility support, or urgent appointment guidance."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/70 p-7 space-y-5">
                <h2 className="font-[Manrope] text-xl font-bold text-[#243746]">
                  Direct Clinic Contact
                </h2>

                <div className="flex items-start gap-3 text-sm text-[#243746]/85">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#075E5A]" />
                  <div>
                    <p className="font-semibold text-[#243746]">Clinic Address</p>
                    <p>
                      {CLINIC_INFO.addressLine1}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-[#243746]/85">
                  <Train className="mt-0.5 h-5 w-5 shrink-0 text-[#075E5A]" />
                  <div>
                    <p className="font-semibold text-[#243746]">Underground &amp; Access</p>
                    <p>
                      5-minute walk from Regent’s Park &amp; Baker Street stations.{' '}
                      {CLINIC_INFO.accessibilityNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-[#243746]/85">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#075E5A]" />
                  <div>
                    <p className="font-semibold text-[#243746]">Email</p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-[#075E5A] hover:underline"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#075E5A] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#168C85]"
                  >
                    <Phone className="h-4 w-4" />
                    Call Clinic
                  </a>
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAF7F3] px-4 py-3 text-xs font-semibold text-[#075E5A] transition hover:bg-[#D8E4E0]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8E6] bg-white p-7">
                <div className="flex items-center gap-2.5 text-[#075E5A]">
                  <Clock className="h-5 w-5" />
                  <h2 className="font-[Manrope] text-lg font-bold text-[#243746]">
                    Clinic Opening Hours
                  </h2>
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  {CLINIC_INFO.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between border-b border-[#F7F5F0] pb-2 last:border-0 last:pb-0"
                    >
                      <span className="text-[#243746]/75">{row.days}</span>
                      <span className="font-semibold text-[#243746]">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Contact Enquiry Form */}
            <div className="lg:col-span-7">
              {sent ? (
                <div
                  role="status"
                  className="rounded-3xl border border-[#168C85]/40 bg-[#EAF7F3]/60 p-8 sm:p-10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#075E5A] text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-[Manrope] text-2xl font-bold text-[#243746]">
                    Demo Enquiry Submitted
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#243746]/80">
                    Thank you, {name}. Your demonstration message regarding{' '}
                    <strong>{topic}</strong> has been validated and displayed as a demo submission.
                  </p>
                  <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white p-4 text-xs text-[#243746]/75">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                    <span>
                      This is a demonstration enquiry confirmation only; no external email or
                      patient record has been transmitted.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setMessage('');
                    }}
                    className="mt-6 rounded-full border border-[#075E5A] bg-white px-5 py-2.5 text-sm font-semibold text-[#075E5A] hover:bg-[#075E5A] hover:text-white transition"
                  >
                    Send Another Demo Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-3xl border border-[#E2E8E6] bg-white p-7 shadow-sm sm:p-10"
                >
                  <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                    Send a Concierge Message
                  </h2>
                  <p className="mt-2 text-sm text-[#243746]/75">
                    Ask about treatment suitability, accessibility arrangements, or appointment
                    availability.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#243746]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#243746]">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#243746]">
                        Phone (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 7700 900123"
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#243746]">
                        Enquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] bg-white px-4 py-3 text-sm focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
                      >
                        <option>General Enquiry</option>
                        <option>New Patient Consultation</option>
                        <option>Urgent Dental Discomfort</option>
                        <option>Accessibility &amp; Anxiety Support</option>
                        <option>Feedback &amp; Care Records</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-[#243746]">
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can our concierge team assist you?"
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
                      />
                      {errors.message && (
                        <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#075E5A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#168C85]"
                  >
                    Submit Demo Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
