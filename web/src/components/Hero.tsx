import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#003893]">
              <NepalFlag className="h-4 w-auto" />
              <span>Nepali Sports Media</span>
              <span className="text-[#CBD2DA]">·</span>
              <span className="text-[#128487]">{YOUTUBE_CONFIG.CHANNEL_HANDLE}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.08] tracking-[-0.03em] text-[#141C24] sm:text-5xl lg:text-[54px]">
              Our Game.
              <br />
              Our Pride.
              <br />
              <span className="text-[#DC143C]">Our Nepal.</span>
            </h1>

            <p className="max-w-lg text-lg font-semibold leading-snug text-[#141C24]/90">
              {BRAND_CONFIG.tagline}
            </p>

            <p className="max-w-lg text-[15px] leading-relaxed text-[#55606E]">
              {BRAND_CONFIG.designPhilosophy} Official home of {BRAND_CONFIG.founder}&apos;s
              Nepali sports YouTube channel — cricket news, match discussions, analysis, and
              honest fan conversations.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={YOUTUBE_CONFIG.CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#003893] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#002A70]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch on YouTube
              </a>
              <a
                href="#videos"
                className="inline-flex items-center gap-2 rounded-md border border-[#CBD2DA] bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#141C24] transition-colors hover:border-[#128487] hover:text-[#128487]"
              >
                Latest Videos
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex items-center gap-3 border-t border-[#E3E7EC] pt-5 text-xs font-semibold text-[#55606E]">
              <img
                src="/brand/kkk-mark-teal.png"
                alt="Khel Ko Kura mark"
                className="h-6 w-auto"
              />
              <span>
                Founded by <strong className="text-[#141C24]">{BRAND_CONFIG.founder}</strong>
                {' · '}Jay Khel. Jay Nepal.
              </span>
            </div>
          </div>

          {/* Genuine Nepali Cricket Photography */}
          <div className="lg:col-span-6">
            <figure className="space-y-2.5">
              <div className="overflow-hidden rounded-lg border border-[#E3E7EC] bg-[#F6F7F9]">
                <img
                  src="/images/cricket-hero.jpg"
                  alt="Cricket match in Kathmandu Valley, Nepal"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between text-xs text-[#75808E]">
                <span>Cricket News From Cricket Fan</span>
                <span className="font-semibold text-[#128487]">Nepal</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
