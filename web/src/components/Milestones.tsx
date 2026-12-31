import React from 'react';
import { Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export const Milestones: React.FC = () => {
  return (
    <section id="journey" className="kkk-bg-mist border-y border-[#E5E5E1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#003893]">
            Our Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#141C24] sm:text-[38px]">
            Subscriber Milestones
          </h2>
          <p className="mt-2 text-[15px] text-[#55606E]">
            Every milestone belongs to the supporters who watch, discuss, and share the love of
            Nepali sports.
          </p>
        </div>

        {/* Clean Progress Timeline with Visually Special 100K Card */}
        <div className="relative mt-12">
          <div
            className="hidden md:block absolute left-0 right-0 top-[11px] h-[3px] rounded-full bg-[#DADCD9]"
            aria-hidden="true"
          >
            <div className="h-full w-2/3 rounded-full bg-[#128487]" />
          </div>
          <div
            className="md:hidden absolute bottom-2 left-[11px] top-2 w-[2px] bg-[#DADCD9]"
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
                        ? 'border-[#DC143C] bg-white shadow-sm'
                        : 'border-[#128487] bg-[#128487]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isUpcoming ? 'bg-[#DC143C]' : 'bg-white'
                      }`}
                    />
                  </div>

                  {isUpcoming ? (
                    /* Special visually highlighted 100K Milestone Card */
                    <div className="relative overflow-hidden rounded-xl border-2 border-[#DC143C]/45 bg-gradient-to-br from-[#FFF9FA] via-white to-[#F3F8FA] p-6 shadow-[0_12px_32px_rgba(220,20,60,0.08)]">
                      <div
                        className="absolute inset-x-0 top-0 h-1 flex"
                        aria-hidden="true"
                      >
                        <span className="w-1/2 bg-[#003893]" />
                        <span className="w-1/2 bg-[#DC143C]" />
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DC143C]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#DC143C]">
                        <Sparkles className="h-3 w-3" />
                        {m.dateLabel}
                      </div>
                      <div className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#141C24]">
                        100,000
                      </div>
                      <p className="mt-0.5 text-sm font-extrabold uppercase tracking-[0.06em] text-[#DC143C]">
                        Subscribers · Coming Soon ❤️
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#55606E]">
                        {m.description}
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#E5E5E1] bg-white p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#003893]">
                        {m.dateLabel}
                      </p>
                      <div className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#141C24]">
                        {m.value}
                      </div>
                      <p className="mt-0.5 text-sm font-bold uppercase tracking-[0.06em] text-[#128487]">
                        Subscribers
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#55606E]">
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
    </section>
  );
};
