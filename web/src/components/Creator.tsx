import React from 'react';
import { ArrowUpRight, Camera } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';

export const Creator: React.FC = () => {
  const activeSocials = BRAND_CONFIG.socialLinks.filter((s) => Boolean(s.url));

  return (
    <div id="creator" className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-lg border border-[#263754] bg-[#13233F] shadow-2xl">
          {BRAND_CONFIG.creatorPortraitUrl ? (
            <img
              src={BRAND_CONFIG.creatorPortraitUrl}
              alt={`${BRAND_CONFIG.founder}, creator of ${BRAND_CONFIG.displayName}`}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[center_18%]"
            />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-b from-[#13233F] to-[#0B1528] p-8 text-center">
              <img
                src="/brand/kkk-mark-teal.png"
                alt="Khel Ko Kura mark"
                className="h-24 w-auto object-contain"
              />
              <div className="mt-6 font-display text-xl text-[#F8FAFC]">
                {BRAND_CONFIG.founder}
              </div>
              <div className="mt-1 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#79D4E2]">
                {BRAND_CONFIG.displayName} &bull; {YOUTUBE_CONFIG.CHANNEL_HANDLE}
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-[#263754] bg-[#0B1528] px-3.5 py-1.5 text-xs font-semibold text-[#D8E3F6]">
                <Camera className="h-3.5 w-3.5 text-[#79D4E2]" />
                Official Creator Photo Coming Soon
              </div>
            </div>
          )}
          <div className="h-1.5 w-full bg-tricolor-hairline" aria-hidden="true" />
        </div>
      </div>

      <div className="space-y-5 lg:col-span-7">
        <div className="inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#79D4E2]">
          <span>Meet the Creator</span>
        </div>

        <h2 className="font-display text-3xl tracking-tight text-[#F8FAFC] sm:text-[44px] sm:leading-[1.05]">
          {BRAND_CONFIG.founder}
        </h2>

        <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8C5D9]">
          Founder &amp; Creator &bull; {BRAND_CONFIG.displayName} ({YOUTUBE_CONFIG.CHANNEL_HANDLE})
        </p>

        <p className="max-w-xl font-sans text-base leading-relaxed text-[#D8E3F6]">
          Behind Khel Ko Kura is Sagar Basnet — a Nepali sports fan and content creator
          dedicated to covering Nepali sports with honesty, energy, and genuine love for the
          game.
        </p>

        <blockquote className="max-w-xl border-l-2 border-[#79D4E2] py-1 pl-4 font-sans text-[16px] italic text-[#F8FAFC]">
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
                className="inline-flex items-center gap-1.5 rounded-md border border-[#263754] bg-[#13233F] px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F8FAFC] transition-colors hover:border-[#79D4E2]"
              >
                {social.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
