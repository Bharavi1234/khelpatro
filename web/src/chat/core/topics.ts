import { FAQ_ITEMS } from './faqData';
import { DEFAULT_FOLLOW_UPS } from './matcher';
import type { ChatLanguage, ChatTopicId, FaqItem, LocalizedString } from './types';

/**
 * Conversation topics for the FAQ knowledge base.
 * Kept in a separate module so the Worker and the UI share the same grouping
 * without adding extra fields to every FAQ entry.
 */
export type { ChatTopicId };

export interface ChatTopic {
  id: ChatTopicId;
  label: LocalizedString;
  /** Curated order of questions shown when a visitor opens this topic. */
  featuredIds: string[];
}

export const CHAT_TOPICS: ChatTopic[] = [
  {
    id: 'about',
    label: {
      en: 'About Khel Ko Kura',
      ne: 'खेलको कुराबारे',
      roman: 'Khel Ko Kura bare',
    },
    featuredIds: [
      'what-is-khel-ko-kura',
      'who-is-sagar-basnet',
      'channel-content-categories',
      'youtube-channel',
      'milestones',
    ],
  },
  {
    id: 'cricket',
    label: {
      en: 'Cricket',
      ne: 'क्रिकेट',
      roman: 'Cricket',
    },
    featuredIds: [
      'nepal-cricket-team',
      'cricket-coverage',
      'nepal-cricket-tournaments',
      'international-cricket-nepal',
      'cricket-formats',
    ],
  },
  {
    id: 'football',
    label: {
      en: 'Football',
      ne: 'फुटबल',
      roman: 'Football',
    },
    featuredIds: [
      'nepal-football-team',
      'football-coverage',
      'football-basics',
    ],
  },
  {
    id: 'nepal-sports',
    label: {
      en: 'Nepali Sports',
      ne: 'नेपाली खेलकुद',
      roman: 'Nepali Sports',
    },
    featuredIds: [
      'other-sports',
      'nepal-sports-overview',
      'nepal-international-events',
      'other-sports-basics',
    ],
  },
  {
    id: 'live-streams',
    label: {
      en: 'Live Streams',
      ne: 'लाइभ स्ट्रिम',
      roman: 'Live Streams',
    },
    featuredIds: ['live-now', 'popular-streams', 'video-troubleshooting'],
  },
  {
    id: 'sponsorship',
    label: {
      en: 'Sponsorship',
      ne: 'प्रायोजन',
      roman: 'Sponsorship',
    },
    featuredIds: ['sponsorship', 'website-advertising', 'partnerships'],
  },
  {
    id: 'contact',
    label: {
      en: 'Contact',
      ne: 'सम्पर्क',
      roman: 'Contact',
    },
    featuredIds: ['contact', 'support', 'social-media'],
  },
  {
    id: 'website-help',
    label: {
      en: 'Website Help',
      ne: 'वेबसाइट सहयोग',
      roman: 'Website Help',
    },
    featuredIds: ['navigation', 'website-features', 'video-troubleshooting'],
  },
];

const TOPIC_BY_ID: ReadonlyMap<ChatTopicId, ChatTopic> = new Map(
  CHAT_TOPICS.map((topic) => [topic.id, topic]),
);

const FAQ_BY_ID_LOCAL: ReadonlyMap<string, FaqItem> = new Map(
  FAQ_ITEMS.map((item) => [item.id, item]),
);

/** Assign a browsable topic to every FAQ entry (explicit topic wins). */
const FAQ_TOPIC_OVERRIDES: Record<string, ChatTopicId> = {
  'what-is-khel-ko-kura': 'about',
  'name-meaning': 'about',
  'who-is-sagar-basnet': 'about',
  'youtube-channel': 'about',
  'milestones': 'about',
  'channel-purpose': 'about',
  'channel-history': 'about',
  'channel-content-categories': 'about',
  'other-channels': 'about',
  'popular-streams': 'live-streams',
  'live-now': 'live-streams',
  'cricket-coverage': 'cricket',
  'football-coverage': 'football',
  'other-sports': 'nepal-sports',
  'nepal-cricket-team': 'cricket',
  'nepal-cricket-tournaments': 'cricket',
  'international-cricket-nepal': 'cricket',
  'cricket-formats': 'cricket',
  'nepal-football-team': 'football',
  'football-basics': 'football',
  'nepal-sports-overview': 'nepal-sports',
  'nepal-international-events': 'nepal-sports',
  'other-sports-basics': 'nepal-sports',
  'website-features': 'website-help',
  'navigation': 'website-help',
  'video-troubleshooting': 'website-help',
  'sponsorship': 'sponsorship',
  'website-advertising': 'sponsorship',
  'partnerships': 'sponsorship',
  'contact': 'contact',
  'support': 'contact',
  'social-media': 'contact',
  'languages': 'about',
  'bot-identity': 'about',
  'greeting': 'general',
  'thanks': 'general',
  'goodbye': 'general',
};

const CATEGORY_TOPIC: Record<string, ChatTopicId> = {
  brand: 'about',
  creator: 'about',
  channel: 'about',
  content: 'live-streams',
  live: 'live-streams',
  sports: 'cricket',
  business: 'sponsorship',
  contact: 'contact',
  support: 'contact',
  website: 'website-help',
  meta: 'about',
  general: 'general',
};

export function getTopicForFaq(item: Pick<FaqItem, 'id' | 'category'>): ChatTopicId {
  return (
    FAQ_TOPIC_OVERRIDES[item.id] ??
    CATEGORY_TOPIC[item.category] ??
    'general'
  );
}

export function getTopicMeta(id: ChatTopicId): ChatTopic | undefined {
  return TOPIC_BY_ID.get(id);
}

export function getFaqsForTopic(topicId: ChatTopicId): FaqItem[] {
  const topic = TOPIC_BY_ID.get(topicId);
  if (topic) {
    const curated = topic.featuredIds
      .map((id) => FAQ_BY_ID_LOCAL.get(id))
      .filter((item): item is FaqItem => Boolean(item));
    const seen = new Set(curated.map((item) => item.id));
    const remainder = FAQ_ITEMS.filter(
      (item) => !seen.has(item.id) && getTopicForFaq(item) === topicId,
    );
    return [...curated, ...remainder];
  }
  return FAQ_ITEMS.filter((item) => getTopicForFaq(item) === topicId);
}

export function getLocalizedQuestion(
  item: FaqItem,
  lang: ChatLanguage,
): string {
  if (lang === 'ne' && item.question.ne) return item.question.ne;
  if (lang === 'roman-ne' && item.question.roman) return item.question.roman;
  return item.question.en;
}

/**
 * Some FAQ follow-up chips are short labels rather than the canonical question.
 * Map them to the FAQ that answers them so chips can be localized naturally.
 */
const SUGGESTION_ALIASES: Record<string, string> = {
  'business partnerships': 'partnerships',
  'channel history': 'channel-history',
  'content categories': 'channel-content-categories',
  'cricket formats': 'cricket-formats',
  'football basics': 'football-basics',
  'international cricket': 'international-cricket-nepal',
  'nepal cricket team': 'nepal-cricket-team',
  'nepal cricket tournaments': 'nepal-cricket-tournaments',
  'nepal football team': 'nepal-football-team',
  'nepal international events': 'nepal-international-events',
  'nepal sports overview': 'nepal-sports-overview',
  'other sports basics': 'other-sports-basics',
  'sponsorship & advertising': 'sponsorship',
  'cricket coverage': 'cricket-coverage',
  'football coverage': 'football-coverage',
  'how do i contact sagar?': 'contact',
  'how do i contact you?': 'contact',
  'how can i contact khel ko kura?': 'contact',
  'how can i sponsor the channel?': 'sponsorship',
  'is there a live stream right now?': 'live-now',
  'other nepali sports': 'other-sports',
  'popular streams': 'popular-streams',
  'support and donations': 'support',
  'tell me about khel ko kura.': 'what-is-khel-ko-kura',
  'tell me about nepal cricket.': 'nepal-cricket-team',
  'where can i watch your streams?': 'popular-streams',
  'website features': 'website-features',
  'what are the subscriber milestones?': 'milestones',
  'what can i watch on the channel?': 'popular-streams',
  'what can you do?': 'greeting',
  'what other channels are there?': 'other-channels',
  'why are videos not loading?': 'video-troubleshooting',
};

const CANONICAL_BY_EN: ReadonlyMap<string, FaqItem> = new Map(
  FAQ_ITEMS.map((item) => [item.question.en.toLowerCase(), item]),
);

export function resolveSuggestionFaq(label: string): FaqItem | undefined {
  const normalized = label.trim().toLowerCase();
  const aliasId = SUGGESTION_ALIASES[normalized];
  if (aliasId) return FAQ_BY_ID_LOCAL.get(aliasId);
  return CANONICAL_BY_EN.get(normalized);
}

/** Localize a suggestion chip label into the requested answer language. */
export function localizeSuggestion(label: string, lang: ChatLanguage): string {
  const item = resolveSuggestionFaq(label);
  if (!item) return label;
  return getLocalizedQuestion(item, lang);
}

export function defaultFollowUps(lang: ChatLanguage): string[] {
  return DEFAULT_FOLLOW_UPS.map((label) => localizeSuggestion(label, lang));
}
