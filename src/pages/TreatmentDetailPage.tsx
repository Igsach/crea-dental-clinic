import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Info,
  Stethoscope,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { FAQAccordion } from '../components/FAQAccordion';
import { getTreatmentBySlug, TREATMENTS } from '../data/treatments';
import { getDentistBySlug } from '../data/dentists';

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = slug ? getTreatmentBySlug(slug) : undefined;

  if (!treatment) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <SEO title="Treatment Not Found" description="Requested treatment page could not be found." />
        <h1 className="font-[Manrope] text-3xl font-bold text-[#243746]">
          Treatment page not found
        </h1>
        <p className="mt-3 text-sm text-[#243746]/75">
          Explore all 12 treatments available at Crea Dental.
        </p>
        <Link
          to="/treatments"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          View All Treatments
        </Link>
      </section>
    );
  }

  const leadDentist = getDentistBySlug(treatment.leadDentistSlug);
  const otherTreatments = TREATMENTS.filter(
    (t) => t.slug !== treatment.slug && t.category === treatment.category
  ).slice(0, 3);

  return (
    <>
      <SEO
        title={treatment.name}
        description={`${treatment.name} at Crea Dental: ${treatment.tagline} Review procedure steps, consultation process, and specialist details.`}
      />

      <PageHero
        eyebrow={treatment.category}
        title={treatment.name}
        description={treatment.tagline}
        breadcrumbs={[
          { label: 'Dental Treatments', to: '/treatments' },
          { label: treatment.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to={`/book?treatment=${treatment.slug}${leadDentist ? `&dentist=${leadDentist.slug}` : ''}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#168C85]"
          >
            <Calendar className="h-4 w-4" />
            Book {treatment.shortTitle} Consultation
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E4E0] bg-white px-4 py-2.5 text-xs font-medium text-[#243746]">
            <Clock className="h-3.5 w-3.5 text-[#168C85]" />
            Typical timeline: {treatment.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E4E0] bg-white px-4 py-2.5 text-xs font-medium text-[#243746]">
            <CalendarCheck className="h-3.5 w-3.5 text-[#168C85]" />
            {treatment.visits}
          </span>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Main Clinical Information */}
            <div className="space-y-14 lg:col-span-8">
              {/* 1. Treatment Overview */}
              <div>
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746] sm:text-3xl">
                  Treatment Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#243746]/85">
                  {treatment.overview}
                </p>
              </div>

              {/* 2. Common Reasons for Consultation */}
              <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/70 p-7 sm:p-8">
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                  Common Reasons for Consultation
                </h2>
                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {treatment.reasonsForConsultation.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8E6] bg-white p-4 text-sm text-[#243746]/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#168C85]" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Procedure Overview */}
              <div>
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746] sm:text-3xl">
                  Procedure Overview
                </h2>
                <p className="mt-2 text-sm text-[#243746]/75">
                  Every step is paced calmly and explained clearly beforehand.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {treatment.procedureOverview.map((step) => (
                    <div
                      key={step.step}
                      className="rounded-3xl border border-[#E2E8E6] bg-white p-6"
                    >
                      <span className="inline-flex rounded-full bg-[#EAF7F3] px-3 py-1 font-[Manrope] text-xs font-bold text-[#075E5A]">
                        Stage {step.step}
                      </span>
                      <h3 className="mt-3 font-[Manrope] text-lg font-bold text-[#243746]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#243746]/80">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Consultation Process */}
              <div className="rounded-3xl border border-[#D8E4E0] bg-[#EAF7F3]/50 p-7 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Stethoscope className="h-5 w-5 text-[#075E5A]" />
                  <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                    What Your Consultation Involves
                  </h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {treatment.consultationProcess.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#243746]/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. Treatment FAQs */}
              <div>
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5">
                  <FAQAccordion items={treatment.faqs} />
                </div>
              </div>

              {/* Ethical Clinical Disclosure */}
              <div className="flex items-start gap-3 rounded-2xl border border-[#E2E8E6] bg-[#F7F5F0] p-5 text-xs leading-relaxed text-[#243746]/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
                <span>
                  <strong>Clinical Suitability Notice:</strong> All treatment descriptions are for
                  general patient education. Individual anatomical factors, bone or gum health, and
                  personal healing responses vary; therefore, specific clinical outcomes cannot be
                  guaranteed prior to an in-person diagnostic assessment.
                </span>
              </div>
            </div>

            {/* Sidebar: Relevant Dentist Profile & Appointment CTA */}
            <aside className="space-y-6 lg:col-span-4">
              {leadDentist && (
                <div className="rounded-3xl border border-[#E2E8E6] bg-white p-6 shadow-sm">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#168C85]">
                    Lead Clinician for {treatment.shortTitle}
                  </span>

                  <div className="mt-4 flex items-center gap-4">
                    <img
                      src={leadDentist.image}
                      alt={leadDentist.name}
                      className="h-20 w-20 rounded-2xl object-cover object-top"
                    />
                    <div>
                      <h3 className="font-[Manrope] text-lg font-bold text-[#243746]">
                        {leadDentist.name}
                      </h3>
                      <p className="text-xs font-medium text-[#168C85]">{leadDentist.role}</p>
                      <p className="mt-1 text-[11px] text-[#243746]/65">
                        {leadDentist.experience}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#243746]/80">
                    {leadDentist.shortBio}
                  </p>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <Link
                      to={`/dentists/${leadDentist.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8E4E0] px-4 py-2.5 text-xs font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
                    >
                      View Full Dentist Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {/* Appointment CTA Card */}
              <div className="sticky top-28 rounded-3xl bg-[#075E5A] p-7 text-white shadow-lg">
                <h3 className="font-[Manrope] text-xl font-bold text-white">
                  Considering {treatment.name}?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Arrange a private consultation to receive a tailored clinical assessment, 3D scan
                  walkthrough, and clear written options.
                </p>
                <Link
                  to={`/book?treatment=${treatment.slug}${leadDentist ? `&dentist=${leadDentist.slug}` : ''}`}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
                >
                  <Calendar className="h-4 w-4" />
                  Book Consultation
                </Link>
                <Link
                  to="/treatment-information"
                  className="mt-3 block text-center text-xs font-medium text-[#EAF7F3] hover:underline"
                >
                  Read pre-visit &amp; comfort guide
                </Link>
              </div>

              {otherTreatments.length > 0 && (
                <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/60 p-6">
                  <h3 className="font-[Manrope] text-sm font-bold uppercase tracking-wider text-[#243746]">
                    Related {treatment.category} Care
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {otherTreatments.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={`/treatments/${item.slug}`}
                          className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#243746] transition hover:text-[#075E5A]"
                        >
                          {item.name}
                          <ArrowRight className="h-4 w-4 text-[#168C85]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
