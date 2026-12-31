import { YOUTUBE_CONFIG } from '../config/youtube';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  description?: string;
  viewCount?: number;
  isLiveContent?: boolean;
  url?: string;
}

export interface LiveBroadcastInfo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  url?: string;
}

export interface YouTubeFeedResult {
  latestVideos: YouTubeVideoItem[];
  popularStreams: YouTubeVideoItem[];
  liveStream: LiveBroadcastInfo | null;
  source: 'api' | 'embed-fallback';
  fetchedAt?: number;
  stale?: boolean;
}

const CACHE_KEY = `kkk_popular_streams_last_good_v1_${YOUTUBE_CONFIG.CHANNEL_ID}`;
const REFRESH_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const CLIENT_API_KEY = (import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined)?.trim();

export const isYouTubeApiConfigured = Boolean(
  CLIENT_API_KEY && !CLIENT_API_KEY.startsWith('your-')
);

function readLastGoodCache(): YouTubeFeedResult | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as YouTubeFeedResult;
    if (parsed?.source === 'api' && parsed.popularStreams?.length > 0) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeLastGoodCache(data: YouTubeFeedResult): void {
  try {
    if (data.source === 'api' && data.popularStreams.length > 0) {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ...data, fetchedAt: Date.now(), stale: false }));
    }
  } catch {
    // Ignore storage quota errors
  }
}

async function fetchFromServerlessApi(): Promise<YouTubeFeedResult | null> {
  try {
    const res = await fetch('/api/popular-streams', {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;

    const data = await res.json();
    if (data?.source === 'api' && Array.isArray(data.popularStreams) && data.popularStreams.length > 0) {
      const normalized: YouTubeFeedResult = {
        popularStreams: data.popularStreams,
        latestVideos: Array.isArray(data.latestVideos) ? data.latestVideos : data.popularStreams,
        liveStream: data.liveStream ?? null,
        source: 'api',
        fetchedAt: Number(data.fetchedAt ?? Date.now()),
        stale: Boolean(data.stale),
      };
      writeLastGoodCache(normalized);
      return normalized;
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchDirectClientApi(): Promise<YouTubeFeedResult | null> {
  if (!isYouTubeApiConfigured || !CLIENT_API_KEY) return null;

  try {
    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    playlistUrl.searchParams.set('part', 'contentDetails');
    playlistUrl.searchParams.set('playlistId', YOUTUBE_CONFIG.UPLOADS_PLAYLIST_ID);
    playlistUrl.searchParams.set('maxResults', '50');
    playlistUrl.searchParams.set('key', CLIENT_API_KEY);

    const popularSearchUrl = new URL('https://www.googleapis.com/youtube/v3/search');
    popularSearchUrl.searchParams.set('part', 'id');
    popularSearchUrl.searchParams.set('channelId', YOUTUBE_CONFIG.CHANNEL_ID);
    popularSearchUrl.searchParams.set('type', 'video');
    popularSearchUrl.searchParams.set('order', 'viewCount');
    popularSearchUrl.searchParams.set('maxResults', '50');
    popularSearchUrl.searchParams.set('key', CLIENT_API_KEY);

    const [playlistRes, popularRes] = await Promise.all([
      fetch(playlistUrl.toString()),
      fetch(popularSearchUrl.toString()).catch(() => null),
    ]);

    if (!playlistRes.ok) return null;
    const playlistData = await playlistRes.json();
    const popularData = popularRes && popularRes.ok ? await popularRes.json() : { items: [] };

    const recentIds: string[] = (playlistData.items ?? [])
      .map((i: any) => i?.contentDetails?.videoId)
      .filter(Boolean);
    const topIds: string[] = (popularData.items ?? [])
      .map((i: any) => i?.id?.videoId)
      .filter(Boolean);

    const uniqueIds = Array.from(new Set([...topIds, ...recentIds]));
    const allVideos: YouTubeVideoItem[] = [];

    for (let i = 0; i < uniqueIds.length; i += 50) {
      const batch = uniqueIds.slice(i, i + 50);
      const videosUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
      videosUrl.searchParams.set('part', 'snippet,statistics,liveStreamingDetails');
      videosUrl.searchParams.set('id', batch.join(','));
      videosUrl.searchParams.set('key', CLIENT_API_KEY);

      const videosRes = await fetch(videosUrl.toString());
      if (!videosRes.ok) continue;
      const videosData = await videosRes.json();

      for (const item of videosData.items ?? []) {
        const id = String(item?.id || '');
        const s = item?.snippet;
        if (!id || !s?.title || s.title === 'Private video' || s.title === 'Deleted video') continue;
        allVideos.push({
          id,
          title: String(s.title),
          publishedAt: String(s.publishedAt ?? ''),
          thumbnailUrl:
            s.thumbnails?.maxres?.url ||
            s.thumbnails?.standard?.url ||
            s.thumbnails?.high?.url ||
            s.thumbnails?.medium?.url ||
            `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          viewCount: Number(item?.statistics?.viewCount ?? 0),
          isLiveContent: Boolean(item?.liveStreamingDetails),
          url: `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`,
        });
      }
    }

    if (allVideos.length === 0) return null;

    const popularStreams = [...allVideos]
      .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
      .slice(0, 8);

    const latestVideos = [...allVideos]
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 8);

    const result: YouTubeFeedResult = {
      popularStreams,
      latestVideos,
      liveStream: null,
      source: 'api',
      fetchedAt: Date.now(),
    };
    writeLastGoodCache(result);
    return result;
  } catch {
    return null;
  }
}

/**
 * Automatically fetches the 8 MOST POPULAR videos/streams from the official
 * Khel Ko Kura channel (`UC14k2fWeVSd9xSspjJyTuNA`), sorted by real viewCount.
 *
 * Precedence:
 * 1. Fresh 6-hour localStorage cache (zero unnecessary API calls).
 * 2. Secure server-side Vercel route `/api/popular-streams` (hides YOUTUBE_API_KEY).
 * 3. Optional client-side `VITE_YOUTUBE_API_KEY` fallback (for local dev without /api).
 * 4. Last successfully retrieved cached video data if API temporarily fails.
 * 5. Official YouTube uploads playlist embed (`UU14k2fWeVSd9xSspjJyTuNA`).
 */
export async function fetchOfficialChannelFeed(): Promise<YouTubeFeedResult> {
  const lastGood = readLastGoodCache();
  if (lastGood?.fetchedAt && Date.now() - lastGood.fetchedAt < REFRESH_TTL_MS) {
    return lastGood;
  }

  const fromServer = await fetchFromServerlessApi();
  if (fromServer) return fromServer;

  const fromClient = await fetchDirectClientApi();
  if (fromClient) return fromClient;

  // Never show an empty section if we previously retrieved real video data
  if (lastGood) {
    return { ...lastGood, stale: true };
  }

  return {
    latestVideos: [],
    popularStreams: [],
    liveStream: null,
    source: 'embed-fallback',
  };
}

export function formatPublishDate(iso: string): string {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function formatViewCount(views?: number): string {
  if (typeof views !== 'number') return '';
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(
    views
  );
}
