import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Play, Tv } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

/**
 * Simple, spacious brand-focused hero inspired by Triple K Sports:
 * prominent Khel Ko Kura logo, strong brand headline, short quote,
 * and three clear primary actions (Subscribe, Watch Videos, Support).
 */
export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="kkk-bg-hero border-b border-[#E3E7EC]/80 py-20 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        {/* Prominent Official Khel Ko Kura Logo */}
        <div className="flex flex-col items-center">
          <img
            src="/brand/kkk-mark-teal.png"
            alt="Khel Ko Kura Official Logo"
            className="h-24 sm:h-28 w-auto object-contain"
          />
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#128487]">
            <NepalFlag className="h-3.5 w-auto" />
            <span>{BRAND_CONFIG.name}</span>
            <span className="text-[#CBD2DA]">·</span>
            <span className="text-[#003893]">{YOUTUBE_CONFIG.CHANNEL_HANDLE}</span>
          </div>
        </div>

        {/* Main Brand Headline */}
        <h1 className="mt-7 font-display text-4xl font-extrabold uppercase leading-[1.08] tracking-[-0.03em] text-[#141C24] sm:text-5xl lg:text-[60px]">
          {BRAND_CONFIG.tagline}
        </h1>

        {/* Supporting Brand Quote */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#55606E] sm:text-lg">
          &ldquo;{BRAND_CONFIG.heroQuote}&rdquo;
        </p>

        {/* Three Primary Actions */}
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-3.5">
          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#DC143C] px-7 text-xs font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#B81031]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Subscribe to Us
          </a>

          <Link
            to="/streams"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#128487] px-7 text-xs font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#0E6B6E]"
          >
            <Tv className="h-4 w-4" />
            Watch Our Videos
          </Link>

          <a
            href={BRAND_CONFIG.kamauchaSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#003893]/30 bg-white px-7 text-xs font-bold uppercase tracking-[0.09em] text-[#003893] transition-colors hover:border-[#003893] hover:bg-[#F4F7FC]"
          >
            <Heart className="h-4 w-4 text-[#DC143C]" />
            Support Us
          </a>
        </div>

        {/* Simple Authentic Sign-off */}
        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-[#75808E]">
          Founded by {BRAND_CONFIG.founder} · Jay Khel. Jay Nepal.
        </p>
      </div>
    </section>
  );
};
