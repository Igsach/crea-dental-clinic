import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicInfo';

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D8E4E0] bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(7,94,90,0.08)] backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2">
        <a
          href={CLINIC_INFO.phoneHref}
          aria-label="Call Crea Dental"
          className="inline-flex items-center justify-center rounded-full border border-[#D8E4E0] bg-[#F7F5F0] p-3 text-[#075E5A]"
        >
          <Phone className="h-4 w-4" />
        </a>
        <a
          href={CLINIC_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry"
          className="inline-flex items-center justify-center rounded-full bg-[#EAF7F3] p-3 text-[#075E5A]"
        >
          <MessageCircle className="h-4 w-4" />
        </a>
        <Link
          to="/book"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#075E5A] px-4 py-3 text-sm font-semibold text-white shadow-sm"
        >
          <Calendar className="h-4 w-4" />
          Book Consultation
        </Link>
      </div>
    </div>
  );
}
