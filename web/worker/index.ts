/**
 * Cloudflare Worker entry for Khel Ko Kura.
 * - Serves /api/chat (Khel Ko Kura Assistant: FAQ-first + Workers AI fallback)
 * - Serves /api/popular-streams (adapted from the Vercel serverless function)
 * - Serves static assets (Vite build) via the ASSETS binding for everything else
 */

import { handleChat } from './chatHandler';
import type { ChatEnv } from './chatHandler';

interface Env extends ChatEnv {
  ASSETS: Fetcher;
  YOUTUBE_API_KEY?: string;
  VITE_YOUTUBE_API_KEY?: string;
}

const CHANNEL_ID = 'UC14k2fWeVSd9xSspjJyTuNA';
const UPLOADS_PLAYLIST_ID = 'UU14k2fWeVSd9xSspjJyTuNA';
const TOP_POPULAR_LIMIT = 8;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

interface PopularVideo {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  viewCount: number;
  isLiveContent: boolean;
  url: string;
}

interface LiveStreamInfo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  url: string;
}

interface ApiPayload {
  channelId: string;
  uploadsPlaylistId: string;
  popularStreams: PopularVideo[];
  latestVideos: PopularVideo[];
  liveStream: LiveStreamInfo | null;
  fetchedAt: number;
  source: 'api' | 'not-configured';
  stale?: boolean;
  error?: string;
}

let lastSuccessfulPayload: ApiPayload | null = null;

function pickThumbnail(thumbnails: Record<string, { url?: string }> | undefined, id: string): string {
  return (
    thumbnails?.maxres?.url ||
    thumbnails?.standard?.url ||
    thumbnails?.high?.url ||
    thumbnails?.medium?.url ||
    `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
  );
}

async function fetchJson(url: URL): Promise<any> {
  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`YouTube API HTTP ${res.status} for ${url.pathname}`);
  }
  return res.json();
}

function json(data: unknown, status = 200, cacheControl = 'no-store'): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': cacheControl,
    },
  });
}

async function handlePopularStreams(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return json({ error: 'Method not allowed' }, 405, 'no-store');
  }

  const apiKey = (env.YOUTUBE_API_KEY || env.VITE_YOUTUBE_API_KEY || '').trim();

  if (!apiKey || apiKey.startsWith('your-')) {
    return json(
      {
        channelId: CHANNEL_ID,
        uploadsPlaylistId: UPLOADS_PLAYLIST_ID,
        popularStreams: [],
        latestVideos: [],
        liveStream: null,
        fetchedAt: Date.now(),
        source: 'not-configured',
      } satisfies ApiPayload,
      200,
      'public, s-maxage=300, stale-while-revalidate=600',
    );
  }

  if (lastSuccessfulPayload && Date.now() - lastSuccessfulPayload.fetchedAt < CACHE_TTL_MS) {
    return json(lastSuccessfulPayload, 200, 'public, s-maxage=21600, stale-while-revalidate=43200');
  }

  try {
    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    playlistUrl.searchParams.set('part', 'contentDetails');
    playlistUrl.searchParams.set('playlistId', UPLOADS_PLAYLIST_ID);
    playlistUrl.searchParams.set('maxResults', '50');
    playlistUrl.searchParams.set('key', apiKey);

    const popularSearchUrl = new URL('https://www.googleapis.com/youtube/v3/search');
    popularSearchUrl.searchParams.set('part', 'id');
    popularSearchUrl.searchParams.set('channelId', CHANNEL_ID);
    popularSearchUrl.searchParams.set('type', 'video');
    popularSearchUrl.searchParams.set('order', 'viewCount');
    popularSearchUrl.searchParams.set('maxResults', '50');
    popularSearchUrl.searchParams.set('key', apiKey);

    const liveUrl = new URL('https://www.googleapis.com/youtube/v3/search');
    liveUrl.searchParams.set('part', 'snippet');
    liveUrl.searchParams.set('channelId', CHANNEL_ID);
    liveUrl.searchParams.set('eventType', 'live');
    liveUrl.searchParams.set('type', 'video');
    liveUrl.searchParams.set('maxResults', '1');
    liveUrl.searchParams.set('key', apiKey);

    const [playlistData, popularData, liveData] = await Promise.all([
      fetchJson(playlistUrl),
      fetchJson(popularSearchUrl).catch(() => ({ items: [] })),
      fetchJson(liveUrl).catch(() => ({ items: [] })),
    ]);

    const recentIds: string[] = (playlistData.items ?? [])
      .map((i: any) => i?.contentDetails?.videoId)
      .filter(Boolean);

    const topIds: string[] = (popularData.items ?? [])
      .map((i: any) => i?.id?.videoId)
      .filter(Boolean);

    const uniqueIds = Array.from(new Set([...topIds, ...recentIds]));
    const allVideos: PopularVideo[] = [];

    for (let i = 0; i < uniqueIds.length; i += 50) {
      const batch = uniqueIds.slice(i, i + 50);
      const videosUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
      videosUrl.searchParams.set('part', 'snippet,statistics,liveStreamingDetails');
      videosUrl.searchParams.set('id', batch.join(','));
      videosUrl.searchParams.set('key', apiKey);

      const videosData = await fetchJson(videosUrl);
      for (const item of videosData.items ?? []) {
        const id = String(item?.id || '');
        const s = item?.snippet;
        if (!id || !s?.title || s.title === 'Private video' || s.title === 'Deleted video') {
          continue;
        }
        allVideos.push({
          id,
          title: String(s.title),
          publishedAt: String(s.publishedAt ?? ''),
          thumbnailUrl: pickThumbnail(s.thumbnails, id),
          viewCount: Number(item?.statistics?.viewCount ?? 0),
          isLiveContent: Boolean(item?.liveStreamingDetails),
          url: `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`,
        });
      }
    }

    const popularStreams = [...allVideos]
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, TOP_POPULAR_LIMIT);

    const latestVideos = [...allVideos]
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, TOP_POPULAR_LIMIT);

    let liveStream: LiveStreamInfo | null = null;
    const liveItem = liveData?.items?.[0];
    if (liveItem?.id?.videoId) {
      const vid = String(liveItem.id.videoId);
      liveStream = {
        videoId: vid,
        title: String(liveItem.snippet?.title ?? 'Live Stream'),
        thumbnailUrl: pickThumbnail(liveItem.snippet?.thumbnails, vid),
        url: `https://www.youtube.com/watch?v=${encodeURIComponent(vid)}`,
      };
    }

    const payload: ApiPayload = {
      channelId: CHANNEL_ID,
      uploadsPlaylistId: UPLOADS_PLAYLIST_ID,
      popularStreams,
      latestVideos,
      liveStream,
      fetchedAt: Date.now(),
      source: 'api',
    };

    lastSuccessfulPayload = payload;
    return json(payload, 200, 'public, s-maxage=21600, stale-while-revalidate=43200');
  } catch {
    if (lastSuccessfulPayload) {
      return json({ ...lastSuccessfulPayload, stale: true }, 200, 'public, s-maxage=900, stale-while-revalidate=3600');
    }
    return json(
      {
        channelId: CHANNEL_ID,
        uploadsPlaylistId: UPLOADS_PLAYLIST_ID,
        popularStreams: [],
        latestVideos: [],
        liveStream: null,
        fetchedAt: Date.now(),
        source: 'not-configured',
        error: 'Unable to reach YouTube Data API right now.',
      },
      503,
      'no-store',
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/chat') {
      return handleChat(request, env);
    }

    if (url.pathname === '/api/popular-streams') {
      return handlePopularStreams(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
