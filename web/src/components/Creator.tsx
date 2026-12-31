import React from 'react';
import { ArrowUpRight, Camera } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

export const Creator: React.FC = () => {
  const activeSocials = BRAND_CONFIG.socialLinks.filter((s) => Boolean(s.url));

  return (
    <section
      id="creator"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Prominent Creator Portrait */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#E5E5E1] bg-white shadow-[0_12px_32px_rgba(20,28,36,0.06)]">
              {BRAND_CONFIG.creatorPortraitUrl ? (
                <img
                  src={BRAND_CONFIG.creatorPortraitUrl}
                  alt={`${BRAND_CONFIG.founder}, creator of ${BRAND_CONFIG.displayName}`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[center_18%]"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-b from-[#F3FBFB] to-white p-8 text-center">
                  <img
                    src="/brand/kkk-mark-teal.png"
                    alt="Khel Ko Kura mark"
                    className="h-24 w-auto object-contain"
                  />
                  <div className="mt-6 font-display text-xl font-extrabold text-[#141C24]">
                    {BRAND_CONFIG.founder}
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#128487]">
                    {BRAND_CONFIG.displayName} · {YOUTUBE_CONFIG.CHANNEL_HANDLE}
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-[#E3E7EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#55606E]">
                    <Camera className="h-3.5 w-3.5 text-[#128487]" />
                    Official Creator Photo Coming Soon
                  </div>
                </div>
              )}
              <div className="flex h-[3px] w-full" aria-hidden="true">
                <span className="w-1/2 bg-[#003893]" />
                <span className="w-1/2 bg-[#DC143C]" />
              </div>
            </div>
          </div>

          {/* Creator Story */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
              <NepalFlag className="h-3.5 w-auto" />
              <span>Meet the Creator</span>
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-[42px] leading-[1.1]">
              {BRAND_CONFIG.founder}
            </h2>

            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#003893]">
              Founder &amp; Creator · {BRAND_CONFIG.displayName} ({YOUTUBE_CONFIG.CHANNEL_HANDLE})
            </p>

            <p className="max-w-xl text-base leading-relaxed text-[#55606E]">
              Behind Khel Ko Kura is Sagar Basnet — a Nepali sports fan and content creator
              dedicated to covering Nepali sports with honesty, energy, and genuine love for the
              game.
            </p>

            <blockquote className="max-w-xl border-l-2 border-[#128487] pl-4 py-1 text-[15px] italic font-medium text-[#141C24]">
              &ldquo;{BRAND_CONFIG.philosophy}&rdquo;
            </blockquote>

            {activeSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {activeSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD2DA] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#141C24] transition-colors hover:border-[#128487] hover:text-[#128487]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
