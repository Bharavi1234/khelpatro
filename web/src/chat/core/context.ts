import { FAQ_BY_ID } from './faqData';
import { matchFaqDetailed, matchFaqExcluding, normalizeText, tokenize } from './matcher';
import { getFaqsForTopic, getTopicForFaq } from './topics';
import type { ChatApiHistoryMessage, FaqItem, FaqMatch } from './types';

/**
 * Lightweight conversation context resolver shared by the browser and Worker.
 *
 * FAQ-first stays deterministic and free: direct matches always win. Only
 * short follow-ups ("tell me more", "what about Nepal?") look at a verified
 * previous FAQ id (or the previous visitor question) to continue the topic.
 */

export interface ContextHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
  faqId?: string;
}

const RELATED_FAQ: Readonly<Record<string, string>> = {
  greeting: 'what-is-khel-ko-kura',
  'what-is-khel-ko-kura': 'channel-purpose',
  'name-meaning': 'what-is-khel-ko-kura',
  'channel-purpose': 'channel-content-categories',
  'channel-content-categories': 'popular-streams',
  'who-is-sagar-basnet': 'other-channels',
  'other-channels': 'youtube-channel',
  'youtube-channel': 'milestones',
  'channel-history': 'milestones',
  milestones: 'popular-streams',
  'popular-streams': 'live-now',
  'live-now': 'popular-streams',
  'cricket-coverage': 'nepal-cricket-team',
  'nepal-cricket-team': 'nepal-cricket-tournaments',
  'nepal-cricket-tournaments': 'international-cricket-nepal',
  'international-cricket-nepal': 'cricket-formats',
  'cricket-formats': 'nepal-cricket-team',
  'football-coverage': 'nepal-football-team',
  'nepal-football-team': 'football-basics',
  'football-basics': 'nepal-football-team',
  'other-sports': 'nepal-sports-overview',
  'nepal-sports-overview': 'nepal-international-events',
  'nepal-international-events': 'other-sports-basics',
  'other-sports-basics': 'nepal-sports-overview',
  'website-features': 'navigation',
  navigation: 'website-features',
  'video-troubleshooting': 'live-now',
  sponsorship: 'website-advertising',
  'website-advertising': 'partnerships',
  partnerships: 'contact',
  contact: 'support',
  support: 'contact',
  'social-media': 'contact',
  languages: 'bot-identity',
  'bot-identity': 'contact',
  thanks: 'what-is-khel-ko-kura',
  goodbye: 'what-is-khel-ko-kura',
};

/** "Tell me more" style cues (English, Romanized Nepali and Devanagari). */
const MORE_CUE_RE =
  /\b(more|details?|detail|elaborate|explain|continue|go on|and then|what else|anything else|further|aani|ani|ajhai|thap|bujhau|bujha|vistar|vistrit)\b|अझै|थप|विस्तार|बुझाउ|बताउ|अनि/i;

/** Elliptical / follow-up shapes: "what about X?", "and X?", short fragments. */
const FOLLOW_UP_CUE_RE =
  /\b(what about|how about|and|also|too|what else|which|really|exactly|aani|ani|ra|feri|pani|k ho|kasari|kina|kahile|kaha)\b|अनि|र |पनि|के हो|कसरी|किन|कहिले|कहाँ/i;

function isHistoryMessage(value: unknown): value is ContextHistoryMessage {
  if (!value || typeof value !== 'object') return false;
  const v = value as { role?: unknown; content?: unknown; faqId?: unknown };
  return (
    (v.role === 'user' || v.role === 'assistant') &&
    typeof v.content === 'string' &&
    (v.faqId === undefined || typeof v.faqId === 'string')
  );
}

function previousFaqFromHistory(history: readonly unknown[]): FaqItem | null {
  const recent = history.filter(isHistoryMessage).slice(-6);

  // Prefer an explicit verified faqId on an assistant answer.
  for (let i = recent.length - 1; i >= 0; i--) {
    const entry = recent[i];
    if (entry.role !== 'assistant' || !entry.faqId) continue;
    const item = FAQ_BY_ID.get(entry.faqId);
    if (item) return item;
  }

  // Otherwise infer the topic from the most recent visitor question.
  for (let i = recent.length - 1; i >= 0; i--) {
    const entry = recent[i];
    if (entry.role !== 'user') continue;
    const match = matchFaqDetailed(entry.content);
    if (match) return match.item;
  }

  return null;
}

function pickRelatedFaq(item: FaqItem): FaqItem | null {
  for (const relatedId of item.relatedIds ?? []) {
    const related = FAQ_BY_ID.get(relatedId);
    if (related) return related;
  }

  const mappedId = RELATED_FAQ[item.id];
  if (mappedId) {
    const mapped = FAQ_BY_ID.get(mappedId);
    if (mapped && mapped.id !== item.id) return mapped;
  }

  // Last resort: another curated item from the same topic.
  const topic = getTopicForFaq(item);
  const sibling = getFaqsForTopic(topic).find((candidate) => candidate.id !== item.id);
  return sibling ?? null;
}

/**
 * Direct match first; otherwise resolve a small set of clear follow-ups from
 * conversation context. Returns null when confidence is low so the caller can
 * use AI or the safe fallback.
 */
export function resolveFaqMatch(
  input: string,
  history: readonly unknown[] = [],
): FaqMatch | null {
  const direct = matchFaqDetailed(input);
  if (direct) return direct;

  if (!history || history.length === 0) return null;
  const previous = previousFaqFromHistory(history);
  if (!previous) return null;

  const normalized = normalizeText(input);
  const raw = (input || '').trim();
  if (!normalized) return null;

  // "Tell me more" / "elaborate" → next curated related FAQ.
  if (MORE_CUE_RE.test(raw) || MORE_CUE_RE.test(normalized)) {
    const related = pickRelatedFaq(previous);
    if (related) return { item: related, score: 7 };
  }

  // Elliptical follow-up: combine the previous question with the new short text
  // and look for a *different* strong FAQ match.
  const tokens = tokenize(raw);
  const followUpShape =
    tokens.length <= 4 ||
    FOLLOW_UP_CUE_RE.test(raw) ||
    FOLLOW_UP_CUE_RE.test(normalized);
  if (!followUpShape) return null;

  const combined = `${previous.question.en} ${raw}`;
  const contextual = matchFaqExcluding(combined, new Set([previous.id]), 5.5);
  return contextual;
}

/** Convenience helper for callers that only have `ChatApiHistoryMessage`. */
export function resolveFaqMatchFromApiHistory(
  input: string,
  history: readonly ChatApiHistoryMessage[],
): FaqMatch | null {
  return resolveFaqMatch(input, history);
}
