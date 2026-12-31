/**
 * Vercel Serverless Function: GET /api/popular-streams
 * ----------------------------------------------------
 * Securely fetches the 8 MOST POPULAR videos/streams from the official
 * Khel Ko Kura YouTube channel (`UC14k2fWeVSd9xSspjJyTuNA`) using a
 * server-side `YOUTUBE_API_KEY` environment variable (never exposed to the browser).
 *
 * Ranking strategy:
 * 1. Pulls top video IDs ordered by `viewCount` via YouTube Search API (handles
 *    channels with 1,500+ uploads accurately) AND recent uploads from the
 *    verified uploads playlist (`UU14k2fWeVSd9xSspjJyTuNA`).
 * 2. Retrieves exact `statistics.viewCount` and `snippet` metadata in batched
 *    `videos.list` calls (50 IDs per request — quota efficient).
 * 3. Sorts strictly by `viewCount` descending and returns the top 8 videos.
 * 4. Caches responses at Vercel's Edge CDN for 6 hours (`s-maxage=21600`) with
 *    12-hour `stale-while-revalidate` (`43200`).
 * 5. Retains the last successful response in memory so temporary API failures
 *    never leave the section empty.
 */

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
}

// Module-level fallback cache inside warm serverless instances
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

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Server-side private key (preferred). Falls back only if owner put it in VITE_YOUTUBE_API_KEY.
  const apiKey = (process.env.YOUTUBE_API_KEY || process.env.VITE_YOUTUBE_API_KEY || '').trim();

  if (!apiKey || apiKey.startsWith('your-')) {
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({
      channelId: CHANNEL_ID,
      uploadsPlaylistId: UPLOADS_PLAYLIST_ID,
      popularStreams: [],
      latestVideos: [],
      liveStream: null,
      fetchedAt: Date.now(),
      source: 'not-configured',
    } satisfies ApiPayload);
  }

  // Serve warm in-memory cache if still within 6-hour refresh window
  if (lastSuccessfulPayload && Date.now() - lastSuccessfulPayload.fetchedAt < CACHE_TTL_MS) {
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=43200');
    return res.status(200).json(lastSuccessfulPayload);
  }

  try {
    // 1. Recent uploads from the verified uploads playlist (up to 50)
    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    playlistUrl.searchParams.set('part', 'contentDetails');
    playlistUrl.searchParams.set('playlistId', UPLOADS_PLAYLIST_ID);
    playlistUrl.searchParams.set('maxResults', '50');
    playlistUrl.searchParams.set('key', apiKey);

    // 2. Highest-viewed videos across the entire channel (up to 50)
    const popularSearchUrl = new URL('https://www.googleapis.com/youtube/v3/search');
    popularSearchUrl.searchParams.set('part', 'id');
    popularSearchUrl.searchParams.set('channelId', CHANNEL_ID);
    popularSearchUrl.searchParams.set('type', 'video');
    popularSearchUrl.searchParams.set('order', 'viewCount');
    popularSearchUrl.searchParams.set('maxResults', '50');
    popularSearchUrl.searchParams.set('key', apiKey);

    // 3. Check if channel currently has an active live stream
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

    // Deduplicate candidate IDs
    const uniqueIds = Array.from(new Set([...topIds, ...recentIds]));
    const allVideos: PopularVideo[] = [];

    // 4. Fetch exact statistics & metadata in batches of 50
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

    // Strictly sort by actual viewCount descending for Popular Streams
    const popularStreams = [...allVideos]
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, TOP_POPULAR_LIMIT);

    // Also include latest 8 uploads sorted by publishedAt descending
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
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=43200');
    return res.status(200).json(payload);
  } catch {
    // Graceful degradation: serve last known good data instead of an empty section
    if (lastSuccessfulPayload) {
      res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
      return res.status(200).json({ ...lastSuccessfulPayload, stale: true });
    }
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      channelId: CHANNEL_ID,
      uploadsPlaylistId: UPLOADS_PLAYLIST_ID,
      popularStreams: [],
      latestVideos: [],
      liveStream: null,
      fetchedAt: Date.now(),
      source: 'not-configured',
      error: 'Unable to reach YouTube Data API right now.',
    });
  }
}
