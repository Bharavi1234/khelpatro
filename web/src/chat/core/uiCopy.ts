import type { ChatLanguage } from './types';

/** Small localized UI labels used by the chat panel and message bubbles. */
export interface ChatUiCopy {
  today: string;
  copy: string;
  copied: string;
  copyFailed: string;
  retry: string;
  typing: string;
  suggestions: string;
  browseTopics: string;
  chooseTopic: string;
  backToTopics: string;
  topicQuestions: string;
  placeholder: string;
  disclaimer: string;
  newConversation: string;
  clearConversation: string;
  openAssistant: string;
  closeAssistant: string;
  closeChat: string;
  soundSettings: string;
  clearPrompt: string;
  newPrompt: string;
  clearConfirm: string;
  newConfirm: string;
  cancel: string;
  send: string;
  you: string;
  assistant: string;
  online: string;
  welcomeEyebrow: string;
  startNewHint: string;
  typeMessage: string;
  quickLinks: string;
  soundEffects: string;
  volume: string;
  soundHint: string;
  closeSoundSettings: string;
  toggleSound: string;
  soundOn: string;
  soundOff: string;
  quickLinksLabel: string;
  sourceFaq: string;
  sourceAi: string;
  sourceFallback: string;
}

const COPY: Record<ChatLanguage, ChatUiCopy> = {
  en: {
    today: 'Today',
    copy: 'Copy response',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    retry: 'Retry',
    typing: 'Typing',
    suggestions: 'Suggested questions',
    browseTopics: 'Browse topics',
    chooseTopic: 'Choose a topic',
    backToTopics: 'All topics',
    topicQuestions: 'Choose a question',
    placeholder: 'Ask about Khel Ko Kura…',
    disclaimer: 'AI can make mistakes. Verify scores & schedules on YouTube.',
    newConversation: 'New conversation',
    clearConversation: 'Clear conversation',
    openAssistant: 'Open Khel Ko Kura Assistant chat',
    closeAssistant: 'Close Khel Ko Kura Assistant',
    closeChat: 'Close chat',
    soundSettings: 'Sound settings',
    clearPrompt: 'Clear the whole conversation?',
    newPrompt: 'Start a new conversation?',
    clearConfirm: 'Clear',
    newConfirm: 'Start new',
    cancel: 'Cancel',
    send: 'Send message',
    you: 'You',
    assistant: 'Khel Ko Kura Assistant',
    online: 'Online · English / नेपाली / Mixed',
    welcomeEyebrow: 'Official sports assistant',
    startNewHint: 'This will reset the current chat.',
    typeMessage: 'Type your message',
    quickLinks: 'Quick links',
    soundEffects: 'Sound effects',
    volume: 'Volume',
    soundHint:
      'Subtle tones for opening, sending and replies. Sounds are off by default and never affect video audio.',
    closeSoundSettings: 'Close sound settings',
    toggleSound: 'Toggle chat sound effects',
    soundOn: 'sound on',
    soundOff: 'sound off',
    quickLinksLabel: 'Quick links: YouTube, WhatsApp and Streams',
    sourceFaq: 'Verified FAQ',
    sourceAi: 'AI reply',
    sourceFallback: 'Offline FAQ mode',
  },
  ne: {
    today: 'आज',
    copy: 'जवाफ कपी गर्नुहोस्',
    copied: 'कपी भयो',
    copyFailed: 'कपी भएन',
    retry: 'पुनः प्रयास',
    typing: 'टाइप हुँदैछ',
    suggestions: 'सुझाव गरिएका प्रश्न',
    browseTopics: 'विषय छान्नुहोस्',
    chooseTopic: 'विषय छान्नुहोस्',
    backToTopics: 'सबै विषय',
    topicQuestions: 'प्रश्न छान्नुहोस्',
    placeholder: 'खेलको कुराबारे सोध्नुहोस्…',
    disclaimer: 'एआईले गल्ती गर्न सक्छ। स्कोर र तालिका युट्युबमा जाँच्नुहोस्।',
    newConversation: 'नयाँ कुराकानी',
    clearConversation: 'कुराकानी मेटाउनुहोस्',
    openAssistant: 'खेलको कुरा सहायक च्याट खोल्नुहोस्',
    closeAssistant: 'खेलको कुरा सहायक बन्द गर्नुहोस्',
    closeChat: 'च्याट बन्द गर्नुहोस्',
    soundSettings: 'ध्वनि सेटिङ',
    clearPrompt: 'पूरै कुराकानी मेटाउने?',
    newPrompt: 'नयाँ कुराकानी सुरु गर्ने?',
    clearConfirm: 'मेटाउनुहोस्',
    newConfirm: 'नयाँ सुरु',
    cancel: 'रद्द',
    send: 'सन्देश पठाउनुहोस्',
    you: 'तपाईं',
    assistant: 'खेलको कुरा सहायक',
    online: 'अनलाइन · English / नेपाली / Mixed',
    welcomeEyebrow: 'आधिकारिक खेल सहायक',
    startNewHint: 'यसले हालको च्याट रिसेट गर्नेछ।',
    typeMessage: 'आफ्नो सन्देश लेख्नुहोस्',
    quickLinks: 'द्रुत लिङ्क',
    soundEffects: 'ध्वनि प्रभाव',
    volume: 'आवाज',
    soundHint:
      'खोल्दा, पठाउँदा र जवाफ आउँदा हल्का ध्वनि। ध्वनि सुरुमा बन्द हुन्छ र भिडियोको आवाजमा कहिल्यै असर गर्दैन।',
    closeSoundSettings: 'ध्वनि सेटिङ बन्द गर्नुहोस्',
    toggleSound: 'च्याट ध्वनि प्रभाव खोल्ने/बन्द गर्ने',
    soundOn: 'ध्वनि खुला',
    soundOff: 'ध्वनि बन्द',
    quickLinksLabel: 'द्रुत लिङ्क: युट्युब, व्हाट्सएप र स्ट्रिम्स',
    sourceFaq: 'प्रमाणित FAQ',
    sourceAi: 'एआई जवाफ',
    sourceFallback: 'अफलाइन FAQ मोड',
  },
  'roman-ne': {
    today: 'Aaja',
    copy: 'Jawaf copy garnuhos',
    copied: 'Copy bhayo',
    copyFailed: 'Copy bhayena',
    retry: 'Pheri try',
    typing: 'Typing hudai chha',
    suggestions: 'Sujhav gariyeka prashna',
    browseTopics: 'Topic channuhos',
    chooseTopic: 'Topic channuhos',
    backToTopics: 'Sabai topic',
    topicQuestions: 'Prashna channuhos',
    placeholder: 'Khel Ko Kura bare sodhnuhos…',
    disclaimer: 'AI le galti garna sakchha. Score ra schedule YouTube ma janchnuhos.',
    newConversation: 'Naya kurakani',
    clearConversation: 'Kurakani metaaunuhos',
    openAssistant: 'Khel Ko Kura Assistant chat kholnuhos',
    closeAssistant: 'Khel Ko Kura Assistant banda garnuhos',
    closeChat: 'Chat banda garnuhos',
    soundSettings: 'Sound settings',
    clearPrompt: 'Purai kurakani metaune?',
    newPrompt: 'Naya kurakani suru garne?',
    clearConfirm: 'Metaunuhos',
    newConfirm: 'Naya suru',
    cancel: 'Radd',
    send: 'Message pathaunuhos',
    you: 'Tapaai',
    assistant: 'Khel Ko Kura Assistant',
    online: 'Online · English / नेपाली / Mixed',
    welcomeEyebrow: 'Official sports assistant',
    startNewHint: 'Yasle ahile ko chat reset garnechha.',
    typeMessage: 'Aafno message lekhnuhos',
    quickLinks: 'Quick links',
    soundEffects: 'Sound effects',
    volume: 'Volume',
    soundHint:
      'Khulda, pathaunda ra jawaf aauda halka dhwani. Dhwani suru ma banda hunchha ra video ko audio ma kahilyai asar gardaina.',
    closeSoundSettings: 'Sound settings banda garnuhos',
    toggleSound: 'Chat sound effects kholne/banda garne',
    soundOn: 'sound on',
    soundOff: 'sound off',
    quickLinksLabel: 'Quick links: YouTube, WhatsApp ra Streams',
    sourceFaq: 'Verified FAQ',
    sourceAi: 'AI jawaf',
    sourceFallback: 'Offline FAQ mode',
  },
};

export function getChatUiCopy(lang: ChatLanguage | undefined): ChatUiCopy {
  return COPY[lang ?? 'en'] ?? COPY.en;
}
