import { useState, useEffect, FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Info, ShieldCheck, UserRound } from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { DENTISTS } from '../data/dentists';

interface BookingFormProps {
  initialTreatmentSlug?: string;
  initialDentistSlug?: string;
  compact?: boolean;
}

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
];

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().split('T')[0];
}

export function BookingForm({
  initialTreatmentSlug = '',
  initialDentistSlug = '',
  compact = false,
}: BookingFormProps) {
  const [treatmentSlug, setTreatmentSlug] = useState(
    initialTreatmentSlug || 'comprehensive-consultation'
  );
  const [dentistSlug, setDentistSlug] = useState(initialDentistSlug || 'any-specialist');
  const [preferredDate, setPreferredDate] = useState(getDefaultDate);
  const [preferredTime, setPreferredTime] = useState('10:30 AM');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedData, setSubmittedData] = useState<{
    referenceId: string;
    treatmentLabel: string;
    dentistLabel: string;
    date: string;
    time: string;
    name: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    if (initialTreatmentSlug) {
      setTreatmentSlug(initialTreatmentSlug);
    }
  }, [initialTreatmentSlug]);

  useEffect(() => {
    if (initialDentistSlug) {
      setDentistSlug(initialDentistSlug);
    }
  }, [initialDentistSlug]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact telephone number.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else {
      const selected = new Date(`${preferredDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        nextErrors.preferredDate = 'Please choose today or a future date.';
      } else if (selected.getDay() === 0) {
        nextErrors.preferredDate = 'Our clinic is closed on Sundays. Please pick Monday–Saturday.';
      }
    }
    if (!consent) {
      nextErrors.consent =
        'Please acknowledge that this is a demonstration consultation request.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const chosenTreatment =
      treatmentSlug === 'comprehensive-consultation'
        ? 'Comprehensive New Patient Consultation'
        : TREATMENTS.find((t) => t.slug === treatmentSlug)?.name || treatmentSlug;

    const chosenDentist =
      dentistSlug === 'any-specialist'
        ? 'First Available Specialist Clinician'
        : DENTISTS.find((d) => d.slug === dentistSlug)?.name || dentistSlug;

    setSubmittedData({
      referenceId: `CREA-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      treatmentLabel: chosenTreatment,
      dentistLabel: chosenDentist,
      date: preferredDate,
      time: preferredTime,
      name: fullName.trim(),
      email: email.trim(),
    });
  };

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[#168C85]/40 bg-[#EAF7F3]/60 p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#075E5A] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>

        <span className="mt-5 inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#075E5A]">
          Demo Consultation Request Received
        </span>

        <h3 className="mt-3 font-[Manrope] text-2xl font-bold text-[#243746]">
          Thank you, {submittedData.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#243746]/80">
          Your demonstration consultation request has been recorded for preview purposes.
          Reference ID: <strong className="text-[#075E5A]">{submittedData.referenceId}</strong>.
        </p>

        <dl className="mt-6 grid gap-3 rounded-2xl border border-[#D8E4E0] bg-white p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-[#243746]/60">Treatment Interest</dt>
            <dd className="mt-0.5 font-semibold text-[#243746]">{submittedData.treatmentLabel}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#243746]/60">Preferred Clinician</dt>
            <dd className="mt-0.5 font-semibold text-[#243746]">{submittedData.dentistLabel}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#243746]/60">Requested Date &amp; Time</dt>
            <dd className="mt-0.5 font-semibold text-[#243746]">
              {submittedData.date} at {submittedData.time}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#243746]/60">Contact Email</dt>
            <dd className="mt-0.5 font-semibold text-[#243746]">{submittedData.email}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white/80 p-4 text-xs leading-relaxed text-[#243746]/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
          <span>
            <strong>Demonstration Notice:</strong> This confirmation is strictly for the demo
            request submission on this showcase website. No live clinical booking has been
            transmitted or confirmed with a physical dental clinic.
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            setNotes('');
            setConsent(false);
          }}
          className="mt-6 inline-flex items-center rounded-full border border-[#075E5A] bg-white px-5 py-2.5 text-sm font-semibold text-[#075E5A] transition hover:bg-[#075E5A] hover:text-white"
        >
          Submit Another Demo Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl border border-[#E2E8E6] bg-white ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      } shadow-[0_20px_50px_rgba(7,94,90,0.06)]`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Select Treatment */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-treatment"
            className="block text-xs font-semibold uppercase tracking-wider text-[#075E5A]"
          >
            1. Select Treatment
          </label>
          <select
            id="booking-treatment"
            value={treatmentSlug}
            onChange={(e) => setTreatmentSlug(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#D8E4E0] bg-[#F7F5F0]/50 px-4 py-3 text-sm font-medium text-[#243746] focus:border-[#075E5A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
          >
            <option value="comprehensive-consultation">
              Comprehensive New Patient Consultation
            </option>
            {TREATMENTS.map((treatment) => (
              <option key={treatment.slug} value={treatment.slug}>
                {treatment.name} ({treatment.category})
              </option>
            ))}
          </select>
        </div>

        {/* Select Dentist */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-dentist"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#075E5A]"
          >
            <UserRound className="h-3.5 w-3.5" />
            2. Select Preferred Dentist
          </label>
          <select
            id="booking-dentist"
            value={dentistSlug}
            onChange={(e) => setDentistSlug(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#D8E4E0] bg-[#F7F5F0]/50 px-4 py-3 text-sm font-medium text-[#243746] focus:border-[#075E5A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
          >
            <option value="any-specialist">First Available Specialist Clinician</option>
            {DENTISTS.map((dentist) => (
              <option key={dentist.slug} value={dentist.slug}>
                {dentist.name} — {dentist.specialty} ({dentist.availability})
              </option>
            ))}
          </select>
        </div>

        {/* Select Date */}
        <div>
          <label
            htmlFor="booking-date"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#075E5A]"
          >
            <Calendar className="h-3.5 w-3.5" />
            3. Preferred Date
          </label>
          <input
            id="booking-date"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#D8E4E0] bg-[#F7F5F0]/50 px-4 py-3 text-sm font-medium text-[#243746] focus:border-[#075E5A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
          />
          {errors.preferredDate && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* Select Time */}
        <div>
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
            <Clock className="h-3.5 w-3.5" />
            4. Preferred Time
          </span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setPreferredTime(slot)}
                className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition ${
                  preferredTime === slot
                    ? 'border-[#075E5A] bg-[#075E5A] text-white'
                    : 'border-[#D8E4E0] bg-[#F7F5F0]/60 text-[#243746] hover:border-[#168C85]'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Patient Details */}
        <div>
          <label htmlFor="patient-name" className="block text-xs font-semibold text-[#243746]">
            Full Name *
          </label>
          <input
            id="patient-name"
            type="text"
            placeholder="e.g. Alexandra Sterling"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
          />
          {errors.fullName && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="patient-phone" className="block text-xs font-semibold text-[#243746]">
            Phone Number *
          </label>
          <input
            id="patient-phone"
            type="tel"
            placeholder="e.g. +44 7700 900123"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
          />
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="patient-email" className="block text-xs font-semibold text-[#243746]">
            Email Address *
          </label>
          <input
            id="patient-email"
            type="email"
            placeholder="alexandra@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs font-medium text-rose-700">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="patient-notes" className="block text-xs font-semibold text-[#243746]">
            Clinical Goals or Comfort Preferences (Optional)
          </label>
          <textarea
            id="patient-notes"
            rows={compact ? 2 : 3}
            placeholder="Share any sensitivity concerns, preferred contact method, or questions..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#D8E4E0] px-4 py-3 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none focus:ring-2 focus:ring-[#168C85]/20"
          />
        </div>

        {/* Consent & Demo Note */}
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 rounded-2xl bg-[#F7F5F0] p-4 text-xs leading-relaxed text-[#243746]/80 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#075E5A] text-[#075E5A] focus:ring-[#075E5A]"
            />
            <span>
              I understand this is a <strong>demonstration consultation request</strong> for Crea
              Dental’s showcase interface and no live clinical booking is made.
            </span>
          </label>
          {errors.consent && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#243746]/65">
          <ShieldCheck className="h-4 w-4 text-[#168C85]" />
          Unhurried 45-minute initial consultation format
        </span>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#075E5A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#168C85]"
        >
          Submit Consultation Request
        </button>
      </div>
    </form>
  );
}
