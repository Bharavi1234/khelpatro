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
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />

      <FeaturedVideos />

      <section id="channels" className="bg-deep-steel-textured border-b border-[#263754] py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
              Official Network
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase tracking-tight text-[#F8FAFC] sm:text-[44px] sm:leading-[1.05]">
              More From Sagar Basnet
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-[#D8E3F6]">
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

      <section id="journey" className="bg-navy-journey border-b border-[#263754] py-20 text-[#F8FAFC]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-20 px-5 sm:px-6">
          <Creator />
          <Milestones />
        </div>
      </section>

      <section id="sponsor" className="bg-slate-textured border-b border-[#263754] py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
              Brand Collaborations
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase tracking-tight text-[#F8FAFC] sm:text-[44px] sm:leading-[1.05]">
              Partner With Khel Ko Kura
            </h2>
            <p className="mt-3 font-sans text-base leading-relaxed text-[#D8E3F6]">
              Businesses can promote their products and services through dedicated sponsored
              placements inside Khel Ko Kura videos.
            </p>
          </div>

          <div className="mt-10">
            <SponsorComparison />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-lg border border-[#263754] bg-[#13233F] px-6 py-5 shadow-sm">
            <div>
              <h3 className="font-display text-lg uppercase tracking-tight text-[#F8FAFC]">
                Interested in sponsoring us?
              </h3>
              <div className="mt-2 flex flex-col gap-1.5 text-sm text-[#D8E3F6] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-1">
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#79D4E2]" />
                  <a
                    href={BRAND_CONFIG.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#79D4E2] hover:underline"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                </span>
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="h-4 w-4 text-[#79D4E2]" />
                  <a
                    href={BRAND_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#F8FAFC] hover:text-[#79D4E2] hover:underline"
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
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A6D] border border-[#5B7FC7]/40 px-6 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#2A4E8A]"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact Us
              </a>
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#087F8C] px-6 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1499A8]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                CONTACT US ON WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="support" className="bg-deep-steel-textured py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-[#263754] bg-[#0B1528] shadow-md">
            <div className="h-1.5 w-full bg-tricolor-hairline" />
            <div className="flex flex-col items-center gap-5 p-10 text-center md:p-14">
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
                Support Us
              </span>
              <h2 className="font-display text-3xl uppercase tracking-tight text-[#F8FAFC] sm:text-[44px]">
                Support Khel Ko Kura
              </h2>
              <p className="max-w-2xl font-sans text-base leading-relaxed text-[#D8E3F6]">
                Enjoy our content? Support Khel Ko Kura and help us continue bringing sports closer
                to every Nepali sports fan.
              </p>

              <div className="mt-2 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={BRAND_CONFIG.kamauchaSupportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C81E3A] px-7 py-3.5 font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#D92D45]"
                >
                  <Heart className="h-4 w-4" />
                  Support Us With Kamaucha Nepali
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="mt-4 font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D8E3F6]">
                Just like I am representing every true sports fan <span className="text-[#C81E3A]">❤</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
