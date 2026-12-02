import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Info, Star } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { TESTIMONIALS } from '../data/testimonialsAndFaqs';

const CATEGORIES = ['All', 'Cosmetic', 'Restorative', 'Orthodontics', 'Periodontal', 'Paediatric'];

export function TestimonialsPage() {
  const [filter, setFilter] = useState('All');

  const visible = TESTIMONIALS.filter(
    (t) => filter === 'All' || t.category === filter
  );

  return (
    <>
      <SEO
        title="Patient Testimonials"
        description="Read illustrative patient stories reflecting calm communication, diagnostic clarity, and gentle specialist care at Crea Dental."
      />
      <PageHero
        eyebrow="Patient Experiences"
        title="Stories of Calm, Trust & Thoughtful Care"
        description="Reflections from patients visiting our cosmetic, restorative, orthodontic, endodontic, and paediatric clinics."
        breadcrumbs={[{ label: 'Patient Testimonials' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#E2E8E6] bg-[#F7F5F0] p-4 text-xs text-[#243746]/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
            <span>
              Crea Dental is a fictional showcase practice. These illustrative testimonials reflect
              the service ethos, communication standards, and comfort-first patient experience
              designed into the brand.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  filter === cat
                    ? 'bg-[#075E5A] text-white'
                    : 'border border-[#E2E8E6] bg-white text-[#243746] hover:bg-[#EAF7F3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E8E6] bg-[#F7F5F0]/45 p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[#168C85]">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-[#EAF7F3] px-3 py-1 text-[11px] font-semibold text-[#075E5A]">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-[#243746]/85">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#E2E8E6]/70 pt-4">
                  <p className="font-[Manrope] text-sm font-bold text-[#243746]">
                    {item.patientName}
                  </p>
                  <p className="text-xs font-medium text-[#168C85]">{item.treatment}</p>
                  <p className="mt-0.5 text-[11px] text-[#243746]/60">{item.visitContext}</p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-[#075E5A] p-8 text-center text-white sm:p-12">
            <h2 className="font-[Manrope] text-2xl font-bold text-white">
              Experience unhurried dentistry for yourself
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
              Schedule a 45-minute diagnostic consultation with our Marylebone clinical team.
            </p>
            <Link
              to="/book"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#075E5A] transition hover:bg-[#EAF7F3]"
            >
              <Calendar className="h-4 w-4" />
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
