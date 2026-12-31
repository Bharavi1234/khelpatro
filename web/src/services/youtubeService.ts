import { YOUTUBE_CONFIG } from '../config/youtube';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  description: string;
}

export interface LiveBroadcastInfo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
}

export interface YouTubeFeedResult {
  videos: YouTubeVideoItem[];
  liveStream: LiveBroadcastInfo | null;
  source: 'api' | 'embed-fallback';
}

const API_KEY = (import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined)?.trim();

export const isYouTubeApiConfigured = Boolean(API_KEY && !API_KEY.startsWith('your-'));

/**
 * Fetches genuine latest public uploads and checks active live broadcast status
 * from the verified Khel Ko Kura channel (`UC14k2fWeVSd9xSspjJyTuNA`).
 *
 * Strictly uses a public, HTTP-referrer-restricted YouTube Data API v3 key.
 * Never exposes OAuth tokens or private credentials. When no API key is set,
 * returns `source: 'embed-fallback'` so the UI renders the official YouTube
 * uploads playlist embed (`UU14k2fWeVSd9xSspjJyTuNA`) with zero fake data.
 */
export async function fetchOfficialChannelFeed(): Promise<YouTubeFeedResult> {
  if (!isYouTubeApiConfigured || !API_KEY) {
    return { videos: [], liveStream: null, source: 'embed-fallback' };
  }

  try {
    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    playlistUrl.searchParams.set('part', 'snippet');
    playlistUrl.searchParams.set('playlistId', YOUTUBE_CONFIG.UPLOADS_PLAYLIST_ID);
    playlistUrl.searchParams.set('maxResults', String(YOUTUBE_CONFIG.MAX_LATEST_VIDEOS));
    playlistUrl.searchParams.set('key', API_KEY);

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
    const videos: YouTubeVideoItem[] = (playlistData.items ?? [])
      .map((item: any) => {
        const s = item?.snippet;
        const videoId = s?.resourceId?.videoId;
        if (!videoId || !s?.title || s.title === 'Private video' || s.title === 'Deleted video') {
          return null;
        }
        return {
          id: videoId,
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

    return {
      videos,
      liveStream,
      source: videos.length > 0 || liveStream ? 'api' : 'embed-fallback',
    };
  } catch {
    return { videos: [], liveStream: null, source: 'embed-fallback' };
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
