import type { Match, SportType } from '../data/types';

/**
 * Isolated External Live-Score Integration Boundary
 * -------------------------------------------------
 * KhelPatro never hardcodes live scores inside UI components or calls
 * third-party APIs directly from pages. Connect future Cricket, Football,
 * or Volleyball data providers here by implementing `LiveScoreProvider`.
 */
export interface LiveScoreProvider {
  name: string;
  supportedSports: SportType[];
  fetchLiveUpdates(): Promise<Partial<Match>[]>;
  fetchMatchScorecard(externalMatchId: string): Promise<Partial<Match> | null>;
}

const API_URL = import.meta.env.VITE_LIVE_SCORE_API_URL as string | undefined;
const API_KEY = import.meta.env.VITE_LIVE_SCORE_API_KEY as string | undefined;

export const isExternalLiveFeedConfigured = Boolean(API_URL && API_KEY);

class NullLiveScoreProvider implements LiveScoreProvider {
  name = 'Demo / Manual Scorekeeper Feed';
  supportedSports: SportType[] = ['cricket', 'football', 'volleyball'];

  async fetchLiveUpdates(): Promise<Partial<Match>[]> {
    return [];
  }

  async fetchMatchScorecard(): Promise<Partial<Match> | null> {
    return null;
  }
}

class RestLiveScoreProvider implements LiveScoreProvider {
  name = 'External Sports Data API';
  supportedSports: SportType[] = ['cricket', 'football', 'volleyball'];
  private baseUrl: string;
  private apiKey: string;

  constructor(baseUrl: string, apiKey: string) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  async fetchLiveUpdates(): Promise<Partial<Match>[]> {
    const res = await fetch(`${this.baseUrl}/matches/live`, {
      headers: { Authorization: `Bearer ${this.apiKey}` },
    });
    if (!res.ok) throw new Error(`Live score API error: ${res.status}`);
    const data = await res.json();
    return Array.isArray(data?.matches) ? data.matches : [];
  }

  async fetchMatchScorecard(externalMatchId: string): Promise<Partial<Match> | null> {
    const res = await fetch(`${this.baseUrl}/matches/${encodeURIComponent(externalMatchId)}`, {
      headers: { Authorization: `Bearer ${this.apiKey}` },
    });
    if (!res.ok) return null;
    return res.json();
  }
}

export const liveScoreAdapter: LiveScoreProvider =
  isExternalLiveFeedConfigured && API_URL && API_KEY
    ? new RestLiveScoreProvider(API_URL, API_KEY)
    : new NullLiveScoreProvider();
