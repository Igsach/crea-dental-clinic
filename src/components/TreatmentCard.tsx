import { Link } from 'react-router-dom';
import { ArrowRight, Clock, CalendarCheck } from 'lucide-react';
import { Treatment } from '../types/clinic';

interface TreatmentCardProps {
  treatment: Treatment;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-[#E2E8E6] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#168C85]/50 hover:shadow-[0_18px_40px_rgba(7,94,90,0.08)]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#EAF7F3] px-3 py-1 text-xs font-semibold text-[#075E5A]">
            {treatment.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#243746]/65">
            <Clock className="h-3.5 w-3.5 text-[#168C85]" />
            {treatment.duration}
          </span>
        </div>

        <h3 className="mt-5 font-[Manrope] text-xl font-bold text-[#243746] transition-colors group-hover:text-[#075E5A]">
          {treatment.name}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#243746]/80">
          {treatment.tagline}
        </p>
      </div>

      <div className="mt-6 border-t border-[#F7F5F0] pt-5 flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#243746]/65">
          <CalendarCheck className="h-3.5 w-3.5 text-[#168C85]" />
          {treatment.visits}
        </span>

        <Link
          to={`/treatments/${treatment.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075E5A] transition-colors hover:text-[#168C85]"
        >
          Explore
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
