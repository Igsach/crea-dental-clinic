import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Cpu } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { TECHNOLOGIES } from '../data/clinicInfo';

export function TechnologyPage() {
  return (
    <>
      <SEO
        title="Dental Technology"
        description="Discover Crea Dental’s digital dentistry suite: 3D CBCT cone-beam imaging, optical intraoral scanning, dental microscopy, and Class-B sterilization telemetry."
      />
      <PageHero
        eyebrow="Digital & Clinical Precision"
        title="Advanced Dental Technology designed for comfort and clarity."
        description="Technology at Crea Dental serves a single purpose: making diagnostics gentler, more accurate, and visually transparent for our patients."
        breadcrumbs={[{ label: 'Dental Technology' }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          {TECHNOLOGIES.map((tech, index) => (
            <div
              key={tech.id}
              className="grid items-center gap-10 rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/50 p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={tech.image}
                  alt={tech.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl border border-[#E2E8E6] object-cover"
                />
              </div>

              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                  <Cpu className="h-3.5 w-3.5" />
                  {tech.badge}
                </span>
                <h2 className="mt-4 font-[Manrope] text-2xl font-bold text-[#243746] sm:text-3xl">
                  {tech.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#243746]/80">
                  {tech.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {tech.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#243746]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#168C85]" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="rounded-3xl bg-[#075E5A] p-8 text-center text-white sm:p-12">
            <h2 className="font-[Manrope] text-2xl font-bold text-white sm:text-3xl">
              Experience 3D diagnostic clarity at your first visit
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
              See your teeth and gums in high-definition 3D on screen while your specialist walks
              you through every option without pressure.
            </p>
            <Link
              to="/book"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
            >
              <Calendar className="h-4 w-4" />
              Book Diagnostic Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
