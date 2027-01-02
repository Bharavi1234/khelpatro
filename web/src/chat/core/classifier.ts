import { resolveFaqMatch } from './context';
import { normalizeText } from './matcher';
import type { FaqMatch } from './types';

export type ResponseMode = 'predefined' | 'ai' | 'mixed' | 'live';
export type ConfidenceLevel = 'high' | 'medium' | 'low';
export type LiveIntent = 'matchday' | 'score' | 'schedule' | 'result' | 'stream';

export interface ClassificationResult {
  mode: ResponseMode;
  confidence: ConfidenceLevel;
  faqMatch?: FaqMatch;
  liveIntent?: LiveIntent;
  reason: string;
}

const LIVE_SCORE_RE =
  /\b(live\s*score|score|scores|scorecard|wickets?|overs?|runs?\s*needed|batting|bowling\s*now|what'?s\s*the\s*score|kati\s*run|kati\s*wicket|score\s*kati)\b|स्कोर|कति\s*रन|कति\s*विकेट/i;

const LIVE_MATCHDAY_RE =
  /\b(is\s+nepal\s+playing|playing\s+today|match\s*day|matchday|aaja\s+nepal\s+ko\s+match|aaj\s+ko\s+match|aaja\s+match|is\s+the\s+match\s+live|currently\s+playing|live\s+match)\b|आज\s*नेपालको\s*खेल|आज\s*खेल\s*छ/i;

const LIVE_SCHEDULE_RE =
  /\b(next\s+match|upcoming\s+match|when\s+is\s+nepal\s+playing|when\s+does\s+the\s+match\s+start|schedule|fixtures?|match\s+time|match\s+date|who\s+are\s+we\s+playing|khel\s+kahile|match\s+kahile|next\s+game)\b|अर्को\s*खेल|कहिले\s*हो|तालिका/i;

const LIVE_RESULT_RE =
  /\b(did\s+nepal\s+win|who\s+won|match\s+result|how\s+did\s+nepal\s+perform|points?\s*table|standings?|nepal\s+jityo|jityo\s*ki\s*haryo)\b|नतिजा|जित्यो|अंकतालिका/i;

const STREAM_DISCOVERY_RE =
  /\b(where\s+can\s+i\s+watch|watch\s+nepal|watch\s+live|live\s+stream|livestream|streaming\s+now|where\s+to\s+watch|kaha\s+herne|kasari\s+herne)\b|कहाँ\s*हेर्ने|लाइभ\s*स्ट्रिम/i;

const OPEN_ENDED_MIXED_RE =
  /\b(why\s+(?:is\s+it|it\s+is|does\s+it|is\s+\w+)\s+important|why\s+does\s+it\s+matter|importance|impact|opinion|compare|story|history\s+of|recommend|suggest|explain\s+why|kina\s+mahatwapurna|mahatwa)\b|किन\s*महत्त्वपूर्ण|महत्त्व/i;

const PURE_AI_CRICKET_RE =
  /\b(off[\s-]*spin|leg[\s-]*spin|googly|doosra|yorker|bouncer|swing\s+bowling|seam\s+bowling|reverse\s+swing|lbw|powerplay|duckworth|dls|super\s+over|batting\s+technique|bowling\s+technique|wicketkeeping|fielding|analogy|story|poem|difference\s+between|how\s+do\s+i\s+bowl|how\s+to\s+bowl|kasari\s+garne|kasari\s+khelne)\b/i;

export function detectLiveIntent(message: string): LiveIntent | null {
  if (STREAM_DISCOVERY_RE.test(message)) return 'stream';
  if (LIVE_SCORE_RE.test(message)) return 'score';
  if (LIVE_MATCHDAY_RE.test(message)) return 'matchday';
  if (LIVE_RESULT_RE.test(message)) return 'result';
  if (LIVE_SCHEDULE_RE.test(message)) return 'schedule';
  return null;
}

/**
 * 4-mode hybrid router:
 *  - Mode D (`live`): fixtures, matchday, live scores, results, stream discovery
 *  - Mode A (`predefined`): high-confidence FAQ / brand / contact / website
 *  - Mode C (`mixed`): brand/FAQ topic + open-ended/analytical/opinionated ask
 *  - Mode B (`ai`): general cricket explanations, stories, techniques, open chat
 */
export function classifyQuestion(
  message: string,
  history: readonly unknown[] = [],
): ClassificationResult {
  const raw = (message || '').trim();
  const normalized = normalizeText(raw);

  // 1) Live / Matchday / Stream discovery always routes to Mode D
  const liveIntent = detectLiveIntent(raw) ?? detectLiveIntent(normalized);
  if (liveIntent) {
    return {
      mode: 'live',
      confidence: 'high',
      liveIntent,
      reason: `live:${liveIntent}`,
    };
  }

  // 2) Pure AI cricket technique / story / explanation requests
  if (PURE_AI_CRICKET_RE.test(raw) || PURE_AI_CRICKET_RE.test(normalized)) {
    return {
      mode: 'ai',
      confidence: 'low',
      reason: 'open_ended_cricket_ai',
    };
  }

  // 3) Check FAQ / Predefined Knowledge Base
  const faqMatch = resolveFaqMatch(raw, history);
  if (faqMatch) {
    // If the user asks an open-ended/analytical question about a brand/FAQ topic,
    // combine verified FAQ facts with AI (Mode C: Mixed).
    if (OPEN_ENDED_MIXED_RE.test(raw) || OPEN_ENDED_MIXED_RE.test(normalized)) {
      return {
        mode: 'mixed',
        confidence: 'medium',
        faqMatch,
        reason: `mixed:${faqMatch.item.id}`,
      };
    }

    if (faqMatch.score >= 5.5) {
      return {
        mode: 'predefined',
        confidence: 'high',
        faqMatch,
        reason: `faq_high:${faqMatch.item.id}`,
      };
    }

    return {
      mode: 'predefined',
      confidence: 'medium',
      faqMatch,
      reason: `faq_medium:${faqMatch.item.id}`,
    };
  }

  // 4) Low confidence / general conversation -> Mode B (AI)
  return {
    mode: 'ai',
    confidence: 'low',
    reason: 'general_ai',
  };
}
