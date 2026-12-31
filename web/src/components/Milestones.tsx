import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export const Milestones: React.FC = () => {
  return (
    <section id="journey" className="kkk-bg-mist border-y border-[#E3E7EC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#003893]">
            Our Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-[38px]">
            Growing with every Nepali sports fan.
          </h2>
          <p className="mt-2 text-[15px] text-[#55606E]">
            Every milestone belongs to the supporters who watch, discuss, and share the love of
            the game.
          </p>
        </div>

        {/* Simple Progress-Inspired Horizontal Timeline (Desktop) / Vertical (Mobile) */}
        <div className="relative mt-12">
          {/* Desktop baseline track with solid teal segment covering achieved milestones only */}
          <div
            className="hidden md:block absolute left-0 right-0 top-[11px] h-[3px] rounded-full bg-[#DCE4E7]"
            aria-hidden="true"
          >
            <div className="h-full w-2/3 rounded-full bg-[#128487]" />
          </div>
          {/* Mobile vertical track */}
          <div
            className="md:hidden absolute bottom-2 left-[11px] top-2 w-[2px] bg-[#DCE4E7]"
            aria-hidden="true"
          />

          <div className="grid gap-8 md:grid-cols-3 md:gap-8">
            {BRAND_CONFIG.milestones.map((m) => {
              const isUpcoming = m.status === 'upcoming';
              return (
                <div key={m.value} className="relative pl-9 md:pl-0">
                  <div
                    className={`absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 md:relative md:top-0 md:mb-6 ${
                      isUpcoming
                        ? 'border-[#DC143C] bg-white'
                        : 'border-[#128487] bg-[#128487]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isUpcoming ? 'bg-[#DC143C]' : 'bg-white'
                      }`}
                    />
                  </div>

                  <div
                    className={`rounded-lg border p-6 ${
                      isUpcoming
                        ? 'border-[#DC143C]/30 bg-white'
                        : 'border-[#E3E7EC] bg-white'
                    }`}
                  >
                    <p
                      className={`text-xs font-bold uppercase tracking-[0.12em] ${
                        isUpcoming ? 'text-[#DC143C]' : 'text-[#003893]'
                      }`}
                    >
                      {m.dateLabel}
                    </p>
                    <div className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#141C24]">
                      {m.shortValue}
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-[#141C24]">
                      {m.title}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#55606E]">
                      {m.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
