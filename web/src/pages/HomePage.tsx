import React from 'react';
import { ExternalLink, Heart, Mail } from 'lucide-react';
import { Hero } from '../components/Hero';
import { FeaturedVideos } from '../components/FeaturedVideos';
import { Creator } from '../components/Creator';
import { Milestones } from '../components/Milestones';
import { ChannelCard } from '../components/ChannelCard';
import { SponsorComparison } from '../components/SponsorComparison';
import { ACTIVE_CHANNELS } from '../config/channels';
import { BRAND_CONFIG } from '../config/brand';
import { NepalFlag } from '../components/NepalFlag';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const HomePage: React.FC = () => {
  return (
    <>
      {/* 1. TWO-COLUMN HERO (Left: brand message + 3 CTAs, Right: large circular logo) */}
      <Hero />

      {/* 2. POPULAR STREAMS (directly below hero) */}
      <FeaturedVideos />

      {/* 3. MORE FROM SAGAR BASNET */}
      <section id="channels" className="kkk-bg-mist border-y border-[#E5E5E1] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
              Official Network
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#141C24] sm:text-[38px]">
              More From Sagar Basnet
            </h2>
            <p className="mt-2 text-[15px] text-[#55606E]">
              Explore verified YouTube channels from Sagar Basnet covering Nepali sports,
              discussions, and behind-the-scenes vlogs.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ACTIVE_CHANNELS.map((channel) => (
              <ChannelCard key={channel.id} channel={channel} />
            ))}
          </div>
        </div>
      </section>

      {/* 3b. MEET SAGAR BASNET */}
      <Creator />

      {/* 4. OUR JOURNEY (25K, 50K, special 100K Coming Soon ❤️) */}
      <Milestones />

      {/* 5. PARTNER WITH KHEL KO KURA (Opening & Mid-Video Sponsorships) */}
      <section id="sponsor" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#003893]">
              Sponsor Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#141C24] sm:text-[38px]">
              Partner With Khel Ko Kura
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#55606E]">
              Businesses can promote their products and services through dedicated sponsored
              placements inside Khel Ko Kura videos.
            </p>
          </div>

          <div className="mt-10">
            <SponsorComparison />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#E5E5E1] bg-[#FAF9F7] px-6 py-5">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#141C24]">
                Interested in sponsoring us?
              </h3>
              <div className="mt-1.5 flex flex-col gap-1 text-sm text-[#55606E] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#128487]" />
                  <a
                    href={BRAND_CONFIG.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#003893] hover:underline"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#128487]" />
                  <a
                    href={BRAND_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#141C24] hover:text-[#128487] hover:underline"
                  >
                    {BRAND_CONFIG.whatsappNumberDisplay}
                  </a>
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`${BRAND_CONFIG.gmailComposeUrl}&su=${encodeURIComponent('Sponsorship Inquiry - Khel Ko Kura')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#003893] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#002A70]"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact Us
              </a>
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#128487] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#0E6B6E]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                CONTACT US ON WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SUPPORT KHEL KO KURA ❤️ */}
      <section id="support" className="kkk-bg-mist border-t border-[#E5E5E1] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
            <NepalFlag className="h-4 w-auto" />
            <span>Support Us</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-[#141C24] sm:text-4xl">
            Support Khel Ko Kura ❤️
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#55606E]">
            Enjoy our content? Support Khel Ko Kura and help us continue bringing sports closer
            to every Nepali sports fan.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={BRAND_CONFIG.kamauchaSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#DC143C] px-7 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B81031]"
            >
              <Heart className="h-4 w-4" />
              Support Us With Kamaucha Nepali
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-10 font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#003893]">
            Just like I am representing every true sports fan ❤️
          </p>
        </div>
      </section>
    </>
  );
};
