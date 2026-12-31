import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play, Radio } from 'lucide-react';
import {
  CHANNEL_LIVE_URL,
  CHANNEL_VIDEOS_URL,
  getUploadsPlaylistEmbedUrl,
  getVideoEmbedUrl,
  getVideoWatchUrl,
  YOUTUBE_CONFIG,
} from '../config/youtube';
import {
  fetchOfficialChannelFeed,
  formatPublishDate,
  formatViewCount,
  type YouTubeFeedResult,
} from '../services/youtubeService';

export const FeaturedVideos: React.FC = () => {
  const [feed, setFeed] = useState<YouTubeFeedResult>({
    latestVideos: [],
    popularStreams: [],
    liveStream: null,
    source: 'embed-fallback',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchOfficialChannelFeed().then((res) => {
      if (!cancelled) {
        setFeed(res);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const hasApiVideos = feed.source === 'api' && feed.popularStreams.length > 0;
  const gridVideos = feed.popularStreams.slice(0, 8);

  return (
    <section id="popular-streams" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
              Official Channel · {YOUTUBE_CONFIG.CHANNEL_HANDLE}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#141C24] sm:text-[38px]">
              Popular Streams
            </h2>
            <p className="mt-2 max-w-xl text-[15px] text-[#55606E]">
              Watch cricket discussions, match-day watchalongs, and popular streams directly
              from Khel Ko Kura on YouTube.
            </p>
          </div>

          <a
            href={CHANNEL_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#128487] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#0E6B6E]"
          >
            View All Streams
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Real Active Live Stream (only shown when YouTube API confirms a live broadcast) */}
        {feed.liveStream && (
          <div className="mt-8 overflow-hidden rounded-xl border border-[#DC143C]/40 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E1] bg-[#FFF5F6] px-5 py-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#DC143C]">
                <Radio className="h-4 w-4" />
                <span>Live Now on {YOUTUBE_CONFIG.CHANNEL_HANDLE}</span>
              </div>
              <a
                href={getVideoWatchUrl(feed.liveStream.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#141C24] hover:text-[#DC143C]"
              >
                Watch on YouTube
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={getVideoEmbedUrl(feed.liveStream.videoId, false)}
                title={feed.liveStream.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-[#E5E5E1] bg-white">
                <div className="aspect-video animate-pulse bg-[#EFEFED]" />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-4/5 animate-pulse rounded bg-[#EFEFED]" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-[#EFEFED]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mode 1: Real YouTube Data API v3 Grid (8 most popular videos ranked by actual view count, 2x4 grid on desktop) */}
        {!loading && hasApiVideos && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gridVideos.map((video) => (
              <a
                key={video.id}
                href={getVideoWatchUrl(video.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E5E1] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#128487]/50 hover:shadow-[0_12px_28px_rgba(20,28,36,0.08)]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#141C24]">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/30">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DC143C] text-white shadow-md transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-[#141C24] group-hover:text-[#128487]">
                    {video.title}
                  </h3>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-xs text-[#75808E]">
                    <span className="truncate">
                      {typeof video.viewCount === 'number'
                        ? `${formatViewCount(video.viewCount)} views`
                        : ''}
                      {typeof video.viewCount === 'number' && video.publishedAt ? ' · ' : ''}
                      {formatPublishDate(video.publishedAt)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#128487]" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Mode 2: Official YouTube Uploads Playlist Embed (100% genuine @Khelkokura content, zero fake thumbnails) */}
        {!loading && !hasApiVideos && (
          <div className="mt-10 space-y-6">
            <div className="overflow-hidden rounded-xl border border-[#E5E5E1] bg-white shadow-[0_8px_24px_rgba(20,28,36,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E1] bg-[#FAF9F7] px-5 py-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#141C24]">
                  <img
                    src="/brand/kkk-mark-teal.png"
                    alt="Khel Ko Kura"
                    className="h-5 w-auto"
                  />
                  <span>
                    Official Uploads &amp; Streams — {YOUTUBE_CONFIG.CHANNEL_NAME} ({YOUTUBE_CONFIG.CHANNEL_HANDLE})
                  </span>
                </div>
                <a
                  href={YOUTUBE_CONFIG.CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#003893] hover:underline"
                >
                  Open on YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="relative z-0 isolate aspect-video w-full overflow-hidden bg-[#141C24]">
                <iframe
                  src={getUploadsPlaylistEmbedUrl()}
                  title="Khel Ko Kura Official YouTube Streams and Uploads"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: 'Popular Streams',
                  desc: 'Match-day watchalongs & live talk',
                  url: CHANNEL_LIVE_URL,
                },
                {
                  title: 'Latest Uploads',
                  desc: 'Cricket news, previews & analysis',
                  url: CHANNEL_VIDEOS_URL,
                },
                {
                  title: 'Official Channel',
                  desc: 'Playlists, podcasts & community posts',
                  url: YOUTUBE_CONFIG.CHANNEL_URL,
                },
              ].map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#E5E5E1] bg-[#FAF9F7] px-5 py-4 transition-all hover:border-[#128487] hover:bg-white"
                >
                  <div>
                    <div className="font-display text-sm font-bold text-[#141C24] group-hover:text-[#128487]">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[#55606E]">{item.desc}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#128487]" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
