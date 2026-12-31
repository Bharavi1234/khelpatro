import React from 'react';
import { SponsorComparison } from '../components/SponsorComparison';
import { Contact } from '../components/Contact';

export const SponsorPage: React.FC = () => {
  return (
    <div className="kkk-bg-page min-h-[75vh]">
      <div className="border-b border-[#E3E7EC] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#003893]">
            Sponsorship Opportunities
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#141C24] sm:text-5xl">
            Partner With Khel Ko Kura
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#55606E]">
            Connect your brand with passionate Nepali sports fans. Become a part of the stories,
            discussions and moments that bring our community together.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#141C24]">
            Video Sponsorship Placements
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#55606E]">
            These are dedicated sponsorship placements integrated directly inside Khel Ko Kura
            videos — not automated website advertisements.
          </p>
        </div>

        <SponsorComparison />
      </section>

      <div className="border-t border-[#E3E7EC]">
        <Contact />
      </div>
    </div>
  );
};
