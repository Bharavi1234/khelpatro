/**
 * Shared limits, model identifiers and API contract constants.
 * Imported by the client and the Worker so validation can never drift.
 */

export const CHAT_API_PATH = '/api/chat';

export const CHAT_MODELS = {
  /** Current Cloudflare-recommended lightweight multilingual model (Gemma 4, MoE). */
  primary: '@cf/google/gemma-4-26b-a4b-it',
  /** Used only when the primary model itself is unavailable (e.g. 410/404). */
  fallback: '@cf/zai-org/glm-4.7-flash',
} as const;

export const CHAT_LIMITS = {
  /** Max characters a visitor may send in one message. */
  MAX_MESSAGE_CHARS: 500,
  /** Max history messages accepted from the client. */
  MAX_HISTORY_MESSAGES: 10,
  /** Max characters per history message. */
  MAX_HISTORY_CONTENT_CHARS: 800,
  /** Raw request body cap (bytes). */
  MAX_BODY_BYTES: 12_000,
  /** Per-IP sliding window for the whole /api/chat endpoint. */
  RATE_WINDOW_MS: 10 * 60 * 1000,
  RATE_MAX_REQUESTS: 40,
  /** Conservative account-wide AI inference cap per UTC day (best-effort). */
  DEFAULT_DAILY_AI_CAP: 300,
  /** AI generation caps (keeps replies ~100–200 words). */
  AI_MAX_OUTPUT_TOKENS: 360,
  AI_TEMPERATURE: 0.6,
  AI_TOP_P: 0.9,
  /** Number of recent messages sent to the model (user+assistant pairs). */
  AI_HISTORY_MESSAGES: 8,
  /** FAQ matcher score at/above which a deterministic answer is used. */
  FAQ_MATCH_THRESHOLD: 4,
  /** Client-side soft daily AI guard (per browser) to prevent accidental loops. */
  CLIENT_DAILY_AI_CAP: 80,
} as const;

export const CHAT_STORAGE_KEYS = {
  soundEnabled: 'kkk_chat_sound_enabled_v1',
  soundVolume: 'kkk_chat_sound_volume_v1',
  clientAiDay: 'kkk_chat_ai_day_v1',
  clientAiCount: 'kkk_chat_ai_count_v1',
} as const;

/** Exact approved welcome message — do not reword. */
export const WELCOME_MESSAGE =
  "Hello! I'm the Khel Ko Kura Assistant. I can help you explore our sports coverage, livestreams, website and business enquiries. How can I help you today?";

export const INITIAL_SUGGESTIONS: string[] = [
  'Tell me about Khel Ko Kura.',
  'Where can I watch your streams?',
  'How can I contact Khel Ko Kura?',
  'How can I sponsor the channel?',
  'Tell me about Nepal cricket.',
  'Who is Sagar Basnet?',
];
