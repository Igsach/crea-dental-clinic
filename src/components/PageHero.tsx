import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8E6] bg-gradient-to-b from-[#F7F5F0] to-white py-14 sm:py-20">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#EAF7F3] opacity-70 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#243746]/65">
          <Link to="/" className="hover:text-[#075E5A]">
            Home
          </Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-[#243746]/40" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#075E5A]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-[#075E5A]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#075E5A]">
            {eyebrow}
          </span>
          <h1 className="mt-4 font-[Manrope] text-3xl font-extrabold tracking-tight text-[#243746] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#243746]/80 sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}
