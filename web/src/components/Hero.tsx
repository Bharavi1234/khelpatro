import React from 'react';
import { Heart, Play, Tv } from 'lucide-react';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

/**
 * Triple K Sports–inspired clean two-column hero:
 * Left: headline, description, "JAY KHEL. JAY NEPAL. 🇳🇵", and 3 action buttons.
 * Right: original Khel Ko Kura logo inside a large contrasting neutral circular frame.
 */
export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="kkk-bg-hero border-b border-[#E5E5E1] py-16 sm:py-20 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Brand Message & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
              <span>Nepali Sports YouTube Channel</span>
              <span className="text-[#C8CDD2]">·</span>
              <span className="text-[#003893]">{YOUTUBE_CONFIG.CHANNEL_HANDLE}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold uppercase leading-[1.06] tracking-[-0.03em] text-[#141C24] sm:text-5xl lg:text-[54px]">
              Representing Every
              <br />
              <span className="text-[#128487]">True Sports Fan.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#4C5663] sm:text-[17px]">
              Khel Ko Kura is a Nepali sports YouTube channel built from the passion of sports
              lovers. We bring fans together through cricket news, discussions and the stories
              that matter to Nepali sports.
            </p>

            <p className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#003893]">
              <span>
                Jay Khel. <span className="text-[#DC143C]">Jay Nepal.</span>
              </span>
              <NepalFlag className="h-4 w-auto" />
            </p>

            {/* Three Primary Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#DC143C] px-6 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B81031]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Subscribe Us
              </a>

              <a
                href="#popular-streams"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#128487] px-6 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#0E6B6E]"
              >
                <Tv className="h-4 w-4" />
                Watch Our Videos
              </a>

              <a
                href="#support"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#003893]/30 bg-white px-6 text-xs font-bold uppercase tracking-[0.08em] text-[#003893] transition-colors hover:border-[#003893] hover:bg-[#F3F6FB]"
              >
                <Heart className="h-4 w-4 text-[#DC143C]" />
                Support Us
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Large Circular Contrasting Logo Container (~half hero) */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative flex h-[270px] w-[270px] items-center justify-center rounded-full border border-[#E4E4DF] bg-white p-12 shadow-[0_18px_50px_rgba(20,28,36,0.07)] sm:h-[360px] sm:w-[360px] sm:p-16 lg:h-[420px] lg:w-[420px] lg:p-20">
              {/* Outer faint hairline ring for editorial depth */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-full border border-[#141C24]/[0.06]"
                aria-hidden="true"
              />
              <img
                src="/brand/kkk-mark-teal.png"
                alt="Khel Ko Kura Official Logo"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
