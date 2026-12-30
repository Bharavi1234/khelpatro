import type { Language, SportType } from '../data/types';

export const UI_TEXT = {
  brandName: { ne: 'खेलपात्रो', en: 'KhelPatro' },
  brandTagline: { ne: 'नेपालको खेलकुद पात्रो', en: "Nepal's Sports Calendar" },
  navHome: { ne: 'गृह', en: 'Home' },
  navPatro: { ne: 'पात्रो', en: 'Patro' },
  navNews: { ne: 'समाचार', en: 'News' },
  navAdmin: { ne: 'एडमिन', en: 'Admin' },
  searchPlaceholder: {
    ne: 'खेल, टोली, प्रतियोगिता वा समाचार खोज्नुहोस्...',
    en: 'Search matches, teams, tournaments or news...',
  },
  notifications: { ne: 'सूचनाहरू', en: 'Notifications' },
  markAllRead: { ne: 'सबै पढियो', en: 'Mark all read' },
  noNotifications: { ne: 'कुनै नयाँ सूचना छैन', en: 'No new notifications' },
  eventsToday: { ne: 'आजका खेलहरू', en: 'events today' },
  sportsEvents: { ne: 'खेलकुद कार्यक्रम', en: 'sports events' },
  todaysSports: { ne: 'आजको खेलकुद', en: "Today's Sports" },
  weekOverview: { ne: 'यस हप्ताको पात्रो', en: 'This Week in Sports' },
  upcomingMatches: { ne: 'आगामी खेलहरू', en: 'Upcoming Matches' },
  recentResults: { ne: 'पछिल्ला नतिजाहरू', en: 'Recent Results' },
  featuredNews: { ne: 'प्रमुख समाचार', en: 'Featured News' },
  popularTournaments: { ne: 'लोकप्रिय प्रतियोगिताहरू', en: 'Popular Tournaments' },
  all: { ne: 'सबै', en: 'All' },
  cricket: { ne: 'क्रिकेट', en: 'Cricket' },
  football: { ne: 'फुटबल', en: 'Football' },
  volleyball: { ne: 'भलिबल', en: 'Volleyball' },
  live: { ne: 'प्रत्यक्ष', en: 'LIVE' },
  upcoming: { ne: 'आगामी', en: 'Upcoming' },
  completed: { ne: 'सम्पन्न', en: 'Completed' },
  today: { ne: 'आज', en: 'Today' },
  viewAll: { ne: 'सबै हेर्नुहोस्', en: 'View all' },
  matchCentre: { ne: 'म्याच सेन्टर', en: 'Match Centre' },
  broadcast: { ne: 'प्रसारण', en: 'Broadcast' },
  venue: { ne: 'स्थान', en: 'Venue' },
  noMatchesFound: {
    ne: 'यो मिति वा वर्गमा कुनै खेल तालिका छैन।',
    en: 'No matches scheduled for this date or filter.',
  },
  demoBannerTitle: {
    ne: 'प्रदर्शनी तथ्याङ्क (Demo Data)',
    en: 'Demonstration Data',
  },
  demoBannerText: {
    ne: 'हाल देखाइएका स्कोर र समाचारहरू नमुना हुन्। बाह्य लाइभ स्कोर API र Firebase जडान गर्न सकिन्छ।',
    en: 'Displayed scores and schedules are clearly labeled demo data. Connect Firebase & external live-score APIs anytime.',
  },
  share: { ne: 'साझा गर्नुहोस्', en: 'Share' },
  linkCopied: { ne: 'लिङ्क कपी भयो!', en: 'Link copied!' },
  relatedArticles: { ne: 'सम्बन्धित समाचार', en: 'Related Articles' },
  backToNews: { ne: 'समाचारमा फर्कनुहोस्', en: 'Back to News' },
  backToHome: { ne: 'गृहपृष्ठमा फर्कनुहोस्', en: 'Back to Home' },
  selectedDateSchedule: { ne: 'चयनित मितिको खेल तालिका', en: 'Schedule for Selected Date' },
  openPatro: { ne: 'पूरा पात्रो हेर्नुहोस्', en: 'Open Full Patro' },
  nepalTime: { ne: 'नेपाल समय', en: 'Nepal Time' },
  minRead: { ne: 'मिनेट पठन', en: 'min read' },
  latestNews: { ne: 'ताजा खेलकुद समाचार', en: 'Latest Sports News' },
} as const;

export function getSportLabel(sport: SportType | 'all' | 'general', lang: Language): string {
  if (sport === 'all') return UI_TEXT.all[lang];
  if (sport === 'cricket') return UI_TEXT.cricket[lang];
  if (sport === 'football') return UI_TEXT.football[lang];
  if (sport === 'volleyball') return UI_TEXT.volleyball[lang];
  return lang === 'ne' ? 'सामान्य' : 'General';
}

export function getStatusLabel(status: 'live' | 'upcoming' | 'completed', lang: Language): string {
  return UI_TEXT[status][lang];
}
