import { BRAND_CONFIG } from '../../config/brand';
import type { ChatLanguage, ChatLink } from './types';

/**
 * Language-aware safe fallback copy. Used when:
 *  - the AI binding/model is unavailable or the daily quota is exhausted
 *  - the visitor is rate-limited or sends invalid input
 *  - the browser cannot reach /api/chat at all
 * The chat must remain useful and always offer a real contact route.
 */

export const CONTACT_LINKS: ChatLink[] = [
  {
    label: 'WhatsApp us',
    href: BRAND_CONFIG.whatsappUrl,
    kind: 'whatsapp',
  },
  {
    label: BRAND_CONFIG.email,
    href: `mailto:${BRAND_CONFIG.email}`,
    kind: 'email',
  },
  {
    label: 'YouTube — @Khelkokura',
    href: 'https://www.youtube.com/@Khelkokura',
    kind: 'external',
  },
];

const FALLBACK_SUGGESTIONS = [
  'What is Khel Ko Kura?',
  'What can I watch on the channel?',
  'Sponsorship & advertising',
  'How do I contact you?',
];

export type FallbackCode =
  | 'ai_unavailable'
  | 'daily_cap'
  | 'rate_limited'
  | 'message_too_long'
  | 'invalid_message'
  | 'network'
  | 'generic';

interface FallbackContent {
  text: string;
  links?: ChatLink[];
  suggestions?: string[];
}

const CONTENT: Record<FallbackCode, Record<ChatLanguage, string>> = {
  ai_unavailable: {
    en: "I couldn't reach the AI brain just now, but I can still help with verified Khel Ko Kura information. Try asking about the channel, Sagar Basnet, streams, cricket, football, sponsorship or contact details.\n\nFor business or urgent enquiries, contact the team directly:",
    ne: 'अहिले एआई सेवा उपलब्ध छैन, तर म खेलको कुराको प्रमाणित जानकारीमा अझै मद्दत गर्न सक्छु। च्यानल, सागर बस्नेत, स्ट्रिम, क्रिकेट, फुटबल, प्रायोजन वा सम्पर्कबारे सोध्नुहोस्।\n\nव्यावसायिक वा जरुरी कुराका लागि टोलीलाई सिधै सम्पर्क गर्नुहोस्:',
    'roman-ne':
      'Ahile AI service uplabdh chhaina, tara ma Khel Ko Kura ko verified jankari ma ajhai madat garna sakchu. Channel, Sagar Basnet, streams, cricket, football, sponsorship wa contact bare sodhnuhos.\n\nBusiness wa jaruri kura ko lagi team lai sidhai samparka garnuhos:',
  },
  daily_cap: {
    en: "The AI assistant has reached its free daily usage limit, so AI-generated replies are paused until the limit resets (daily at 00:00 UTC). The FAQ answers still work instantly.\n\nPlease choose a suggested question, or contact the team directly:",
    ne: 'एआई सहायकको निःशुल्क दैनिक सीमा पुगेकाले सीमा रिसेट नभएसम्म (दैनिक ००:०० UTC) एआई जवाफ रोकिएका छन्। FAQ जवाफहरू भने तुरुन्तै काम गर्छन्।\n\nकृपया सुझाव गरिएको प्रश्न छान्नुहोस्, वा टोलीलाई सिधै सम्पर्क गर्नुहोस्:',
    'roman-ne':
      'AI Assistant ko free daily limit pugyeko le limit reset nabhaye samma (daily 00:00 UTC) AI replies rokieka chhan. FAQ answers chai turuntai kaam garchhan.\n\nKripaya suggested question channuhos, wa team lai sidhai samparka garnuhos:',
  },
  rate_limited: {
    en: "You're sending messages a little too quickly. Please wait about a minute and try again. 🙏",
    ne: 'तपाईं अलि छिटो सन्देश पठाउँदै हुनुहुन्छ। कृपया करिब एक मिनेट पर्खेर पुनः प्रयास गर्नुहोस्। 🙏',
    'roman-ne': 'Tapaai ali chhito message pathaunuhunchha. Kripaya karib ek minute parkhera puna prayas garnuhos. 🙏',
  },
  message_too_long: {
    en: 'That message is a little too long. Please shorten it to 500 characters or fewer and send it again.',
    ne: 'त्यो सन्देश अलि लामो भयो। कृपया ५०० अक्षर वा कममा छोटो पारेर फेरि पठाउनुहोस्।',
    'roman-ne': 'Tyo message ali lamo bhayo. Kripaya 500 characters wa kam ma chhoto parera pheri pathaunuhos.',
  },
  invalid_message: {
    en: 'Please type a question or message first.',
    ne: 'कृपया पहिले कुनै प्रश्न वा सन्देश लेख्नुहोस्।',
    'roman-ne': 'Kripaya pahile kunai prashna wa message lekhnuhos.',
  },
  network: {
    en: "I can't reach the chat service right now — this may be a temporary connection issue. The built-in FAQ still works for common questions, and you can contact the team directly:",
    ne: 'अहिले च्याट सेवामा जोडिन सकिएन — यो अस्थायी इन्टरनेट समस्या हुन सक्छ। सामान्य प्रश्नका लागि भित्रै राखिएको FAQ अझै काम गर्छ, र तपाईं टोलीलाई सिधै सम्पर्क गर्न सक्नुहुन्छ:',
    'roman-ne':
      'Ahile chat service ma jodin sakiyena — yo asthayi internet samasya huna sakchha. Samanya prashna ko lagi built-in FAQ ajhai kaam garchha, ra tapaai team lai sidhai samparka garna saknuhunchha:',
  },
  generic: {
    en: 'Something went wrong on my side. Please try again, choose a suggested question, or contact the team directly.',
    ne: 'मेरो तर्फबाट केही समस्या आयो। कृपया फेरि प्रयास गर्नुहोस्, सुझाव गरिएको प्रश्न छान्नुहोस्, वा टोलीलाई सिधै सम्पर्क गर्नुहोस्।',
    'roman-ne': 'Mero tarfa bata kehi samasya aayo. Kripaya pheri prayas garnuhos, suggested question channuhos, wa team lai sidhai samparka garnuhos.',
  },
};

export function getFallback(code: FallbackCode, lang: ChatLanguage): FallbackContent {
  const text = CONTENT[code][lang] ?? CONTENT[code].en;
  // Contact-bearing fallbacks get action buttons; pure validation messages do not.
  const withContacts =
    code === 'ai_unavailable' || code === 'daily_cap' || code === 'network' || code === 'generic';
  return {
    text,
    links: withContacts ? CONTACT_LINKS : undefined,
    suggestions: withContacts ? FALLBACK_SUGGESTIONS : undefined,
  };
}
