import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

export const Community: React.FC = () => {
  return (
    <section
      id="community"
      className="border-y border-[#E3E7EC] bg-[#F6F7F9] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#003893]">
          <NepalFlag className="h-4 w-auto" />
          <span>Our Community</span>
        </div>

        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-4xl">
          One Community. One Passion.
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#55606E]">
          Every view, every comment, and every supporter is part of the Khel Ko Kura family.
          Whether you follow cricket closely or simply love cheering for Nepal, you belong here.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#DC143C] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B81031]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Join on YouTube
          </a>
          <a
            href={YOUTUBE_CONFIG.CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#CBD2DA] bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#141C24] transition-colors hover:border-[#128487] hover:text-[#128487]"
          >
            Visit {YOUTUBE_CONFIG.CHANNEL_HANDLE}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-10 font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#141C24]">
          {BRAND_CONFIG.tagline}{' '}
          <span className="text-[#128487]">Jay Khel. Jay Nepal.</span>
        </p>
      </div>
    </section>
  );
};
