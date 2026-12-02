import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { WHY_CHOOSE_PILLARS } from '../data/clinicInfo';
import { DENTISTS } from '../data/dentists';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Our Clinic"
        description="Learn about Crea Dental’s clinical philosophy, multidisciplinary specialist care, hygiene standards, and calm patient-centric experience."
      />
      <PageHero
        eyebrow="About Crea Dental"
        title="A restorative sanctuary built around clinical honesty and quiet excellence."
        description="Crea Dental was established to bring together specialist-level restorative, cosmetic, orthodontic, and preventive dentistry inside a calm, architectural practice where patients feel heard."
        breadcrumbs={[{ label: 'About Our Clinic' }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="/images/about-interior.jpg"
                alt="Crea Dental calm architectural reception lounge"
                className="aspect-[4/3] w-full rounded-3xl border border-[#E2E8E6] object-cover shadow-sm"
              />
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-[Manrope] text-3xl font-bold text-[#243746]">
                Our Ethos: Conservative Dentistry, Transparent Advice
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#243746]/80">
                Too often, dental clinics force a choice between rushed clinical appointments or
                overly commercial cosmetic sales pitches. At Crea Dental, every recommendation is
                guided by biomimetic tooth preservation and evidence-based diagnostics.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#243746]/80">
                We allocate generous appointment lengths so you can inspect your 3D scans alongside
                your clinician, ask unhurried questions, and choose phased care that aligns with
                both your oral health and comfort.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  'Biomimetic preservation of natural tooth enamel whenever clinically viable',
                  'Coordinated internal collaboration across 4 dental specialties',
                  'Clear ethical communication with zero guaranteed-outcome promises',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-[#243746]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#168C85]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-[Manrope] text-3xl font-bold text-[#243746]">
              Four Pillars of Crea Dental Care
            </h2>
            <p className="mt-3 text-base text-[#243746]/75">
              Every touchpoint—from sterilization protocols to follow-up reviews—reflects these
              foundational standards.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="rounded-3xl border border-[#E2E8E6] bg-white p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF7F3] text-[#075E5A]">
                  {idx === 0 && <Sparkles className="h-5 w-5" />}
                  {idx === 1 && <HeartHandshake className="h-5 w-5" />}
                  {idx === 2 && <ShieldCheck className="h-5 w-5" />}
                  {idx === 3 && <CheckCircle2 className="h-5 w-5" />}
                </div>
                <h3 className="mt-5 font-[Manrope] text-lg font-bold text-[#243746]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#243746]/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 rounded-3xl bg-[#075E5A] p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-[Manrope] text-2xl font-bold text-white sm:text-3xl">
                Meet the {DENTISTS.length} specialists leading Crea Dental
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                Explore each clinician’s postgraduate credentials, clinical focus, and care
                philosophy before booking your visit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/dentists"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
              >
                Meet Our Dentists
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#168C85] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1fa199]"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
