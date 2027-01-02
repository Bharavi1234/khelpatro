/**
 * Shared chatbot types — used by BOTH the React client and the Cloudflare Worker.
 * This file must stay free of any DOM / React / Node APIs so the Worker can bundle it.
 */

export type ChatRole = 'user' | 'assistant' | 'system';

/** Language variant detected from (or chosen for) a message. */
export type ChatLanguage = 'en' | 'ne' | 'roman-ne';

/** Conversation topic used to organize the FAQ knowledge base and topic browser. */
export type ChatTopicId =
  | 'about'
  | 'cricket'
  | 'football'
  | 'nepal-sports'
  | 'live-streams'
  | 'sponsorship'
  | 'contact'
  | 'website-help'
  | 'general';

/** Where an answer came from. */
export type ChatAnswerSource = 'local-faq' | 'faq' | 'ai' | 'fallback';

/** A clickable action rendered under a chat answer. */
export interface ChatLink {
  label: string;
  href: string;
  kind?: 'external' | 'internal' | 'email' | 'whatsapp';
}

/** Trilingual single-line content (e.g. a question). */
export interface LocalizedString {
  en: string;
  ne: string;
  roman: string;
}

/** Trilingual answer content as paragraphs. `ne` is Devanagari, `roman` is natural Romanized Nepali. */
export interface LocalizedText {
  en: string[];
  ne: string[];
  roman: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  /** Optional explicit topic; otherwise derived from id/category in topics.ts. */
  topic?: ChatTopicId;
  /** Related FAQ ids used to continue a conversation after "tell me more". */
  relatedIds?: string[];
  /** Canonical question in all three language variants. */
  question: LocalizedString;
  /**
   * Matching hints. Every array is optional but at least `keywords` should exist.
   * Include English words/phrases, Romanized Nepali and Devanagari variants.
   */
  keywords: string[];
  keywordsRoman?: string[];
  keywordsNe?: string[];
  /** Optional regular-expression sources (case-insensitive) for strong intent signals. */
  patterns?: string[];
  answer: LocalizedText;
  /** Action buttons rendered with the answer. */
  links?: ChatLink[];
  /** Follow-up suggestion labels shown as chips after this answer. */
  suggestions?: string[];
  /** Higher values win ties / boost short keyword matches. */
  priority?: number;
}

/** A chat message as stored in the React UI. */
export interface ChatMessage {
  id: string;
  role: Extract<ChatRole, 'user' | 'assistant'>;
  text: string;
  lang?: ChatLanguage;
  source?: ChatAnswerSource;
  faqId?: string;
  links?: ChatLink[];
  suggestions?: string[];
  createdAt: number;
  /** True for the initial welcome message so it is not sent as conversation history. */
  isWelcome?: boolean;
  /** True while this assistant message is the error state with a retry action. */
  isError?: boolean;
  /** Show a Retry button even when the bubble uses normal styling (server fallback). */
  retryable?: boolean;
}

/** Wire format for a single history item sent to /api/chat. */
export interface ChatApiHistoryMessage {
  role: Extract<ChatRole, 'user' | 'assistant'>;
  content: string;
  /** Verified FAQ id of a previous assistant answer (used for follow-up context). */
  faqId?: string;
}

export interface ChatApiRequest {
  message: string;
  history?: ChatApiHistoryMessage[];
  lang?: 'auto' | ChatLanguage;
  clientId?: string;
}

export interface ChatApiResponse {
  reply: string;
  source: Exclude<ChatAnswerSource, 'local-faq'>;
  lang: ChatLanguage;
  faqId?: string;
  links?: ChatLink[];
  suggestions?: string[];
  /** Machine-readable safe code (e.g. "rate_limited", "ai_unavailable"). */
  code?: string;
}

/** Result returned by the local FAQ matcher. */
export interface FaqMatch {
  item: FaqItem;
  score: number;
}
