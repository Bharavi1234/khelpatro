/**
 * POST /api/chat — Khel Ko Kura Assistant.
 * ---------------------------------------------------------------
 * Pipeline: same-origin check → validate → per-IP rate limit → shared FAQ
 * matcher (with bounded FAQ cache) → daily AI cap → Workers AI
 * → safe fallback.
 *
 * This module is framework-agnostic and uses only Web-standard APIs so it can
 * be unit-tested in Node with a mocked env. No API keys live here; Workers AI
 * authenticates through the `AI` binding configured in wrangler.jsonc.
 */

import { CHAT_LIMITS, CHAT_MODELS } from '../src/chat/core/contracts';
import { classifyQuestion } from '../src/chat/core/classifier';
import {
  clearCricketDataCache,
  fetchNepalCricketCached,
  UnconfiguredCricketProvider,
  type CricketDataProvider,
} from '../src/chat/core/cricketData';
import { detectLanguage } from '../src/chat/core/language';
import { buildMatchdayReply } from '../src/chat/core/matchday';
import { formatFaqReply, normalizeText } from '../src/chat/core/matcher';
import {
  buildAiMessages,
  cleanAiOutput,
  extractAiText,
  sanitizeHistory,
  validateMessage,
} from '../src/chat/core/prompt';
import { getFallback } from '../src/chat/core/fallback';
import type { ChatApiResponse, ChatLanguage } from '../src/chat/core/types';

/** Minimal structural type for the Workers AI binding. */
export interface AiBinding {
  run(model: string, input: unknown): Promise<unknown>;
}

/** Minimal structural type for the optional KV namespace. */
export interface KvLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

export interface ChatEnv {
  AI?: AiBinding;
  /** Optional durable daily-counter namespace; the handler works without it. */
  CHAT_KV?: KvLike;
  CHAT_MODEL?: string;
  CHAT_DAILY_AI_LIMIT?: string;
  /** Optional comma-separated extra origins allowed to call /api/chat. */
  CHAT_ALLOWED_ORIGINS?: string;
  /** Optional zero-cost cricket data provider override (used in tests). */
  CRICKET_PROVIDER?: CricketDataProvider;
}

/* ------------------------------------------------------------------ */
/* HTTP helpers                                                        */
/* ------------------------------------------------------------------ */

function json(
  data: ChatApiResponse | Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...extraHeaders,
    },
  });
}

function isAllowedOrigin(request: Request, env: ChatEnv): boolean {
  const origin = request.headers.get('origin');
  // Non-browser clients and same-origin requests may omit Origin.
  if (!origin) return true;

  let requestOrigin = '';
  try {
    requestOrigin = new URL(request.url).origin;
  } catch {
    requestOrigin = '';
  }
  if (requestOrigin && origin === requestOrigin) return true;

  const allowed = (env.CHAT_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  return allowed.includes(origin);
}

/* ------------------------------------------------------------------ */
/* Bounded request body reader                                         */
/* ------------------------------------------------------------------ */

async function readLimitedText(
  request: Request,
  maxBytes: number,
): Promise<{ ok: true; text: string } | { ok: false }> {
  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) return { ok: false };
  }

  if (!request.body) return { ok: true, text: '' };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          /* ignore cancel errors */
        }
        return { ok: false };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false };
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder().decode(merged) };
}

/* ------------------------------------------------------------------ */
/* Best-effort in-isolate rate limiting                                */
/* ------------------------------------------------------------------ */

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

function rateLimit(
  key: string,
  max: number,
  windowMs: number,
): { ok: boolean; remaining: number; retryAfter: number } {
  const now = Date.now();

  // Opportunistic cleanup so the map cannot grow forever in a long isolate.
  if (rateBuckets.size > 2000) {
    for (const [k, b] of rateBuckets) {
      if (b.resetAt <= now) rateBuckets.delete(k);
    }
  }

  const bucket = rateBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: max - 1, retryAfter: 0 };
  }

  if (bucket.count >= max) {
    return {
      ok: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { ok: true, remaining: max - bucket.count, retryAfter: 0 };
}

function clientIp(request: Request): string {
  const cf = request.headers.get('CF-Connecting-IP');
  if (cf) return cf.trim();
  const xff = request.headers.get('X-Forwarded-For');
  if (xff) return xff.split(',')[0]?.trim() || 'unknown';
  return 'unknown';
}

/* ------------------------------------------------------------------ */
/* Daily AI usage counter (memory + optional KV)                       */
/* ------------------------------------------------------------------ */

const dailyMemory = new Map<string, number>();

function utcDay(): string {
  return new Date().toISOString().slice(0, 10);
}

function dailyCap(env: ChatEnv): number {
  const parsed = Number(env.CHAT_DAILY_AI_LIMIT);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : CHAT_LIMITS.DEFAULT_DAILY_AI_CAP;
}

async function getDailyAiUsed(env: ChatEnv): Promise<number> {
  const day = utcDay();
  let used = dailyMemory.get(day) ?? 0;
  if (env.CHAT_KV) {
    try {
      const raw = await env.CHAT_KV.get(`kkk:chat:ai:${day}`);
      const kvValue = raw ? Number.parseInt(raw, 10) : 0;
      if (Number.isFinite(kvValue) && kvValue > used) used = kvValue;
    } catch {
      /* KV is optional — ignore read errors. */
    }
  }
  return used;
}

async function incrementDailyAi(env: ChatEnv): Promise<void> {
  const day = utcDay();
  const next = (dailyMemory.get(day) ?? 0) + 1;
  dailyMemory.set(day, next);

  if (env.CHAT_KV) {
    try {
      const key = `kkk:chat:ai:${day}`;
      const currentRaw = await env.CHAT_KV.get(key);
      const current = currentRaw ? Number.parseInt(currentRaw, 10) || 0 : 0;
      await env.CHAT_KV.put(key, String(current + 1), { expirationTtl: 60 * 60 * 48 });
    } catch {
      /* Ignore KV write errors — memory counter still protects this isolate. */
    }
  }
}

/* ------------------------------------------------------------------ */
/* Small FAQ response cache (repeated questions stay free/instant)     */
/* ------------------------------------------------------------------ */

interface FaqCacheEntry {
  expiresAt: number;
  response: ChatApiResponse;
}

const faqCache = new Map<string, FaqCacheEntry>();
const FAQ_CACHE_LIMIT = 250;
const FAQ_CACHE_TTL_MS = 10 * 60 * 1000;

function getCachedFaq(faqId: string, lang: ChatLanguage): ChatApiResponse | null {
  const key = `${faqId}|${lang}`;
  const entry = faqCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    faqCache.delete(key);
    return null;
  }
  // Refresh insertion order for a tiny LRU effect.
  faqCache.delete(key);
  faqCache.set(key, entry);
  return entry.response;
}

function cacheFaq(faqId: string, lang: ChatLanguage, response: ChatApiResponse): void {
  const key = `${faqId}|${lang}`;
  if (faqCache.size >= FAQ_CACHE_LIMIT) {
    const oldestKey = faqCache.keys().next().value;
    if (oldestKey !== undefined) faqCache.delete(oldestKey);
  }
  faqCache.set(key, { expiresAt: Date.now() + FAQ_CACHE_TTL_MS, response });
}

/** Exposed for tests so FAQ and cricket caches do not leak between runs. */
export function clearChatCaches(): void {
  faqCache.clear();
  clearCricketDataCache();
}

/* ------------------------------------------------------------------ */
/* Language hint resolution                                            */
/* ------------------------------------------------------------------ */

function isShortFollowUp(message: string): boolean {
  const words = normalizeText(message).split(' ').filter(Boolean);
  if (words.length <= 3) return true;
  return /^(more|tell me more|what about|how about|and|explain|details?|aani|ani|thap|ajhai)\b/i.test(
    message.trim(),
  );
}

function resolveLanguage(
  message: string,
  detected: ChatLanguage,
  hinted: unknown,
): ChatLanguage {
  if (detected !== 'en') return detected;
  if (hinted !== 'ne' && hinted !== 'roman-ne') return detected;
  // Only honour a client language hint for genuinely short follow-ups. Longer
  // messages are classified from their own content so a stale hint cannot flip
  // a clear English question.
  return isShortFollowUp(message) && wordsAreLowInformation(message) ? hinted : detected;
}

function wordsAreLowInformation(message: string): boolean {
  const normalized = normalizeText(message);
  if (!normalized) return false;
  const words = normalized.split(' ').filter(Boolean);
  // A short message made only of very common English/follow-up words can
  // safely inherit the client's detected language hint.
  const lowInfo = new Set([
    'more',
    'tell',
    'me',
    'what',
    'about',
    'how',
    'and',
    'also',
    'explain',
    'details',
    'detail',
    'ok',
    'okay',
    'yes',
    'no',
    'why',
    'when',
    'where',
  ]);
  return words.every((word) => lowInfo.has(word));
}

/* ------------------------------------------------------------------ */
/* Workers AI                                                          */
/* ------------------------------------------------------------------ */

function isAccountQuotaError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return /rate limit|too many requests|quota|neuron|10000|429|capacity/i.test(message);
}

/** Detect obvious verbatim prompt leakage from a model response. */
function looksLikePromptLeak(text: string): boolean {
  return (
    /VERIFIED FACTS ABOUT KHEL KO KURA/i.test(text) ||
    /IDENTITY RULES:/i.test(text) ||
    /ACCURACY RULES\s*\(very important\)/i.test(text) ||
    /text inside\s+<visitor_message>/i.test(text) ||
    /PERSONALITY:\s*Friendly/i.test(text)
  );
}

async function runModel(ai: AiBinding, model: string, messages: ReturnType<typeof buildAiMessages>): Promise<string> {
  const result = await ai.run(model, {
    messages,
    max_completion_tokens: CHAT_LIMITS.AI_MAX_OUTPUT_TOKENS,
    temperature: CHAT_LIMITS.AI_TEMPERATURE,
    top_p: CHAT_LIMITS.AI_TOP_P,
    // Gemma 4 is a reasoning model; keep answers short and predictable.
    chat_template_kwargs: { enable_thinking: false },
  });
  const cleaned = cleanAiOutput(extractAiText(result));
  return looksLikePromptLeak(cleaned) ? '' : cleaned;
}

async function generateAiReply(
  env: ChatEnv,
  history: ReturnType<typeof sanitizeHistory>,
  message: string,
  lang: ChatLanguage,
  verifiedContext?: string,
): Promise<string> {
  if (!env.AI) throw new Error('AI binding is not configured');

  const messages = buildAiMessages(history, message, lang, verifiedContext);
  const primary = env.CHAT_MODEL?.trim() || CHAT_MODELS.primary;

  try {
    const text = await runModel(env.AI, primary, messages);
    if (text) return text;
    throw new Error('Empty AI response');
  } catch (primaryError) {
    // Account-wide quota/rate errors will also fail the secondary model.
    if (isAccountQuotaError(primaryError)) throw primaryError;
    if (primary === CHAT_MODELS.fallback) throw primaryError;

    // For model-specific outages (410/404) or empty/odd responses, try the
    // secondary multilingual model once before giving up.
    try {
      const secondary = await runModel(env.AI, CHAT_MODELS.fallback, messages);
      if (secondary) return secondary;
      throw primaryError;
    } catch {
      throw primaryError;
    }
  }
}

/* ------------------------------------------------------------------ */
/* Main handler                                                        */
/* ------------------------------------------------------------------ */

export async function handleChat(request: Request, env: ChatEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  if (!isAllowedOrigin(request, env)) {
    return json({ error: 'Origin not allowed' }, 403);
  }

  const contentType = request.headers.get('content-type');
  if (contentType && !/^application\/json\b/i.test(contentType.trim())) {
    return json({ error: 'Unsupported content type' }, 415);
  }

  const ip = clientIp(request);
  const rl = rateLimit(`chat:${ip}`, CHAT_LIMITS.RATE_MAX_REQUESTS, CHAT_LIMITS.RATE_WINDOW_MS);
  if (!rl.ok) {
    const lang: ChatLanguage = 'en';
    const fallback = getFallback('rate_limited', lang);
    return json(
      {
        reply: fallback.text,
        source: 'fallback',
        lang,
        code: 'rate_limited',
      } satisfies ChatApiResponse,
      429,
      {
        'retry-after': String(rl.retryAfter),
        'x-ratelimit-limit': String(CHAT_LIMITS.RATE_MAX_REQUESTS),
        'x-ratelimit-remaining': '0',
      },
    );
  }

  // Byte-accurate, streaming body-size guard (Unicode-safe).
  const read = await readLimitedText(request, CHAT_LIMITS.MAX_BODY_BYTES);
  if (!read.ok) {
    const fallback = getFallback('message_too_long', 'en');
    return json(
      { reply: fallback.text, source: 'fallback', lang: 'en', code: 'payload_too_large' },
      413,
    );
  }

  let body: unknown;
  try {
    body = read.text ? JSON.parse(read.text) : {};
  } catch {
    const fallback = getFallback('invalid_message', 'en');
    return json(
      { reply: fallback.text, source: 'fallback', lang: 'en', code: 'invalid_json' },
      400,
    );
  }

  const bodyRecord =
    body && typeof body === 'object' && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : {};

  const parsed = validateMessage(bodyRecord.message);
  if (!parsed.ok) {
    const lang: ChatLanguage = 'en';
    const fallback = getFallback(parsed.code, lang);
    return json(
      { reply: fallback.text, source: 'fallback', lang, code: parsed.code },
      parsed.code === 'message_too_long' ? 413 : 400,
    );
  }

  const message = parsed.value;
  const detected = detectLanguage(message);
  const lang = resolveLanguage(message, detected, bodyRecord.lang);
  const history = sanitizeHistory(bodyRecord.history);

  /* 1) 4-Mode Hybrid Classification */
  const classification = classifyQuestion(message, history);

  /* Mode D: Live / Matchday / Stream discovery */
  if (classification.mode === 'live' && classification.liveIntent) {
    const provider = env.CRICKET_PROVIDER ?? new UnconfiguredCricketProvider();
    const cricketData = await fetchNepalCricketCached(provider);
    const matchday = buildMatchdayReply(cricketData, classification.liveIntent, lang);
    return json({
      reply: matchday.text,
      source: 'faq',
      lang,
      links: matchday.links,
      suggestions: matchday.suggestions,
    } satisfies ChatApiResponse);
  }

  /* Mode A: Predefined FAQ-first — zero inference for known questions. */
  if (classification.mode === 'predefined' && classification.faqMatch) {
    const { item } = classification.faqMatch;
    const cacheKeyId = item.id;
    const cached = getCachedFaq(cacheKeyId, lang);
    const response: ChatApiResponse =
      cached ??
      {
        reply: formatFaqReply(item, lang),
        source: 'faq',
        lang,
        faqId: item.id,
        links: item.links,
        suggestions: item.suggestions,
      };
    if (!cached) cacheFaq(cacheKeyId, lang, response);
    return json(response, 200);
  }

  const mixedFaq = classification.mode === 'mixed' ? classification.faqMatch?.item : undefined;
  const verifiedContext = mixedFaq ? formatFaqReply(mixedFaq, lang) : undefined;

  /* 2) Mode B (AI) / Mode C (Mixed) — check whether AI is available and within budget. */
  if (!env.AI) {
    if (mixedFaq) {
      return json({
        reply: formatFaqReply(mixedFaq, lang),
        source: 'faq',
        lang,
        faqId: mixedFaq.id,
        links: mixedFaq.links,
        suggestions: mixedFaq.suggestions,
      } satisfies ChatApiResponse);
    }
    const fallback = getFallback('ai_unavailable', lang);
    return json({
      reply: fallback.text,
      source: 'fallback',
      lang,
      code: 'ai_not_configured',
      links: fallback.links,
      suggestions: fallback.suggestions,
    } satisfies ChatApiResponse);
  }

  const usedToday = await getDailyAiUsed(env);
  if (usedToday >= dailyCap(env)) {
    if (mixedFaq) {
      return json({
        reply: formatFaqReply(mixedFaq, lang),
        source: 'faq',
        lang,
        faqId: mixedFaq.id,
        links: mixedFaq.links,
        suggestions: mixedFaq.suggestions,
      } satisfies ChatApiResponse);
    }
    const fallback = getFallback('daily_cap', lang);
    return json({
      reply: fallback.text,
      source: 'fallback',
      lang,
      code: 'daily_cap',
      links: fallback.links,
      suggestions: fallback.suggestions,
    } satisfies ChatApiResponse);
  }

  /* 3) AI generation with safe fallback. */
  try {
    const reply = await generateAiReply(env, history, message, lang, verifiedContext);
    await incrementDailyAi(env);

    if (!reply) {
      if (mixedFaq) {
        return json({
          reply: formatFaqReply(mixedFaq, lang),
          source: 'faq',
          lang,
          faqId: mixedFaq.id,
          links: mixedFaq.links,
          suggestions: mixedFaq.suggestions,
        } satisfies ChatApiResponse);
      }
      const fallback = getFallback('ai_unavailable', lang);
      return json({
        reply: fallback.text,
        source: 'fallback',
        lang,
        code: 'empty_ai_response',
        links: fallback.links,
        suggestions: fallback.suggestions,
      } satisfies ChatApiResponse);
    }

    return json({
      reply,
      source: 'ai',
      lang,
      ...(mixedFaq ? { faqId: mixedFaq.id, links: mixedFaq.links, suggestions: mixedFaq.suggestions } : {}),
    } satisfies ChatApiResponse);
  } catch (error) {
    // Logged only in Worker logs — never sent to the browser.
    console.error('[/api/chat] AI generation failed:', error);

    if (mixedFaq) {
      return json({
        reply: formatFaqReply(mixedFaq, lang),
        source: 'faq',
        lang,
        faqId: mixedFaq.id,
        links: mixedFaq.links,
        suggestions: mixedFaq.suggestions,
      } satisfies ChatApiResponse);
    }

    const code = isAccountQuotaError(error) ? 'daily_cap' : 'ai_error';
    const fallback = getFallback(code === 'daily_cap' ? 'daily_cap' : 'ai_unavailable', lang);
    return json({
      reply: fallback.text,
      source: 'fallback',
      lang,
      code,
      links: fallback.links,
      suggestions: fallback.suggestions,
    } satisfies ChatApiResponse);
  }
}
