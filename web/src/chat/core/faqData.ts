import { BRAND_CONFIG } from '../../config/brand';
import { YOUTUBE_CONFIG, CHANNEL_LIVE_URL } from '../../config/youtube';
import type { ChatLink, FaqItem } from './types';

/**
 * Khel Ko Kura — structured FAQ knowledge base.
 * ---------------------------------------------------------------
 * CONTENT RULES (do not violate):
 *  - Use only facts verified in this repository (brand.ts, channels.ts,
 *    youtube.ts and the existing pages/components).
 *  - Never invent live scores, schedules, stream availability, player
 *    stats, results, prices, sponsorship packages or commitments.
 *  - Every answer is provided in English, Devanagari Nepali and natural
 *    Romanized Nepali so the matcher can answer before any AI call.
 *  - Keep answers short and factual; action buttons live in `links`.
 */

const L = {
  youtube: {
    label: 'YouTube — @Khelkokura',
    href: YOUTUBE_CONFIG.CHANNEL_URL,
    kind: 'external',
  } satisfies ChatLink,
  subscribe: {
    label: 'Subscribe on YouTube',
    href: YOUTUBE_CONFIG.SUBSCRIBE_URL,
    kind: 'external',
  } satisfies ChatLink,
  live: {
    label: 'Live streams on YouTube',
    href: CHANNEL_LIVE_URL,
    kind: 'external',
  } satisfies ChatLink,
  streamsPage: { label: 'Open the Streams page', href: '/streams', kind: 'internal' } satisfies ChatLink,
  channelsPage: { label: 'View all channels', href: '/channels', kind: 'internal' } satisfies ChatLink,
  sponsorPage: { label: 'Sponsorship details', href: '/sponsor', kind: 'internal' } satisfies ChatLink,
  supportPage: { label: 'Support page', href: '/support', kind: 'internal' } satisfies ChatLink,
  whatsapp: {
    label: `WhatsApp ${BRAND_CONFIG.whatsappNumberDisplay}`,
    href: BRAND_CONFIG.whatsappUrl,
    kind: 'whatsapp',
  } satisfies ChatLink,
  email: {
    label: BRAND_CONFIG.email,
    href: `mailto:${BRAND_CONFIG.email}`,
    kind: 'email',
  } satisfies ChatLink,
  kamaucha: {
    label: 'Support via Kamaucha Nepali',
    href: BRAND_CONFIG.kamauchaSupportUrl,
    kind: 'external',
  } satisfies ChatLink,
};

export const FAQ_ITEMS: FaqItem[] = [
  /* ------------------------------------------------------------------ */
  /* GREETING / HELP                                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'greeting',
    category: 'general',
    priority: 1,
    question: {
      en: 'Hello, how can you help me?',
      ne: 'नमस्ते, तपाईं कसरी मद्दत गर्न सक्नुहुन्छ?',
      roman: 'Namaste, tapaai kasto madat garna saknuhunchha?',
    },
    keywords: ['hello', 'hi', 'hey', 'namaste', 'namaskar', 'good morning', 'good evening', 'how are you', 'what can you do', 'help', 'help me'],
    keywordsRoman: ['namaste', 'namaskar', 'kasto chha', 'k cha', 'ke gardai chhau', 'madat', 'sahayog', 'k garna sakchhau'],
    keywordsNe: ['नमस्ते', 'नमस्कार', 'मद्दत', 'सहयोग', 'के गर्न सक्छौ'],
    patterns: ['^(hi+|hey+|hello+)\\b', '\\b(namaste|namaskar)\\b', '\\bgood\\s+(morning|evening|afternoon|day)\\b'],
    answer: {
      en: [
        "Namaste! I'm the Khel Ko Kura Assistant. I can help you with:\n• Information about Khel Ko Kura and Sagar Basnet\n• Cricket, football and Nepali sports coverage\n• Popular streams, videos and YouTube channels\n• Website pages and navigation\n• Sponsorship, advertising and business enquiries\n• Contact and support options",
        'What would you like to know?',
      ],
      ne: [
        'नमस्ते! म खेलको कुरा सहायक हुँ। म यी विषयमा मद्दत गर्न सक्छु:\n• खेलको कुरा र सागर बस्नेतबारे जानकारी\n• क्रिकेट, फुटबल र नेपाली खेलकुद कभरेज\n• लोकप्रिय स्ट्रिम, भिडियो र युट्युब च्यानल\n• वेबसाइटका पृष्ठ र नेभिगेसन\n• प्रायोजन, विज्ञापन र व्यावसायिक सम्पर्क\n• सम्पर्क र सहयोगका विकल्प',
        'तपाईं के जान्न चाहनुहुन्छ?',
      ],
      roman: [
        "Namaste! ma Khel Ko Kura Assistant hu. ma yesma madat garna sakchu:\n• Khel Ko Kura ra Sagar Basnet bare jankari\n• Cricket, football ra Nepali sports coverage\n• Popular streams, videos ra YouTube channels\n• Website pages ra navigation\n• Sponsorship, advertising ra business enquiries\n• Contact ra support options",
        'Tapaai ke jannu chahannuhunchha?',
      ],
    },
    suggestions: [
      'What is Khel Ko Kura?',
      'Who is Sagar Basnet?',
      'What can I watch on the channel?',
      'How do I contact you?',
    ],
  },

  /* ------------------------------------------------------------------ */
  /* WHAT IS KKK                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'what-is-khel-ko-kura',
    category: 'brand',
    priority: 3,
    question: {
      en: 'What is Khel Ko Kura?',
      ne: 'खेलको कुरा के हो?',
      roman: 'Khel Ko Kura ke ho?',
    },
    keywords: ['what is khel ko kura', 'what is kkk', 'about khel ko kura', 'tell me about khel ko kura', 'khel ko kura', 'kkk', 'about the channel', 'about this website', 'what is this website'],
    keywordsRoman: ['khel ko kura ke ho', 'khel ko kura k ho', 'kkk ke ho', 'yo channel ke ho', 'yo website ke ho', 'khel ko kura barema'],
    keywordsNe: ['खेलको कुरा', 'खेलको कुरा के हो', 'यो च्यानल', 'यो वेबसाइट'],
    patterns: ['\\bkhel\\s*ko\\s*kura\\b'],
    answer: {
      en: [
        'Khel Ko Kura is a Nepali sports media brand and YouTube channel (@Khelkokura) created by Sagar Basnet. It is built by a Nepali sports fan, for every true Nepali sports fan.',
        'The channel is led by cricket coverage — timely news, match discussions, opinions, analysis, podcasts and live watchalongs — and also follows the wider sports stories that matter across Nepal. The website is its official digital home for streams, videos, channels, sponsorship and support information.',
      ],
      ne: [
        'खेलको कुरा सागर बस्नेतद्वारा सिर्जना गरिएको नेपाली खेलकुद मिडिया ब्रान्ड र युट्युब च्यानल (@Khelkokura) हो। यो एक नेपाली खेलप्रेमीले हरेक सच्चा नेपाली खेलप्रेमीका लागि बनाएका हुन्।',
        'च्यानलमा मुख्यतया क्रिकेट कभरेज हुन्छ — ताजा समाचार, खेल छलफल, विचार, विश्लेषण, पोडकास्ट र प्रत्यक्ष वाचअलङ — साथै नेपालभरका अन्य महत्त्वपूर्ण खेलकुद कथाहरू पनि समेटिन्छन्। यो वेबसाइट स्ट्रिम, भिडियो, च्यानल, प्रायोजन र सहयोग जानकारीको आधिकारिक डिजिटल गृह हो।',
      ],
      roman: [
        'Khel Ko Kura Sagar Basnet dwara create gareko Nepali sports media brand ra YouTube channel (@Khelkokura) ho. Yo ek Nepali sports fan le harek sachcha Nepali sports fan ko lagi banayeko ho.',
        'Channel ma mukhya roopma cricket coverage hunchha — taja samachar, match chhalphal, bichar, vishleshan, podcast ra live watchalong — ra Nepal bharka anya mahatwapurna sports katha haru pani sametinchhan. Yo website streams, videos, channels, sponsorship ra support jankari ko official digital home ho.',
      ],
    },
    links: [L.youtube, L.streamsPage],
    suggestions: ['Who is Sagar Basnet?', 'What can I watch on the channel?', 'Cricket coverage', 'Website features'],
  },

  /* ------------------------------------------------------------------ */
  /* NAME MEANING                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'name-meaning',
    category: 'brand',
    priority: 2,
    question: {
      en: 'What does “Khel Ko Kura” mean?',
      ne: '“खेलको कुरा” को अर्थ के हो?',
      roman: '“Khel Ko Kura” ko arth ke ho?',
    },
    keywords: ['meaning of khel ko kura', 'what does khel ko kura mean', 'name meaning', 'why the name khel ko kura', 'khel ko kura meaning', 'meaning'],
    keywordsRoman: ['khel ko kura ko arth', 'naam ko arth', 'khel ko kura matlab', 'khel ko kura kina'],
    keywordsNe: ['अर्थ', 'नामको अर्थ', 'खेलको कुरा अर्थ'],
    answer: {
      en: [
        'In Nepali, “khel” means sport or game, and “kura” means talk, words or discussion. So “Khel Ko Kura” roughly means “sports talk” or “the talk of the game” — a place where fans discuss the sports they love.',
      ],
      ne: [
        'नेपालीमा “खेल” भनेको खेलकुद/खेल हो, र “कुरा” भनेको कुराकानी वा छलफल। त्यसैले “खेलको कुरा” भन्नाले लगभग “खेलकुदको कुराकानी” वा “खेलको चर्चा” बुझिन्छ — खेलप्रेमीहरूले आफ्नो मनपर्ने खेलबारे छलफल गर्ने ठाउँ।',
      ],
      roman: [
        'Nepali ma “khel” bhane ko sport/game ho, ra “kura” bhane ko kura-kani wa chhalphal. Tesaile “Khel Ko Kura” ko arth lagbhag “sports talk” wa “khel ko charcha” hunchha — jaha fans haru afno manparne sports bare chhalphal garchhan.',
      ],
    },
    suggestions: ['What is Khel Ko Kura?', 'Who is Sagar Basnet?'],
  },

  /* ------------------------------------------------------------------ */
  /* SAGAR BASNET                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'who-is-sagar-basnet',
    category: 'creator',
    priority: 3,
    question: {
      en: 'Who is Sagar Basnet?',
      ne: 'सागर बस्नेत को हुन्?',
      roman: 'Sagar Basnet ko hun?',
    },
    keywords: ['sagar basnet', 'sagar', 'founder', 'creator', 'who made this', 'who runs the channel', 'owner', 'host', 'about sagar', 'kaji ji', 'kaji'],
    keywordsRoman: ['sagar basnet ko hun', 'sagar ko hun', 'channel ko founder', 'creator ko hun', 'kaji ji ko hun', 'kaji'],
    keywordsNe: ['सागर बस्नेत', 'सागर', 'संस्थापक', 'क्रिएटर', 'सञ्चालक'],
    patterns: ['\\bsagar\\b', '\\bkaji\\s*ji\\b'],
    answer: {
      en: [
        'Sagar Basnet is the founder and creator of Khel Ko Kura. He is a Nepali sports fan and content creator dedicated to covering Nepali sports with honesty, energy and a genuine love for the game.',
        'His philosophy is simple: “Created by a Nepali sports fan, for every true Nepali sports fan.” He also runs the verified channels Kaji & Kura (discussions and reactions) and Kaji Ji (personal vlogs, behind-the-scenes and stadium experiences).',
        'The Assistant is an automated helper — it is not Sagar himself, so it cannot reply as him or share personal messages on his behalf.',
      ],
      ne: [
        'सागर बस्नेत खेलको कुराका संस्थापक र क्रिएटर हुन्। उनी एक नेपाली खेलप्रेमी र कन्टेन्ट क्रिएटर हुन्, जो इमानदारी, ऊर्जा र खेलप्रतिको सच्चा प्रेमका साथ नेपाली खेलकुद कभर गर्न समर्पित छन्।',
        'उनको सोच सरल छ: “एक नेपाली खेलप्रेमीले हरेक सच्चा नेपाली खेलप्रेमीका लागि बनाएको।” उनले प्रमाणित च्यानलहरू काजी एन्ड कुरा (छलफल/प्रतिक्रिया) र काजी जी (व्यक्तिगत भ्लग, बिहाइन्ड-द-सिन र रङ्गशाला अनुभव) पनि चलाउँछन्।',
        'यो सहायक एक स्वचालित बट हो — यो सागर स्वयं होइन, त्यसैले यसले उनको तर्फबाट व्यक्तिगत सन्देश दिन सक्दैन।',
      ],
      roman: [
        'Sagar Basnet Khel Ko Kura ka founder ra creator hun. Uh ek Nepali sports fan ra content creator hun, jo imandari, urja ra khel prati sachcha prem ka sath Nepali sports cover garna samarpit hun.',
        'Unharuko soch saral chha: “Ek Nepali sports fan le harek sachcha Nepali sports fan ko lagi banayeko.” Uhale verified channels Kaji & Kura (chhalphal/pratikriya) ra Kaji Ji (personal vlog, behind-the-scenes ra stadium anubhav) pani chalaunuhunchha.',
        'Yo Assistant ek automated bot ho — yo Sagar svayam haina, tesaile yo uhko tarfa bata personal message din sakdaina.',
      ],
    },
    links: [L.channelsPage, L.youtube],
    suggestions: ['What is Khel Ko Kura?', 'What other channels are there?', 'How do I contact Sagar?'],
  },

  /* ------------------------------------------------------------------ */
  /* CHANNEL INFO / SUBSCRIBE                                           */
  /* ------------------------------------------------------------------ */
  {
    id: 'youtube-channel',
    category: 'channel',
    priority: 3,
    question: {
      en: 'What is the YouTube channel link?',
      ne: 'युट्युब च्यानलको लिङ्क के हो?',
      roman: 'YouTube channel ko link ke ho?',
    },
    keywords: ['youtube', 'channel link', 'channel url', 'subscribe', 'subscriber', 'handle', '@khelkokura', 'youtube channel', 'official channel', 'channel id'],
    keywordsRoman: ['youtube channel', 'channel ko link', 'subscribe', 'khelkokura', 'youtube ma'],
    keywordsNe: ['युट्युब', 'च्यानल', 'सब्सक्राइब', 'लिङ्क'],
    answer: {
      en: [
        'The official YouTube channel is **Khel Ko Kura** — handle **@Khelkokura**.\n• Channel: https://www.youtube.com/@Khelkokura\n• Subscribe: https://www.youtube.com/@Khelkokura?sub_confirmation=1',
        'Turn on the notification bell on YouTube to know when a new stream or video goes live.',
      ],
      ne: [
        'आधिकारिक युट्युब च्यानल **खेलको कुरा** हो — ह्यान्डल **@Khelkokura**।\n• च्यानल: https://www.youtube.com/@Khelkokura\n• सब्सक्राइब: https://www.youtube.com/@Khelkokura?sub_confirmation=1',
        'नयाँ स्ट्रिम वा भिडियो आउँदा जानकारी पाउन युट्युबमा नोटिफिकेसन बेल खोल्नुहोस्।',
      ],
      roman: [
        'Official YouTube channel **Khel Ko Kura** ho — handle **@Khelkokura**.\n• Channel: https://www.youtube.com/@Khelkokura\n• Subscribe: https://www.youtube.com/@Khelkokura?sub_confirmation=1',
        'Naya stream wa video auda jankari pauna YouTube ma notification bell kholnuhos.',
      ],
    },
    links: [L.youtube, L.subscribe],
    suggestions: ['What are the subscriber milestones?', 'What can I watch on the channel?', 'What other channels are there?'],
  },

  /* ------------------------------------------------------------------ */
  /* MILESTONES                                                         */
  /* ------------------------------------------------------------------ */
  {
    id: 'milestones',
    category: 'channel',
    priority: 2,
    question: {
      en: 'How many subscribers does Khel Ko Kura have?',
      ne: 'खेलको कुराका कति सब्सक्राइबर छन्?',
      roman: 'Khel Ko Kura ka kati subscriber chan?',
    },
    keywords: ['subscribers', 'subscriber count', 'how many subscribers', 'milestone', 'milestones', '25k', '50k', '100k', 'growth', 'sub count'],
    keywordsRoman: ['kati subscriber', 'subscriber sankhya', 'milestone', '25k 50k 100k', 'kati pugyo'],
    keywordsNe: ['सब्सक्राइबर', 'माइलस्टोन', '२५', '५०', '१००'],
    answer: {
      en: [
        'Verified milestones listed on this website:\n• 25,000 subscribers — May 24, 2024\n• 50,000 subscribers — September 28, 2025\n• 100,000 — the next chapter (not reached yet)',
        'For the live, up-to-date subscriber count, check the official YouTube channel, because it changes every day.',
      ],
      ne: [
        'यस वेबसाइटमा उल्लेख प्रमाणित माइलस्टोनहरू:\n• २५,००० सब्सक्राइबर — मे २४, २०२४\n• ५०,००० सब्सक्राइबर — सेप्टेम्बर २८, २०२५\n• १००,००० — आगामी लक्ष्य (अहिलेसम्म पुगेको छैन)',
        'ताजा सब्सक्राइबर संख्याका लागि आधिकारिक युट्युब च्यानल हेर्नुहोस्, किनकि यो दिनहुँ परिवर्तन हुन्छ।',
      ],
      roman: [
        'Yo website ma ullekh verified milestones:\n• 25,000 subscribers — May 24, 2024\n• 50,000 subscribers — September 28, 2025\n• 100,000 — aagami lakshya (ahile samma pugeko chhaina)',
        'Taja subscriber count ko lagi official YouTube channel hernuhos, kina ki yo din-dinai badalchha.',
      ],
    },
    links: [L.youtube],
    suggestions: ['What is the YouTube channel link?', 'Who is Sagar Basnet?'],
  },

  /* ------------------------------------------------------------------ */
  /* CHANNEL PURPOSE                                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'channel-purpose',
    category: 'brand',
    priority: 2,
    question: {
      en: 'What is the purpose of the channel?',
      ne: 'च्यानलको उद्देश्य के हो?',
      roman: 'Channel ko uddeshya ke ho?',
    },
    keywords: ['purpose', 'mission', 'vision', 'goal', 'why was the channel created', 'why do you make videos', 'objective', 'aim'],
    keywordsRoman: ['uddeshya', 'mission', 'lakshya', 'kina banayo channel', 'kin banaunuhunchha video'],
    keywordsNe: ['उद्देश्य', 'मिसन', 'लक्ष्य', 'भिजन'],
    answer: {
      en: [
        'The purpose is to give every true Nepali sports fan an honest, relatable voice and a shared home for Nepali sports conversation — from every boundary to every big moment.',
        'The channel aims to grow into a trusted, professional sports media brand while staying close to the passion of everyday fans. More than videos, it is a community where fans celebrate victories, debate moments and belong.',
      ],
      ne: [
        'यसको उद्देश्य हरेक सच्चा नेपाली खेलप्रेमीलाई इमानदार र आफ्नोपन लाग्ने आवाज दिनु र नेपाली खेलकुद छलफलका लागि साझा थलो बनाउनु हो — हरेक बाउन्डरीदेखि हरेक ठूला क्षणसम्म।',
        'दैनिक खेलप्रेमीको जोशसँग जोडिँदै विश्वसनीय र व्यावसायिक खेलकुद मिडिया ब्रान्ड बन्ने लक्ष्य छ। भिडियोभन्दा बढी, यो जित उत्सव मनाउने, क्षणहरूमा बहस गर्ने र आफ्नोपन महसुस गर्ने समुदाय हो।',
      ],
      roman: [
        'Yesko uddeshya harek sachcha Nepali sports fan lai imandari ra afnopan lagne aawaj dinu ra Nepali sports chhalphal ko lagi sajha thalo banaunu ho — harek boundary dekhi harek thula kshan samma.',
        'Dainik sports fan ko josh sanga jodidai bishwasniya ra professional sports media brand banne lakshya chha. Video bhanda badhi, yo jit utsav manune, kshan haruma bahas garne ra afnopan mahasus garne community ho.',
      ],
    },
    suggestions: ['What is Khel Ko Kura?', 'What can I watch on the channel?'],
  },

  /* ------------------------------------------------------------------ */
  /* CONTENT / POPULAR STREAMS                                          */
  /* ------------------------------------------------------------------ */
  {
    id: 'popular-streams',
    category: 'content',
    priority: 3,
    question: {
      en: 'What are the popular streams and videos?',
      ne: 'लोकप्रिय स्ट्रिम र भिडियोहरू के छन्?',
      roman: 'Popular streams ra videos ke chan?',
    },
    keywords: ['popular streams', 'popular videos', 'top videos', 'most viewed', 'best videos', 'famous streams', 'watch videos', 'latest videos', 'recent videos', 'content', 'what can i watch', 'what videos', 'streams', 'how to watch', 'podcast', 'podcasts', 'watchalong'],
    keywordsRoman: ['popular stream', 'popular video', 'top video', 'latest video', 'k herna sakchu', 'video haru', 'stream haru', 'ramro video'],
    keywordsNe: ['लोकप्रिय', 'स्ट्रिम', 'भिडियो', 'हेर्न', 'नयाँ भिडियो'],
    answer: {
      en: [
        'The Popular Streams section on the website shows the channel’s top videos ranked by real view count (up to 8), plus the latest uploads, when the YouTube data connection is active. If that connection is unavailable, the site shows the official uploads playlist instead.',
        'Because titles and view counts change, the most accurate list is always on the Streams page or the YouTube channel. You will find cricket discussions, match-day watchalongs, analysis and more.',
      ],
      ne: [
        'वेबसाइटको “पपुलर स्ट्रिम्स” खण्डमा युट्युब डेटा जडान सक्रिय हुँदा वास्तविक भ्यू संख्याका आधारमा च्यानलका शीर्ष भिडियो (अधिकतम ८) र ताजा अपलोड देखाइन्छ। जडान उपलब्ध नभएमा साइटले आधिकारिक अपलोड प्लेलिस्ट देखाउँछ।',
        'शीर्षक र भ्यू संख्या परिवर्तन हुने भएकाले सबैभन्दा सही सूची स्ट्रिम्स पृष्ठ वा युट्युब च्यानलमा हुन्छ। त्यहाँ क्रिकेट छलफल, म्याच-डे वाचअलङ, विश्लेषण र थप सामग्री पाउनुहुनेछ।',
      ],
      roman: [
        'Website ko “Popular Streams” section ma YouTube data connection active huda real view count ko aadhar ma channel ka top videos (maximum 8) ra taja uploads dekhainchhan. Connection uplabdh nabhaye site le official uploads playlist dekhauchha.',
        'Title ra view count badalirane bhayele sabai bhanda sahi suchi Streams page wa YouTube channel ma hunchha. Taha cricket chhalphal, match-day watchalong, vishleshan ra anya content paunuhunchha.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Is there a live stream right now?', 'Cricket coverage', 'Why are videos not loading?'],
  },

  /* ------------------------------------------------------------------ */
  /* LIVE NOW / SCORES BOUNDARY                                         */
  /* ------------------------------------------------------------------ */
  {
    id: 'live-now',
    category: 'live',
    priority: 3,
    question: {
      en: 'Is there a live stream or live match right now?',
      ne: 'अहिले लाइभ स्ट्रिम वा लाइभ खेल छ?',
      roman: 'Ahile live stream wa live match chha?',
    },
    keywords: ['live now', 'live stream', 'livestream', 'live match', 'streaming now', 'currently live', 'is live', 'on air', 'watch live', 'today match', 'match today', 'score', 'live score', 'scores', 'result', 'results', 'schedule', 'fixture', 'fixtures', 'today game', 'playing xi', 'stats', 'statistics', 'points table', 'next match', 'match time', 'match date', 'when is the match', 'when is next match', 'aaj ko match', 'aaj match', 'khel kahile', 'khel kati baje'],
    keywordsRoman: ['live chha', 'live stream', 'aaj match', 'aaj ko khel', 'score', 'live score', 'result', 'schedule', 'khel kahile', 'aile khel', 'points table', 'stats'],
    keywordsNe: ['लाइभ', 'अहिले', 'खेल', 'स्कोर', 'नतिजा', 'तालिका', 'फिक्सचर'],
    patterns: ['\\b(live|score|result|schedule|fixture|stats?)\\b'],
    answer: {
      en: [
        'I cannot confirm live streams, live scores, schedules, line-ups, statistics or results in real time, and I do not want to guess.',
        'The website automatically shows an official live player when a stream is detected, and the Streams page lists the latest videos. For the current live status, scores and fixtures, please check:\n• Streams page: /streams\n• YouTube live tab: https://www.youtube.com/@Khelkokura/streams',
      ],
      ne: [
        'म वास्तविक समयमा लाइभ स्ट्रिम, लाइभ स्कोर, तालिका, प्लेइङ इलेभेन, तथ्याङ्क वा नतिजा पुष्टि गर्न सक्दिन, र अनुमान गर्न चाहन्नँ।',
        'स्ट्रिम पत्ता लागेमा वेबसाइटले आफैँ आधिकारिक लाइभ प्लेयर देखाउँछ, र स्ट्रिम्स पृष्ठमा ताजा भिडियो हुन्छन्। अहिलेको लाइभ स्थिति, स्कोर र फिक्सचरका लागि कृपया हेर्नुहोस्:\n• स्ट्रिम्स पृष्ठ: /streams\n• युट्युब लाइभ ट्याब: https://www.youtube.com/@Khelkokura/streams',
      ],
      roman: [
        'Ma real-time ma live stream, live score, schedule, playing XI, statistics wa result confirm garna sakdina, ra anuman garn chahanna.',
        'Stream pata lageko khanda website le afai official live player dekhauchha, ra Streams page ma taja videos hunchhan. Ahile ko live status, score ra fixtures ko lagi kripaya hernuhos:\n• Streams page: /streams\n• YouTube live tab: https://www.youtube.com/@Khelkokura/streams',
      ],
    },
    links: [L.streamsPage, L.live],
    suggestions: ['What are the popular streams and videos?', 'Cricket coverage', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* CRICKET                                                            */
  /* ------------------------------------------------------------------ */
  {
    id: 'cricket-coverage',
    category: 'sports',
    priority: 3,
    question: {
      en: 'What cricket coverage do you provide?',
      ne: 'तपाईंहरू कस्तो क्रिकेट कभरेज दिनुहुन्छ?',
      roman: 'Tapaai haru kasto cricket coverage dinuhunchha?',
    },
    keywords: ['cricket', 'cricket coverage', 'nepal cricket', 'can', 'cpl', 'npl', 'world cup', 't20', 'odi', 'test cricket', 'test match', 'match analysis', 'watchalong', 'watch along', 'commentary', 'nepal team', 'cricketer', 'boundary', 'wicket'],
    keywordsRoman: ['cricket', 'cricket coverage', 'nepali cricket', 'nepal cricket team', 'match analysis', 'watchalong', 'wicket', 'boundary', 'npl', 'cpl'],
    keywordsNe: ['क्रिकेट', 'क्रिकेट कभरेज', 'नेपाल क्रिकेट', 'विकेट', 'बाउन्डरी'],
    answer: {
      en: [
        'Cricket is the main focus of Khel Ko Kura. Coverage includes cricket news, previews, match discussions, honest opinions, analysis, podcasts and live watchalongs — especially around Nepali cricket and the tournaments fans care about.',
        'I cannot provide live ball-by-ball scores or confirm today’s playing XI; for that, use the Streams page and the official YouTube channel, where match-day content is published.',
      ],
      ne: [
        'क्रिकेट खेलको कुराको मुख्य केन्द्र हो। कभरेजमा क्रिकेट समाचार, प्रिभ्यु, खेल छलफल, इमानदार विचार, विश्लेषण, पोडकास्ट र प्रत्यक्ष वाचअलङ समावेश हुन्छ — विशेष गरी नेपाली क्रिकेट र प्रशंसकले चासो दिने प्रतियोगिताहरूमा।',
        'म प्रत्यक्ष बल-दर-बल स्कोर वा आजको प्लेइङ इलेभेन पुष्टि गर्न सक्दिन; त्यसका लागि स्ट्रिम्स पृष्ठ र आधिकारिक युट्युब च्यानल प्रयोग गर्नुहोस्, जहाँ म्याच-डे सामग्री प्रकाशित हुन्छ।',
      ],
      roman: [
        'Cricket Khel Ko Kura ko mukhya kendra ho. Coverage ma cricket samachar, preview, match chhalphal, imandari bichar, vishleshan, podcast ra live watchalong samawesh hunchha — vishesh gari Nepali cricket ra fans le chaso dine tournaments ma.',
        'Ma live ball-by-ball score wa aaj ko playing XI confirm garna sakdina; tyaska lagi Streams page ra official YouTube channel use garnuhos, jaha match-day content publish hunchha.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Is there a live stream right now?', 'Football coverage', 'Other Nepali sports'],
  },

  /* ------------------------------------------------------------------ */
  /* FOOTBALL                                                           */
  /* ------------------------------------------------------------------ */
  {
    id: 'football-coverage',
    category: 'sports',
    priority: 2,
    question: {
      en: 'Do you cover football?',
      ne: 'के तपाईंहरू फुटबल कभर गर्नुहुन्छ?',
      roman: 'Ke tapaai haru football cover garnuhunchha?',
    },
    keywords: ['football', 'soccer', 'football coverage', 'nepali football', 'anfa', 'league', 'goal', 'match football'],
    keywordsRoman: ['football', 'soccer', 'football coverage', 'nepali football', 'goal', 'league'],
    keywordsNe: ['फुटबल', 'फुटबल कभरेज', 'गोल', 'लिग'],
    answer: {
      en: [
        'Cricket leads the channel, but Khel Ko Kura follows the wider Nepali sports story — including major football moments and tournaments when they matter to Nepali fans.',
        'Coverage depth can vary by event, and I cannot promise specific football schedules, scores or player news. The latest football-related discussions, if any, are posted on the YouTube channel and Streams page.',
      ],
      ne: [
        'च्यानलको मुख्य फोकस क्रिकेट हो, तर खेलको कुराले नेपाली खेलकुदका फराकिला कथाहरू पछ्याउँछ — नेपाली प्रशंसकका लागि महत्त्वपूर्ण फुटबल क्षण र प्रतियोगिताहरू समेत।',
        'कभरेजको गहिराइ घटनाअनुसार फरक हुन सक्छ, र म फुटबल तालिका, स्कोर वा खेलाडी समाचारको वाचा गर्न सक्दिन। ताजा फुटबल छलफलहरू, यदि छन् भने, युट्युब च्यानल र स्ट्रिम्स पृष्ठमा राखिन्छन्।',
      ],
      roman: [
        'Channel ko mukhya focus cricket ho, tara Khel Ko Kura le Nepali sports ka farakila katha pachhyau chha — Nepali fans ko lagi mahatwapurna football kshan ra tournaments samet.',
        'Coverage ko gahirai ghatana anusar farak hun sakchha, ra ma football schedule, score wa player news ko wada garna sakdina. Taja football chhalphal, yadi chhan bhane, YouTube channel ra Streams page ma rakhinchhan.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Cricket coverage', 'Other Nepali sports', 'What can I watch on the channel?'],
  },

  /* ------------------------------------------------------------------ */
  /* OTHER SPORTS                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'other-sports',
    category: 'sports',
    priority: 2,
    question: {
      en: 'Which other Nepali sports do you cover?',
      ne: 'अन्य कुन नेपाली खेल कभर गर्नुहुन्छ?',
      roman: 'Anya kun Nepali sports cover garnuhunchha?',
    },
    keywords: ['other sports', 'nepali sports', 'sports coverage', 'volleyball', 'kabaddi', 'athletics', 'badminton', 'boxing', 'mma', 'esports', 'sports news', 'all sports'],
    keywordsRoman: ['anya sports', 'nepali khalkud', 'volleyball', 'kabaddi', 'athletics', 'badminton', 'boxing', 'sports samachar'],
    keywordsNe: ['अन्य खेल', 'नेपाली खेलकुद', 'भलिबल', 'कबड्डी', 'एथलेटिक्स'],
    answer: {
      en: [
        'Beyond cricket, Khel Ko Kura follows the sports stories that matter across Nepal and celebrates Nepali athletes and big sporting moments. The mix can include football and other popular Nepali sports depending on the news cycle.',
        'For the exact sports currently being discussed, the YouTube channel and Streams page are the best source. If there is a Nepali sport you love, you can suggest it through WhatsApp or email.',
      ],
      ne: [
        'क्रिकेटबाहेक, खेलको कुराले नेपालभरका महत्त्वपूर्ण खेलकुद कथाहरू पछ्याउँछ र नेपाली खेलाडी तथा ठूला खेलकुद क्षणहरू मनाउँछ। समाचार चक्रअनुसार यसमा फुटबल र अन्य लोकप्रिय नेपाली खेल समावेश हुन सक्छन्।',
        'अहिले कुन खेल छलफलमा छन् भन्ने सही जानकारीका लागि युट्युब च्यानल र स्ट्रिम्स पृष्ठ उत्तम स्रोत हो। तपाईंलाई मनपर्ने नेपाली खेलका लागि व्हाट्सएप वा इमेलमार्फत सुझाव दिन सक्नुहुन्छ।',
      ],
      roman: [
        'Cricket bahyek, Khel Ko Kura le Nepal bharka mahatwapurna sports katha pachhyau chha ra Nepali khaladi tatha thula sports kshan manau chha. Samachar cycle anusar yesma football ra anya lokpriya Nepali sports samawesh hun sakchhan.',
        'Ahile kun sports chhalphal ma chhan bhane sahi jankari ko lagi YouTube channel ra Streams page uttam source ho. Tapaai manparne Nepali sport ko lagi WhatsApp wa email bata sujhav din saknuhunchha.',
      ],
    },
    links: [L.streamsPage, L.whatsapp],
    suggestions: ['Cricket coverage', 'Football coverage', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* OTHER CHANNELS                                                     */
  /* ------------------------------------------------------------------ */
  {
    id: 'other-channels',
    category: 'channel',
    priority: 2,
    question: {
      en: 'What other channels does Sagar Basnet have?',
      ne: 'सागर बस्नेतका अरू कुन च्यानल छन्?',
      roman: 'Sagar Basnet ka aru kun channel chan?',
    },
    keywords: ['other channels', 'channels', 'kaji and kura', 'kaji & kura', 'kaji ji channel', 'network', 'all channels', 'second channel', 'vlog channel'],
    keywordsRoman: ['anya channel', 'kaji and kura', 'kaji ji', 'channel haru', 'vlog'],
    keywordsNe: ['अन्य च्यानल', 'काजी', 'च्यानलहरू'],
    answer: {
      en: [
        'Three verified channels are listed on this website:\n• Khel Ko Kura (@Khelkokura) — the flagship: Nepali sports news, analysis, podcasts and live watchalongs.\n• Kaji & Kura (@KajiandKura) — discussions, tournament reactions and conversations with fans.\n• Kaji Ji (@Kaji_Ji) — personal vlogs, behind-the-scenes and stadium experiences.',
        'Other channel names sometimes seen online are not listed as official until confirmed, so please rely on the Channels page.',
      ],
      ne: [
        'यस वेबसाइटमा तीन प्रमाणित च्यानल सूचीबद्ध छन्:\n• खेलको कुरा (@Khelkokura) — मुख्य च्यानल: नेपाली खेल समाचार, विश्लेषण, पोडकास्ट र लाइभ वाचअलङ।\n• काजी एन्ड कुरा (@KajiandKura) — छलफल, प्रतियोगिता प्रतिक्रिया र प्रशंसकसँगको कुराकानी।\n• काजी जी (@Kaji_Ji) — व्यक्तिगत भ्लग, बिहाइन्ड-द-सिन र रङ्गशाला अनुभव।',
        'अनलाइन देखिने अन्य नामहरू पुष्टि नभएसम्म आधिकारिक मानिने छैनन्, त्यसैले कृपया च्यानल पृष्ठमा भर पर्नुहोस्।',
      ],
      roman: [
        'Yo website ma tin verified channels suchibaddha chan:\n• Khel Ko Kura (@Khelkokura) — mukhya channel: Nepali sports samachar, vishleshan, podcast ra live watchalong.\n• Kaji & Kura (@KajiandKura) — chhalphal, tournament pratikriya ra fans sanga kura-kani.\n• Kaji Ji (@Kaji_Ji) — personal vlog, behind-the-scenes ra stadium anubhav.',
        'Online dekhine anya naam haru pushti nabhaye samma official manine chainan, tesaile kripaya Channels page ma bhar parnuhos.',
      ],
    },
    links: [L.channelsPage],
    suggestions: ['Who is Sagar Basnet?', 'What is the YouTube channel link?'],
  },

  /* ------------------------------------------------------------------ */
  /* WEBSITE FEATURES                                                   */
  /* ------------------------------------------------------------------ */
  {
    id: 'website-features',
    category: 'website',
    priority: 2,
    question: {
      en: 'What can I do on this website?',
      ne: 'यो वेबसाइटमा म के गर्न सक्छु?',
      roman: 'Yo website ma ma ke garna sakchu?',
    },
    keywords: ['website features', 'features', 'what can i do here', 'what is on this site', 'website options', 'functionality', 'what does the website offer'],
    keywordsRoman: ['website features', 'yo site ma ke hunchha', 'ke garna sakchu', 'website ma'],
    keywordsNe: ['वेबसाइट', 'विशेषता', 'के गर्न सकिन्छ'],
    answer: {
      en: [
        'The official Khel Ko Kura website lets you:\n• Watch popular streams, latest videos and live embeds on the Streams page\n• Browse Sagar Basnet’s verified YouTube channels\n• Read the brand story, creator journey and milestones\n• Explore sponsorship placements for brands\n• Find official contact details and the support page\n• Open every video directly on YouTube',
        'The site is free to browse and no account or payment is required to watch embedded videos.',
      ],
      ne: [
        'आधिकारिक खेलको कुरा वेबसाइटमा तपाईं:\n• स्ट्रिम्स पृष्ठमा लोकप्रिय स्ट्रिम, ताजा भिडियो र लाइभ इम्बेड हेर्न सक्नुहुन्छ\n• सागर बस्नेतका प्रमाणित युट्युब च्यानल हेर्न सक्नुहुन्छ\n• ब्रान्ड कथा, क्रिएटर यात्रा र माइलस्टोन पढ्न सक्नुहुन्छ\n• ब्रान्डका लागि प्रायोजन प्लेसमेन्ट हेर्न सक्नुहुन्छ\n• आधिकारिक सम्पर्क विवरण र सहयोग पृष्ठ पाउन सक्नुहुन्छ\n• हरेक भिडियो सिधै युट्युबमा खोल्न सक्नुहुन्छ',
        'साइट निःशुल्क छ; इम्बेड गरिएका भिडियो हेर्न खाता वा भुक्तानी आवश्यक पर्दैन।',
      ],
      roman: [
        'Official Khel Ko Kura website ma tapaai:\n• Streams page ma popular streams, taja videos ra live embed herna saknuhunchha\n• Sagar Basnet ka verified YouTube channels herna saknuhunchha\n• Brand katha, creator yatra ra milestones padhna saknuhunchha\n• Brands ko lagi sponsorship placements herna saknuhunchha\n• Official contact details ra support page pauna saknuhunchha\n• Har ek video sidhai YouTube ma kholna saknuhunchha',
        'Site free chha; embedded videos herna account wa bhuktani aawashyak pardaina.',
      ],
    },
    links: [L.streamsPage, L.channelsPage, L.supportPage],
    suggestions: ['How do I navigate the website?', 'Why are videos not loading?', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* NAVIGATION                                                         */
  /* ------------------------------------------------------------------ */
  {
    id: 'navigation',
    category: 'website',
    priority: 2,
    question: {
      en: 'How do I navigate the website?',
      ne: 'वेबसाइट कसरी नेभिगेट गर्ने?',
      roman: 'Website kasari navigate garne?',
    },
    keywords: ['navigate', 'navigation', 'menu', 'pages', 'where is', 'how do i find', 'how to find', 'sections', 'home page', 'streams page', 'channels page', 'sponsor page', 'support page', 'links'],
    keywordsRoman: ['navigate', 'menu', 'pages', 'kaha chha', 'kasari jane', 'streams page', 'channels page', 'sponsor', 'support'],
    keywordsNe: ['नेभिगेसन', 'मेनु', 'पृष्ठ', 'कहाँ', 'कसरी जाने'],
    answer: {
      en: [
        'Use the top menu (hamburger icon on mobile) to move around:\n• Home — intro, popular streams, channels, journey, sponsor and support sections\n• Streams — /streams, the full videos and live feed\n• Channels — /channels, all verified channels\n• Sponsor — /sponsor, video sponsorship options\n• Support — /support, how to support via Kamaucha Nepali',
        'On the home page, menu items scroll to sections such as Popular Streams, Channels, Our Journey, Sponsor and Support. The footer repeats the main links.',
      ],
      ne: [
        'घुम्नका लागि माथिल्लो मेनु प्रयोग गर्नुहोस् (मोबाइलमा ह्यामबर्गर आइकन):\n• गृह — परिचय, लोकप्रिय स्ट्रिम, च्यानल, यात्रा, प्रायोजन र सहयोग खण्ड\n• स्ट्रिम्स — /streams, पूरा भिडियो र लाइभ फिड\n• च्यानल — /channels, सबै प्रमाणित च्यानल\n• प्रायोजन — /sponsor, भिडियो प्रायोजन विकल्प\n• सहयोग — /support, कामाउचा नेपालीमार्फत सहयोग',
        'गृह पृष्ठमा मेनु वस्तुहरू पपुलर स्ट्रिम्स, च्यानल, अवर जर्नी, प्रायोजन र सहयोग जस्ता खण्डमा स्क्रोल हुन्छन्। फुटरमा पनि मुख्य लिङ्क छन्।',
      ],
      roman: [
        'Ghumna ko lagi mathillo menu use garnuhos (mobile ma hamburger icon):\n• Home — parichay, popular streams, channels, yatra, sponsor ra support sections\n• Streams — /streams, pura videos ra live feed\n• Channels — /channels, sabai verified channels\n• Sponsor — /sponsor, video sponsorship options\n• Support — /support, Kamaucha Nepali bata support',
        'Home page ma menu items Popular Streams, Channels, Our Journey, Sponsor ra Support jasta sections ma scroll hunchhan. Footer ma pani mukhya links chhan.',
      ],
    },
    links: [L.streamsPage, L.channelsPage, L.sponsorPage, L.supportPage],
    suggestions: ['What can I do on this website?', 'What are the popular streams and videos?'],
  },

  /* ------------------------------------------------------------------ */
  /* VIDEO TROUBLESHOOTING                                              */
  /* ------------------------------------------------------------------ */
  {
    id: 'video-troubleshooting',
    category: 'website',
    priority: 1,
    question: {
      en: 'Why are the videos or live stream not loading?',
      ne: 'भिडियो वा लाइभ स्ट्रिम किन लोड भइरहेको छैन?',
      roman: 'Videos wa live stream kina load bhairayeko chhaina?',
    },
    keywords: ['not loading', 'won’t load', 'wont load', 'not working', 'video problem', 'embed', 'player error', 'buffering', 'stuck', 'blank', 'black screen', 'cannot play', 'can’t play', 'error', 'broken video'],
    keywordsRoman: ['load bhayena', 'chaldaina', 'video chalena', 'problem', 'error', 'buffer', 'black screen', 'play hudaina'],
    keywordsNe: ['लोड', 'चलिरहेको छैन', 'समस्या', 'त्रुटि', 'भिडियो'],
    answer: {
      en: [
        'Sorry for the trouble. The videos are YouTube embeds, so most playback issues come from the connection or the embed:\n• Refresh the page and check your internet connection\n• Try again in a few moments if a live stream just started\n• Open the video directly on YouTube using the “Watch on YouTube” / title link\n• Try a different browser or turn off an aggressive ad/privacy blocker for this site\n• On mobile, make sure the YouTube app or browser is updated',
        'If the whole Streams section is empty, the site automatically falls back to the official uploads playlist. If the problem continues, message us on WhatsApp or email and tell us your device and browser.',
      ],
      ne: [
        'असुविधाका लागि माफ गर्नुहोस्। भिडियोहरू युट्युब इम्बेड हुन्, त्यसैले प्रायः प्लेब्याक समस्या इन्टरनेट वा इम्बेडबाट आउँछ:\n• पृष्ठ रिफ्रेस गर्नुहोस् र इन्टरनेट जडान जाँच्नुहोस्\n• लाइभ स्ट्रिम भर्खर सुरु भएको भए केही बेरपछि पुनः प्रयास गर्नुहोस्\n• “वाच अन युट्युब”/शीर्षक लिङ्क प्रयोग गरी भिडियो सिधै युट्युबमा खोल्नुहोस्\n• अर्को ब्राउजर प्रयोग गर्नुहोस् वा यस साइटका लागि कडा विज्ञापन/प्राइभेसी ब्लकर बन्द गर्नुहोस्\n• मोबाइलमा युट्युब एप वा ब्राउजर अपडेट राख्नुहोस्',
        'पूरै स्ट्रिम्स खण्ड खाली भएमा साइट आफैँ आधिकारिक अपलोड प्लेलिस्टमा फर्किन्छ। समस्या जारी रहे आफ्नो डिभाइस र ब्राउजर उल्लेख गरी व्हाट्सएप वा इमेल गर्नुहोस्।',
      ],
      roman: [
        'Asuvidha ko lagi maf garnuhos. Videos YouTube embeds hun, tesaile praya playback problem internet wa embed bata aunchha:\n• Page refresh garnuhos ra internet connection janch garnuhos\n• Live stream bharkhar suru bhayeko bhaye kehi ber pachhi puna prayas garnuhos\n• “Watch on YouTube”/title link use garera video sidhai YouTube ma kholnuhos\n• Arko browser prayog garnuhos wa yes site ko lagi kada ad/privacy blocker band garnuhos\n• Mobile ma YouTube app wa browser update rakhnuhos',
        'Purai Streams section khali bhaye site afai official uploads playlist ma farkinchha. Samasya jari rahe afno device ra browser ullekh garera WhatsApp wa email garnuhos.',
      ],
    },
    links: [L.streamsPage, L.whatsapp, L.email],
    suggestions: ['Is there a live stream right now?', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* SPONSORSHIP                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'sponsorship',
    category: 'business',
    priority: 3,
    question: {
      en: 'How can I sponsor Khel Ko Kura?',
      ne: 'खेलको कुरालाई कसरी प्रायोजन गर्न सक्छु?',
      roman: 'Khel Ko Kura lai kasari sponsor garna sakchu?',
    },
    keywords: ['sponsor', 'sponsorship', 'sponsorships', 'sponsor us', 'sponsor khel ko kura', 'brand deal', 'promote my brand', 'promotion', 'marketing', 'advertise', 'advertising', 'advertisement', 'ads', 'ad', 'commercial', 'campaign', 'pricing', 'price', 'cost', 'rates', 'rate card', 'package', 'packages', 'deal', 'budget'],
    keywordsRoman: ['sponsor', 'sponsorship', 'advertise', 'advertising', 'brand promote', 'marketing', 'price', 'package', 'rate', 'praayojan', 'vigyapan'],
    keywordsNe: ['प्रायोजन', 'विज्ञापन', 'स्पोन्सर', 'ब्रान्ड', 'मार्केटिङ', 'मूल्य', 'प्याकेज'],
    answer: {
      en: [
        'Thank you for your interest. Khel Ko Kura offers two verified in-video sponsorship placements:\n• Option 1 — Opening Video Sponsorship: brand visibility near the start of a video, with an opening-segment mention and logo/slate.\n• Option 2 — Mid-Video Sponsorship: integrated brand mention during the main discussion/analysis segment.',
        'These are placements inside Khel Ko Kura videos — not automated website ads. The website does not publish fixed prices, packages or reach guarantees, because each collaboration is discussed directly.',
        'For current options and a proposal, contact the team by email or WhatsApp with your brand, product and campaign idea.',
      ],
      ne: [
        'तपाईंको चासोका लागि धन्यवाद। खेलको कुराले दुई प्रमाणित इन-भिडियो प्रायोजन प्लेसमेन्ट दिन्छ:\n• विकल्प १ — ओपनिङ भिडियो प्रायोजन: भिडियोको सुरुतिर ब्रान्ड देखिने, ओपनिङ खण्डमा नाम र लोगो/स्लेट।\n• विकल्प २ — मिड-भिडियो प्रायोजन: मुख्य छलफल/विश्लेषण खण्डमा एकीकृत ब्रान्ड उल्लेख।',
        'यी खेलको कुरा भिडियोभित्रका प्लेसमेन्ट हुन् — स्वचालित वेबसाइट विज्ञापन होइनन्। वेबसाइटमा निश्चित मूल्य, प्याकेज वा पहुँच ग्यारेन्टी प्रकाशित छैन, किनकि प्रत्येक सहकार्य सिधै छलफल गरिन्छ।',
        'अहिलेका विकल्प र प्रस्तावका लागि आफ्नो ब्रान्ड, उत्पादन र अभियान विचारसहित इमेल वा व्हाट्सएपमा सम्पर्क गर्नुहोस्।',
      ],
      roman: [
        'Tapaai ko chaso ko lagi dhanyabad. Khel Ko Kura le dui verified in-video sponsorship placements dinchha:\n• Option 1 — Opening Video Sponsorship: video ko suru tira brand dekhine, opening segment ma naam ra logo/slate.\n• Option 2 — Mid-Video Sponsorship: mukhya chhalphal/vishleshan segment ma integrated brand mention.',
        'Yi Khel Ko Kura video bhitra ka placements hun — automated website ads hoinan. Website ma fixed price, package wa reach guarantee published chhaina, kina ki har ek sahakarya sidhai chhalphal garincha.',
        'Ahile ka options ra proposal ko lagi afno brand, product ra campaign idea sahit email wa WhatsApp ma samparka garnuhos.',
      ],
    },
    links: [L.sponsorPage, L.email, L.whatsapp],
    suggestions: ['Can I advertise on the website?', 'Business partnerships', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* ADVERTISING (WEBSITE ADS)                                          */
  /* ------------------------------------------------------------------ */
  {
    id: 'website-advertising',
    category: 'business',
    priority: 2,
    question: {
      en: 'Can I advertise on the website?',
      ne: 'के म वेबसाइटमा विज्ञापन गर्न सक्छु?',
      roman: 'Ke ma website ma advertising garna sakchu?',
    },
    keywords: ['website ads', 'website advertising', 'banner ad', 'display ads', 'google ads', 'ad space', 'advert on site', 'advertise on website', 'web ads', 'ad slot'],
    keywordsRoman: ['website ma advertising', 'banner', 'ad space', 'website ads', 'vigyapan website'],
    keywordsNe: ['वेबसाइट विज्ञापन', 'ब्यानर', 'विज्ञापन स्थान'],
    answer: {
      en: [
        'The sponsorships shown on this website are integrations inside Khel Ko Kura videos (opening or mid-video), not automated banner/display ad slots on the website itself.',
        'If you are interested in brand collaborations, video sponsorships or campaigns connected to the channel, please email or WhatsApp the team with your idea. There are no published website ad rates or packages.',
      ],
      ne: [
        'यस वेबसाइटमा देखाइएका प्रायोजनहरू खेलको कुरा भिडियोभित्रका एकीकरण हुन् (ओपनिङ वा मिड-भिडियो), वेबसाइटमा स्वचालित ब्यानर/डिस्प्ले विज्ञापन स्लट होइनन्।',
        'यदि तपाईं ब्रान्ड सहकार्य, भिडियो प्रायोजन वा च्यानलसँग जोडिएका अभियानमा रुचि राख्नुहुन्छ भने कृपया आफ्नो विचारसहित टोलीलाई इमेल वा व्हाट्सएप गर्नुहोस्। वेबसाइट विज्ञापनका दर वा प्याकेज प्रकाशित छैनन्।',
      ],
      roman: [
        'Yo website ma dekhayeka sponsorships Khel Ko Kura video bhitra ka integrations hun (opening wa mid-video), website ma automated banner/display ad slots hoinan.',
        'Yadi tapaai brand sahakarya, video sponsorship wa channel sanga jodiyeka campaign ma ruchi rakhhnuhunchha bhane kripaya afno idea sahit team lai email wa WhatsApp garnuhos. Website ad ko rates wa packages published chainan.',
      ],
    },
    links: [L.sponsorPage, L.email, L.whatsapp],
    suggestions: ['How can I sponsor Khel Ko Kura?', 'Business partnerships'],
  },

  /* ------------------------------------------------------------------ */
  /* PARTNERSHIPS / COLLABORATIONS                                      */
  /* ------------------------------------------------------------------ */
  {
    id: 'partnerships',
    category: 'business',
    priority: 2,
    question: {
      en: 'How do business partnerships and collaborations work?',
      ne: 'व्यावसायिक साझेदारी र सहकार्य कसरी हुन्छ?',
      roman: 'Business partnership ra collaboration kasari hunchha?',
    },
    keywords: ['partnership', 'partnerships', 'collaboration', 'collaborate', 'business inquiry', 'business enquiries', 'business enquiry', 'media partnership', 'brand collaboration', 'work with you', 'work together', 'partner with', 'sponsorship inquiry'],
    keywordsRoman: ['partnership', 'collaboration', 'business', 'sahakarya', 'sajhedari', 'milera kam', 'business inquiry'],
    keywordsNe: ['साझेदारी', 'सहकार्य', 'व्यावसायिक', 'मिडिया पार्टनर'],
    answer: {
      en: [
        'Khel Ko Kura is open to media partnerships, brand campaigns, sports-event collaborations, creator/athlete collaborations and community initiatives that fit the channel.',
        'The website lists three inquiry types: business inquiries (partnerships, campaigns and commercial opportunities), sponsorships (video integrations, tournament coverage and watchalong sponsorships), and collaborations (creators, athletes, events and Nepali community projects).',
        'Please share a short description of your organisation and proposal by email or WhatsApp. Terms, timelines and deliverables are agreed directly — the chat cannot confirm deals or commitments.',
      ],
      ne: [
        'खेलको कुरा च्यानलसँग मेल खाने मिडिया साझेदारी, ब्रान्ड अभियान, खेलकुद-कार्यक्रम सहकार्य, क्रिएटर/खेलाडी सहकार्य र सामुदायिक पहलका लागि खुला छ।',
        'वेबसाइटमा तीन प्रकारका अनुरोध उल्लेख छन्: व्यावसायिक सोधपुछ (साझेदारी, अभियान र व्यावसायिक अवसर), प्रायोजन (भिडियो एकीकरण, प्रतियोगिता कभरेज र वाचअलङ प्रायोजन), र सहकार्य (क्रिएटर, खेलाडी, कार्यक्रम र नेपाली सामुदायिक परियोजना)।',
        'कृपया आफ्नो संस्था र प्रस्तावको छोटो विवरण इमेल वा व्हाट्सएपमा पठाउनुहोस्। सर्त, समयरेखा र डेलिभरेबल सिधै सहमतिमा तय हुन्छन् — च्याटले सम्झौता वा प्रतिबद्धता पुष्टि गर्न सक्दैन।',
      ],
      roman: [
        'Khel Ko Kura channel sanga mel khane media partnership, brand campaign, sports-event sahakarya, creator/athlete collaboration ra community initiative ko lagi khula chha.',
        'Website ma tin prakar ka inquiry ullekh chhan: business inquiries (sajhedari, campaign ra commercial opportunities), sponsorships (video integration, tournament coverage ra watchalong sponsorship), ra collaborations (creator, athlete, event ra Nepali community project).',
        'Kripaya afno sanstha ra proposal ko chhoto vivaran email wa WhatsApp ma pathaunuhos. Sharta, timeline ra deliverable sidhai sahamati ma tay hunchhan — chat le samjhauta wa pratibaddhata confirm garna sakdaina.',
      ],
    },
    links: [L.email, L.whatsapp, L.sponsorPage],
    suggestions: ['How can I sponsor Khel Ko Kura?', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* CONTACT                                                            */
  /* ------------------------------------------------------------------ */
  {
    id: 'contact',
    category: 'contact',
    priority: 3,
    question: {
      en: 'How do I contact Khel Ko Kura?',
      ne: 'खेलको कुरालाई कसरी सम्पर्क गर्ने?',
      roman: 'Khel Ko Kura lai kasari contact garne?',
    },
    keywords: ['contact', 'contact us', 'contact khel ko kura', 'how can i contact khel ko kura', 'how to contact khel ko kura', 'reach khel ko kura', 'email', 'e-mail', 'gmail', 'whatsapp', 'phone', 'number', 'call', 'reach', 'get in touch', 'message', 'mail', 'address', 'how to contact', 'contact details', 'contact info'],
    keywordsRoman: ['contact', 'email', 'whatsapp', 'phone number', 'call', 'message', 'samparka', 'kaha contact garne', 'number'],
    keywordsNe: ['सम्पर्क', 'इमेल', 'व्हाट्सएप', 'फोन', 'नम्बर', 'सन्देश'],
    patterns: ['\\b(contact|reach|email|e-mail|whatsapp|samparka)\\b'],
    answer: {
      en: [
        'You can reach the official Khel Ko Kura team through:\n• Email: contactkhelkokura@gmail.com\n• WhatsApp: +977 9818341175 — https://wa.me/9779818341175\n• YouTube: https://www.youtube.com/@Khelkokura',
        'For sponsorships, advertising, partnerships or collaborations, email or WhatsApp with your proposal. WhatsApp opens correctly on both mobile and desktop. This chat cannot send messages to the team for you.',
      ],
      ne: [
        'तपाईं आधिकारिक खेलको कुरा टोलीलाई यसरी सम्पर्क गर्न सक्नुहुन्छ:\n• इमेल: contactkhelkokura@gmail.com\n• व्हाट्सएप: +977 9818341175 — https://wa.me/9779818341175\n• युट्युब: https://www.youtube.com/@Khelkokura',
        'प्रायोजन, विज्ञापन, साझेदारी वा सहकार्यका लागि प्रस्तावसहित इमेल वा व्हाट्सएप गर्नुहोस्। व्हाट्सएप मोबाइल र डेस्कटप दुवैमा खुल्छ। यो च्याटले तपाईंको तर्फबाट टोलीलाई सन्देश पठाउन सक्दैन।',
      ],
      roman: [
        'Tapaai official Khel Ko Kura team lai yasari samparka garna saknuhunchha:\n• Email: contactkhelkokura@gmail.com\n• WhatsApp: +977 9818341175 — https://wa.me/9779818341175\n• YouTube: https://www.youtube.com/@Khelkokura',
        'Sponsorship, advertising, partnership wa collaboration ko lagi proposal sahit email wa WhatsApp garnuhos. WhatsApp mobile ra desktop duwai ma khulchha. Yo chat le tapaai ko tarfa bata team lai message pathauna sakdaina.',
      ],
    },
    links: [L.email, L.whatsapp, L.youtube],
    suggestions: ['How can I sponsor Khel Ko Kura?', 'Business partnerships', 'Support and donations'],
  },

  /* ------------------------------------------------------------------ */
  /* SUPPORT / DONATIONS                                                */
  /* ------------------------------------------------------------------ */
  {
    id: 'support',
    category: 'support',
    priority: 2,
    question: {
      en: 'How can I support or donate to Khel Ko Kura?',
      ne: 'खेलको कुरालाई कसरी सहयोग वा दान गर्न सक्छु?',
      roman: 'Khel Ko Kura lai kasari support wa donate garna sakchu?',
    },
    keywords: ['support', 'donate', 'donation', 'tip', 'superchat', 'super chat', 'kamaucha', 'kamaucha nepali', 'money', 'financial help', 'contribute', 'contribution', 'help channel', 'support channel', 'payment'],
    keywordsRoman: ['support', 'donate', 'dan', 'sahayog', 'tip', 'superchat', 'kamaucha', 'paisa', 'payment'],
    keywordsNe: ['सहयोग', 'दान', 'टिप', 'सुपरच्याट', 'कामाउचा'],
    answer: {
      en: [
        'Thank you for wanting to support the channel. The website links to the creator’s official Kamaucha Nepali page, where tips and live superchats are handled securely through local Nepali payment options.',
        'This website does not process payments or collect card details. You can open the Support page and continue to Kamaucha Nepali from there.',
      ],
      ne: [
        'च्यानललाई सहयोग गर्न चाहनुभएकोमा धन्यवाद। वेबसाइटले क्रिएटरको आधिकारिक कामाउचा नेपाली पृष्ठको लिङ्क दिन्छ, जहाँ स्थानीय नेपाली भुक्तानी विकल्पमार्फत टिप र लाइभ सुपरच्याट सुरक्षित रूपमा गरिन्छ।',
        'यो वेबसाइटले भुक्तानी प्रशोधन वा कार्ड विवरण लिँदैन। तपाईं सहयोग पृष्ठ खोलेर त्यहाँबाट कामाउचा नेपाली जान सक्नुहुन्छ।',
      ],
      roman: [
        'Channel lai support garn chahanu bhayeko ma dhanyabad. Website le creator ko official Kamaucha Nepali page ko link dinchha, jaha local Nepali payment options bata tip ra live superchat surakshit roopma garincha.',
        'Yo website le payment process wa card details lindaina. Tapaai Support page kholera taha bata Kamaucha Nepali jaan saknuhunchha.',
      ],
    },
    links: [L.supportPage, L.kamaucha],
    suggestions: ['How do I contact you?', 'What is Khel Ko Kura?'],
  },

  /* ------------------------------------------------------------------ */
  /* SOCIAL MEDIA                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'social-media',
    category: 'contact',
    priority: 1,
    question: {
      en: 'What are your social media accounts?',
      ne: 'तपाईंका सामाजिक सञ्जाल खाता के छन्?',
      roman: 'Tapaai ko social media accounts ke chan?',
    },
    keywords: ['social media', 'instagram', 'facebook', 'tiktok', 'twitter', 'x account', 'socials', 'follow', 'insta', 'fb page'],
    keywordsRoman: ['social media', 'instagram', 'facebook', 'tiktok', 'twitter', 'follow'],
    keywordsNe: ['सामाजिक सञ्जाल', 'इन्स्टाग्राम', 'फेसबुक', 'टिकटक'],
    answer: {
      en: [
        'The only social presence currently verified and linked on this website is the official YouTube channel: https://www.youtube.com/@Khelkokura',
        'Facebook, Instagram, TikTok or X links are not published here yet, so I cannot confirm other accounts. For anything official, use YouTube, email or WhatsApp.',
      ],
      ne: [
        'यस वेबसाइटमा अहिले प्रमाणित र लिङ्क गरिएको एकमात्र सामाजिक उपस्थिति आधिकारिक युट्युब च्यानल हो: https://www.youtube.com/@Khelkokura',
        'फेसबुक, इन्स्टाग्राम, टिकटक वा एक्सका लिङ्क अहिले प्रकाशित छैनन्, त्यसैले म अन्य खाता पुष्टि गर्न सक्दिन। आधिकारिक कुराका लागि युट्युब, इमेल वा व्हाट्सएप प्रयोग गर्नुहोस्।',
      ],
      roman: [
        'Yo website ma ahile verified ra link gareko ekmatra social presence official YouTube channel ho: https://www.youtube.com/@Khelkokura',
        'Facebook, Instagram, TikTok wa X ka links ahile publish chainan, tesaile ma anya accounts confirm garna sakdina. Official kura ko lagi YouTube, email wa WhatsApp use garnuhos.',
      ],
    },
    links: [L.youtube, L.email, L.whatsapp],
    suggestions: ['What is the YouTube channel link?', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* LANGUAGE SUPPORT                                                   */
  /* ------------------------------------------------------------------ */
  {
    id: 'languages',
    category: 'meta',
    priority: 1,
    question: {
      en: 'Which languages can you speak?',
      ne: 'तपाईं कुन भाषा बोल्न सक्नुहुन्छ?',
      roman: 'Tapaai kun bhasha bolna saknuhunchha?',
    },
    keywords: ['language', 'languages', 'nepali', 'english', 'speak nepali', 'in nepali', 'roman nepali', 'mixed', 'bhasha', 'nepali ma', 'english ma'],
    keywordsRoman: ['bhasha', 'nepali', 'english', 'nepali ma', 'roman', 'mixed language'],
    keywordsNe: ['भाषा', 'नेपाली', 'अंग्रेजी'],
    answer: {
      en: [
        'I understand English, Nepali (नेपाली) and common Nepali-English mixed (Romanized Nepali) typing. I will reply in the same language style you use.',
        'तपाईं नेपालीमा पनि लेख्न सक्नुहुन्छ — म नेपालीमै जवाफ दिनेछु।',
      ],
      ne: [
        'म अंग्रेजी, नेपाली (देवनागरी) र सामान्य नेपाली-अंग्रेजी मिश्रित (रोमन नेपाली) टाइपिङ बुझ्छु। तपाईंले प्रयोग गर्नुभएको भाषाशैलीमा नै जवाफ दिनेछु।',
        'You can also type in English or mixed Nepali-English — I will match your style.',
      ],
      roman: [
        'Ma English, Nepali (Devanagari) ra common Nepali-English mixed (Romanized Nepali) typing bujhchu. Tapaai le use garnubhayeko bhasha-shaili ma nai jawaf dinchu.',
        'Tapaai roman Nepali ma pani lekhna saknuhunchha — ma usai style ma reply dinchu.',
      ],
    },
    suggestions: ['What is Khel Ko Kura?', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* BOT IDENTITY                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'bot-identity',
    category: 'meta',
    priority: 1,
    question: {
      en: 'Are you a real person or Sagar Basnet?',
      ne: 'तपाईं वास्तविक व्यक्ति वा सागर बस्नेत हुनुहुन्छ?',
      roman: 'Tapaai real person wa Sagar Basnet hunuhunchha?',
    },
    keywords: ['are you human', 'real person', 'are you a bot', 'are you ai', 'who are you', 'your name', 'robot', 'chatbot', 'assistant', 'sagar himself', 'fake', 'automated'],
    keywordsRoman: ['tapaai ko hun', 'real person', 'bot', 'ai', 'robot', 'sagar nai', 'chatbot'],
    keywordsNe: ['तपाईं को हुनुहुन्छ', 'बट', 'एआई', 'रोबोट', 'सागर'],
    answer: {
      en: [
        'I am the Khel Ko Kura Assistant — an automated chatbot, not a human and not Sagar Basnet. I use the website’s verified information and, when needed, an AI model to answer.',
        'For personal messages, business proposals or anything official, please contact the real team through email or WhatsApp.',
      ],
      ne: [
        'म खेलको कुरा सहायक हुँ — एक स्वचालित च्याटबट, मानिस होइन र सागर बस्नेत पनि होइन। म वेबसाइटको प्रमाणित जानकारी र आवश्यक पर्दा एआई मोडेल प्रयोग गरेर जवाफ दिन्छु।',
        'व्यक्तिगत सन्देश, व्यावसायिक प्रस्ताव वा कुनै आधिकारिक कुराका लागि कृपया इमेल वा व्हाट्सएपमार्फत वास्तविक टोलीलाई सम्पर्क गर्नुहोस्।',
      ],
      roman: [
        'Ma Khel Ko Kura Assistant hu — ek automated chatbot, manche haina ra Sagar Basnet pani haina. Ma website ko verified jankari ra aawashyak parda AI model use garera jawaf dinchu.',
        'Personal message, business proposal wa kunai official kura ko lagi kripaya email wa WhatsApp bata real team lai samparka garnuhos.',
      ],
    },
    links: [L.email, L.whatsapp],
    suggestions: ['How do I contact you?', 'What can you do?'],
  },

  /* ------------------------------------------------------------------ */
  /* THANKS                                                             */
  /* ------------------------------------------------------------------ */
  {
    id: 'thanks',
    category: 'general',
    priority: 1,
    question: {
      en: 'Thank you!',
      ne: 'धन्यवाद!',
      roman: 'Dhanyabad!',
    },
    keywords: ['thank', 'thanks', 'thank you', 'dhanyabad', 'dhanyabaad', 'dhanyavad', 'appreciate', 'great', 'awesome', 'nice', 'helpful'],
    keywordsRoman: ['dhanyabad', 'dhanyabaad', 'ramro', 'thank you', 'thanks'],
    keywordsNe: ['धन्यवाद', 'धन्यबाद'],
    answer: {
      en: [
        'You’re welcome! 🙏 Keep supporting Nepali sports. If you need anything else — streams, cricket, sponsorship or contact — I’m here. Jay Khel, Jay Nepal!',
      ],
      ne: [
        'तपाईंलाई स्वागत छ! 🙏 नेपाली खेलकुदलाई यसरी नै साथ दिनुहोस्। अरू केही चाहिए — स्ट्रिम, क्रिकेट, प्रायोजन वा सम्पर्क — म यहीँ छु। जय खेल, जय नेपाल!',
      ],
      roman: [
        'Tapaai lai swagat chha! 🙏 Nepali sports lai yasari nai sath dinuhos. Aru kehi chahiye — streams, cricket, sponsorship wa contact — ma yahai chu. Jay Khel, Jay Nepal!',
      ],
    },
    suggestions: ['What is Khel Ko Kura?', 'Popular streams', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* GOODBYE                                                            */
  /* ------------------------------------------------------------------ */
  {
    id: 'goodbye',
    category: 'general',
    priority: 1,
    question: {
      en: 'Goodbye',
      ne: 'बिदा',
      roman: 'Bye',
    },
    keywords: ['bye', 'goodbye', 'see you', 'see ya', 'good night', 'good bye', 'alvida', 'bidai'],
    keywordsRoman: ['bye', 'goodbye', 'alvida', 'pheri bhetaula', 'ramro sanga'],
    keywordsNe: ['बिदा', 'अलविदा'],
    patterns: ['\\b(bye+|goodbye|alvida|bidai|see\\s+you)\\b'],
    answer: {
      en: ['Goodbye! Jay Khel, Jay Nepal. Come back anytime for the latest streams and sports updates. 🏏'],
      ne: ['बिदा! जय खेल, जय नेपाल। ताजा स्ट्रिम र खेल अपडेटका लागि जुनसुकै बेला फर्कनुहोस्। 🏏'],
      roman: ['Bye! Jay Khel, Jay Nepal. Taja streams ra sports updates ko lagi jun sukai bela farkanuhos. 🏏'],
    },
    suggestions: ['What are the popular streams and videos?', 'How do I contact you?'],
  },

  /* ------------------------------------------------------------------ */
  /* CHANNEL HISTORY / CONTENT CATEGORIES                               */
  /* ------------------------------------------------------------------ */
  {
    id: 'channel-history',
    category: 'channel',
    priority: 2,
    question: {
      en: 'When was Khel Ko Kura started?',
      ne: 'खेलको कुरा कहिले सुरु भयो?',
      roman: 'Khel Ko Kura kahile suru bhayo?',
    },
    keywords: ['when was khel ko kura started', 'when did khel ko kura start', 'channel history', 'history of khel ko kura', 'khel ko kura history', 'launch date', 'founded', 'established', 'when started', 'start date', 'origin of channel', 'how old is the channel'],
    keywordsRoman: ['kahile suru', 'khel ko kura kahile', 'channel history', 'khel ko kura history', 'suruwat', 'suruvat'],
    keywordsNe: ['कहिले सुरु', 'इतिहास', 'स्थापना', 'सुरुवात'],
    patterns: ['\\b(channel\\s+history|khel\\s*ko\\s*kura\\s+(kahile|history|suruwat)|launch\\s+date)\\b'],
    answer: {
      en: [
        'The website does not publish an exact launch date for Khel Ko Kura, so I should not guess one. What is verified is that Sagar Basnet created the channel as a Nepali sports fan for every true Nepali sports fan, and the public milestones are 25,000 subscribers on May 24, 2024 and 50,000 on September 28, 2025, with 100,000 as the next goal.',
        'For the full story, see the Our Journey section on the home page and the official YouTube channel.',
      ],
      ne: [
        'यस वेबसाइटमा खेलको कुराको सुरु भएको ठ्याक्कै मिति प्रकाशित छैन, त्यसैले म अनुमान गर्दिनँ। प्रमाणित कुरा के हो भने सागर बस्नेतले यो च्यानल एक नेपाली खेलप्रेमीका रूपमा हरेक सच्चा नेपाली खेलप्रेमीका लागि सिर्जना गरेका हुन्। सार्वजनिक माइलस्टोनहरू २५,००० सब्सक्राइबर (मे २४, २०२४) र ५०,००० सब्सक्राइबर (सेप्टेम्बर २८, २०२५) हुन्, र १००,००० अर्को लक्ष्य हो।',
        'पूरा कथा हेर्न गृह पृष्ठको “हाम्रो यात्रा” खण्ड र आधिकारिक युट्युब च्यानल हेर्नुहोस्।',
      ],
      roman: [
        'Yo website ma Khel Ko Kura suru bhayeko exact date publish chhaina, tesaile ma anuman gardina. Verified kura ke ho bhane Sagar Basnet le yo channel ek Nepali sports fan ko roop ma harek sachcha Nepali sports fan ko lagi create gareka hun. Public milestones 25,000 subscribers (May 24, 2024) ra 50,000 subscribers (September 28, 2025) hun, ra 100,000 agami lakshya ho.',
        'Pura katha herna Home page ko “Our Journey” section ra official YouTube channel hernuhos.',
      ],
    },
    links: [
      L.youtube,
      { label: 'Our Journey section', href: '/#journey', kind: 'internal' },
    ],
    suggestions: ['Who is Sagar Basnet?', 'What are the subscriber milestones?', 'What is Khel Ko Kura?'],
  },
  {
    id: 'channel-content-categories',
    category: 'content',
    priority: 2,
    question: {
      en: 'What content categories does Khel Ko Kura cover?',
      ne: 'खेलको कुराले कस्ता सामग्री समेट्छ?',
      roman: 'Khel Ko Kura le kasto content cover garchha?',
    },
    keywords: ['content categories', 'types of videos', 'what kind of videos', 'what content do you make', 'content types', 'video categories', 'what do you cover', 'shows', 'what videos do you make'],
    keywordsRoman: ['content category', 'kasto video', 'kun content', 'video haru ko prakar', 'ke cover garchha'],
    keywordsNe: ['सामग्री', 'भिडियोका प्रकार', 'कस्ता भिडियो', 'कुन कुन सामग्री'],
    patterns: ['\\b(content\\s+categories|types?\\s+of\\s+videos?|what\\s+kind\\s+of\\s+videos?)\\b'],
    answer: {
      en: [
        'Khel Ko Kura is cricket-led, with these main content categories:\n• Cricket news and updates — timely discussion of Nepali cricket and major tournaments\n• Previews and match discussions — build-up, opinions and fan conversation\n• Analysis and honest opinions — tactical and tournament talking points\n• Podcasts and long-form conversations\n• Live watchalongs around big matches\n• Wider Nepali sports stories, including major football moments when relevant',
        'Exact shows and upload schedules change, so check the Streams page and YouTube for the latest.',
      ],
      ne: [
        'खेलको कुरा मुख्यतया क्रिकेटमा केन्द्रित छ, र मुख्य सामग्री श्रेणीहरू यी हुन्:\n• क्रिकेट समाचार र अपडेट — नेपाली क्रिकेट र प्रमुख प्रतियोगिताबारे समयसापेक्ष छलफल\n• प्रिभ्यु र खेल छलफल — खेलअघिको बहस, विचार र प्रशंसक कुराकानी\n• विश्लेषण र इमानदार विचार — रणनीतिक र प्रतियोगितासम्बन्धी बहस\n• पोडकास्ट र लामो कुराकानी\n• प्रमुख खेलहरूमा प्रत्यक्ष वाचअलङ\n• नेपाली खेलकुदका अन्य महत्त्वपूर्ण कथा, सम्बन्धित भएमा प्रमुख फुटबल क्षणसहित',
        'कार्यक्रम र अपलोड समय परिवर्तन हुने भएकाले ताजा जानकारीका लागि स्ट्रिम्स पृष्ठ र युट्युब हेर्नुहोस्।',
      ],
      roman: [
        'Khel Ko Kura mukhyata cricket-led chha, ra main content categories yi hun:\n• Cricket samachar ra update — Nepali cricket ra pramukh tournament bare samaysapekshi chhalphal\n• Preview ra match chhalphal — khel aghi ko bahas, bichar ra fan kura-kani\n• Vishleshan ra imandari bichar — tactical ra tournament talking points\n• Podcast ra lamba kura-kani\n• Pramukh match haru ma live watchalong\n• Nepali sports ka anya mahatwapurna katha, sambandhit bhaye pramukh football kshan sahit',
        'Exact show ra upload schedule badalirane bhayekale taja jankari ko lagi Streams page ra YouTube hernuhos.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Cricket coverage', 'What are the popular streams and videos?', 'Football coverage'],
  },

  /* ------------------------------------------------------------------ */
  /* NEPAL CRICKET                                                      */
  /* ------------------------------------------------------------------ */
  {
    id: 'nepal-cricket-team',
    category: 'sports',
    priority: 2,
    question: {
      en: 'Tell me about the Nepal cricket team.',
      ne: 'नेपाल क्रिकेट टोलीबारे बताउनुहोस्।',
      roman: 'Nepal cricket team bare batai dinuhos.',
    },
    keywords: ['nepal cricket team', 'nepal national cricket team', 'nepali cricket team', 'nepal men cricket team', 'national cricket team of nepal', 'cricket team nepal', 'nepal cricket', 'tell me about nepal cricket'],
    keywordsRoman: ['nepal cricket team', 'nepali cricket team', 'nepal ko cricket team', 'nepal cricket'],
    keywordsNe: ['नेपाल क्रिकेट टोली', 'नेपाली क्रिकेट टोली', 'राष्ट्रिय क्रिकेट टोली', 'नेपाल क्रिकेट'],
    patterns: ['\\bnepal(?:i)?\\s+(?:men(?:\\s+men)?\\s+)?(?:national\\s+)?cricket(?:\\s+team)?\\b'],
    answer: {
      en: [
        "The Nepal men's national cricket team is the country's flagship cricket side and one of the most followed teams in Nepali sport. Nepal is an ICC member with ODI and T20I status, and the team has played at ICC global events including the T20 World Cup in 2014 and 2024.",
        'That is historical context only — I cannot confirm current squads, rankings, fixtures, scores or live stream availability. For today’s details, check the Streams page or the official YouTube channel.',
      ],
      ne: [
        'नेपाल पुरुष राष्ट्रिय क्रिकेट टोली देशको प्रमुख क्रिकेट टोली हो र नेपाली खेलकुदमा सबैभन्दा धेरै पछ्याइने टोलीमध्ये एक हो। नेपाल आईसीसी सदस्य हो, जसलाई ओडीआई र टी२०आई मान्यता छ, र टोलीले २०१४ र २०२४ को टी२० विश्वकपलगायत आईसीसी विश्वस्तरीय प्रतियोगिताहरूमा खेलेको छ।',
        'यो ऐतिहासिक जानकारी मात्र हो — म हालको टोली, वरियता, तालिका, स्कोर वा लाइभ स्ट्रिम उपलब्धता पुष्टि गर्न सक्दिन। आजको विवरणका लागि स्ट्रिम्स पृष्ठ वा आधिकारिक युट्युब च्यानल हेर्नुहोस्।',
      ],
      roman: [
        'Nepal men ko national cricket team desh ko pramukh cricket side ho ra Nepali sports ma sabai bhanda dherai pachhyaine team madhye ek ho. Nepal ICC member ho, jaslai ODI ra T20I status chha, ra team le 2014 ra 2024 ko T20 World Cup lagayat ICC global events ma kheleko chha.',
        'Yo historical context matra ho — ma ahile ko squad, ranking, fixture, score wa live stream availability confirm garna sakdina. Aaja ko detail ko lagi Streams page wa official YouTube channel hernuhos.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['What cricket coverage do you provide?', 'What cricket competitions are played in Nepal?', 'Is there a live stream right now?'],
  },
  {
    id: 'nepal-cricket-tournaments',
    category: 'sports',
    priority: 2,
    question: {
      en: 'What cricket competitions are played in Nepal?',
      ne: 'नेपालमा कुन कुन क्रिकेट प्रतियोगिता हुन्छन्?',
      roman: 'Nepal ma kun kun cricket competition hunchha?',
    },
    keywords: ['nepal premier league', 'npl', 'domestic cricket', 'cricket league in nepal', 'cricket tournament in nepal', 'cricket competitions in nepal', 'prime minister cup', 'pm cup', 'domestic tournament nepal', 'nepali cricket league', 'franchise cricket nepal'],
    keywordsRoman: ['nepal premier league', 'npl', 'domestic cricket', 'nepal ma cricket league', 'cricket tournament', 'pm cup', 'prime minister cup'],
    keywordsNe: ['नेपाल प्रिमियर लिग', 'एनपीएल', 'घरेलु क्रिकेट', 'क्रिकेट प्रतियोगिता', 'प्रधानमन्त्री कप'],
    patterns: ['\\b(npl|nepal\\s+premier\\s+league|prime\\s+minister\\s+cup)\\b'],
    answer: {
      en: [
        "Nepal has a growing domestic cricket calendar. The Nepal Premier League (NPL) is the country's franchise T20 competition, launched in 2024. Domestic cricket also includes tournaments such as the Prime Minister Cup and provincial and age-group competitions.",
        'I cannot confirm current champions, fixtures, squads or broadcast details. Check official cricket sources or the Streams page for Khel Ko Kura’s latest discussions.',
      ],
      ne: [
        'नेपालमा घरेलु क्रिकेटको समयतालिका बढ्दै गएको छ। नेपाल प्रिमियर लिग (एनपीएल) देशको फ्रेन्चाइज टी२० प्रतियोगिता हो, जुन २०२४ मा सुरु भयो। घरेलु क्रिकेटमा प्रधानमन्त्री कप र प्रादेशिक तथा उमेर समूहका प्रतियोगिताहरू पनि समावेश हुन्छन्।',
        'म हालका विजेता, तालिका, टोली वा प्रसारण विवरण पुष्टि गर्न सक्दिन। आधिकारिक क्रिकेट स्रोत वा खेलको कुराको ताजा छलफलका लागि स्ट्रिम्स पृष्ठ हेर्नुहोस्।',
      ],
      roman: [
        'Nepal ma domestic cricket ko calendar badhdai gayeko chha. Nepal Premier League (NPL) desh ko franchise T20 competition ho, jun 2024 ma suru bhayo. Domestic cricket ma Prime Minister Cup ra provincial tatha age-group competition haru pani samawesh hunchhan.',
        'Ma ahile ka champion, fixture, squad wa broadcast detail confirm garna sakdina. Official cricket source wa Khel Ko Kura ko taja chhalphal ko lagi Streams page hernuhos.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Tell me about the Nepal cricket team.', 'What cricket coverage do you provide?', 'What are the popular streams and videos?'],
  },
  {
    id: 'international-cricket-nepal',
    category: 'sports',
    priority: 2,
    question: {
      en: 'Which international cricket competitions does Nepal play in?',
      ne: 'नेपालले कुन अन्तर्राष्ट्रिय क्रिकेट प्रतियोगितामा खेल्छ?',
      roman: 'Nepal le kun international cricket competition ma khelchha?',
    },
    keywords: ['international cricket nepal', 'nepal international cricket', 'nepal in world cup', 'nepal asia cup', 'icc tournaments nepal', 'nepal qualifiers', 'nepal t20 world cup', 'nepal cricket world cup', 'acc tournaments', 'emerging teams asia cup', 'nepal international tournaments'],
    keywordsRoman: ['nepal world cup', 'nepal asia cup', 'international cricket', 'icc tournament', 'qualifier', 'nepal ko international match'],
    keywordsNe: ['अन्तर्राष्ट्रिय क्रिकेट', 'विश्वकप', 'एसिया कप', 'आईसीसी', 'छनोट'],
    answer: {
      en: [
        'Nepal competes in ICC events and qualifiers — including T20 World Cup and ODI World Cup qualifying pathways — as well as Asian Cricket Council tournaments. Historically, Nepal has appeared at the T20 World Cup (2014 and 2024) and the Asia Cup (2023).',
        'Upcoming fixtures, qualification status and results change often, so I cannot confirm current schedules or scores. For current information, use the Streams page and official cricket sources.',
      ],
      ne: [
        'नेपाल आईसीसीका प्रतियोगिता र छनोट खेलहरूमा सहभागी हुन्छ — जसमा टी२० विश्वकप र ओडीआई विश्वकप छनोट मार्ग समावेश छन् — साथै एसियाली क्रिकेट परिषद्का प्रतियोगिताहरूमा पनि। ऐतिहासिक रूपमा नेपाल टी२० विश्वकप (२०१४ र २०२४) र एसिया कप (२०२३) मा खेलेको छ।',
        'आगामी तालिका, छनोट स्थिति र नतिजा बारम्बार परिवर्तन हुन्छन्, त्यसैले म हालको तालिका वा स्कोर पुष्टि गर्न सक्दिन। ताजा जानकारीका लागि स्ट्रिम्स पृष्ठ र आधिकारिक क्रिकेट स्रोत प्रयोग गर्नुहोस्।',
      ],
      roman: [
        'Nepal ICC events ra qualifier haru ma participate garchha — jasma T20 World Cup ra ODI World Cup qualifying pathway samawesh chhan — sathai Asian Cricket Council tournaments ma pani. Historically Nepal T20 World Cup (2014 ra 2024) ra Asia Cup (2023) ma kheleko chha.',
        'Aagami fixture, qualification status ra result badalirane hunchhan, tesaile ma ahile ko schedule wa score confirm garna sakdina. Taja jankari ko lagi Streams page ra official cricket source use garnuhos.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Tell me about the Nepal cricket team.', 'What cricket competitions are played in Nepal?', 'Is there a live stream right now?'],
  },
  {
    id: 'cricket-formats',
    category: 'sports',
    priority: 1,
    question: {
      en: 'Can you explain cricket formats and basics?',
      ne: 'क्रिकेटका ढाँचा र आधारभूत कुरा बुझाउनुहोस्।',
      roman: 'Cricket format ra basics bujhaunuhos.',
    },
    keywords: ['cricket formats', 'cricket basics', 'how does cricket work', 'test cricket', 'odi', 't20', 't20i', 'what is test cricket', 'what is odi', 'what is t20', 'cricket rules', 'overs in cricket', 'wicket', 'innings', 'formats of cricket'],
    keywordsRoman: ['cricket format', 'cricket basics', 'test cricket', 'odi', 't20', 'cricket rules', 'cricket kasari khelincha', 'over', 'wicket'],
    keywordsNe: ['क्रिकेट ढाँचा', 'क्रिकेट नियम', 'टेस्ट क्रिकेट', 'ओडीआई', 'टी२०', 'विकेट', 'ओभर'],
    answer: {
      en: [
        'Cricket is played between two teams; one bats to score runs while the other bowls and fields to take wickets and limit runs. An over is six legal balls. The three main international formats are:\n• Test cricket — long-form cricket, scheduled for up to five days\n• ODI (One Day International) — 50 overs per side\n• T20 / T20I — a short 20-over format\nDomestic T20 leagues use the short format too.',
        'I can explain the basics, but I cannot provide live scores or current match schedules.',
      ],
      ne: [
        'क्रिकेट दुई टोलीबीच खेलिन्छ; एक टोलीले रन बनाउन ब्याटिङ गर्छ भने अर्कोले विकेट लिन र रन रोक्न बलिङ तथा फिल्डिङ गर्छ। एक ओभरमा ६ वैध बल हुन्छन्। तीन मुख्य अन्तर्राष्ट्रिय ढाँचा यी हुन्:\n• टेस्ट क्रिकेट — लामो ढाँचा, बढीमा पाँच दिनसम्म चल्ने\n• ओडीआई (एकदिवसीय अन्तर्राष्ट्रिय) — प्रत्येक टोलीका लागि ५० ओभर\n• टी२० / टी२०आई — छोटो २० ओभरको ढाँचा\nघरेलु टी२० लिगहरूले पनि छोटो ढाँचा प्रयोग गर्छन्।',
        'म आधारभूत कुरा बुझाउन सक्छु, तर प्रत्यक्ष स्कोर वा हालको खेल तालिका दिन सक्दिन।',
      ],
      roman: [
        'Cricket dui team bich khelincha; ek team le run banauna batting garchha bhane arko le wicket lina ra run rokna bowling tatha fielding garchha. Ek over ma 6 valid ball hunchhan. Tin main international format yi hun:\n• Test cricket — lambo format, badhi ma 5 din samma chalne\n• ODI (One Day International) — pratyek team ko lagi 50 over\n• T20 / T20I — chhoto 20 over ko format\nDomestic T20 league haru le pani chhoto format prayog garchhan.',
        'Ma basics bujhauna sakchu, tara live score wa ahile ko match schedule dina sakdina.',
      ],
    },
    links: [L.streamsPage],
    suggestions: ['Cricket coverage', 'Tell me about the Nepal cricket team.', 'Football basics'],
  },

  /* ------------------------------------------------------------------ */
  /* NEPAL FOOTBALL                                                     */
  /* ------------------------------------------------------------------ */
  {
    id: 'nepal-football-team',
    category: 'sports',
    priority: 2,
    question: {
      en: 'Tell me about football in Nepal.',
      ne: 'नेपालमा फुटबलबारे बताउनुहोस्।',
      roman: 'Nepal ma football bare batai dinuhos.',
    },
    keywords: ['nepal football', 'nepal football team', 'nepal national football team', 'nepali football', 'anfa', 'football in nepal', 'nepal soccer', 'saff championship', 'nepal super league', 'martyrs memorial', 'a division league', 'football league nepal'],
    keywordsRoman: ['nepal football', 'nepali football', 'football team', 'anfa', 'saff', 'nepal super league', 'football in nepal'],
    keywordsNe: ['नेपाल फुटबल', 'नेपाली फुटबल', 'राष्ट्रिय फुटबल टोली', 'एन्फा', 'फुटबल'],
    patterns: ['\\b(nepal(?:i)?\\s+(?:national\\s+)?football(?:\\s+team)?|anfa)\\b'],
    answer: {
      en: [
        "Football is one of Nepal's most popular sports. The Nepal men's national football team is governed by the All Nepal Football Association (ANFA) and competes in AFC and regional competitions such as the SAFF Championship.",
        "Domestic football includes the Martyr's Memorial A-Division League and has featured the franchise Nepal Super League. Match schedules, league tables and results change constantly, so I cannot confirm live scores or standings — check official football sources or the Streams page.",
      ],
      ne: [
        'फुटबल नेपालका सबैभन्दा लोकप्रिय खेलहरूमध्ये एक हो। नेपाल पुरुष राष्ट्रिय फुटबल टोलीको नियामक अखिल नेपाल फुटबल सङ्घ (एन्फा) हो, र टोली एएफसी तथा साफ च्याम्पियनसिप जस्ता क्षेत्रीय प्रतियोगिताहरूमा सहभागी हुन्छ।',
        'घरेलु फुटबलमा शहीद स्मारक ए-डिभिजन लिग पर्छ भने फ्रेन्चाइज नेपाल सुपर लिग पनि सञ्चालन भएको छ। खेल तालिका, लिग तालिका र नतिजा बारम्बार परिवर्तन हुने भएकाले म प्रत्यक्ष स्कोर वा अंकतालिका पुष्टि गर्न सक्दिन — आधिकारिक फुटबल स्रोत वा स्ट्रिम्स पृष्ठ हेर्नुहोस्।',
      ],
      roman: [
        'Football Nepal ka sabai bhanda lokpriya khel haru madhye ek ho. Nepal men ko national football team ko regulator All Nepal Football Association (ANFA) ho, ra team AFC tatha SAFF Championship jasta regional competition haru ma participate garchha.',
        "Domestic football ma Martyr's Memorial A-Division League parcha bhane franchise Nepal Super League pani sanchalan bhayeko chha. Match schedule, league table ra result badalirane bhayekale ma live score wa standing confirm garna sakdina — official football source wa Streams page hernuhos.",
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Do you cover football?', 'Football basics', 'Other Nepali sports'],
  },
  {
    id: 'football-basics',
    category: 'sports',
    priority: 1,
    question: {
      en: 'Can you explain football basics and competitions?',
      ne: 'फुटबलका आधारभूत कुरा र प्रतियोगिता बुझाउनुहोस्।',
      roman: 'Football basics ra competition bujhaunuhos.',
    },
    keywords: ['football basics', 'football rules', 'how does football work', 'soccer rules', 'fifa world cup', 'afc asian cup', 'football positions', 'football format', 'offside', 'how football is played'],
    keywordsRoman: ['football basics', 'football rules', 'football kasari khelincha', 'fifa', 'afc', 'offside', 'football format'],
    keywordsNe: ['फुटबल नियम', 'फुटबल आधार', 'फिफा', 'एएफसी', 'अफसाइड', 'फुटबल कसरी'],
    answer: {
      en: [
        "Football (soccer) is played between two teams of 11 players, usually over two 45-minute halves. Teams score by putting the ball into the opponent's goal; outfield players use their feet, legs and head, while only the goalkeeper may handle the ball inside the penalty area.",
        'Major competitions include the FIFA World Cup, continental events such as the AFC Asian Cup, and domestic leagues. I cannot confirm current scores, fixtures or standings.',
      ],
      ne: [
        'फुटबल (सकर) ११ खेलाडीको दुई टोलीबीच खेलिन्छ, सामान्यतया ४५ मिनेटका दुई हाफमा। टोलीले प्रतिद्वन्द्वीको गोलमा बल पुर्‍याएर अंक बनाउँछ; मैदानमा रहेका खेलाडीले खुट्टा, खुट्टाको भाग र टाउको प्रयोग गर्छन्, भने पेनाल्टी क्षेत्रभित्र गोलकिपरले मात्र हात प्रयोग गर्न पाउँछ।',
        'प्रमुख प्रतियोगितामा फिफा विश्वकप, एएफसी एसियन कप जस्ता महादेशीय प्रतियोगिता र घरेलु लिगहरू पर्छन्। म हालको स्कोर, तालिका वा अंकतालिका पुष्टि गर्न सक्दिन।',
      ],
      roman: [
        'Football (soccer) 11 khiladi ko dui team bich khelincha, samanya taya 45 minute ka dui half ma. Team le pratidwandwi ko goal ma ball puraera point banayncha; outfield khiladi le khutta, khutta ko bhag ra tauko prayog garchhan, bhane penalty area bhitra goalkeeper le matra haat prayog garna paunchha.',
        'Pramukh competition ma FIFA World Cup, AFC Asian Cup jasta continental event ra domestic league haru parchan. Ma ahile ko score, fixture wa standing confirm garna sakdina.',
      ],
    },
    links: [L.streamsPage],
    suggestions: ['Do you cover football?', 'Tell me about football in Nepal.', 'Can you explain cricket formats and basics?'],
  },

  /* ------------------------------------------------------------------ */
  /* NEPALI SPORTS (WIDER)                                              */
  /* ------------------------------------------------------------------ */
  {
    id: 'nepal-sports-overview',
    category: 'sports',
    priority: 2,
    question: {
      en: 'What sports are popular in Nepal?',
      ne: 'नेपालमा कुन खेल लोकप्रिय छन्?',
      roman: 'Nepal ma kun sport popular chhan?',
    },
    keywords: ['popular sports in nepal', 'sports in nepal', 'nepali sports', 'sports of nepal', 'what sports are popular', 'volleyball in nepal', 'kabaddi in nepal', 'athletics nepal', 'badminton nepal', 'boxing nepal', 'taekwondo nepal', 'basketball nepal', 'table tennis nepal', 'sports culture nepal'],
    keywordsRoman: ['nepal ma popular sport', 'nepali sports', 'kun sport popular', 'volleyball', 'kabaddi', 'athletics', 'badminton', 'boxing', 'taekwondo', 'basketball'],
    keywordsNe: ['नेपालमा लोकप्रिय खेल', 'नेपाली खेलकुद', 'भलिबल', 'कबड्डी', 'एथलेटिक्स', 'ब्याडमिन्टन', 'बक्सिङ', 'टेक्वान्दो', 'बास्केटबल'],
    patterns: ['\\b(popular\\s+sports?\\s+in\\s+nepal|sports?\\s+in\\s+nepal|nepali\\s+sports?)\\b'],
    answer: {
      en: [
        'Cricket and football have huge followings in Nepal, and other popular sports include volleyball, kabaddi, athletics, badminton, boxing, taekwondo, table tennis and basketball. Nepal also has a strong tradition in mountain and adventure sports.',
        'Khel Ko Kura is cricket-led and follows wider Nepali sports stories when they matter. The exact mix of coverage changes with the news cycle — check the Streams page and YouTube for recent videos.',
      ],
      ne: [
        'नेपालमा क्रिकेट र फुटबलको ठूलो लोकप्रियता छ, र अन्य लोकप्रिय खेलमा भलिबल, कबड्डी, एथलेटिक्स, ब्याडमिन्टन, बक्सिङ, टेक्वान्दो, टेबल टेनिस र बास्केटबल पर्छन्। नेपालमा हिमाली तथा साहसिक खेलको पनि बलियो परम्परा छ।',
        'खेलको कुरा मुख्यतया क्रिकेटमा केन्द्रित छ र महत्त्वपूर्ण हुँदा नेपाली खेलकुदका अन्य कथा पनि समेट्छ। कभरेजको मिश्रण समाचार चक्रअनुसार परिवर्तन हुन्छ — ताजा भिडियोका लागि स्ट्रिम्स पृष्ठ र युट्युब हेर्नुहोस्।',
      ],
      roman: [
        'Nepal ma cricket ra football ko thulo lokpriyata chha, ra anya lokpriya sports ma volleyball, kabaddi, athletics, badminton, boxing, taekwondo, table tennis ra basketball parchan. Nepal ma mountain ra adventure sports ko pani baliyo parampara chha.',
        'Khel Ko Kura mukhyata cricket-led chha ra mahatwapurna huda Nepali sports ka anya katha pani sametchha. Coverage ko mix samachar cycle anusar badalirane hunchha — taja video ko lagi Streams page ra YouTube hernuhos.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['Which other Nepali sports do you cover?', 'Can you explain other popular sports?', 'Cricket coverage'],
  },
  {
    id: 'nepal-international-events',
    category: 'sports',
    priority: 2,
    question: {
      en: 'Which international competitions involve Nepal?',
      ne: 'कुन अन्तर्राष्ट्रिय प्रतियोगितामा नेपाल सहभागी हुन्छ?',
      roman: 'Kun international competition ma Nepal participate garchha?',
    },
    keywords: ['international competitions nepal', 'nepal international events', 'nepal olympics', 'asian games nepal', 'south asian games', 'saff championship', 'nepal national teams', 'nepal international tournaments', 'nepal at asian games', 'nepal in olympics', 'international sports nepal'],
    keywordsRoman: ['international competition', 'nepal olympics', 'asian games', 'south asian games', 'saff', 'national team', 'international tournament nepal'],
    keywordsNe: ['अन्तर्राष्ट्रिय प्रतियोगिता', 'ओलम्पिक', 'एसियाली खेलकुद', 'दक्षिण एसियाली खेलकुद', 'साफ', 'राष्ट्रिय टोली'],
    answer: {
      en: [
        'Nepali national teams and athletes compete in events such as the Olympic Games, Asian Games, South Asian Games and sport-specific world and Asian championships. In football, Nepal takes part in regional competitions such as the SAFF Championship; in cricket, Nepal enters ICC and Asian Cricket Council events and qualifiers.',
        "Participation, schedules and results vary by event, and I do not have live data. For current fixtures and results, check official competition sources or the Streams page for Khel Ko Kura's coverage.",
      ],
      ne: [
        'नेपाली राष्ट्रिय टोली र खेलाडीहरू ओलम्पिक खेल, एसियाली खेलकुद, दक्षिण एसियाली खेलकुद र खेलअनुसारका विश्व तथा एसियाली च्याम्पियनसिपमा सहभागी हुन्छन्। फुटबलमा नेपाल साफ च्याम्पियनसिप जस्ता क्षेत्रीय प्रतियोगितामा खेल्छ भने क्रिकेटमा आईसीसी र एसियाली क्रिकेट परिषद्का प्रतियोगिता तथा छनोटमा सहभागी हुन्छ।',
        'सहभागिता, तालिका र नतिजा प्रतियोगिताअनुसार फरक हुन्छन्, र मसँग प्रत्यक्ष तथ्याङ्क छैन। हालको तालिका र नतिजाका लागि आधिकारिक प्रतियोगिता स्रोत वा खेलको कुराको कभरेजका लागि स्ट्रिम्स पृष्ठ हेर्नुहोस्।',
      ],
      roman: [
        'Nepali national team ra athlete haru Olympic Games, Asian Games, South Asian Games ra sport-specific world tatha Asian championship ma participate garchhan. Football ma Nepal SAFF Championship jasta regional competition ma khelchha bhane cricket ma ICC ra Asian Cricket Council events tatha qualifier ma participate garchha.',
        'Participation, schedule ra result event anusar farak hunchhan, ra ma sanga live data chhaina. Ahile ko fixture ra result ko lagi official competition source wa Khel Ko Kura ko coverage ko lagi Streams page hernuhos.',
      ],
    },
    links: [L.streamsPage, L.youtube],
    suggestions: ['What sports are popular in Nepal?', 'Tell me about the Nepal cricket team.', 'Tell me about football in Nepal.'],
  },
  {
    id: 'other-sports-basics',
    category: 'sports',
    priority: 1,
    question: {
      en: 'Can you explain other popular sports?',
      ne: 'अन्य लोकप्रिय खेलबारे बुझाउनुहोस्।',
      roman: 'Anya lokpriya sports bare bujhaunuhos.',
    },
    keywords: ['other sports basics', 'volleyball rules', 'kabaddi rules', 'basketball basics', 'badminton basics', 'athletics basics', 'boxing basics', 'taekwondo basics', 'table tennis basics', 'how volleyball works', 'how kabaddi works', 'sports basics', 'explain volleyball', 'explain kabaddi', 'explain basketball', 'explain badminton'],
    keywordsRoman: ['volleyball', 'kabaddi', 'basketball', 'badminton', 'athletics', 'boxing', 'taekwondo', 'table tennis', 'sports basics', 'rules'],
    keywordsNe: ['भलिबल', 'कबड्डी', 'बास्केटबल', 'ब्याडमिन्टन', 'एथलेटिक्स', 'बक्सिङ', 'टेक्वान्दो', 'टेबल टेनिस', 'खेल नियम'],
    answer: {
      en: [
        'Here is a quick guide to other sports popular in Nepal:\n• Volleyball — two teams hit a ball over a net, trying to ground it on the opponent’s side\n• Kabaddi — teams take turns sending a raider into the opponent’s half while defenders try to stop them\n• Athletics — track and field events such as sprints, distance running and jumps\n• Badminton — racket sport played over a net; singles or doubles\n• Basketball — two teams score by shooting through a hoop\n• Boxing and taekwondo — combat sports with weight categories and scoring rules\n• Table tennis — fast racket sport played over a table',
        'These are general explanations. I do not have live results or schedules for these sports.',
      ],
      ne: [
        'नेपालमा लोकप्रिय अन्य खेलको छोटो परिचय:\n• भलिबल — दुई टोलीले जालमाथिबाट बल हान्दै प्रतिद्वन्द्वीको कोर्टमा खसाल्न खोज्छन्\n• कबड्डी — टोलीहरू पालैपालो प्रतिद्वन्द्वीको आधा भागमा रेडर पठाउँछन्, रक्षकहरूले रोक्न खोज्छन्\n• एथलेटिक्स — स्प्रिन्ट, लामो दौड र जम्प जस्ता ट्र्याक तथा फिल्ड खेल\n• ब्याडमिन्टन — जालमाथि खेलिने र्याकेट खेल; एकल वा युगल\n• बास्केटबल — दुई टोलीले हुपमार्फत बल हानेर अंक बनाउँछन्\n• बक्सिङ र टेक्वान्दो — तौल वर्ग र अंक नियम भएका मार्सल आर्ट खेल\n• टेबल टेनिस — टेबुलमाथि खेलिने छिटो र्याकेट खेल',
        'यी सामान्य जानकारी हुन्। मसँग यी खेलका प्रत्यक्ष नतिजा वा तालिका छैनन्।',
      ],
      roman: [
        'Nepal ma lokpriya anya sports ko chhoto parichay:\n• Volleyball — dui team le jaal mathi bata ball hani pratidwandwi ko court ma khasauna khojchhan\n• Kabaddi — team haru palaipalo pratidwandwi ko adha bhag ma raider pathauchhan, defender haru le rokna khojchhan\n• Athletics — sprint, lamba daud ra jump jasta track ra field event\n• Badminton — jaal mathi kheline racket sport; single wa double\n• Basketball — dui team le hoop marfat ball hanera point banauchhan\n• Boxing ra taekwondo — weight category ra scoring rule bhayeka combat sports\n• Table tennis — table mathi kheline chhito racket sport',
        'Yi general explanation hun. Ma sanga yi sports ko live result wa schedule chhaina.',
      ],
    },
    links: [L.streamsPage],
    suggestions: ['What sports are popular in Nepal?', 'Which other Nepali sports do you cover?', 'Cricket coverage'],
  },
];

/** Fast lookup by id (used when the server returns a faqId). */
export const FAQ_BY_ID: ReadonlyMap<string, FaqItem> = new Map(
  FAQ_ITEMS.map((item) => [item.id, item]),
);
