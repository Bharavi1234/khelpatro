import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ACTIVE_CHANNELS } from '../config/channels';
import { ChannelCard } from '../components/ChannelCard';
import { BRAND_CONFIG } from '../config/brand';

export const ChannelsPage: React.FC = () => {
  return (
    <div className="kkk-bg-page min-h-[75vh]">
      <div className="border-b border-[#E3E7EC] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
            More From {BRAND_CONFIG.founder}
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#141C24] sm:text-5xl">
            Official YouTube Channels
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#55606E]">
            Explore Khel Ko Kura and Sagar Basnet&apos;s verified creator channels. Only confirmed
            YouTube channels are listed here.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACTIVE_CHANNELS.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E3E7EC] bg-[#F6FAFA] px-6 py-5">
          <div>
            <h2 className="font-display text-base font-extrabold text-[#141C24]">
              Ready to watch the latest content?
            </h2>
            <p className="mt-0.5 text-sm text-[#55606E]">
              Head to the Streams page for the official Khel Ko Kura uploads playlist.
            </p>
          </div>
          <Link
            to="/streams"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#128487] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white hover:bg-[#0E6B6E]"
          >
            Watch Streams
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
