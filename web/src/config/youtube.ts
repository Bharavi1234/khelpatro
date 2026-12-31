/**
 * Official Verified YouTube Channel Configuration — KHEL KO KURA
 * --------------------------------------------------------------
 * Every YouTube link, subscribe button, playlist embed, and Data API query
 * across the website reads strictly from this single file.
 */
export const YOUTUBE_CONFIG = {
  CHANNEL_NAME: 'KHEL KO KURA',
  CHANNEL_HANDLE: '@Khelkokura',
  CHANNEL_URL: 'https://www.youtube.com/@Khelkokura',
  CHANNEL_ID: 'UC14k2fWeVSd9xSspjJyTuNA',
  SUBSCRIBE_URL: 'https://www.youtube.com/@Khelkokura?sub_confirmation=1',
  UPLOADS_PLAYLIST_ID: 'UU14k2fWeVSd9xSspjJyTuNA',

  /**
   * Optional: Pin specific official @Khelkokura YouTube video IDs here.
   * Example: ['dQw4w9WgXcQ'] — replace ONLY with real video IDs from this channel.
   * When empty, the site automatically uses the official uploads playlist embed
   * (or live YouTube Data API v3 results when VITE_YOUTUBE_API_KEY is configured).
   */
  FEATURED_VIDEO_IDS: [] as string[],

  /**
   * Optional: Official playlist IDs from @Khelkokura.
   */
  FEATURED_PLAYLIST_IDS: [] as string[],

  /**
   * Number of latest uploads to fetch when YouTube Data API v3 is enabled.
   */
  MAX_LATEST_VIDEOS: 6,
} as const;

/** Official privacy-enhanced YouTube embed URL for a single video */
export function getVideoEmbedUrl(videoId: string, autoplay = false): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    autoplay: autoplay ? '1' : '0',
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

/** Official privacy-enhanced YouTube embed URL for the channel's uploads playlist */
export function getUploadsPlaylistEmbedUrl(): string {
  const params = new URLSearchParams({
    listType: 'playlist',
    list: YOUTUBE_CONFIG.UPLOADS_PLAYLIST_ID,
    rel: '0',
    modestbranding: '1',
  });
  return `https://www.youtube-nocookie.com/embed/videoseries?${params.toString()}`;
}

/** Direct watch URL for a video on YouTube */
export function getVideoWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

/** Official videos tab URL */
export const CHANNEL_VIDEOS_URL = `${YOUTUBE_CONFIG.CHANNEL_URL}/videos`;
export const CHANNEL_LIVE_URL = `${YOUTUBE_CONFIG.CHANNEL_URL}/streams`;
