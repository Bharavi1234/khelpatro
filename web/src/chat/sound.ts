import { CHAT_STORAGE_KEYS } from './core/contracts';

/**
 * Tiny original UI sound engine built on the Web Audio API.
 * - No audio files / no network / no license concerns.
 * - OFF by default; preference + volume persist in localStorage.
 * - The AudioContext is created/resumed only inside a user gesture.
 * - Short, low-gain sine/triangle blips never interfere with YouTube audio.
 */

export type ChatSoundName = 'open' | 'close' | 'send' | 'receive' | 'error';

function readBool(key: string, fallback: boolean): boolean {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return raw === '1' || raw === 'true';
  } catch {
    return fallback;
  }
}

function readNumber(key: string, fallback: number): number {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const value = Number.parseFloat(raw);
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback;
  } catch {
    return fallback;
  }
}

class ChatSoundManager {
  private ctx: AudioContext | null = null;
  enabled: boolean;
  volume: number;

  constructor() {
    this.enabled = readBool(CHAT_STORAGE_KEYS.soundEnabled, false);
    this.volume = readNumber(CHAT_STORAGE_KEYS.soundVolume, 0.55);
  }

  private persistEnabled(): void {
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEYS.soundEnabled, this.enabled ? '1' : '0');
    } catch {
      /* storage unavailable */
    }
  }

  private persistVolume(): void {
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEYS.soundVolume, String(this.volume));
    } catch {
      /* storage unavailable */
    }
  }

  setEnabled(value: boolean): void {
    this.enabled = value;
    this.persistEnabled();
    if (value) {
      this.ensureContext();
    }
  }

  setVolume(value: number): void {
    this.volume = Math.min(1, Math.max(0, value));
    this.persistVolume();
  }

  /** Create/resume the context. Must be called from a user gesture. */
  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      try {
        this.ctx = new Ctor();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'sine',
    peak = 0.07,
  ): void {
    const ctx = this.ctx;
    if (!ctx) return;

    const t0 = ctx.currentTime + startOffset;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), t0 + duration);
    }

    const amplitude = Math.max(0.0002, peak * this.volume);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(amplitude, t0 + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(t0);
    oscillator.stop(t0 + duration + 0.03);
  }

  play(name: ChatSoundName): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    switch (name) {
      case 'open':
        this.tone(523.25, 783.99, 0, 0.12, 'sine', 0.06);
        this.tone(783.99, 1046.5, 0.07, 0.15, 'sine', 0.045);
        break;
      case 'close':
        this.tone(659.25, 440, 0, 0.13, 'sine', 0.055);
        break;
      case 'send':
        this.tone(680, 880, 0, 0.07, 'triangle', 0.045);
        break;
      case 'receive':
        this.tone(523.25, 523.25, 0, 0.1, 'sine', 0.055);
        this.tone(783.99, 783.99, 0.09, 0.17, 'sine', 0.055);
        break;
      case 'error':
        this.tone(233, 174, 0, 0.2, 'sine', 0.06);
        this.tone(174, 146, 0.12, 0.22, 'sine', 0.05);
        break;
    }
  }
}

/** Shared singleton for the whole chat widget. */
export const chatSound = new ChatSoundManager();
