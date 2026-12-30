export type SportType = 'cricket' | 'football' | 'volleyball';
export type SportFilter = 'all' | SportType;
export type MatchStatus = 'live' | 'upcoming' | 'completed';
export type Language = 'ne' | 'en';
export type UserRole = 'super_admin' | 'editor' | 'scorekeeper' | 'user';

export interface LocalizedText {
  ne: string;
  en: string;
}

export interface TeamInfo {
  id: string;
  name: string;
  nameNe: string;
  shortCode: string;
  flag: string; // Emoji flag or short monogram for club teams
  color: string;
  scoreDisplay?: string;
  subScore?: string;
}

export interface CricketBattingRow {
  batter: string;
  dismissal: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isNotOut?: boolean;
}

export interface CricketBowlingRow {
  bowler: string;
  overs: string;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
}

export interface CricketInnings {
  teamCode: string;
  teamName: string;
  score: string;
  overs: string;
  runRate: string;
  extras: string;
  didNotBat?: string[];
  batting: CricketBattingRow[];
  bowling: CricketBowlingRow[];
  fallOfWickets: string[];
}

export interface FootballEvent {
  minute: string;
  team: 'home' | 'away';
  type: 'goal' | 'yellow' | 'red' | 'sub';
  player: string;
  detail?: string;
}

export interface FootballStat {
  label: LocalizedText;
  home: number | string;
  away: number | string;
  homePct?: number;
}

export interface VolleyballSet {
  setNumber: number;
  homePoints: number;
  awayPoints: number;
  durationMin?: number;
}

export interface Match {
  id: string;
  sport: SportType;
  status: MatchStatus;
  tournamentId: string;
  tournamentName: LocalizedText;
  isoDate: string; // YYYY-MM-DD (Gregorian, Nepal Time reference)
  bsDate: string; // YYYY-MM-DD (Bikram Sambat)
  startTimeNpt: string; // e.g., "13:00"
  venue: LocalizedText;
  broadcast?: string;
  homeTeam: TeamInfo;
  awayTeam: TeamInfo;
  resultNote?: LocalizedText;
  matchFormat?: string; // e.g., "T20", "ODI", "90'", "Best of 5"
  toss?: LocalizedText;
  playerOfMatch?: string;
  liveText?: LocalizedText;
  cricketInnings?: CricketInnings[];
  footballEvents?: FootballEvent[];
  footballStats?: FootballStat[];
  volleyballSets?: VolleyballSet[];
  isDemoData: boolean;
  updatedAt?: string;
}

export interface NewsArticle {
  id: string;
  sport: SportType;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText; // paragraphs separated by \n\n
  categoryLabel: LocalizedText;
  imageUrl: string;
  publisher: string;
  publishedAtIso: string;
  bsDate: string;
  readTimeMin: number;
  featured: boolean;
  published: boolean;
  author?: string;
  tags?: string[];
  isDemoData: boolean;
}

export interface Tournament {
  id: string;
  name: LocalizedText;
  sport: SportType;
  season: string;
  location: LocalizedText;
  status: 'ongoing' | 'upcoming' | 'completed';
  popular: boolean;
  teamsCount: number;
  startBsDate: string;
  badgeColor: string;
  shortCode: string;
}

export interface SportCategory {
  id: string;
  slug: SportType;
  name: LocalizedText;
  color: string;
  active: boolean;
  order: number;
}

export interface CalendarEvent {
  id: string;
  title: LocalizedText;
  bsDate: string; // YYYY-MM-DD
  isoDate: string; // YYYY-MM-DD
  sport: SportType | 'general';
  matchId?: string;
  isHoliday?: boolean;
  tithi?: string;
  note?: LocalizedText;
}

export interface AppNotification {
  id: string;
  title: LocalizedText;
  message: LocalizedText;
  type: 'match' | 'news' | 'alert';
  link?: string;
  active: boolean;
  createdAtIso: string;
  read?: boolean;
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  isDemoSession?: boolean;
}

export interface BSDateInfo {
  year: number;
  month: number; // 0-indexed (0 = Baishakh, 11 = Chaitra)
  day: number;
  weekDay: number; // 0 = Sunday, 6 = Saturday
  isoDate: string; // YYYY-MM-DD
  bsDateStr: string; // YYYY-MM-DD
  gregorian: Date;
}
