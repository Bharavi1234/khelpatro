import React from 'react';
import { FeaturedVideos } from '../components/FeaturedVideos';
import { YOUTUBE_CONFIG } from '../config/youtube';

export const StreamsPage: React.FC = () => {
  return (
    <div className="kkk-bg-page min-h-[75vh]">
      <div className="border-b border-[#E3E7EC] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
            Verified YouTube Feed · {YOUTUBE_CONFIG.CHANNEL_HANDLE}
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#141C24] sm:text-5xl">
            Popular Streams &amp; Videos
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#55606E]">
            Watch genuine live streams, match-day watchalongs, cricket analysis, and the latest
            uploads directly from the official Khel Ko Kura YouTube channel.
          </p>
        </div>
      </div>

      <FeaturedVideos />
    </div>
  );
};
