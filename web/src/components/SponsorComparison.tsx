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
            className="flex h-full flex-col rounded-lg border border-[#263754] bg-[#13233F] p-7 shadow-sm sm:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`rounded-full px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.1em] ${
                  isOpening ? 'bg-[#087F8C]/20 text-[#79D4E2]' : 'bg-[#B5C6F3]/15 text-[#D9E2FF]'
                }`}
              >
                {placement.badge}
              </span>
              <span className="font-sans text-sm text-[#EAF1FF]">{placement.timingLabel}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl uppercase tracking-tight text-[#F8FAFC]">
              {isOpening ? 'Opening Sponsorship' : 'Mid-Video Sponsorship'}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[#D8E3F6]">
              {isOpening
                ? 'A sponsored promotional segment at the beginning of a video, giving your brand visibility as viewers tune in.'
                : 'A sponsored promotional segment in the middle of a video, connecting your brand with engaged viewers during the main content.'}
            </p>

            <div className="mt-6 rounded-md border border-[#263754] bg-[#0B1528] p-4">
              <div className="mb-2 flex items-center justify-between font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-[#D8E3F6]">
                <span>Start</span>
                <span>Main Video</span>
                <span>End</span>
              </div>
              <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[#263754]">
                <div
                  className={`absolute top-0 h-full rounded-full ${
                    isOpening ? 'bg-[#087F8C]' : 'bg-[#5B7FC7]'
                  }`}
                  style={{
                    left: `${placement.timelineStartPct}%`,
                    width: `${placement.timelineWidthPct}%`,
                  }}
                />
              </div>
              <p className="mt-2 font-sans text-[11px] leading-relaxed text-[#D8E3F6]">
                Illustrative placement inside a Khel Ko Kura video
              </p>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-[#F1F5F9]">
              {placement.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#79D4E2]" />
                  <span className="font-sans leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <a
                href={`${BRAND_CONFIG.gmailComposeUrl}&su=${encodeURIComponent(placement.subject)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors ${
                  isOpening
                    ? 'bg-[#087F8C] hover:bg-[#1499A8]'
                    : 'bg-[#1E3A6D] hover:bg-[#2A4E8A] border border-[#5B7FC7]/40'
                }`}
              >
                <Mail className="h-4 w-4" />
                Contact Us
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
};
