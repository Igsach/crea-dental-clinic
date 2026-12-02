import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Microscope,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { TreatmentCard } from '../components/TreatmentCard';
import { DentistCard } from '../components/DentistCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { FAQAccordion } from '../components/FAQAccordion';
import { BookingForm } from '../components/BookingForm';
import { TREATMENTS } from '../data/treatments';
import { DENTISTS } from '../data/dentists';
import {
  CLINIC_FACILITIES,
  PATIENT_JOURNEY,
  TECHNOLOGIES,
  WHY_CHOOSE_PILLARS,
} from '../data/clinicInfo';
import { GALLERY_CASES } from '../data/gallery';
import { CLINIC_FAQS, TESTIMONIALS } from '../data/testimonialsAndFaqs';
import { GalleryCase } from '../types/clinic';

export function HomePage() {
  const [treatmentSearch, setTreatmentSearch] = useState('');
  const [lightboxItem, setLightboxItem] = useState<GalleryCase | null>(null);

  const featuredTreatments = TREATMENTS.filter((t) => {
    if (!treatmentSearch.trim()) return t.featured;
    const q = treatmentSearch.toLowerCase();
    return (
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.tagline.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <SEO
        title="Crea Dental | Luxury General, Restorative & Cosmetic Dentistry"
        description="Your Smile Deserves Exceptional Care. Discover Crea Dental — private general, restorative, and cosmetic dentistry with 3D diagnostics in calm Marylebone suites."
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F5F0] via-white to-[#EAF7F3]/60 pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div
          className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#EAF7F3] opacity-70 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="animate-fade-up lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D8E4E0] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#075E5A] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#168C85]" />
                General · Restorative · Cosmetic Dentistry
              </span>

              <h1 className="mt-6 font-[Manrope] text-4xl font-extrabold leading-[1.1] tracking-tight text-[#243746] sm:text-5xl lg:text-[3.5rem]">
                Your Smile Deserves{' '}
                <span className="text-[#075E5A]">Exceptional Care.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#243746]/80 sm:text-lg">
                Crea Dental pairs unhurried clinical consultations and 3D digital diagnostics with
                calm architectural treatment suites—delivering thoughtful, patient-centric dental
                care tailored to your natural smile.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-7 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#168C85]"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Consultation
                </Link>
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 rounded-full border border-[#075E5A]/30 bg-white px-7 py-4 text-sm font-semibold text-[#075E5A] transition hover:border-[#075E5A] hover:bg-[#EAF7F3]"
                >
                  Explore Treatments
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E2E8E6] pt-7 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#243746]/80">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#168C85]" />
                  Class-B Sterile Suites
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#243746]/80">
                  <Cpu className="h-4 w-4 shrink-0 text-[#168C85]" />
                  3D CBCT &amp; Optical Scans
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#243746]/80">
                  <HeartHandshake className="h-4 w-4 shrink-0 text-[#168C85]" />
                  45-Min Consultations
                </div>
              </div>
            </div>

            {/* Hero Editorial Visual */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#E2E8E6] bg-white p-3 shadow-[0_28px_60px_rgba(7,94,90,0.12)]">
                <img
                  src="/images/about-interior.jpg"
                  alt="Sunlit reception lounge and consultation space at Crea Dental"
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                />
                <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/60 bg-white/92 p-4 shadow-lg backdrop-blur-md sm:left-8 sm:right-auto sm:max-w-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#168C85]">
                    Marylebone Clinical Studio
                  </p>
                  <p className="mt-1 font-[Manrope] text-sm font-bold text-[#243746]">
                    Multidisciplinary specialists under one tranquil roof
                  </p>
                  <Link
                    to="/facilities"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#075E5A] hover:underline"
                  >
                    Tour our clinic facilities
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT CREA DENTAL */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]">
                <img
                  src="/images/tech-suite.jpg"
                  alt="Crea Dental private treatment suite with 3D intraoral digital scanner"
                  loading="lazy"
                  className="aspect-[4/4.5] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                About Crea Dental
              </span>
              <h2 className="mt-4 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
                Thoughtful dentistry rooted in preservation, clarity, and calm.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#243746]/80">
                Founded to replace hurried clinical routines with restorative craftsmanship and
                genuine human warmth, Crea Dental brings together general, cosmetic, orthodontic,
                and surgical specialists in an architectural wellness setting.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#243746]/80">
                We prioritize conserving natural tooth structure, explaining every diagnostic scan
                plainly, and providing realistic, individualized options without pressure.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F7F5F0] p-5">
                  <p className="font-[Manrope] text-2xl font-extrabold text-[#075E5A]">12</p>
                  <p className="mt-1 text-sm font-medium text-[#243746]">
                    Dedicated clinical &amp; cosmetic treatment pathways
                  </p>
                </div>
                <div className="rounded-2xl bg-[#EAF7F3] p-5">
                  <p className="font-[Manrope] text-2xl font-extrabold text-[#075E5A]">100%</p>
                  <p className="mt-1 text-sm font-medium text-[#243746]">
                    Digital optical scanning &amp; written care plans prior to treatment
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#168C85]"
                >
                  Discover Our Philosophy
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/treatment-information"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8E4E0] px-6 py-3 text-sm font-semibold text-[#075E5A] transition hover:bg-[#F7F5F0]"
                >
                  Patient Care Charter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED DENTAL TREATMENTS */}
      <section className="bg-[#F7F5F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                Featured Treatments
              </span>
              <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
                Comprehensive care from preventive hygiene to full smile restoration.
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#075E5A]" />
                <input
                  type="search"
                  value={treatmentSearch}
                  onChange={(e) => setTreatmentSearch(e.target.value)}
                  placeholder="Search treatments..."
                  aria-label="Search treatments"
                  className="w-full rounded-full border border-[#D8E4E0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none sm:w-64"
                />
              </div>
              <Link
                to="/treatments"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#075E5A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#168C85]"
              >
                All 12 Treatments
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTreatments.length > 0 ? (
              featuredTreatments.map((treatment) => (
                <TreatmentCard key={treatment.slug} treatment={treatment} />
              ))
            ) : (
              <div className="col-span-full rounded-3xl border border-[#E2E8E6] bg-white p-10 text-center">
                <p className="text-sm text-[#243746]/80">
                  No treatments matched “{treatmentSearch}”.
                </p>
                <button
                  type="button"
                  onClick={() => setTreatmentSearch('')}
                  className="mt-3 text-sm font-semibold text-[#075E5A] hover:underline"
                >
                  Reset search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. MEET OUR DENTISTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                Clinical Team
              </span>
              <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
                Meet our specialist-led dental team.
              </h2>
              <p className="mt-3 text-base text-[#243746]/75">
                Experienced clinicians collaborating across cosmetic, prosthodontic, orthodontic,
                endodontic, and paediatric disciplines.
              </p>
            </div>
            <Link
              to="/dentists"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075E5A] hover:text-[#168C85]"
            >
              Full Dentist Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DENTISTS.map((dentist) => (
              <DentistCard key={dentist.slug} dentist={dentist} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE CREA DENTAL */}
      <section className="bg-[#075E5A] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#EAF7F3]">
              Why Choose Crea Dental
            </span>
            <h2 className="mt-4 font-[Manrope] text-3xl font-bold text-white sm:text-4xl">
              Clinical rigour designed around patient trust and comfort.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-white/15 bg-white/8 p-7 backdrop-blur-xs"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#168C85] font-[Manrope] text-sm font-bold text-white">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-[Manrope] text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ADVANCED DENTAL TECHNOLOGY & CLINIC INFRASTRUCTURE */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Technology column */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                <Microscope className="h-3.5 w-3.5" />
                Advanced Dental Technology
              </span>
              <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
                Diagnostic precision that makes care gentler and clearer.
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {TECHNOLOGIES.map((tech) => (
                  <div
                    key={tech.id}
                    className="rounded-2xl border border-[#E2E8E6] bg-[#F7F5F0]/55 p-5"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#168C85]">
                      {tech.badge}
                    </span>
                    <h3 className="mt-1.5 font-[Manrope] text-base font-bold text-[#243746]">
                      {tech.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#243746]/75">
                      {tech.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#075E5A] hover:text-[#168C85]"
                >
                  Explore all clinical technologies
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Clinic Infrastructure column */}
            <div className="lg:col-span-5">
              <div className="h-full rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                    <Award className="h-3.5 w-3.5" />
                    Clinic Infrastructure
                  </span>
                  <h3 className="mt-4 font-[Manrope] text-2xl font-bold text-[#243746]">
                    Hospital-grade sterilization meets tranquil hospitality.
                  </h3>
                  <img
                    src="/images/facility-sterilization.jpg"
                    alt="Crea Dental glass-enclosed Class-B sterilization bay"
                    loading="lazy"
                    className="mt-5 aspect-[16/10] w-full rounded-2xl object-cover"
                  />
                  <ul className="mt-5 space-y-2.5">
                    {CLINIC_FACILITIES.map((facility) => (
                      <li
                        key={facility.title}
                        className="flex items-start gap-2.5 text-sm text-[#243746]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#168C85]" />
                        <span>
                          <strong className="text-[#243746]">{facility.title}:</strong>{' '}
                          {facility.highlights[0]} &amp; {facility.highlights[1].toLowerCase()}.
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/facilities"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#075E5A] hover:text-[#168C85]"
                >
                  View Clinic Facilities
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PATIENT JOURNEY */}
      <section className="bg-[#EAF7F3]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
              Patient Journey
            </span>
            <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
              From your first conversation to long-term preventive peace of mind.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PATIENT_JOURNEY.map((stage) => (
              <div
                key={stage.step}
                className="rounded-3xl border border-[#D8E4E0] bg-white p-7 shadow-xs"
              >
                <span className="font-[Manrope] text-3xl font-extrabold text-[#168C85]/45">
                  {stage.step}
                </span>
                <h3 className="mt-4 font-[Manrope] text-lg font-bold text-[#243746]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#243746]/80">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BEFORE & AFTER GALLERY PREVIEW */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                Visual Reference Gallery
              </span>
              <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
                Before &amp; After Illustrative Comparisons
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#243746]/75">
                Interactive educational comparisons illustrating alignment and enamel shade concepts.
                Clearly labeled as illustrative demonstrations—never fabricated clinical outcomes.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#075E5A]/30 px-5 py-2.5 text-sm font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
            >
              Open Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {GALLERY_CASES.slice(0, 2).map((item) => (
              <BeforeAfterSlider
                key={item.id}
                item={item}
                onOpenLightbox={setLightboxItem}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="bg-[#F7F5F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                Patient Reflections
              </span>
              <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
                Words from patients who value calm, honest care.
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075E5A] hover:text-[#168C85]"
            >
              Read all patient stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E8E6] bg-white p-7"
              >
                <div>
                  <div className="flex gap-1 text-[#168C85]" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#243746]/85">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#F7F5F0] pt-4">
                  <p className="font-[Manrope] text-sm font-bold text-[#243746]">
                    {item.patientName}
                  </p>
                  <p className="text-xs text-[#168C85]">{item.treatment}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
              Common Questions
            </span>
            <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
              Clear answers before you visit.
            </h2>
          </div>

          <div className="mt-10">
            <FAQAccordion items={CLINIC_FAQS.slice(0, 4)} />
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/faqs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075E5A] hover:text-[#168C85]"
            >
              Browse all frequently asked questions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. APPOINTMENT CONSULTATION SECTION */}
      <section className="bg-gradient-to-b from-[#EAF7F3]/70 to-[#F7F5F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                Private Consultation Request
              </span>
              <h2 className="mt-4 font-[Manrope] text-3xl font-bold text-[#243746] sm:text-4xl">
                Begin with an unhurried diagnostic consultation.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#243746]/80">
                Select your treatment interest, preferred specialist, and convenient time window.
                Our demonstration booking portal validates your preferences and generates an
                instant preview confirmation.
              </p>

              <ul className="mt-8 space-y-3 text-sm text-[#243746]/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168C85]" />
                  45-minute dedicated diagnostic &amp; conversation time
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168C85]" />
                  3D optical scan &amp; clear visual findings walkthrough
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168C85]" />
                  Transparent written treatment options with zero obligation
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <BookingForm compact />
            </div>
          </div>
        </div>
      </section>

      <GalleryLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
