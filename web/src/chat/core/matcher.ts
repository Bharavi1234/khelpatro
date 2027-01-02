import { CHAT_LIMITS } from './contracts';
import { FAQ_ITEMS } from './faqData';
import type { ChatLanguage, FaqItem, FaqMatch } from './types';

/**
 * Deterministic, dependency-free FAQ matcher.
 * Runs in the browser (instant FAQ answers) and in the Worker (server-side
 * FAQ-first check). It is intentionally conservative: when confidence is low
 * it returns null so the caller can fall through to AI / contact fallback.
 *
 * Upgrades:
 *  - light chat-abbreviation / spelling normalization
 *  - bounded fuzzy token matching for common typos
 *  - word-boundary safe phrase matching (avoids "latest" matching "test")
 *  - bounded per-item phrase score so keyword-heavy entries cannot dominate
 *  - tiny bounded cache for repeated questions
 */

const TOKEN_ALIASES: Readonly<Record<string, string>> = {
  wat: 'what',
  wht: 'what',
  hw: 'how',
  pls: 'please',
  plz: 'please',
  thx: 'thanks',
  thanx: 'thanks',
  ty: 'thanks',
  u: 'you',
  ur: 'your',
  im: 'i am',
  ive: 'i have',
  dont: 'do not',
  cant: 'cannot',
  wont: 'will not',
  whats: 'what is',
  whos: 'who is',
  wheres: 'where is',
  hows: 'how is',
  thats: 'that is',
  its: 'it is',
  sponser: 'sponsor',
  sponsership: 'sponsorship',
  subcribe: 'subscribe',
  subscrib: 'subscribe',
  yt: 'youtube',
  insta: 'instagram',
  fb: 'facebook',
  whatsap: 'whatsapp',
  watsapp: 'whatsapp',
  contct: 'contact',
  cantact: 'contact',
  npl: 'npl',
  // Common light typos / short forms for brand and sports words.
  kur: 'kura',
  kora: 'kura',
  sagr: 'sagar',
  basnt: 'basnet',
  kriket: 'cricket',
  crickit: 'cricket',
  footbal: 'football',
  futbal: 'football',
  nepali: 'nepali',
};

// Include combining marks (\p{M}) so Devanagari vowel signs and virama stay
// attached to their word instead of splitting it into false-match fragments.
const TOKEN_RE = /[\p{L}\p{N}\p{M}]+/gu;

export function normalizeText(input: string): string {
  const cleaned = (input || '')
    .toLowerCase()
    .normalize('NFKC')
    // Drop apostrophes before punctuation handling so "what's" → "whats".
    .replace(/['’`]/g, '')
    .replace(/[\p{P}\p{S}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return '';
  return cleaned
    .split(' ')
    .map((token) => TOKEN_ALIASES[token] ?? token)
    .join(' ');
}

export function tokenize(input: string): string[] {
  const normalized = normalizeText(input);
  return normalized.match(TOKEN_RE) ?? [];
}

function compact(input: string): string {
  return normalizeText(input).replace(/\s+/g, '');
}

/** Bounded Levenshtein distance (returns max+1 when the bound is exceeded). */
function editDistanceAtMost(a: string, b: string, max: number): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > max) return false;
  if (a.length === 0 || b.length === 0) return Math.max(a.length, b.length) <= max;

  let previous = new Array<number>(b.length + 1);
  let current = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) previous[j] = j;

  for (let i = 1; i <= a.length; i++) {
    current[0] = i;
    let rowMin = current[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + cost,
      );
      if (current[j] < rowMin) rowMin = current[j];
    }
    if (rowMin > max) return false;
    const swap = previous;
    previous = current;
    current = swap;
  }
  return previous[b.length] <= max;
}

const LATIN_RE = /^[a-z]+$/;

function fuzzyTokenMatch(
  phraseToken: string,
  inputTokens: string[],
  inputTokenSet: Set<string>,
): boolean {
  if (inputTokenSet.has(phraseToken)) return true;
  if (phraseToken.length < 5 || !LATIN_RE.test(phraseToken)) return false;

  const maxDistance = phraseToken.length >= 8 ? 2 : 1;
  for (const token of inputTokens) {
    if (
      token.length >= 4 &&
      Math.abs(token.length - phraseToken.length) <= maxDistance &&
      LATIN_RE.test(token) &&
      editDistanceAtMost(phraseToken, token, maxDistance)
    ) {
      return true;
    }
  }
  return false;
}

function buildPhrases(item: FaqItem): string[] {
  const raw: string[] = [
    item.question.en,
    item.question.ne,
    item.question.roman,
    ...item.keywords,
    ...(item.keywordsRoman ?? []),
    ...(item.keywordsNe ?? []),
  ];
  const seen = new Set<string>();
  const phrases: string[] = [];
  for (const value of raw) {
    const normalized = normalizeText(value);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      phrases.push(normalized);
    }
  }
  return phrases;
}

function scoreItem(item: FaqItem, rawInput: string): number {
  const input = normalizeText(rawInput);
  if (!input) return 0;

  const inputTokens = input.split(' ').filter(Boolean);
  const inputTokenSet = new Set(inputTokens);
  const inputPad = ` ${input} `;
  const inputCompact = compact(input);
  let score = 0;

  // 1) Exact canonical question match (any language variant).
  const questions = [item.question.en, item.question.ne, item.question.roman].map(normalizeText);
  if (questions.includes(input)) score += 24;

  // 2) Strong intent regexes.
  let patternHits = 0;
  for (const pattern of item.patterns ?? []) {
    try {
      const re = new RegExp(pattern, 'iu');
      if (re.test(rawInput) || re.test(input)) {
        // The first strong pattern is worth full credit; extra patterns add
        // less so one verbose FAQ cannot run away with the score.
        score += patternHits === 0 ? 8 : 3;
        patternHits += 1;
        if (patternHits >= 2) break;
      }
    } catch {
      // Ignore malformed patterns — they are developer-controlled.
    }
  }

  // 3) Keyword / question phrase matching. Longer, more specific phrases
  //    dominate; extra near-duplicate keyword hits add only a small amount so
  //    broad entries (e.g. "cricket") cannot outrank focused ones.
  const phraseScores: number[] = [];
  for (const phrase of buildPhrases(item)) {
    const phraseTokens = phrase.split(' ').filter(Boolean);
    if (phraseTokens.length === 0) continue;

    if (phraseTokens.length >= 2) {
      // Word-boundary contiguous phrase.
      if (inputPad.includes(` ${phrase} `)) {
        phraseScores.push(4 + Math.min(6, phraseTokens.length * 1.5));
        continue;
      }

      // Every word of the phrase present (exact or forgiving typo match).
      let allPresent = true;
      for (const token of phraseTokens) {
        const exactHit = inputTokenSet.has(token);
        const fuzzyHit =
          !exactHit &&
          token.length >= 5 &&
          LATIN_RE.test(token) &&
          fuzzyTokenMatch(token, inputTokens, inputTokenSet);
        if (!exactHit && !fuzzyHit) {
          allPresent = false;
          break;
        }
      }
      if (allPresent) {
        phraseScores.push(2 + Math.min(4, phraseTokens.length));
      }
      continue;
    }

    const token = phraseTokens[0];
    if (!token || token.length < 2) continue;

    if (inputTokenSet.has(token)) {
      // A single distinctive keyword ("contact", "football", "sponsorship") is
      // enough to cross the FAQ threshold on its own, without letting every
      // broad cricket keyword stack up.
      phraseScores.push(token.length >= 4 ? 3.2 : 1);
    } else if (token.length >= 5 && LATIN_RE.test(token)) {
      const fuzzy = fuzzyTokenMatch(token, inputTokens, inputTokenSet);
      if (fuzzy) phraseScores.push(token.length >= 8 ? 2.2 : 1.2);
    }
  }
  if (phraseScores.length > 0) {
    phraseScores.sort((a, b) => b - a);
    const bestPhrase = phraseScores[0];
    const rest = phraseScores.slice(1).reduce((sum, value) => sum + value, 0);
    score += Math.min(18, bestPhrase + Math.min(5, rest * 0.3));
  }

  // 4) Curated priority is only a small tie-breaker.
  score += (item.priority ?? 0) * 0.4;

  // 5) Tiny bonus when a compact multi-word keyword appears inside a
  //    no-space query ("khelkokura"), but never for a single broad word.
  if (inputCompact.length >= 9) {
    for (const phrase of buildPhrases(item)) {
      if (!phrase.includes(' ')) continue;
      const phraseCompact = phrase.replace(/\s+/g, '');
      if (phraseCompact.length >= 9 && inputCompact.includes(phraseCompact)) {
        score += 1.5;
        break;
      }
    }
  }

  return score;
}

interface CacheEntry {
  match: FaqMatch | null;
}

const MATCH_CACHE = new Map<string, CacheEntry>();
const MATCH_CACHE_LIMIT = 300;

/** Exposed for tests / diagnostics. */
export function clearFaqMatchCache(): void {
  MATCH_CACHE.clear();
}

export function matchFaqDetailed(input: string): FaqMatch | null {
  const text = (input || '').trim();
  if (text.length < 2) return null;

  const cacheKey = normalizeText(text);
  if (!cacheKey) return null;

  const cached = MATCH_CACHE.get(cacheKey);
  if (cached) {
    // Refresh insertion order for a tiny LRU effect.
    MATCH_CACHE.delete(cacheKey);
    MATCH_CACHE.set(cacheKey, cached);
    return cached.match;
  }

  let best: FaqMatch | null = null;
  for (const item of FAQ_ITEMS) {
    const score = scoreItem(item, text);
    if (!best || score > best.score) {
      best = { item, score };
    }
  }

  const match = best && best.score >= CHAT_LIMITS.FAQ_MATCH_THRESHOLD ? best : null;

  if (MATCH_CACHE.size >= MATCH_CACHE_LIMIT) {
    const oldestKey = MATCH_CACHE.keys().next().value;
    if (oldestKey !== undefined) MATCH_CACHE.delete(oldestKey);
  }
  MATCH_CACHE.set(cacheKey, { match });
  return match;
}

export function matchFaq(input: string): FaqItem | null {
  return matchFaqDetailed(input)?.item ?? null;
}

/**
 * Best FAQ match after excluding already-used items. Used for contextual
 * follow-ups where the previous item's question is folded into the query and
 * would otherwise win its own match.
 */
export function matchFaqExcluding(
  input: string,
  excludeIds: ReadonlySet<string>,
  minScore: number = CHAT_LIMITS.FAQ_MATCH_THRESHOLD,
): FaqMatch | null {
  const text = (input || '').trim();
  if (text.length < 2) return null;

  let best: FaqMatch | null = null;
  for (const item of FAQ_ITEMS) {
    if (excludeIds.has(item.id)) continue;
    const score = scoreItem(item, text);
    if (!best || score > best.score) best = { item, score };
  }
  return best && best.score >= minScore ? best : null;
}

/** Pick the best answer paragraphs for a language, with safe fallbacks. */
export function pickAnswerParagraphs(item: FaqItem, lang: ChatLanguage): string[] {
  const preferred =
    lang === 'ne' ? item.answer.ne : lang === 'roman-ne' ? item.answer.roman : item.answer.en;
  if (preferred && preferred.length > 0) return preferred;
  if (item.answer.en.length > 0) return item.answer.en;
  return ['Sorry, this information is temporarily unavailable.'];
}

export function formatFaqReply(item: FaqItem, lang: ChatLanguage): string {
  return pickAnswerParagraphs(item, lang).join('\n\n');
}

/** Default follow-up chips when an FAQ does not define its own. */
export const DEFAULT_FOLLOW_UPS = [
  'What is Khel Ko Kura?',
  'What can I watch on the channel?',
  'How do I contact you?',
];
