import { YOUTUBE_CONFIG } from '../config/youtube';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  description: string;
  viewCount?: number;
  isLiveContent?: boolean;
}

export interface LiveBroadcastInfo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
}

export interface YouTubeFeedResult {
  latestVideos: YouTubeVideoItem[];
  popularStreams: YouTubeVideoItem[];
  liveStream: LiveBroadcastInfo | null;
  source: 'api' | 'embed-fallback';
  fetchedAt?: number;
}

const CACHE_KEY = `kkk_yt_feed_v1_${YOUTUBE_CONFIG.CHANNEL_ID}`;
const API_KEY = (import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined)?.trim();

export const isYouTubeApiConfigured = Boolean(API_KEY && !API_KEY.startsWith('your-'));

function readCache(): YouTubeFeedResult | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as YouTubeFeedResult;
    if (!parsed?.fetchedAt) return null;
    if (Date.now() - parsed.fetchedAt > YOUTUBE_CONFIG.CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(data: YouTubeFeedResult): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...data, fetchedAt: Date.now() }));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Fetches genuine uploads, real view counts, and live broadcast status from the
 * verified Khel Ko Kura channel (`UC14k2fWeVSd9xSspjJyTuNA`).
 *
 * Results are cached in `localStorage` for 30 minutes (`CACHE_TTL_MS`) so
 * repeat page views don't exhaust YouTube API quota.
 * When no public API key is configured, returns `embed-fallback` cleanly so the UI
 * displays the official `@Khelkokura` uploads playlist embed with zero fake videos.
 */
export async function fetchOfficialChannelFeed(): Promise<YouTubeFeedResult> {
  if (!isYouTubeApiConfigured || !API_KEY) {
    return {
      latestVideos: [],
      popularStreams: [],
      liveStream: null,
      source: 'embed-fallback',
    };
  }

  const cached = readCache();
  if (cached) return cached;

  try {
    // 1. Fetch latest uploads from the channel's uploads playlist
    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    playlistUrl.searchParams.set('part', 'snippet');
    playlistUrl.searchParams.set('playlistId', YOUTUBE_CONFIG.UPLOADS_PLAYLIST_ID);
    playlistUrl.searchParams.set('maxResults', String(YOUTUBE_CONFIG.MAX_LATEST_VIDEOS));
    playlistUrl.searchParams.set('key', API_KEY);

    // 2. Check active live stream
    const liveUrl = new URL('https://www.googleapis.com/youtube/v3/search');
    liveUrl.searchParams.set('part', 'snippet');
    liveUrl.searchParams.set('channelId', YOUTUBE_CONFIG.CHANNEL_ID);
    liveUrl.searchParams.set('eventType', 'live');
    liveUrl.searchParams.set('type', 'video');
    liveUrl.searchParams.set('maxResults', '1');
    liveUrl.searchParams.set('key', API_KEY);

    const [playlistRes, liveRes] = await Promise.all([
      fetch(playlistUrl.toString()),
      fetch(liveUrl.toString()),
    ]);

    if (!playlistRes.ok) {
      throw new Error(`YouTube playlistItems error: ${playlistRes.status}`);
    }

    const playlistData = await playlistRes.json();
    const rawVideos: YouTubeVideoItem[] = (playlistData.items ?? [])
      .map((item: any) => {
        const s = item?.snippet;
        const videoId = s?.resourceId?.videoId;
        if (!videoId || !s?.title || s.title === 'Private video' || s.title === 'Deleted video') {
          return null;
        }
        return {
          id: String(videoId),
          title: String(s.title),
          publishedAt: String(s.publishedAt ?? ''),
          thumbnailUrl:
            s.thumbnails?.maxres?.url ||
            s.thumbnails?.high?.url ||
            s.thumbnails?.medium?.url ||
            '',
          description: String(s.description ?? ''),
        } as YouTubeVideoItem;
      })
      .filter(Boolean) as YouTubeVideoItem[];

    // 3. Fetch real video statistics (view counts) to rank popular streams genuinely
    let statsMap: Record<string, { viewCount: number; isLiveContent: boolean }> = {};
    if (rawVideos.length > 0) {
      const statsUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
      statsUrl.searchParams.set('part', 'statistics,liveStreamingDetails');
      statsUrl.searchParams.set('id', rawVideos.map((v) => v.id).join(','));
      statsUrl.searchParams.set('key', API_KEY);

      const statsRes = await fetch(statsUrl.toString());
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        for (const item of statsData.items ?? []) {
          statsMap[String(item.id)] = {
            viewCount: Number(item.statistics?.viewCount ?? 0),
            isLiveContent: Boolean(item.liveStreamingDetails),
          };
        }
      }
    }

    const latestVideos = rawVideos.map((v) => ({
      ...v,
      viewCount: statsMap[v.id]?.viewCount,
      isLiveContent: statsMap[v.id]?.isLiveContent,
    }));

    // Rank popular content strictly by actual view count (preferring live streams when present)
    const popularStreams = [...latestVideos]
      .filter((v) => typeof v.viewCount === 'number' && v.viewCount >= 0)
      .sort((a, b) => {
        const liveBoost = Number(Boolean(b.isLiveContent)) - Number(Boolean(a.isLiveContent));
        if (liveBoost !== 0 && (a.isLiveContent || b.isLiveContent)) return liveBoost;
        return (b.viewCount ?? 0) - (a.viewCount ?? 0);
      })
      .slice(0, 6);

    let liveStream: LiveBroadcastInfo | null = null;
    if (liveRes.ok) {
      const liveData = await liveRes.json();
      const liveItem = liveData.items?.[0];
      if (liveItem?.id?.videoId) {
        liveStream = {
          videoId: String(liveItem.id.videoId),
          title: String(liveItem.snippet?.title ?? 'Live Stream'),
          thumbnailUrl:
            liveItem.snippet?.thumbnails?.high?.url ||
            liveItem.snippet?.thumbnails?.medium?.url ||
            '',
        };
      }
    }

    const result: YouTubeFeedResult = {
      latestVideos,
      popularStreams,
      liveStream,
      source: latestVideos.length > 0 || liveStream ? 'api' : 'embed-fallback',
      fetchedAt: Date.now(),
    };
    writeCache(result);
    return result;
  } catch {
    return {
      latestVideos: [],
      popularStreams: [],
      liveStream: null,
      source: 'embed-fallback',
    };
  }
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
