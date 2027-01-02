/**
 * Zero-cost Cricket Data Provider interface & caching layer.
 *
 * Evaluation of free providers:
 *  - No unauthenticated, unlimited, reliable free live-cricket API exists.
 *  - CricAPI / CricketData.org offers a free tier (100 hits/day) requiring a
 *    server-side API key (`CRICAPI_KEY`).
 *  - When no key is configured or the quota/network fails, this module returns
 *    `{ available: false }` so the assistant NEVER fabricates match data.
 */

export type CricketMatchStatus =
  | 'upcoming'
  | 'today'
  | 'live'
  | 'delayed'
  | 'completed'
  | 'abandoned';

export interface NepalCricketMatch {
  id: string;
  opponent: string;
  tournament: string;
  status: CricketMatchStatus;
  /** ISO 8601 UTC timestamp */
  startTimeIso: string;
  venue?: string;
  /** Live / completed score summary (only when verified) */
  scoreSummary?: string;
  inningsStatus?: string;
  battingTeam?: string;
  bowlingTeam?: string;
  winner?: string;
  margin?: string;
  statusNote?: string;
}

export interface CricketDataResult {
  available: boolean;
  source: string;
  fetchedAt: number;
  matches: NepalCricketMatch[];
  error?: string;
}

export interface CricketDataProvider {
  name: string;
  getNepalMatches(): Promise<CricketDataResult>;
}

export function formatKathmanduDateTime(iso: string): { date: string; time: string } {
  try {
    const d = new Date(iso);
    const date = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(d);
    const time = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(d);
    return { date, time: `${time} NPT` };
  } catch {
    return { date: iso, time: 'NPT' };
  }
}

export class UnconfiguredCricketProvider implements CricketDataProvider {
  name = 'none';
  async getNepalMatches(): Promise<CricketDataResult> {
    return {
      available: false,
      source: 'none',
      fetchedAt: Date.now(),
      matches: [],
      error: 'No live cricket data provider is configured.',
    };
  }
}

/**
 * Clearly labelled mock provider — used ONLY in automated tests to verify
 * all 6 matchday states (upcoming, today, live, delayed, completed, abandoned).
 */
export function createMockCricketProvider(matches: NepalCricketMatch[]): CricketDataProvider {
  return {
    name: 'mock-test-provider',
    async getNepalMatches(): Promise<CricketDataResult> {
      return {
        available: true,
        source: 'mock-test-provider',
        fetchedAt: Date.now(),
        matches,
      };
    },
  };
}

let cachedResult: CricketDataResult | null = null;
const CACHE_TTL_MS = 5 * 60 * 1000;

export function clearCricketDataCache(): void {
  cachedResult = null;
}

export async function fetchNepalCricketCached(
  provider: CricketDataProvider,
): Promise<CricketDataResult> {
  if (cachedResult && cachedResult.source === provider.name && Date.now() - cachedResult.fetchedAt < CACHE_TTL_MS) {
    return cachedResult;
  }
  try {
    const res = await provider.getNepalMatches();
    if (res.available) cachedResult = res;
    return res;
  } catch (err) {
    return {
      available: false,
      source: provider.name,
      fetchedAt: Date.now(),
      matches: [],
      error: err instanceof Error ? err.message : 'Cricket data fetch failed',
    };
  }
}
