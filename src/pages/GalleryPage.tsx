import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Info } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { GALLERY_CASES } from '../data/gallery';
import { GalleryCase } from '../types/clinic';

const GALLERY_FILTERS: ('All' | GalleryCase['category'])[] = [
  'All',
  'Orthodontics',
  'Cosmetic',
  'Restorative',
];

export function GalleryPage() {
  const [category, setCategory] = useState<'All' | GalleryCase['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryCase | null>(null);

  const visibleCases = GALLERY_CASES.filter(
    (item) => category === 'All' || item.category === category
  );

  return (
    <>
      <SEO
        title="Before & After Gallery"
        description="Explore interactive Before & After illustrative dental comparisons at Crea Dental with category filters, draggable comparison sliders, side-by-side mode, and lightbox inspection."
      />

      <PageHero
        eyebrow="Illustrative Visual Reference"
        title="Before & After Demonstration Gallery"
        description="Use the interactive slider, side-by-side toggle, and lightbox view to explore treatment planning concepts across alignment, enamel brightness, and smile harmony."
        breadcrumbs={[{ label: 'Before & After Gallery' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Prominent Ethical Disclosure Banner */}
          <div className="mb-8 flex items-start gap-3 rounded-3xl border border-[#D8E4E0] bg-[#EAF7F3]/70 p-5 text-sm text-[#243746]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#075E5A]" />
            <div>
              <p className="font-semibold text-[#075E5A]">
                Illustrative Demonstration Imagery — Educational Reference Only
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#243746]/80">
                The visual comparisons below are clearly marked illustrative demonstrations created
                solely to help patients understand dental treatment concepts. They are not
                photographs of real patients and do not promise or guarantee individual clinical
                outcomes.
              </p>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                    category === cat
                      ? 'bg-[#075E5A] text-white'
                      : 'border border-[#E2E8E6] bg-[#F7F5F0]/60 text-[#243746] hover:bg-[#EAF7F3]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium text-[#243746]/65">
              Showing {visibleCases.length} illustrative{' '}
              {visibleCases.length === 1 ? 'reference' : 'references'}
            </span>
          </div>

          {/* Gallery Cards */}
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {visibleCases.map((item) => (
              <BeforeAfterSlider
                key={item.id}
                item={item}
                onOpenLightbox={setLightboxItem}
              />
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-[#F7F5F0] p-8 text-center sm:p-12">
            <h2 className="font-[Manrope] text-2xl font-bold text-[#243746]">
              Discuss realistic options tailored to your own smile
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#243746]/80">
              During a 3D diagnostic consultation, your specialist evaluates enamel thickness, gum
              contours, and bite balance to advise what is genuinely suitable for you.
            </p>
            <Link
              to="/book"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#168C85]"
            >
              <Calendar className="h-4 w-4" />
              Request Private Consultation
            </Link>
          </div>
        </div>
      </section>

      <GalleryLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
