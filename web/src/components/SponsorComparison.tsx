import React from 'react';
import { Check, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export const SponsorComparison: React.FC = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {BRAND_CONFIG.sponsorPlacements.map((placement) => (
        <article
          key={placement.id}
          className="flex h-full flex-col rounded-lg border border-[#E3E7EC] bg-white p-6 sm:p-7"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded bg-[#ECF6F6] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#128487]">
              {placement.badge}
            </span>
            <span className="text-xs font-semibold text-[#75808E]">
              {placement.timingLabel}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-extrabold text-[#141C24]">
            {placement.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#55606E]">
            {placement.description}
          </p>

          {/* Illustrative Video Placement Timeline Diagram */}
          <div className="mt-6 rounded-md border border-[#E3E7EC] bg-[#F6F7F9] p-4">
            <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.1em] text-[#75808E]">
              <span>Start</span>
              <span>Main Video</span>
              <span>End</span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#DCE4E7]">
              <div
                className={`absolute top-0 h-full rounded-full ${
                  placement.id === 'opening' ? 'bg-[#128487]' : 'bg-[#003893]'
                }`}
                style={{
                  left: `${placement.timelineStartPct}%`,
                  width: `${placement.timelineWidthPct}%`,
                }}
              />
            </div>
            <p className="mt-2.5 text-[11px] font-medium text-[#55606E]">
              Illustrative placement inside a Khel Ko Kura video
            </p>
          </div>

          <ul className="mt-6 space-y-2.5 text-sm text-[#141C24]">
            {placement.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#128487]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-7">
            <a
              href={`mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(placement.subject)}`}
              className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-md text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors ${
                placement.id === 'opening'
                  ? 'bg-[#128487] hover:bg-[#0E6B6E]'
                  : 'bg-[#003893] hover:bg-[#002A70]'
              }`}
            >
              <Mail className="h-3.5 w-3.5" />
              Inquire About {placement.badge}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
};
