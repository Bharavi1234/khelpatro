import React from 'react';
import { Heart, Play, Tv } from 'lucide-react';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-broadcast border-b border-[#263754] py-20 sm:py-24 lg:py-28"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 1280 640"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="960" cy="320" r="240" stroke="#79D4E2" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="960" cy="320" r="340" stroke="#263754" strokeWidth="1" />
        <line x1="0" y1="540" x2="1280" y2="120" stroke="#1B2E4F" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#263754] bg-[#13233F] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#79D4E2]" />
              <span className="font-label text-[11px] font-medium uppercase tracking-[0.12em] text-[#79D4E2]">
                Nepali Sports YouTube Channel &bull; {YOUTUBE_CONFIG.CHANNEL_HANDLE}
              </span>
            </div>

            <h1 className="max-w-[760px] font-display text-4xl uppercase leading-[1.02] tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl lg:text-[68px]">
              Representing Every{' '}
              <span className="text-[#79D4E2]">True Sports Fan.</span>
            </h1>

            <p className="max-w-2xl font-sans text-base leading-relaxed text-[#D8E3F6] sm:text-lg">
              Khel Ko Kura is a Nepali sports YouTube channel built from the passion of sports
              lovers. We bring fans together through cricket news, discussions and the stories
              that matter to Nepali sports.
            </p>

            <div className="flex items-center gap-3">
              <span className="font-label text-sm font-semibold uppercase tracking-[0.12em] text-[#F8FAFC]">
                Jay Khel.
              </span>
              <span className="font-label text-sm font-semibold uppercase tracking-[0.12em] text-[#FFB3B3]">
                Jay Nepal.
              </span>
              <NepalFlag className="h-4 w-auto" />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C81E3A] px-6 py-3 font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-[#D92D45]"
              >
                <Play className="h-4 w-4 fill-current" />
                Subscribe Us
              </a>

              <a
                href="#popular-streams"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#087F8C] px-6 py-3 font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-[#1499A8]"
              >
                <Tv className="h-4 w-4" />
                Watch Our Videos
              </a>

              <a
                href="#support"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#263754] bg-[#13233F] px-6 py-3 font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F8FAFC] transition-colors duration-200 hover:border-[#79D4E2]"
              >
                <Heart className="h-4 w-4 text-[#FFB3B3]" />
                Support Us
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative rounded-full border border-[#263754] bg-[#13233F] p-4 shadow-2xl">
              <div className="flex h-[280px] w-[280px] items-center justify-center rounded-full border-4 border-[#087F8C] bg-[#F8FAFC] p-10 shadow-inner sm:h-[340px] sm:w-[340px] sm:p-12 lg:h-[380px] lg:w-[380px]">
                <img
                  src="/brand/kkk-logo-full.png"
                  alt="Khel Ko Kura Official Logo"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
