import React from 'react';
import { Check, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export const SponsorComparison: React.FC = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {BRAND_CONFIG.sponsorPlacements.map((placement) => {
        const isOpening = placement.id === 'opening';
        return (
          <article
            key={placement.id}
            className="flex h-full flex-col rounded-xl border border-[#E5E5E1] bg-white p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#F1F3F5] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#128487]">
                {placement.badge}
              </span>
              <span className="text-xs font-semibold text-[#75808E]">
                {placement.timingLabel}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-extrabold uppercase tracking-tight text-[#141C24]">
              {isOpening ? 'Opening Sponsorship' : 'Mid-Video Sponsorship'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#55606E]">
              {isOpening
                ? 'A sponsored promotional segment at the beginning of a video, giving your brand visibility as viewers tune in.'
                : 'A sponsored promotional segment in the middle of a video, connecting your brand with engaged viewers during the main content.'}
            </p>

            {/* Illustrative Video Placement Diagram */}
            <div className="mt-6 rounded-lg border border-[#E5E5E1] bg-[#FAF9F7] p-4">
              <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.1em] text-[#75808E]">
                <span>Start</span>
                <span>Main Video</span>
                <span>End</span>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#E1E4E8]">
                <div
                  className={`absolute top-0 h-full rounded-full ${
                    isOpening ? 'bg-[#128487]' : 'bg-[#003893]'
                  }`}
                  style={{
                    left: `${placement.timelineStartPct}%`,
                    width: `${placement.timelineWidthPct}%`,
                  }}
                />
              </div>
              <p className="mt-2 text-[11px] text-[#55606E]">
                Illustrative placement inside a Khel Ko Kura video
              </p>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-[#141C24]">
              {placement.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#128487]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <a
                href={`${BRAND_CONFIG.gmailComposeUrl}&su=${encodeURIComponent(placement.subject)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors ${
                  isOpening
                    ? 'bg-[#128487] hover:bg-[#0E6B6E]'
                    : 'bg-[#003893] hover:bg-[#002A70]'
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Contact Us
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
};
