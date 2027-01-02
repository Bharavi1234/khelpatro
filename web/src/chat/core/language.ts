import type { ChatLanguage } from './types';

/**
 * Lightweight, dependency-free language detection for:
 *  - English
 *  - Nepali written in Devanagari script
 *  - Nepali / Nepali-English mixed written in Roman script
 *
 * It is intentionally heuristic (no network, no model call) so the correct
 * FAQ answer can be chosen before any AI inference.
 */

const DEVANAGARI_RE = /[\u0900-\u097F]/;

/**
 * Romanized Nepali function words and common conversational words.
 * Shared sports vocabulary (cricket, football, match, team...) is deliberately
 * excluded because it appears in English sentences too.
 */
const ROMAN_NEPALI_MARKERS = new Set<string>([
  // pronouns / question words
  'ma', 'malai', 'hami', 'hamiro', 'timi', 'tapai', 'tapaai', 'timro', 'tapai ko',
  'yo', 'tyo', 'yei', 'tei', 'yahaa', 'yaha', 'tyaha', 'tyahaa', 'k', 'ke', 'ko',
  'ki', 'ka', 'kun', 'kata', 'kaha', 'kahile', 'kina', 'kasari', 'kasto', 'kati',
  'kuna', 'kohi',
  // auxiliaries / common verbs
  'cha', 'chha', 'chan', 'chhan', 'chu', 'chhu', 'chau', 'chhau', 'che', 'chhe',
  'ho', 'huncha', 'hunchha', 'hunchhan', 'hunchan', 'huna', 'hunu', 'hune',
  'haina', 'hudaina', 'hudain', 'chaina', 'chhaina', 'thiyo', 'thie',
  'bhayo', 'bhayena', 'bhaye', 'garnu', 'garna', 'gareko', 'gare', 'garchu',
  'garchha', 'garcha', 'garnuhos', 'garera', 'bhannus', 'bhannu', 'bhancha',
  'bhanchha', 'bhane', 'dinus', 'dinuhos', 'linus', 'jaanu', 'janus', 'aunu',
  'aunus', 'aaunu', 'aaunus', 'dekhinu', 'dekhiyo', 'sunu', 'sunera', 'bujhnu',
  'bujnu', 'chahi', 'chai', 'pani', 'ra', 'tara', 'ani', 'athawa', 'wa',
  'ni', 'po', 'ta', 're', 'hai', 'hoina', 'ramro', 'naramro', 'sahi', 'galat',
  'dhanyabad', 'dhanyabaad', 'dhanyavad', 'namaste', 'namaskar',
  'kripaya', 'kripayaa', 'madat', 'sahayog',
  'samachar', 'samachaar', 'jankari', 'jaankari',
  'bata', 'baare', 'barema', 'baarema', 'sanga', 'sangai', 'sath', 'saath',
  'lagi', 'laagi', 'pachhi', 'aghi', 'mathi', 'muni', 'bhitra', 'bahira',
  'aaj', 'aaja', 'bholi', 'hijo', 'ajhai', 'ahile', 'ahilei', 'beluka',
  'bihana', 'din', 'hapta', 'mahina', 'barsa', 'barsha', 'samaya', 'samay',
  'dherai', 'thori', 'ali', 'ekdam', 'sabai', 'sab', 'kehi',
  'kohi', 'kahilekahi', 'sadhain', 'sadhai', 'pheri', 'ekchoti', 'choti',
  'prashna', 'prasna', 'uttar', 'jawaf', 'jawab', 'thaha', 'thaaha', 'pata',
  'pattai', 'hal', 'halat', 'avastha', 'awastha', 'kaam', 'kam', 'ghar',
  // Common conversational / question forms that often appear in follow-ups.
  'bare', 'bujha', 'bujhaunu', 'bujhaunuhos', 'sodhna', 'sodhnu', 'sodhnus',
  'chahanchhu', 'chahanchu', 'chahinchha', 'chahincha', 'hernu', 'herna',
  'hernus', 'khelnu', 'khelna', 'dwara', 'samma', 'jasto', 'jastai',
  'matra', 'suru', 'suruwat', 'suruvat',
  // greetings / chat (English greetings like hi/hello/hey are intentionally
  // excluded, as are brand/Nepali-English words such as khel, kura, nepal,
  // kathmandu and nepali, which appear in ordinary English questions.)
  'subha', 'shubha', 'subhakamana', 'shubhakamana', 'swagat', 'svaagat',
]);

/** Strong markers that almost never appear in ordinary English sentences. */
const STRONG_ROMAN_MARKERS = new Set<string>([
  'chha', 'hunchha', 'huncha', 'haina', 'chaina', 'chhaina', 'kasari', 'kasto',
  'kaha', 'kahile', 'kina', 'tapai', 'tapaai', 'malai', 'hami', 'ramro',
  'dhanyabad', 'dhanyabaad', 'namaste', 'namaskar', 'kripaya', 'garnuhos',
  'bhannus', 'dinuhos', 'chaahi', 'chai', 'laagi', 'baarema', 'barema',
  'samachar', 'jankari', 'thiyo',
  'bhayo', 'bhayena', 'gareko', 'garchha', 'bhancha', 'bhanchha', 'sahayog',
  'madat', 'hajur', 'hoina', 'ramailo', 'ani', 'aani', 'ajhai', 'bujha',
  'sodhna', 'sodhnu', 'chahanchhu', 'chahanchu', 'chahinchha', 'chahincha',
  'khelna', 'khelnu', 'hernu', 'herna', 'jasto', 'jastai', 'matra', 'bhane',
  'suru', 'suruwat', 'suruvat',
]);

/**
 * Common Romanized Nepali verb endings. Kept deliberately specific so English
 * words such as "mocha" or "camera" are not misclassified.
 */
const ROMAN_VERB_SUFFIX_RE =
  /(?:chha|chhu|chhan|chhau|chhaina|hunchha|huncha|garchha|garcha|bhanchha|bhancha|bhayo|bhayena|gareko|garnuhos|dinuhos|bhannus|sodhnu|sodhna|chahanchhu|chahanchu|bujhaunu|bujhaunuhos)$/;

export function hasDevanagari(text: string): boolean {
  return DEVANAGARI_RE.test(text);
}

function tokenizeForLanguage(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[\u0900-\u097F]/g, ' ')
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export interface LanguageResult {
  lang: ChatLanguage;
  /** 0..1 rough confidence, useful for tests / tuning. */
  score: number;
  devanagari: boolean;
  romanHits: number;
}

export function detectLanguageDetailed(input: string): LanguageResult {
  const text = (input || '').trim();
  const devanagari = hasDevanagari(text);

  if (devanagari) {
    // Even if some English words are mixed in, Devanagari means the visitor is
    // comfortable reading Nepali in Devanagari — answer in Devanagari Nepali.
    const tokens = tokenizeForLanguage(text);
    const romanHits = tokens.filter((t) => ROMAN_NEPALI_MARKERS.has(t)).length;
    return { lang: 'ne', score: 0.95, devanagari: true, romanHits };
  }

  const tokens = tokenizeForLanguage(text);
  let strong = 0;
  let weak = 0;
  for (const token of tokens) {
    if (STRONG_ROMAN_MARKERS.has(token)) strong += 1;
    else if (
      token.length >= 5 &&
      !ROMAN_NEPALI_MARKERS.has(token) &&
      ROMAN_VERB_SUFFIX_RE.test(token)
    ) {
      strong += 1;
    } else if (ROMAN_NEPALI_MARKERS.has(token)) weak += 1;
  }
  const romanHits = strong + weak;

  // Require at least one strong marker, or two weaker markers, to avoid
  // misclassifying English sentences that happen to contain "ko"/"ra"/"ma".
  const hasNepaliMa = /\bnepali\s+maa?\b/i.test(text);
  const isRomanNepali = strong >= 1 || weak >= 2 || hasNepaliMa;

  if (isRomanNepali) {
    const score = Math.min(0.9, 0.55 + strong * 0.15 + weak * 0.05);
    return { lang: 'roman-ne', score, devanagari: false, romanHits };
  }

  return { lang: 'en', score: 0.9, devanagari: false, romanHits };
}

export function detectLanguage(input: string): ChatLanguage {
  return detectLanguageDetailed(input).lang;
}

/** A short human label for the detected language (used in tests / debug only). */
export function languageLabel(lang: ChatLanguage): string {
  switch (lang) {
    case 'ne':
      return 'Nepali (Devanagari)';
    case 'roman-ne':
      return 'Nepali-English (Romanized)';
    default:
      return 'English';
  }
}
