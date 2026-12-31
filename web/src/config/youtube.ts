/**
 * Official Verified YouTube Channel Configuration — KHEL KO KURA
 * --------------------------------------------------------------
 * Every YouTube link, subscribe button, playlist embed, and Data API query
 * reads strictly from this file.
 */
export const YOUTUBE_CONFIG = {
  CHANNEL_NAME: 'KHEL KO KURA',
  CHANNEL_HANDLE: '@Khelkokura',
  CHANNEL_URL: 'https://www.youtube.com/@Khelkokura',
  CHANNEL_ID: 'UC14k2fWeVSd9xSspjJyTuNA',
  SUBSCRIBE_URL: 'https://www.youtube.com/@Khelkokura?sub_confirmation=1',
  UPLOADS_PLAYLIST_ID: 'UU14k2fWeVSd9xSspjJyTuNA',

  /** Optional: Pin specific official @Khelkokura video IDs here. */
  FEATURED_VIDEO_IDS: [] as string[],
  FEATURED_PLAYLIST_IDS: [] as string[],

  /** Number of recent uploads to fetch via YouTube Data API v3. */
  MAX_LATEST_VIDEOS: 12,

  /** Cache TTL in milliseconds (30 minutes) to avoid repeated API calls. */
  CACHE_TTL_MS: 30 * 60 * 1000,
} as const;

export function getVideoEmbedUrl(videoId: string, autoplay = false): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    autoplay: autoplay ? '1' : '0',
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

export function getUploadsPlaylistEmbedUrl(): string {
  const params = new URLSearchParams({
    listType: 'playlist',
    list: YOUTUBE_CONFIG.UPLOADS_PLAYLIST_ID,
    rel: '0',
    modestbranding: '1',
  });
  return `https://www.youtube-nocookie.com/embed/videoseries?${params.toString()}`;
}

export function getVideoWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

export const CHANNEL_VIDEOS_URL = `${YOUTUBE_CONFIG.CHANNEL_URL}/videos`;
export const CHANNEL_LIVE_URL = `${YOUTUBE_CONFIG.CHANNEL_URL}/streams`;
