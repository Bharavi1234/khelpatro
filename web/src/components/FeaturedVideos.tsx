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
    <section id="popular-streams" className="bg-slate-textured border-b border-[#263754] py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
              Official Channel &bull; {YOUTUBE_CONFIG.CHANNEL_HANDLE}
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase tracking-tight text-[#F8FAFC] sm:text-[44px] sm:leading-[1.05]">
              Popular Streams
            </h2>
            <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-[#D8E3F6]">
              Watch cricket discussions, match-day watchalongs, and popular streams directly
              from Khel Ko Kura on YouTube.
            </p>
          </div>

          <a
            href={CHANNEL_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#087F8C] px-6 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1499A8]"
          >
            View All Streams
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {feed.liveStream && (
          <div className="mt-8 overflow-hidden rounded-lg border border-[#C81E3A]/40 bg-[#0B1528] shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#263754] bg-[#1B1215] px-5 py-3">
              <div className="inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C81E3A]">
                <Radio className="h-4 w-4" />
                <span>Live Now on {YOUTUBE_CONFIG.CHANNEL_HANDLE}</span>
              </div>
              <a
                href={getVideoWatchUrl(feed.liveStream.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-[11px] font-semibold text-[#F8FAFC] hover:text-[#FFB3B3]"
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

        {loading && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-[#263754] bg-[#13233F]">
                <div className="aspect-video animate-pulse bg-[#263754]" />
                <div className="space-y-2 p-4">
                  <div className="h-4 w-4/5 animate-pulse rounded bg-[#263754]" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-[#263754]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && hasApiVideos && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gridVideos.map((video) => (
              <a
                key={video.id}
                href={getVideoWatchUrl(video.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-lg border border-[#263754] bg-[#13233F] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#087F8C]/60 hover:shadow-[0_12px_28px_rgba(0,0,0,0.25)]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#0B1528]">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/30">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C81E3A] text-white shadow-md transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="line-clamp-2 font-display text-[15px] leading-snug text-[#F8FAFC] group-hover:text-[#79D4E2]">
                    {video.title}
                  </h3>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-3 font-sans text-xs text-[#B8C5D9]">
                    <span className="truncate">
                      {typeof video.viewCount === 'number'
                        ? `${formatViewCount(video.viewCount)} views`
                        : ''}
                      {typeof video.viewCount === 'number' && video.publishedAt ? ' • ' : ''}
                      {formatPublishDate(video.publishedAt)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#087F8C]" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {!loading && !hasApiVideos && (
          <div className="mt-10 space-y-6">
            <div className="overflow-hidden rounded-lg border border-[#263754] bg-[#0B1528] shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#263754] bg-[#13233F] px-5 py-3.5">
                <div className="flex items-center gap-3 text-[#F8FAFC]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C81E3A]" />
                  <span className="font-label text-[11px] font-semibold uppercase tracking-[0.08em]">
                    Official Uploads &amp; Streams — {YOUTUBE_CONFIG.CHANNEL_NAME} ({YOUTUBE_CONFIG.CHANNEL_HANDLE})
                  </span>
                </div>
                <a
                  href={YOUTUBE_CONFIG.CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-[11px] font-semibold text-[#79D4E2] hover:underline"
                >
                  Open on YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="relative z-0 isolate aspect-video w-full overflow-hidden bg-[#071020]">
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
                  className="group flex items-center justify-between rounded-lg border border-[#263754] bg-[#13233F] px-5 py-4 transition-all hover:border-[#087F8C] hover:bg-[#13233F]"
                >
                  <div>
                    <div className="font-display text-sm uppercase tracking-tight text-[#F8FAFC] group-hover:text-[#79D4E2]">
                      {item.title}
                    </div>
                    <div className="mt-0.5 font-sans text-xs text-[#D8E3F6]">{item.desc}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#087F8C]" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
