import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, Phone, X, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';
import { Logo } from './Logo';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Smile Makeover', to: '/smile-makeover' },
  { label: 'Dentists', to: '/dentists' },
  { label: 'Before & After', to: '/gallery' },
];

const CLINIC_DROPDOWN = [
  { label: 'About Our Clinic', to: '/about' },
  { label: 'Dental Technology', to: '/technology' },
  { label: 'Clinic Facilities', to: '/facilities' },
  { label: 'Treatment Information', to: '/treatment-information' },
  { label: 'Patient Testimonials', to: '/testimonials' },
  { label: 'FAQs', to: '/faqs' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clinicMenuOpen, setClinicMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setClinicMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top concise concierge strip */}
      <div className="bg-[#075E5A] text-white/90">
        <div className="mx-auto hidden max-w-7xl items-center justify-between px-6 py-2 text-xs md:flex">
          <div className="flex items-center gap-6">
            <span>{CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}</span>
            <span className="text-white/40">|</span>
            <span>Mon–Fri 08:30–19:00 · Sat 09:00–16:00</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-[#EAF7F3]"
            >
              <Phone className="h-3.5 w-3.5" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <a
              href={CLINIC_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#EAF7F3] transition hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Concierge
            </a>
          </div>
        </div>
        {/* Mobile single-line marquee */}
        <div className="crea-marquee overflow-hidden whitespace-nowrap py-1.5 text-xs md:hidden" aria-label="Clinic hours and concierge contact">
          <div className="crea-marquee-track">
            {[0, 1].map((dup) => (
              <span key={dup} aria-hidden={dup === 1} className="inline-flex items-center gap-5 pr-7">
                <span>{CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}</span>
                <span className="h-1 w-1 rounded-full bg-[#EAF7F3]/70" aria-hidden="true" />
                <span>Mon–Fri 08:30–19:00 · Sat 09:00–16:00</span>
                <span className="h-1 w-1 rounded-full bg-[#EAF7F3]/70" aria-hidden="true" />
                <a href={CLINIC_INFO.phoneHref} tabIndex={dup === 1 ? -1 : undefined} className="inline-flex items-center gap-1.5 font-medium text-white">
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <span className="h-1 w-1 rounded-full bg-[#EAF7F3]/70" aria-hidden="true" />
                <a href={CLINIC_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" tabIndex={dup === 1 ? -1 : undefined} className="inline-flex items-center gap-1.5 font-medium text-[#EAF7F3]">
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  WhatsApp Concierge
                </a>
                <span className="h-1 w-1 rounded-full bg-[#EAF7F3]/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#E2E8E6] bg-white/95 shadow-sm backdrop-blur-md'
            : 'border-[#E2E8E6]/70 bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" aria-label="Crea Dental Home" className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
            {PRIMARY_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#EAF7F3] text-[#075E5A]'
                      : 'text-[#243746] hover:bg-[#F7F5F0] hover:text-[#075E5A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Clinic & Patient Info Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setClinicMenuOpen(true)}
              onMouseLeave={() => setClinicMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setClinicMenuOpen((prev) => !prev)}
                aria-expanded={clinicMenuOpen}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-[#243746] transition hover:bg-[#F7F5F0] hover:text-[#075E5A]"
              >
                Our Clinic
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${clinicMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {clinicMenuOpen && (
                <div className="absolute left-0 top-full w-60 pt-2">
                  <div className="rounded-2xl border border-[#E2E8E6] bg-white p-2 shadow-xl">
                    {CLINIC_DROPDOWN.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        className={({ isActive }) =>
                          `block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? 'bg-[#EAF7F3] text-[#075E5A]'
                              : 'text-[#243746] hover:bg-[#F7F5F0] hover:text-[#075E5A]'
                          }`
                        }
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#EAF7F3] text-[#075E5A]'
                    : 'text-[#243746] hover:bg-[#F7F5F0] hover:text-[#075E5A]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E4E0] px-4 py-2 text-sm font-medium text-[#075E5A] transition hover:border-[#075E5A] hover:bg-[#EAF7F3]"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-[#075E5A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#168C85]"
            >
              <Calendar className="h-4 w-4" />
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-xl border border-[#E2E8E6] p-2.5 text-[#075E5A] transition hover:bg-[#EAF7F3] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="max-h-[82vh] overflow-y-auto border-t border-[#E2E8E6] bg-white px-4 pb-6 pt-4 lg:hidden">
            <div className="space-y-1">
              {PRIMARY_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-[#EAF7F3] text-[#075E5A]' : 'text-[#243746]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="my-2 border-t border-[#F7F5F0] pt-2">
                <p className="px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#168C85]">
                  Clinic &amp; Resources
                </p>
                {CLINIC_DROPDOWN.map((sub) => (
                  <NavLink
                    key={sub.to}
                    to={sub.to}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-2.5 text-sm font-medium ${
                        isActive ? 'bg-[#EAF7F3] text-[#075E5A]' : 'text-[#243746]'
                      }`
                    }
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-[#EAF7F3] text-[#075E5A]' : 'text-[#243746]'
                  }`
                }
              >
                Contact Us
              </NavLink>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E2E8E6] pt-4">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#075E5A] px-4 py-2.5 text-sm font-semibold text-[#075E5A]"
              >
                <Phone className="h-4 w-4" />
                Call Clinic
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAF7F3] px-4 py-2.5 text-sm font-semibold text-[#075E5A]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <Link
                to="/book"
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#075E5A] px-5 py-3 text-sm font-semibold text-white"
              >
                <Calendar className="h-4 w-4" />
                Book a Consultation
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
