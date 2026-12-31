import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Mail } from 'lucide-react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { FeaturedVideos } from '../components/FeaturedVideos';
import { Creator } from '../components/Creator';
import { Milestones } from '../components/Milestones';
import { Community } from '../components/Community';
import { ChannelCard } from '../components/ChannelCard';
import { SponsorComparison } from '../components/SponsorComparison';
import { ACTIVE_CHANNELS } from '../config/channels';
import { BRAND_CONFIG } from '../config/brand';
import { NepalFlag } from '../components/NepalFlag';

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <FeaturedVideos compact />

      {/* MORE FROM SAGAR — Preview on Homepage */}
      <section className="kkk-bg-mist border-y border-[#E3E7EC] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
                More From Sagar
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-[38px]">
                Our YouTube Channels
              </h2>
              <p className="mt-2 max-w-xl text-[15px] text-[#55606E]">
                Follow Sagar Basnet across verified channels covering Nepali sports, fan
                discussions, and behind-the-scenes vlogs.
              </p>
            </div>
            <Link
              to="/channels"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#003893] hover:text-[#128487]"
            >
              Explore All Channels
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ACTIVE_CHANNELS.map((channel) => (
              <ChannelCard key={channel.id} channel={channel} />
            ))}
          </div>
        </div>
      </section>

      <Creator />
      <Milestones />

      {/* PARTNER WITH KHEL KO KURA — Preview on Homepage */}
      <section id="sponsor" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#003893]">
                Sponsorships &amp; Partnerships
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-[38px]">
                Partner With Khel Ko Kura
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#55606E]">
                Connect your brand with passionate Nepali sports fans. Become a part of the
                stories, discussions and moments that bring our community together.
              </p>
            </div>
            <Link
              to="/sponsor"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#128487] hover:underline"
            >
              Full Sponsorship Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <SponsorComparison />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E3E7EC] bg-[#F6FAFA] px-6 py-5">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#141C24]">
                Interested in Sponsoring Us?
              </h3>
              <p className="mt-0.5 text-sm text-[#55606E]">
                Email us directly to discuss opening or mid-video sponsorship placements.
              </p>
            </div>
            <a
              href={`mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
                'Sponsorship Inquiry — Khel Ko Kura'
              )}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#003893] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white hover:bg-[#002A70]"
            >
              <Mail className="h-3.5 w-3.5" />
              {BRAND_CONFIG.email}
            </a>
          </div>
        </div>
      </section>

      {/* SUPPORT KHEL KO KURA — Preview on Homepage */}
      <section className="kkk-bg-mist border-y border-[#E3E7EC] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
            <NepalFlag className="h-4 w-auto" />
            <span>Support the Creator</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-4xl">
            Support the Passion. Support Khel Ko Kura.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#55606E]">
            Every video, every stream and every discussion is made possible by our love for
            Nepali sports. If you enjoy our content, you can support our journey through
            Kamaucha Nepali.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={BRAND_CONFIG.kamauchaSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-[#DC143C] px-7 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#B81031]"
            >
              <Heart className="h-4 w-4" />
              Support Us With Nepali Superchat
            </a>
            <Link
              to="/streams"
              className="inline-flex h-12 items-center gap-2 rounded-md border border-[#CBD2DA] bg-white px-7 text-xs font-bold uppercase tracking-[0.08em] text-[#141C24] hover:border-[#128487] hover:text-[#128487]"
            >
              Watch Our Live Streams
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <Community />
    </>
  );
};
