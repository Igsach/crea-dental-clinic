import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { FAQAccordion } from '../components/FAQAccordion';
import { GALLERY_CASES } from '../data/gallery';
import { getTreatmentBySlug } from '../data/treatments';
import { getDentistBySlug } from '../data/dentists';
import { GalleryCase } from '../types/clinic';

const SMILE_PILLARS = [
  {
    step: '01',
    title: 'Align Conservatively',
    detail:
      'Subtle clear aligner therapy gently positions crowded or rotated teeth first, minimizing or eliminating the need to drill healthy enamel.',
  },
  {
    step: '02',
    title: 'Brighten Natural Enamel',
    detail:
      'Supervised teeth whitening lifts intrinsic tones smoothly so any subsequent edge bonding or porcelain matches a luminous natural baseline.',
  },
  {
    step: '03',
    title: 'Refine Edge Harmony',
    detail:
      'Micro-layered composite bonding or ultra-thin ceramic veneers restore worn incisal contours while respecting facial lip dynamics.',
  },
];

export function SmileMakeoverPage() {
  const [lightboxItem, setLightboxItem] = useState<GalleryCase | null>(null);
  const smileTreatment = getTreatmentBySlug('smile-makeover');
  const leadDentist = getDentistBySlug('dr-elena-vance');

  return (
    <>
      <SEO
        title="Smile Makeover"
        description="Explore bespoke, minimally invasive Smile Makeover planning at Crea Dental — combining digital facial harmony, aligners, whitening, and artisan ceramics."
      />

      <PageHero
        eyebrow="Flagship Aesthetic Planning"
        title="Smile Makeover designed for natural expression, never artificial symmetry."
        description="Our Smile Makeover approach sequences alignment, brightening, and micro-restorative artistry to celebrate your facial proportions while conserving healthy tooth biology."
        breadcrumbs={[{ label: 'Smile Makeover' }]}
      >
        <div className="flex flex-wrap gap-4">
          <Link
            to="/book?treatment=smile-makeover&dentist=dr-elena-vance"
            className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#168C85]"
          >
            <Calendar className="h-4 w-4" />
            Book Smile Design Consultation
          </Link>
          <Link
            to="/treatments/smile-makeover"
            className="inline-flex items-center gap-2 rounded-full border border-[#D8E4E0] bg-white px-6 py-3.5 text-sm font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
          >
            Clinical Treatment Summary
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      {/* ABC Conservative Approach */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
              <Layers className="h-3.5 w-3.5" />
              Conservative Sequencing
            </span>
            <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746]">
              The Align · Brighten · Contour Philosophy
            </h2>
            <p className="mt-3 text-base text-[#243746]/80">
              Rather than jumping straight to aggressive crowns or heavy veneers, we frequently
              phase treatments gently to protect natural tooth structure.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SMILE_PILLARS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/60 p-7"
              >
                <span className="font-[Manrope] text-3xl font-extrabold text-[#168C85]/50">
                  {item.step}
                </span>
                <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#243746]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#243746]/80">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Illustrative Smile Makeover Gallery Preview */}
      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
                <Sparkles className="h-3.5 w-3.5" />
                Illustrative Demonstrations
              </span>
              <h2 className="mt-3 font-[Manrope] text-3xl font-bold text-[#243746]">
                Preview Subtle, Natural Aesthetic Balance
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075E5A] hover:underline"
            >
              Open Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {GALLERY_CASES.slice(1, 3).map((item) => (
              <BeforeAfterSlider
                key={item.id}
                item={item}
                onOpenLightbox={setLightboxItem}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lead Clinician & FAQs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {leadDentist && (
                <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/70 p-7">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#168C85]">
                    Smile Design Lead
                  </span>
                  <div className="mt-4 flex items-center gap-4">
                    <img
                      src={leadDentist.image}
                      alt={leadDentist.name}
                      className="h-24 w-24 rounded-2xl object-cover object-top"
                    />
                    <div>
                      <h3 className="font-[Manrope] text-xl font-bold text-[#243746]">
                        {leadDentist.name}
                      </h3>
                      <p className="text-xs font-medium text-[#168C85]">{leadDentist.role}</p>
                      <p className="mt-1 text-xs text-[#243746]/70">{leadDentist.credentials}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#243746]/80">
                    {leadDentist.shortBio}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-[#243746]/80">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#168C85]" />
                      Digital facial &amp; lip-line proportion mapping
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#168C85]" />
                      Collaborative multidisciplinary review with Orthodontics
                    </li>
                  </ul>
                  <Link
                    to={`/dentists/${leadDentist.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#075E5A] hover:underline"
                  >
                    Read Dr. Vance’s full profile
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
                Smile Makeover Planning FAQs
              </h2>
              <div className="mt-6">
                <FAQAccordion items={smileTreatment?.faqs || []} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <GalleryLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
