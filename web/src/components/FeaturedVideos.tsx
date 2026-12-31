import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Play, Radio, X } from 'lucide-react';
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

interface FeaturedVideosProps {
  compact?: boolean;
}

export const FeaturedVideos: React.FC<FeaturedVideosProps> = ({ compact = false }) => {
  const [feed, setFeed] = useState<YouTubeFeedResult>({
    latestVideos: [],
    popularStreams: [],
    liveStream: null,
    source: 'embed-fallback',
  });
  const [loading, setLoading] = useState(true);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideoId(null);
    };
    if (activeVideoId) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideoId]);

  const hasApiVideos = feed.source === 'api' && feed.latestVideos.length > 0;
  const visibleLatest = compact ? feed.latestVideos.slice(0, 3) : feed.latestVideos;

  return (
    <section id="videos" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
              Official Channel · {YOUTUBE_CONFIG.CHANNEL_HANDLE}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-[38px]">
              {compact ? 'Latest Videos' : 'Streams & Latest Videos'}
            </h2>
            <p className="mt-2 max-w-xl text-[15px] text-[#55606E]">
              Watch directly from our verified YouTube channel — cricket news, live watchalongs,
              and honest post-match discussions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {compact && (
              <Link
                to="/streams"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#128487] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#0E6B6E]"
              >
                All Streams
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <a
              href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#DC143C] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B81031]"
            >
              <Play className="h-3 w-3 fill-current" />
              Subscribe
            </a>
            <a
              href={CHANNEL_VIDEOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD2DA] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#141C24] transition-colors hover:border-[#003893] hover:text-[#003893]"
            >
              View on YouTube
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Verified Live Stream Banner (only when API confirms active broadcast) */}
        {feed.liveStream && (
          <div className="mt-8 overflow-hidden rounded-lg border border-[#DC143C]/40 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3E7EC] bg-[#FFF5F6] px-5 py-3">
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

        {/* Loading Skeleton */}
        {loading && (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="overflow-hidden rounded-lg border border-[#E3E7EC]">
                <div className="aspect-video animate-pulse bg-[#F0F2F5]" />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-[#F0F2F5]" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-[#F0F2F5]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mode 1: Real YouTube Data API v3 */}
        {!loading && hasApiVideos && (
          <div className="mt-10 space-y-14">
            {!compact && feed.popularStreams.length > 0 && (
              <div>
                <h3 className="mb-5 font-display text-xl font-extrabold text-[#141C24]">
                  Popular Streams &amp; Videos
                </h3>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {feed.popularStreams.map((video) => (
                    <article
                      key={`pop-${video.id}`}
                      className="group flex flex-col overflow-hidden rounded-lg border border-[#E3E7EC] bg-white transition-colors hover:border-[#128487]"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(video.id)}
                        className="relative aspect-video w-full overflow-hidden bg-[#141C24] text-left focus:outline-none"
                        aria-label={`Play ${video.title}`}
                      >
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/35">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DC143C] text-white">
                            <Play className="ml-0.5 h-5 w-5 fill-current" />
                          </span>
                        </div>
                      </button>
                      <div className="flex flex-1 flex-col p-4">
                        <h4 className="line-clamp-2 font-display text-sm font-bold leading-snug text-[#141C24] group-hover:text-[#003893]">
                          {video.title}
                        </h4>
                        <div className="mt-auto flex items-center justify-between pt-3 text-xs text-[#75808E]">
                          <span>
                            {video.viewCount !== undefined
                              ? `${formatViewCount(video.viewCount)} views · `
                              : ''}
                            {formatPublishDate(video.publishedAt)}
                          </span>
                          <a
                            href={getVideoWatchUrl(video.id)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-semibold text-[#128487] hover:underline"
                          >
                            YouTube
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div>
              {!compact && (
                <h3 className="mb-5 font-display text-xl font-extrabold text-[#141C24]">
                  Latest Uploads
                </h3>
              )}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleLatest.map((video) => (
                  <article
                    key={video.id}
                    className="group flex flex-col overflow-hidden rounded-lg border border-[#E3E7EC] bg-white transition-colors hover:border-[#128487]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveVideoId(video.id)}
                      className="relative aspect-video w-full overflow-hidden bg-[#141C24] text-left focus:outline-none"
                      aria-label={`Play ${video.title}`}
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/35">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DC143C] text-white">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>
                    </button>
                    <div className="flex flex-1 flex-col p-4">
                      <h4 className="line-clamp-2 font-display text-sm font-bold leading-snug text-[#141C24] group-hover:text-[#003893]">
                        {video.title}
                      </h4>
                      <div className="mt-auto flex items-center justify-between pt-3 text-xs text-[#75808E]">
                        <span>{formatPublishDate(video.publishedAt)}</span>
                        <a
                          href={getVideoWatchUrl(video.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 font-semibold text-[#128487] hover:underline"
                        >
                          YouTube
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mode 2: Official YouTube Uploads Playlist Embed (real @Khelkokura videos, zero fake data) */}
        {!loading && !hasApiVideos && (
          <div className="mt-10 space-y-6">
            <div className="overflow-hidden rounded-lg border border-[#E3E7EC] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3E7EC] bg-[#F6F7F9] px-5 py-3">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#141C24]">
                  <img
                    src="/brand/kkk-mark-teal.png"
                    alt="Khel Ko Kura"
                    className="h-5 w-auto"
                  />
                  <span>
                    Official Uploads Playlist — {YOUTUBE_CONFIG.CHANNEL_NAME} ({YOUTUBE_CONFIG.CHANNEL_HANDLE})
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <a
                    href={CHANNEL_LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#55606E] hover:text-[#DC143C]"
                  >
                    Live Streams
                  </a>
                  <a
                    href={YOUTUBE_CONFIG.CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#003893] hover:underline"
                  >
                    Open Channel
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="aspect-video w-full bg-[#141C24]">
                <iframe
                  src={getUploadsPlaylistEmbedUrl()}
                  title="Khel Ko Kura Official YouTube Uploads Playlist"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { title: 'All Videos', desc: 'Latest cricket news & analysis', url: CHANNEL_VIDEOS_URL },
                { title: 'Popular Streams', desc: 'Match-day watchalongs & talk', url: CHANNEL_LIVE_URL },
                { title: 'Official Channel', desc: 'Playlists, podcasts & posts', url: YOUTUBE_CONFIG.CHANNEL_URL },
              ].map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-[#E3E7EC] bg-[#F6FAFA] px-5 py-4 transition-colors hover:border-[#128487] hover:bg-white"
                >
                  <div>
                    <div className="font-display text-sm font-bold text-[#141C24]">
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

      {/* Video Lightbox */}
      {activeVideoId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActiveVideoId(null)}
          role="dialog"
          aria-modal="true"
          aria-label="YouTube Video Player"
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E3E7EC] px-4 py-3">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#128487]">
                {YOUTUBE_CONFIG.CHANNEL_NAME}
              </span>
              <div className="flex items-center gap-4">
                <a
                  href={getVideoWatchUrl(activeVideoId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#003893] hover:underline"
                >
                  Watch on YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideoId(null)}
                  className="rounded-md p-1 text-[#55606E] hover:bg-[#F6F7F9] hover:text-[#141C24]"
                  aria-label="Close player"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={getVideoEmbedUrl(activeVideoId, false)}
                title="Khel Ko Kura YouTube Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
