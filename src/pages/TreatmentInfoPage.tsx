import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';

export function TreatmentInfoPage() {
  return (
    <>
      <SEO
        title="Treatment Information"
        description="Patient preparation guides, post-procedure aftercare notes, anxiety comfort protocols, and transparent fee principles at Crea Dental."
      />
      <PageHero
        eyebrow="Patient Resources"
        title="Treatment Information & Clinical Care Charter"
        description="Everything you need to prepare calmly for your consultation, support recovery after dental procedures, and understand our transparent treatment planning process."
        breadcrumbs={[{ label: 'Treatment Information' }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Before Your Visit */}
            <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/60 p-8">
              <div className="flex items-center gap-3 text-[#075E5A]">
                <ClipboardCheck className="h-6 w-6" />
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                  Preparing for Your First Visit
                </h2>
              </div>
              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#243746]/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#168C85]" />
                  <span>
                    Please bring an up-to-date list of current medications, allergies, and any recent
                    dental X-rays from the past 12 months if available.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#168C85]" />
                  <span>
                    Arrive 10 minutes ahead of your scheduled time to enjoy herbal tea in our lounge
                    and complete brief medical intake details comfortably.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#168C85]" />
                  <span>
                    Let our concierge know if you experience dental nervousness, sensory
                    sensitivities, or prefer silent/low-stimulus appointments.
                  </span>
                </li>
              </ul>
            </div>

            {/* Comfort & Anxiety */}
            <div className="rounded-3xl border border-[#D8E4E0] bg-[#EAF7F3]/50 p-8">
              <div className="flex items-center gap-3 text-[#075E5A]">
                <HeartHandshake className="h-6 w-6" />
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                  Comfort &amp; Gentle Anaesthesia Protocol
                </h2>
              </div>
              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#243746]/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                  <span>
                    <strong>Topical Numbing &amp; Warmed Delivery:</strong> Surface numbing gel is
                    always applied prior to gentle, unhurried local anaesthetic administration.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                  <span>
                    <strong>Pause Signal Agreement:</strong> Raise your hand at any moment and your
                    clinician immediately pauses—giving you complete control.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                  <span>
                    <strong>Step-by-Step Narration:</strong> Choose either calm, clear step-by-step
                    explanations or quiet noise-cancelling music throughout care.
                  </span>
                </li>
              </ul>
            </div>

            {/* General Aftercare */}
            <div className="rounded-3xl border border-[#E2E8E6] bg-white p-8 shadow-xs">
              <div className="flex items-center gap-3 text-[#075E5A]">
                <ShieldCheck className="h-6 w-6" />
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                  General Post-Procedure Aftercare
                </h2>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#243746]/80">
                <p>
                  <strong className="text-[#243746]">After Local Anaesthesia:</strong> Avoid
                  chewing hard foods or sipping scalding beverages until numbness completely wears
                  off (typically 2–4 hours) to protect lips, cheeks, and tongue.
                </p>
                <p>
                  <strong className="text-[#243746]">After Extractions or Implants:</strong> Rest
                  quietly for 24 hours, avoid vigorous rinsing or straws on day one, follow gentle
                  warm salt-water rinses from day two, and follow your written surgical sheet.
                </p>
                <p>
                  <strong className="text-[#243746]">After Whitening:</strong> For 48 hours, favour
                  light-coloured foods and use prescribed remineralizing toothpaste if mild thermal
                  sensitivity occurs.
                </p>
              </div>
            </div>

            {/* Transparent Fee Principles */}
            <div className="rounded-3xl border border-[#E2E8E6] bg-white p-8 shadow-xs">
              <div className="flex items-center gap-3 text-[#075E5A]">
                <FileText className="h-6 w-6" />
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                  Transparent Planning &amp; Ethical Standards
                </h2>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#243746]/80">
                <p>
                  Following every diagnostic appointment, you receive an itemized written plan
                  comparing conservative options, expected clinical stages, and exact fees before
                  booking treatment.
                </p>
                <p>
                  Because biological healing, bone density, and enamel response vary individually,
                  Crea Dental never promises guaranteed clinical or cosmetic results. Every plan
                  is guided by informed consent and realistic clinical judgment.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#168C85]"
                >
                  <Calendar className="h-4 w-4" />
                  Book Consultation
                </Link>
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8E4E0] px-6 py-3 text-sm font-semibold text-[#075E5A] transition hover:bg-[#F7F5F0]"
                >
                  Browse Treatments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
