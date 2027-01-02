import { formatKathmanduDateTime, type CricketDataResult, type NepalCricketMatch } from './cricketData';
import type { LiveIntent } from './classifier';
import type { ChatLanguage, ChatLink } from './types';
import { CHANNEL_LIVE_URL, YOUTUBE_CONFIG } from '../../config/youtube';

const STREAM_LINKS: ChatLink[] = [
  { label: 'Streams page', href: '/streams', kind: 'internal' },
  { label: 'YouTube Live (@Khelkokura)', href: CHANNEL_LIVE_URL, kind: 'external' },
  { label: 'YouTube Channel', href: YOUTUBE_CONFIG.CHANNEL_URL, kind: 'external' },
];

export interface MatchdayReply {
  text: string;
  links: ChatLink[];
  suggestions: string[];
}

function formatMatchByStatus(match: NepalCricketMatch, lang: ChatLanguage): string {
  const { date, time } = formatKathmanduDateTime(match.startTimeIso);

  switch (match.status) {
    case 'live': {
      if (lang === 'ne') {
        return `नेपाल अहिले **${match.opponent}** विरुद्ध खेलिरहेको छ (${match.tournament})।\n\n${match.scoreSummary ?? ''}\n${match.inningsStatus ?? ''}\n\nखेलको साथमा रहनुहोस्! 🇳🇵`.trim();
      }
      if (lang === 'roman-ne') {
        return `Nepal ahile **${match.opponent}** biruddha kheliraheko chha (${match.tournament}).\n\n${match.scoreSummary ?? ''}\n${match.inningsStatus ?? ''}\n\nFollow the action! 🇳🇵`.trim();
      }
      return `Nepal is currently playing against **${match.opponent}** (${match.tournament}).\n\n${match.scoreSummary ?? ''}\n${match.inningsStatus ?? ''}\n\nFollow the action! 🇳🇵`.trim();
    }

    case 'today': {
      if (lang === 'ne') {
        return `MATCHDAY! 🇳🇵🏏\n\nहाम्रा राइनोज आज मैदानमा उत्रिँदैछन्!\n\n• **नेपाल vs ${match.opponent}**\n• प्रतियोगिता: ${match.tournament}\n• समय: ${time} (${date})\n\nनेपाललाई साथ दिऔं! ❤️`;
      }
      if (lang === 'roman-ne') {
        return `MATCHDAY! 🇳🇵🏏\n\nHamra Rhinos aaja kheldaichhan!\n\n• **Nepal vs ${match.opponent}**\n• Tournament: ${match.tournament}\n• Time: ${time} (${date})\n\nLet's support Nepal! ❤️`;
      }
      return `MATCHDAY! 🇳🇵🏏\n\nOur Rhinos are playing today!\n\n• **Nepal vs ${match.opponent}**\n• ${match.tournament}\n• ${time} (${date})\n\nLet's support Nepal! ❤️`;
    }

    case 'upcoming': {
      if (lang === 'ne') {
        return `नेपालको अर्को खेल **${match.opponent}** विरुद्ध ${match.tournament} मा **${date}** का दिन **${time}** मा हुनेछ।\n\nराइनोजको समर्थनमा जुटौं! 🇳🇵`;
      }
      if (lang === 'roman-ne') {
        return `Nepal ko arko match **${match.opponent}** biruddha ${match.tournament} ma **${date}** ma **${time}** ma hunchha.\n\nLet's get behind the Rhinos! 🇳🇵`;
      }
      return `Nepal's next match is against **${match.opponent}** in ${match.tournament} on **${date}** at **${time}**.\n\nLet's get behind the Rhinos! 🇳🇵`;
    }

    case 'delayed': {
      const note = match.statusNote || 'Play is currently delayed or interrupted.';
      if (lang === 'ne') {
        return `नेपाल vs **${match.opponent}** (${match.tournament}) खेल हाल रोकिएको/ढिलाइ भएको छ।\n\nस्थिति: ${note}`;
      }
      if (lang === 'roman-ne') {
        return `Nepal vs **${match.opponent}** (${match.tournament}) match ahile delay/interrupted chha.\n\nStatus: ${note}`;
      }
      return `Nepal vs **${match.opponent}** (${match.tournament}) is currently delayed or interrupted.\n\nStatus: ${note}`;
    }

    case 'completed': {
      const resultLine = match.winner
        ? `${match.winner} won${match.margin ? ` by ${match.margin}` : ''}.`
        : match.statusNote || 'Match completed.';
      if (lang === 'ne') {
        return `नेपाल vs **${match.opponent}** (${match.tournament}) सम्पन्न भयो।\n\n• नतिजा: ${resultLine}${match.scoreSummary ? `\n• स्कोर: ${match.scoreSummary}` : ''}`;
      }
      if (lang === 'roman-ne') {
        return `Nepal vs **${match.opponent}** (${match.tournament}) sampanna bhayo.\n\n• Result: ${resultLine}${match.scoreSummary ? `\n• Score: ${match.scoreSummary}` : ''}`;
      }
      return `Nepal vs **${match.opponent}** (${match.tournament}) is completed.\n\n• Result: ${resultLine}${match.scoreSummary ? `\n• Score: ${match.scoreSummary}` : ''}`;
    }

    case 'abandoned': {
      if (lang === 'ne') {
        return `नेपाल vs **${match.opponent}** (${match.tournament}) खेल रद्द (Abandoned) भएको छ।${match.statusNote ? `\n\nविवरण: ${match.statusNote}` : ''}`;
      }
      if (lang === 'roman-ne') {
        return `Nepal vs **${match.opponent}** (${match.tournament}) match abandoned bhayo.${match.statusNote ? `\n\nNote: ${match.statusNote}` : ''}`;
      }
      return `Nepal vs **${match.opponent}** (${match.tournament}) was abandoned.${match.statusNote ? `\n\nNote: ${match.statusNote}` : ''}`;
    }
  }
}

export function buildMatchdayReply(
  data: CricketDataResult,
  intent: LiveIntent,
  lang: ChatLanguage,
  liveStreamInfo?: { title: string; url: string } | null,
): MatchdayReply {
  if (intent === 'stream') {
    if (liveStreamInfo) {
      const text =
        lang === 'ne'
          ? `अहिले Khel Ko Kura मा लाइभ स्ट्रिम उपलब्ध छ: **${liveStreamInfo.title}**\n\nतलको लिङ्कबाट सिधै हेर्न सक्नुहुन्छ।`
          : lang === 'roman-ne'
            ? `Ahile Khel Ko Kura ma live stream chaliraheko chha: **${liveStreamInfo.title}**\n\nTala ko link bata sidhai herna saknuhunchha.`
            : `Khel Ko Kura has a verified live stream active right now: **${liveStreamInfo.title}**\n\nWatch it directly using the links below.`;
      return {
        text,
        links: [{ label: 'Watch Live Stream', href: liveStreamInfo.url, kind: 'external' }, ...STREAM_LINKS],
        suggestions: ['Popular Streams', 'Nepal\'s Next Match'],
      };
    }

    const text =
      lang === 'ne'
        ? 'म अहिले कुनै आधिकारिक लाइभ स्ट्रिम चलिरहेको छ वा छैन भनी प्रत्यक्ष पुष्टि गर्न सक्दिन। Khel Ko Kura का प्रमाणित स्ट्रिम र भिडियोहरू हेर्न तलका आधिकारिक लिङ्क प्रयोग गर्नुहोस्:'
        : lang === 'roman-ne'
          ? 'Ma ahile kunai live stream chaliraheko chha ki chhaina bhanera real-time ma confirm garna sakdina. Khel Ko Kura ka verified streams ra videos herna tala ka official links use garnuhos:'
          : 'I cannot confirm in real time whether a stream is currently live. You can check Khel Ko Kura’s verified streams, watchalongs, and latest uploads on the Streams page or official YouTube Live tab:';
    return {
      text,
      links: STREAM_LINKS,
      suggestions: ['Popular Streams', 'About Khel Ko Kura', 'Cricket coverage'],
    };
  }

  if (!data.available || data.matches.length === 0) {
    const text =
      lang === 'ne'
        ? 'अहिले प्रत्यक्ष क्रिकेट स्कोर वा नेपालको आगामी खेल तालिका प्रमाणित गर्ने लाइभ डेटा स्रोत उपलब्ध छैन, र म अनुमान गरेर गलत जानकारी दिन चाहन्नँ।\n\nताजा म्याच-डे अपडेट र वाचअलङका लागि कृपया स्ट्रिम्स पृष्ठ वा युट्युब च्यानल हेर्नुहोस्।'
        : lang === 'roman-ne'
          ? 'Ahile live cricket score wa Nepal ko match schedule verify garne live data source available chhaina, ra ma anuman garera galat jankari dina chahanna.\n\nTaja matchday updates ra watchalong ko lagi kripaya Streams page wa YouTube channel hernuhos.'
          : 'Live cricket scores and verified Nepal match schedules are not currently connected to a real-time data source, and I will never guess or fabricate match details.\n\nFor matchday updates, watchalongs, and discussions, check the Streams page or the official Khel Ko Kura YouTube channel.';
    return {
      text,
      links: STREAM_LINKS,
      suggestions: ['Popular Streams', 'Tell me about Nepal cricket.', 'Explain a Cricket Rule'],
    };
  }

  // Pick the most relevant match based on intent
  const match =
    (intent === 'score' && data.matches.find((m) => m.status === 'live')) ||
    (intent === 'matchday' && data.matches.find((m) => m.status === 'live' || m.status === 'today')) ||
    (intent === 'result' && data.matches.find((m) => m.status === 'completed' || m.status === 'abandoned')) ||
    (intent === 'schedule' && data.matches.find((m) => m.status === 'today' || m.status === 'upcoming')) ||
    data.matches[0];

  return {
    text: formatMatchByStatus(match, lang),
    links: STREAM_LINKS,
    suggestions: ['Where can I watch Nepal?', 'Popular Streams', 'Tell me about Nepal cricket.'],
  };
}
