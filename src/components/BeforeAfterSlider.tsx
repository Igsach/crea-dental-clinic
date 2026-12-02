import { useState } from 'react';
import { Columns2, Expand, Info, MoveHorizontal } from 'lucide-react';
import { GalleryCase } from '../types/clinic';

interface BeforeAfterSliderProps {
  item: GalleryCase;
  onOpenLightbox?: (item: GalleryCase) => void;
}

export function BeforeAfterSlider({ item, onOpenLightbox }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');

  return (
    <article className="overflow-hidden rounded-3xl border border-[#E2E8E6] bg-white shadow-sm">
      {/* Header metadata & View controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F5F0] px-6 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#EAF7F3] px-3 py-1 text-xs font-semibold text-[#075E5A]">
            {item.treatmentLabel}
          </span>
          <span className="rounded-full border border-[#D8E4E0] bg-[#F7F5F0] px-3 py-1 text-[11px] font-medium text-[#243746]">
            Illustrative Demonstration
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full bg-[#F7F5F0] p-1 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium transition ${
                viewMode === 'slider'
                  ? 'bg-[#075E5A] text-white'
                  : 'text-[#243746]/75 hover:text-[#075E5A]'
              }`}
            >
              <MoveHorizontal className="h-3.5 w-3.5" />
              Slider
            </button>
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium transition ${
                viewMode === 'side-by-side'
                  ? 'bg-[#075E5A] text-white'
                  : 'text-[#243746]/75 hover:text-[#075E5A]'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              Side-by-Side
            </button>
          </div>

          {onOpenLightbox && (
            <button
              type="button"
              onClick={() => onOpenLightbox(item)}
              aria-label={`Open lightbox for ${item.title}`}
              className="inline-flex items-center gap-1 rounded-full border border-[#E2E8E6] px-3 py-1.5 text-xs font-medium text-[#075E5A] transition hover:bg-[#EAF7F3]"
            >
              <Expand className="h-3.5 w-3.5" />
              Lightbox
            </button>
          )}
        </div>
      </div>

      {/* Comparison Visual */}
      {viewMode === 'slider' ? (
        <div className="relative aspect-[16/10] w-full select-none overflow-hidden bg-[#F7F5F0]">
          {/* After layer (full width underneath) */}
          <img
            src={item.afterImage}
            alt={item.afterAlt}
            className="h-full w-full object-cover"
          />

          {/* Before layer clipped by slider position */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={item.beforeImage}
              alt={item.beforeAlt}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#243746]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            Before (Illustrative)
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#075E5A]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            After (Illustrative)
          </span>

          {/* Divider line & handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#075E5A] text-white shadow-lg">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>

          {/* Accessible Range Control */}
          <input
            type="range"
            min={5}
            max={95}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={`Comparison slider for ${item.title}`}
            className="comparison-slider absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-1 bg-[#F7F5F0] sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={item.beforeImage}
              alt={item.beforeAlt}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-3 top-3 rounded-full bg-[#243746]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              Before (Illustrative)
            </span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={item.afterImage}
              alt={item.afterAlt}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-3 top-3 rounded-full bg-[#075E5A]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              After (Illustrative)
            </span>
          </div>
        </div>
      )}

      {/* Description & Mandatory Illustrative Disclaimer */}
      <div className="p-6">
        <h3 className="font-[Manrope] text-lg font-bold text-[#243746]">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#243746]/80">{item.summary}</p>
        <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[#F7F5F0] px-4 py-3 text-xs leading-relaxed text-[#243746]/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#075E5A]" />
          <span>{item.disclaimer}</span>
        </div>
      </div>
    </article>
  );
}
