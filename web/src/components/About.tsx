import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="border-y border-[#E3E7EC] bg-[#F6F7F9] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left heading & intro */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
              About Khel Ko Kura
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-[38px] leading-[1.12]">
              More than just a channel. A Nepali sports home.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#55606E]">
              {BRAND_CONFIG.shortDescription} Built from a simple love of the game, Khel Ko
              Kura brings fans together around Nepali cricket and the sports stories that
              matter across Nepal.
            </p>
            <div className="border-l-2 border-[#DC143C] pl-4 py-0.5">
              <p className="text-sm font-semibold text-[#141C24]">
                &ldquo;{BRAND_CONFIG.designPhilosophy}&rdquo;
              </p>
            </div>
          </div>

          {/* Right clean rectangular pillars */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {BRAND_CONFIG.aboutPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-lg border border-[#E3E7EC] bg-white p-6"
              >
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-[#003893]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55606E]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
