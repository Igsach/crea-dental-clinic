import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Dentist } from '../types/clinic';

interface DentistCardProps {
  dentist: Dentist;
}

export function DentistCard({ dentist }: DentistCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-[#E2E8E6] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(7,94,90,0.09)]">
      <div className="relative aspect-[4/4.3] overflow-hidden bg-[#F7F5F0]">
        <img
          src={dentist.image}
          alt={`${dentist.name} — ${dentist.role}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#075E5A]/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      <div className="p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F3] px-3 py-1 text-xs font-semibold text-[#075E5A]">
          <Sparkles className="h-3 w-3" />
          {dentist.specialty}
        </span>

        <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#243746]">
          {dentist.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#168C85]">{dentist.role}</p>
        <p className="mt-1 text-xs text-[#243746]/65">{dentist.credentials}</p>

        <p className="mt-4 text-sm leading-relaxed text-[#243746]/80">
          {dentist.shortBio}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-[#F7F5F0] pt-4">
          <span className="text-xs font-medium text-[#243746]/60">{dentist.experience}</span>
          <Link
            to={`/dentists/${dentist.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075E5A] hover:text-[#168C85]"
          >
            View Profile
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
