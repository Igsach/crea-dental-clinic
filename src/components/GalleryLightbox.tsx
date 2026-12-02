import { useEffect } from 'react';
import { Info, X } from 'lucide-react';
import { GalleryCase } from '../types/clinic';

interface GalleryLightboxProps {
  item: GalleryCase | null;
  onClose: () => void;
}

export function GalleryLightbox({ item, onClose }: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#243746]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F7F5F0] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#EAF7F3] px-3 py-1 text-xs font-semibold text-[#075E5A]">
                {item.treatmentLabel}
              </span>
              <span className="rounded-full border border-[#D8E4E0] bg-[#F7F5F0] px-3 py-1 text-xs font-medium text-[#243746]">
                Illustrative Demonstration Only
              </span>
            </div>
            <h2
              id="lightbox-title"
              className="mt-2 font-[Manrope] text-xl font-bold text-[#243746] sm:text-2xl"
            >
              {item.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="rounded-full border border-[#E2E8E6] p-2 text-[#243746] transition hover:bg-[#F7F5F0]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-[#E2E8E6] bg-[#F7F5F0]">
            <img
              src={item.beforeImage}
              alt={item.beforeAlt}
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-4 py-2.5 text-xs font-semibold text-[#243746]">
              Before — Illustrative Visual Reference
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-2xl border border-[#E2E8E6] bg-[#F7F5F0]">
            <img
              src={item.afterImage}
              alt={item.afterAlt}
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-4 py-2.5 text-xs font-semibold text-[#075E5A]">
              After — Illustrative Visual Reference
            </figcaption>
          </figure>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#243746]/80">{item.summary}</p>
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#F7F5F0] p-4 text-xs leading-relaxed text-[#243746]/80">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
          <span>{item.disclaimer}</span>
        </div>
      </div>
    </div>
  );
}
