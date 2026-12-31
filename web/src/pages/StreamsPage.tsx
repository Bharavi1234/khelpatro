import React from 'react';
import { FeaturedVideos } from '../components/FeaturedVideos';
import { YOUTUBE_CONFIG } from '../config/youtube';

export const StreamsPage: React.FC = () => {
  return (
    <div className="bg-[#101E36] min-h-[75vh]">
      <div className="bg-slate-textured border-b border-[#263754] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
            Verified YouTube Feed · {YOUTUBE_CONFIG.CHANNEL_HANDLE}
          </p>
          <h1 className="mt-2 font-display text-4xl uppercase tracking-tight text-[#F8FAFC] sm:text-5xl">
            Popular Streams &amp; Videos
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-base text-[#D8E3F6]">
            Watch genuine live streams, match-day watchalongs, cricket analysis, and the latest
            uploads directly from the official Khel Ko Kura YouTube channel.
          </p>
        </div>
      </div>

      <FeaturedVideos />
    </div>
  );
};
