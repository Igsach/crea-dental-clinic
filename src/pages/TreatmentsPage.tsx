import { useState } from 'react';
import { Search } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { TreatmentCard } from '../components/TreatmentCard';
import { TREATMENT_CATEGORIES, TREATMENTS } from '../data/treatments';
import { TreatmentCategory } from '../types/clinic';

export function TreatmentsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | TreatmentCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = TREATMENTS.filter((treatment) => {
    const matchesCategory =
      selectedCategory === 'All' || treatment.category === selectedCategory;

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      treatment.name.toLowerCase().includes(q) ||
      treatment.tagline.toLowerCase().includes(q) ||
      treatment.overview.toLowerCase().includes(q) ||
      treatment.category.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Dental Treatments"
        description="Explore Crea Dental’s 12 specialized treatment pathways across implants, root canal therapy, teeth whitening, braces, clear aligners, crowns, bridges, paediatric and gum care."
      />

      <PageHero
        eyebrow="Clinical Services"
        title="Dental Treatments tailored to natural preservation and comfort."
        description="Search or filter our 12 specialized treatment pathways. Each treatment page outlines consultation steps, clinical procedures, and realistic expectations."
        breadcrumbs={[{ label: 'Dental Treatments' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Filters & Search */}
          <div className="flex flex-col gap-5 rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/70 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Treatment Categories">
              {TREATMENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === category
                      ? 'bg-[#075E5A] text-white shadow-xs'
                      : 'bg-white text-[#243746] hover:bg-[#EAF7F3] hover:text-[#075E5A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#075E5A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments (e.g. Implants, Aligners)..."
                aria-label="Search dental treatments"
                className="w-full rounded-full border border-[#D8E4E0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none lg:w-72"
              />
            </div>
          </div>

          {/* Count */}
          <p className="mt-6 text-xs font-medium text-[#243746]/65">
            Showing {filtered.length} of {TREATMENTS.length} treatments
          </p>

          {/* Grid */}
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.length > 0 ? (
              filtered.map((treatment) => (
                <TreatmentCard key={treatment.slug} treatment={treatment} />
              ))
            ) : (
              <div className="col-span-full rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/40 p-12 text-center">
                <p className="text-sm text-[#243746]/80">
                  No treatments matched your search criteria.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-3 text-sm font-semibold text-[#075E5A] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
