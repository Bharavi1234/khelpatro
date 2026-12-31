import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ACTIVE_CHANNELS } from '../config/channels';
import { ChannelCard } from '../components/ChannelCard';
import { BRAND_CONFIG } from '../config/brand';

export const ChannelsPage: React.FC = () => {
  return (
    <div className="bg-[#101E36] min-h-[75vh]">
      <div className="bg-deep-steel-textured border-b border-[#263754] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
            More From {BRAND_CONFIG.founder}
          </p>
          <h1 className="mt-2 font-display text-4xl uppercase tracking-tight text-[#F8FAFC] sm:text-5xl">
            Official YouTube Channels
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-base text-[#D8E3F6]">
            Explore Khel Ko Kura and Sagar Basnet&apos;s verified creator channels. Only confirmed
            YouTube channels are listed here.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACTIVE_CHANNELS.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#263754] bg-[#13233F] px-6 py-5 shadow-sm">
          <div>
            <h2 className="font-display text-lg uppercase text-[#F8FAFC]">
              Ready to watch the latest content?
            </h2>
            <p className="mt-0.5 font-sans text-sm text-[#D8E3F6]">
              Head to the Streams page for the official Khel Ko Kura uploads playlist.
            </p>
          </div>
          <Link
            to="/streams"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#087F8C] px-5 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#1499A8]"
          >
            Watch Streams
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
