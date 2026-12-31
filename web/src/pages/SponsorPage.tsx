import React from 'react';
import { SponsorComparison } from '../components/SponsorComparison';
import { Contact } from '../components/Contact';

export const SponsorPage: React.FC = () => {
  return (
    <div className="bg-[#101E36] min-h-[75vh]">
      <div className="bg-slate-textured border-b border-[#263754] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
            Sponsorship Opportunities
          </p>
          <h1 className="mt-2 font-display text-4xl uppercase tracking-tight text-[#F8FAFC] sm:text-5xl">
            Partner With Khel Ko Kura
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-[#D8E3F6]">
            Connect your brand with passionate Nepali sports fans. Become a part of the stories,
            discussions and moments that bring our community together.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-6 sm:py-20 space-y-6">
        <div>
          <h2 className="font-display text-2xl uppercase tracking-tight text-[#F8FAFC]">
            Video Sponsorship Placements
          </h2>
          <p className="mt-1.5 max-w-2xl font-sans text-sm text-[#D8E3F6]">
            These are dedicated sponsorship placements integrated directly inside Khel Ko Kura
            videos — not automated website advertisements.
          </p>
        </div>

        <SponsorComparison />
      </section>

      <div className="border-t border-[#263754]">
        <Contact />
      </div>
    </div>
  );
};
