import { useSearchParams } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { BookingForm } from '../components/BookingForm';
import { CLINIC_INFO } from '../data/clinicInfo';

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const initialTreatmentSlug = searchParams.get('treatment') || '';
  const initialDentistSlug = searchParams.get('dentist') || '';

  return (
    <>
      <SEO
        title="Appointment Booking"
        description="Submit a consultation request at Crea Dental. Select your treatment, preferred specialist dentist, date, and preferred time window."
      />
      <PageHero
        eyebrow="Consultation Scheduling"
        title="Request a Private Dental Consultation"
        description="Choose your treatment interest, preferred specialist clinician, and ideal appointment time. Submitting this form demonstrates the Crea Dental consultation request workflow."
        breadcrumbs={[{ label: 'Appointment Booking' }]}
      />

      <section className="py-14 sm:py-20 bg-[#F7F5F0]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <BookingForm
                initialTreatmentSlug={initialTreatmentSlug}
                initialDentistSlug={initialDentistSlug}
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-[#E2E8E6] bg-white p-7">
                <h2 className="font-[Manrope] text-lg font-bold text-[#243746]">
                  Prefer Direct Concierge Assistance?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#243746]/80">
                  Our reception coordinators are happy to assist with multi-appointment scheduling,
                  family bookings, or urgent dental discomfort enquiries.
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-[#075E5A] px-5 py-3 text-sm font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
                  >
                    <Phone className="h-4 w-4" />
                    Call {CLINIC_INFO.phoneDisplay}
                  </a>
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#168C85] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#075E5A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Concierge
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8E6] bg-white p-7 space-y-4">
                <div className="flex items-start gap-3 text-sm text-[#243746]/80">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                  <div>
                    <p className="font-semibold text-[#243746]">Marylebone Clinic</p>
                    <p>
                      {CLINIC_INFO.addressLine1}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-[#243746]/80">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                  <div className="w-full space-y-1">
                    <p className="font-semibold text-[#243746]">Opening Hours</p>
                    {CLINIC_INFO.hours.map((h) => (
                      <div key={h.days} className="flex justify-between text-xs">
                        <span>{h.days}</span>
                        <span className="font-medium text-[#243746]">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#F7F5F0] pt-4 text-xs text-[#243746]/75">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#168C85]" />
                  <span>
                    Demonstration portal notice: submitted details display an instant preview
                    confirmation only and are not stored on a live medical server.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
