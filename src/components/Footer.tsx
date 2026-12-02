import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';
import { TREATMENTS } from '../data/treatments';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[#075E5A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
              A serene, patient-centric dental studio uniting diagnostic precision, minimalist
              restorative craft, and gentle clinical care in Marylebone.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#168C85] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#1fa199]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-sm font-semibold uppercase tracking-wider text-[#EAF7F3]">
              Treatments
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-white/80">
              {TREATMENTS.slice(0, 7).map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    to={`/treatments/${treatment.slug}`}
                    className="transition hover:text-white"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-1 font-medium text-[#EAF7F3] hover:underline"
                >
                  View all 12 treatments
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinic Pages */}
          <div className="lg:col-span-2">
            <h3 className="font-[Manrope] text-sm font-semibold uppercase tracking-wider text-[#EAF7F3]">
              Our Practice
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Our Clinic
                </Link>
              </li>
              <li>
                <Link to="/dentists" className="transition hover:text-white">
                  Meet Our Dentists
                </Link>
              </li>
              <li>
                <Link to="/technology" className="transition hover:text-white">
                  Dental Technology
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="transition hover:text-white">
                  Clinic Facilities
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-white">
                  Before &amp; After Gallery
                </Link>
              </li>
              <li>
                <Link to="/treatment-information" className="transition hover:text-white">
                  Treatment Information
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="transition hover:text-white">
                  Patient Testimonials
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="transition hover:text-white">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-sm font-semibold uppercase tracking-wider text-[#EAF7F3]">
              Visit &amp; Hours
            </h3>
            <div className="mt-4 space-y-3 text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EAF7F3]" />
                <span>
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#EAF7F3]" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white">
                  {CLINIC_INFO.email}
                </a>
              </p>
              <div className="border-t border-white/15 pt-3 text-xs space-y-1">
                {CLINIC_INFO.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-2">
                    <span className="text-white/70">{h.days}</span>
                    <span className="font-medium text-white">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-8 flex flex-col gap-4 text-xs text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Crea Dental. Fictional demonstration practice showcase. All
            treatment plans depend on individual clinical diagnosis; no specific clinical outcomes
            are guaranteed.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link to="/treatment-information" className="hover:text-white">
              Patient Charter
            </Link>
            <Link to="/book" className="hover:text-white">
              Book Consultation
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
