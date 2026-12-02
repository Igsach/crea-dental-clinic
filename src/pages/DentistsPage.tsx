import { useState } from 'react';
import { Search } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { DentistCard } from '../components/DentistCard';
import { DENTISTS } from '../data/dentists';

const SPECIALTY_FILTERS = [
  'All',
  'Cosmetic & Restorative',
  'Implants & Prosthodontics',
  'Orthodontics',
  'Endodontics & Paediatric',
];

export function DentistsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredDentists = DENTISTS.filter((d) => {
    const matchesSearch =
      !search.trim() ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase()) ||
      d.shortBio.toLowerCase().includes(search.toLowerCase()) ||
      d.languages.some((l) => l.toLowerCase().includes(search.toLowerCase()));

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Cosmetic & Restorative' && d.slug === 'dr-elena-vance') ||
      (filter === 'Implants & Prosthodontics' && d.slug === 'dr-marcus-chen') ||
      (filter === 'Orthodontics' && d.slug === 'dr-priya-nair') ||
      (filter === 'Endodontics & Paediatric' && d.slug === 'dr-julian-mercer');

    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <SEO
        title="Meet Our Dentists"
        description="Meet Crea Dental’s specialist-led clinical team across cosmetic dentistry, prosthodontics, dental implants, orthodontics, endodontics, and paediatric care."
      />
      <PageHero
        eyebrow="Dentist Directory"
        title="Meet our multidisciplinary clinical team."
        description="Every clinician at Crea Dental combines postgraduate specialist training with an unhurried, reassuring chairside approach."
        breadcrumbs={[{ label: 'Meet Our Dentists' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Search & Specialty Filter Bar */}
          <div className="flex flex-col gap-4 rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/60 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {SPECIALTY_FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    filter === item
                      ? 'bg-[#075E5A] text-white'
                      : 'bg-white text-[#243746] hover:bg-[#EAF7F3] hover:text-[#075E5A]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#075E5A]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clinician or language..."
                aria-label="Search dentists"
                className="w-full rounded-full border border-[#D8E4E0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none lg:w-64"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filteredDentists.length > 0 ? (
              filteredDentists.map((dentist) => (
                <DentistCard key={dentist.slug} dentist={dentist} />
              ))
            ) : (
              <div className="col-span-full rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/50 p-12 text-center">
                <p className="text-sm text-[#243746]/80">
                  No clinicians matched your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('All');
                    setSearch('');
                  }}
                  className="mt-3 text-sm font-semibold text-[#075E5A] hover:underline"
                >
                  Show all dentists
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
