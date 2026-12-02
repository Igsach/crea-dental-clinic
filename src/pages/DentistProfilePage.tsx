import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  GraduationCap,
  Languages,
  Quote,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { getDentistBySlug } from '../data/dentists';
import { TREATMENTS } from '../data/treatments';
import { TreatmentCard } from '../components/TreatmentCard';

export function DentistProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const dentist = slug ? getDentistBySlug(slug) : undefined;

  if (!dentist) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <SEO title="Clinician Not Found" description="Requested clinician profile could not be found." />
        <h1 className="font-[Manrope] text-3xl font-bold text-[#243746]">
          Clinician profile not found
        </h1>
        <p className="mt-3 text-sm text-[#243746]/75">
          Please browse our full clinical team directory.
        </p>
        <Link
          to="/dentists"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dentist Directory
        </Link>
      </section>
    );
  }

  const relatedTreatments = TREATMENTS.filter((t) =>
    dentist.treatmentSlugs.includes(t.slug)
  );

  return (
    <>
      <SEO
        title={`${dentist.name} | ${dentist.role}`}
        description={`${dentist.name} (${dentist.credentials}) — ${dentist.specialty} at Crea Dental. ${dentist.shortBio}`}
      />

      <section className="border-b border-[#E2E8E6] bg-gradient-to-b from-[#F7F5F0] to-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/dentists"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#075E5A] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Crea Dental Specialists
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E2E8E6] bg-white p-2.5 shadow-sm">
                <img
                  src={dentist.image}
                  alt={dentist.name}
                  className="aspect-[4/4.4] w-full rounded-2xl object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold text-[#075E5A]">
                {dentist.specialty}
              </span>
              <h1 className="mt-4 font-[Manrope] text-3xl font-extrabold text-[#243746] sm:text-5xl">
                {dentist.name}
              </h1>
              <p className="mt-2 text-base font-semibold text-[#168C85]">{dentist.role}</p>
              <p className="mt-1 text-sm text-[#243746]/70">{dentist.credentials}</p>

              <p className="mt-6 text-base leading-relaxed text-[#243746]/85">
                {dentist.fullBio}
              </p>

              <blockquote className="mt-6 flex items-start gap-3 rounded-2xl border border-[#D8E4E0] bg-[#F7F5F0] p-5">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#168C85]" />
                <p className="text-sm italic leading-relaxed text-[#243746]">
                  {dentist.philosophy}
                </p>
              </blockquote>

              <div className="mt-7 flex flex-wrap gap-6 text-sm text-[#243746]/80">
                <div className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#168C85]" />
                  <span>
                    <strong className="text-[#243746]">Clinic Days:</strong> {dentist.availability}
                  </span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <Languages className="h-4 w-4 text-[#168C85]" />
                  <span>
                    <strong className="text-[#243746]">Languages:</strong>{' '}
                    {dentist.languages.join(', ')}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={`/book?dentist=${dentist.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#168C85]"
                >
                  <Calendar className="h-4 w-4" />
                  Request Consultation with {dentist.name.split(' ').slice(0, 2).join(' ')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/60 p-7">
                <div className="flex items-center gap-2.5 text-[#075E5A]">
                  <GraduationCap className="h-5 w-5" />
                  <h2 className="font-[Manrope] text-xl font-bold text-[#243746]">
                    Education &amp; Postgraduate Training
                  </h2>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-[#243746]/85">
                  {dentist.education.map((edu) => (
                    <li
                      key={edu}
                      className="rounded-2xl border border-[#E2E8E6] bg-white px-4 py-3"
                    >
                      {edu}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                  Primary Clinical Focus Areas
                </h2>
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#075E5A] hover:underline"
                >
                  All Treatments
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {relatedTreatments.map((treatment) => (
                  <TreatmentCard key={treatment.slug} treatment={treatment} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
