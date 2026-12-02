import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Search } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { FAQAccordion } from '../components/FAQAccordion';
import { CLINIC_FAQS } from '../data/testimonialsAndFaqs';
import { ClinicFAQ } from '../types/clinic';

const FAQ_CATEGORIES: ('All' | ClinicFAQ['category'])[] = [
  'All',
  'First Visit',
  'Appointments',
  'Treatments',
  'Comfort & Safety',
  'Fees & Insurance',
];

export function FaqsPage() {
  const [category, setCategory] = useState<'All' | ClinicFAQ['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = CLINIC_FAQS.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SEO
        title="FAQs"
        description="Answers to common questions about Crea Dental appointments, first consultations, dental anxiety support, sterilization, and transparent treatment fees."
      />
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Clear, straightforward answers."
        description="Browse questions about your initial visit, comfort options, hygiene standards, and treatment planning."
        breadcrumbs={[{ label: 'FAQs' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/70 p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    category === cat
                      ? 'bg-[#075E5A] text-white'
                      : 'bg-white text-[#243746] hover:bg-[#EAF7F3]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#075E5A]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-full border border-[#D8E4E0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#243746] focus:border-[#075E5A] focus:outline-none md:w-60"
              />
            </div>
          </div>

          <div className="mt-8">
            {filtered.length > 0 ? (
              <FAQAccordion items={filtered} />
            ) : (
              <div className="rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/40 p-10 text-center">
                <p className="text-sm text-[#243746]/80">No questions matched “{query}”.</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                  className="mt-3 text-sm font-semibold text-[#075E5A] hover:underline"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#D8E4E0] bg-[#EAF7F3]/70 p-7 sm:flex-row">
            <div>
              <h2 className="font-[Manrope] text-lg font-bold text-[#243746]">
                Still have a specific clinical question?
              </h2>
              <p className="mt-1 text-sm text-[#243746]/80">
                Contact our concierge desk or request a private consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-full border border-[#075E5A] bg-white px-5 py-2.5 text-sm font-semibold text-[#075E5A] transition hover:bg-[#F7F5F0]"
              >
                Contact Us
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#168C85]"
              >
                <Calendar className="h-4 w-4" />
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
