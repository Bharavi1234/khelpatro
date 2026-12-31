import React from 'react';
import { Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export const Milestones: React.FC = () => {
  return (
    <div id="milestones">
      <div className="max-w-2xl">
        <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#79D4E2]">
          Our Journey
        </p>
        <h2 className="mt-2 font-display text-3xl uppercase tracking-tight text-[#F8FAFC] sm:text-[44px] sm:leading-[1.05]">
          Subscriber Milestones
        </h2>
        <p className="mt-3 font-sans text-base leading-relaxed text-[#D8E3F6]">
          Every milestone belongs to the supporters who watch, discuss, and share the love of
          Nepali sports.
        </p>
      </div>

      <div className="relative mt-12">
        <div
          className="absolute left-0 right-0 top-[11px] hidden h-[3px] rounded-full bg-[#263754] md:block"
          aria-hidden="true"
        >
          <div className="h-full w-2/3 rounded-full bg-[#087F8C]" />
        </div>
        <div
          className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-[#263754] md:hidden"
          aria-hidden="true"
        />

        <div className="grid gap-8 md:grid-cols-3 md:gap-7">
          {BRAND_CONFIG.milestones.map((m) => {
            const isUpcoming = m.status === 'upcoming';
            return (
              <div key={m.value} className="relative pl-9 md:pl-0">
                <div
                  className={`absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 md:relative md:top-0 md:mb-6 ${
                    isUpcoming
                      ? 'border-[#C81E3A] bg-[#13233F] shadow-sm'
                      : 'border-[#087F8C] bg-[#087F8C]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isUpcoming ? 'bg-[#C81E3A]' : 'bg-white'
                    }`}
                  />
                </div>

                {isUpcoming ? (
                  <div className="relative overflow-hidden rounded-lg border border-[#C81E3A]/50 bg-[#13233F] p-6 shadow-lg">
                    <div className="absolute inset-x-0 top-0 h-1 flex" aria-hidden="true">
                      <span className="w-1/2 bg-[#087F8C]" />
                      <span className="w-1/2 bg-[#C81E3A]" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E3A]/15 px-2.5 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FFB3B3]">
                      <Sparkles className="h-3 w-3" />
                      {m.dateLabel}
                    </div>
                    <div className="mt-3 font-display text-4xl tracking-tight text-[#F8FAFC]">
                      100,000
                    </div>
                    <p className="mt-1 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FFB3B3]">
                      Subscribers &bull; Coming Soon
                    </p>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#D8E3F6]">
                      {m.description}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-[#263754] bg-[#13233F] p-6">
                    <p className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#79D4E2]">
                      {m.dateLabel}
                    </p>
                    <div className="mt-3 font-display text-4xl tracking-tight text-[#F8FAFC]">
                      {m.value}
                    </div>
                    <p className="mt-1 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#79D4E2]">
                      Subscribers
                    </p>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#D8E3F6]">
                      {m.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
