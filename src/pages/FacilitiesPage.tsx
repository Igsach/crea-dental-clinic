import { Link } from 'react-router-dom';
import { Accessibility, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { CLINIC_FACILITIES, CLINIC_INFO } from '../data/clinicInfo';

export function FacilitiesPage() {
  return (
    <>
      <SEO
        title="Clinic Facilities"
        description="Explore Crea Dental’s Marylebone clinic infrastructure: serene reception lounge, acoustic-insulated private treatment suites, and glass-enclosed sterilization wing."
      />
      <PageHero
        eyebrow="Clinic Infrastructure"
        title="Architectural calm engineered around clinical hygiene."
        description="Every suite at Crea Dental balances restorative acoustic serenity with hospital-grade infection control and ergonomic comfort."
        breadcrumbs={[{ label: 'Clinic Facilities' }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {CLINIC_FACILITIES.map((facility) => (
              <article
                key={facility.title}
                className="overflow-hidden rounded-3xl border border-[#E2E8E6] bg-white shadow-xs"
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-7">
                  <h2 className="font-[Manrope] text-xl font-bold text-[#243746]">
                    {facility.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#243746]/80">
                    {facility.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#F7F5F0] pt-4">
                    {facility.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[#075E5A]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#168C85]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0] p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#075E5A] text-white">
                <Accessibility className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-[Manrope] text-xl font-bold text-[#243746]">
                Accessibility &amp; Sensory Comfort
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#243746]/80">
                {CLINIC_INFO.accessibilityNote} Noise-reducing acoustic panels, gentle lighting
                presets, and unhurried scheduling help neurodivergent and anxious patients feel at
                ease.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D8E4E0] bg-[#EAF7F3]/70 p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#168C85] text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-[Manrope] text-xl font-bold text-[#243746]">
                Verifiable Sterilization Standards
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#243746]/80">
                Instruments undergo ultrasonic enzymatic cleaning, thermal disinfection, and
                barcoded Class-B vacuum autoclaving—with digital cycle verification logged for
                every single clinical room.
              </p>
              <Link
                to="/book"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#075E5A] hover:underline"
              >
                <Calendar className="h-4 w-4" />
                Schedule a clinic visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
