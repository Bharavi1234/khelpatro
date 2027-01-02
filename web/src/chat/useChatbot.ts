import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHAT_API_PATH,
  CHAT_LIMITS,
  CHAT_STORAGE_KEYS,
  INITIAL_SUGGESTIONS,
  WELCOME_MESSAGE,
} from './core/contracts';
import { classifyQuestion } from './core/classifier';
import { buildMatchdayReply } from './core/matchday';
import { detectLanguage } from './core/language';
import { DEFAULT_FOLLOW_UPS, formatFaqReply } from './core/matcher';
import { getFallback } from './core/fallback';
import type {
  ChatApiHistoryMessage,
  ChatApiResponse,
  ChatLanguage,
  ChatLink,
  ChatMessage,
} from './core/types';
import { chatSound } from './sound';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Verified shortcuts shown with the welcome message. */
const WELCOME_LINKS: ChatLink[] = [
  { label: 'Watch on YouTube', href: YOUTUBE_CONFIG.CHANNEL_URL, kind: 'external' },
  { label: `WhatsApp ${BRAND_CONFIG.whatsappNumberDisplay}`, href: BRAND_CONFIG.whatsappUrl, kind: 'whatsapp' },
  { label: 'Browse Streams', href: '/streams', kind: 'internal' },
];

function createWelcomeMessage(): ChatMessage {
  return {
    id: uid(),
    role: 'assistant',
    text: WELCOME_MESSAGE,
    createdAt: Date.now(),
    suggestions: INITIAL_SUGGESTIONS,
    links: WELCOME_LINKS,
    isWelcome: true,
  };
}

/* Soft per-browser daily AI guard (the server enforces the real limit). */
function localDay(): string {
  return new Date().toISOString().slice(0, 10);
}

function clientAiAllowed(): boolean {
  try {
    const day = window.localStorage.getItem(CHAT_STORAGE_KEYS.clientAiDay);
    const count = Number(window.localStorage.getItem(CHAT_STORAGE_KEYS.clientAiCount) ?? '0') || 0;
    if (day !== localDay()) return true;
    return count < CHAT_LIMITS.CLIENT_DAILY_AI_CAP;
  } catch {
    return true;
  }
}

function clientAiIncrement(): void {
  try {
    const day = localDay();
    const storedDay = window.localStorage.getItem(CHAT_STORAGE_KEYS.clientAiDay);
    const previous =
      storedDay === day
        ? Number(window.localStorage.getItem(CHAT_STORAGE_KEYS.clientAiCount) ?? '0') || 0
        : 0;
    window.localStorage.setItem(CHAT_STORAGE_KEYS.clientAiDay, day);
    window.localStorage.setItem(CHAT_STORAGE_KEYS.clientAiCount, String(previous + 1));
  } catch {
    /* storage unavailable */
  }
}

function assistantMessage(input: {
  text: string;
  lang?: ChatLanguage;
  source?: ChatMessage['source'];
  faqId?: string;
  links?: ChatLink[];
  suggestions?: string[];
  isError?: boolean;
  retryable?: boolean;
}): ChatMessage {
  return {
    id: uid(),
    role: 'assistant',
    createdAt: Date.now(),
    ...input,
  };
}

/** Conversation history safe to send to /api/chat or use for local context. */
function buildHistory(messages: ChatMessage[]): ChatApiHistoryMessage[] {
  return messages
    .filter((message) => !message.isError && !message.isWelcome)
    .slice(-CHAT_LIMITS.MAX_HISTORY_MESSAGES)
    .map((message) => ({
      role: message.role,
      content: message.text,
      ...(message.role === 'assistant' && message.faqId ? { faqId: message.faqId } : {}),
    }));
}

export interface ChatbotApi {
  isOpen: boolean;
  messages: ChatMessage[];
  isTyping: boolean;
  unread: number;
  soundEnabled: boolean;
  volume: number;
  open: () => void;
  close: () => void;
  toggle: () => void;
  send: (text: string) => void;
  retry: () => void;
  clearConversation: () => void;
  newConversation: () => void;
  toggleSound: () => void;
  changeVolume: (value: number) => void;
}

export function useChatbot(): ChatbotApi {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [isTyping, setIsTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(chatSound.enabled);
  const [volume, setVolume] = useState(chatSound.volume);

  const messagesRef = useRef<ChatMessage[]>(messages);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);
  const openRef = useRef(isOpen);
  useEffect(() => {
    openRef.current = isOpen;
  }, [isOpen]);
  const typingRef = useRef(false);
  const lastRequestRef = useRef<{ text: string; history: ChatApiHistoryMessage[] } | null>(null);

  const appendMessage = useCallback((message: ChatMessage) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const runAssistant = useCallback(
    async (userText: string, history: ChatApiHistoryMessage[]) => {
      if (typingRef.current) return;
      typingRef.current = true;
      setIsTyping(true);

      const lang = detectLanguage(userText);

      try {
        /* 1) 4-Mode Hybrid Router: Predefined FAQ -> instant, zero AI cost. */
        const classification = classifyQuestion(userText, history);
        if (classification.mode === 'predefined' && classification.faqMatch) {
          await wait(360 + Math.min(360, userText.length * 3));
          const { item } = classification.faqMatch;
          appendMessage(
            assistantMessage({
              text: formatFaqReply(item, lang),
              lang,
              source: 'local-faq',
              faqId: item.id,
              links: item.links,
              suggestions: item.suggestions ?? DEFAULT_FOLLOW_UPS,
            }),
          );
          chatSound.play('receive');
          if (!openRef.current) setUnread((value) => value + 1);
          return;
        }

        /* 2) Soft client-side daily guard. */
        if (!clientAiAllowed()) {
          await wait(280);
          const fallback = getFallback('daily_cap', lang);
          appendMessage(
            assistantMessage({
              text: fallback.text,
              lang,
              source: 'fallback',
              links: fallback.links,
              suggestions: fallback.suggestions,
            }),
          );
          chatSound.play('error');
          return;
        }

        /* 3) Server: server-side FAQ check → Workers AI → fallback. */
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 20000);

        let data: ChatApiResponse | null = null;
        try {
          const response = await fetch(CHAT_API_PATH, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userText, history, lang }),
            signal: controller.signal,
          });
          data = (await response.json().catch(() => null)) as ChatApiResponse | null;
        } catch {
          data = null;
        } finally {
          window.clearTimeout(timeoutId);
        }

        if (data && typeof data.reply === 'string' && data.reply.trim().length > 0) {
          if (data.source === 'ai') clientAiIncrement();
          const retryableFallback =
            data.source === 'fallback' &&
            (data.code === 'ai_error' ||
              data.code === 'ai_unavailable' ||
              data.code === 'empty_ai_response');
          appendMessage(
            assistantMessage({
              text: data.reply,
              lang: data.lang ?? lang,
              source: data.source,
              faqId: data.faqId,
              links: data.links,
              suggestions: data.suggestions ?? DEFAULT_FOLLOW_UPS,
              retryable: retryableFallback,
              isError: data.source === 'fallback' && data.code === 'rate_limited',
            }),
          );
          chatSound.play(data.source === 'fallback' ? 'error' : 'receive');
          if (!openRef.current) setUnread((value) => value + 1);
          return;
        }

        /* 4) Network / parse failure — keep the chat useful. */
        if (classification.mode === 'live' && classification.liveIntent) {
          const matchday = buildMatchdayReply(
            { available: false, source: 'offline', fetchedAt: Date.now(), matches: [] },
            classification.liveIntent,
            lang,
          );
          appendMessage(
            assistantMessage({
              text: matchday.text,
              lang,
              source: 'local-faq',
              links: matchday.links,
              suggestions: matchday.suggestions,
            }),
          );
          chatSound.play('receive');
          return;
        }
        const fallback = getFallback('network', lang);
        appendMessage(
          assistantMessage({
            text: fallback.text,
            lang,
            source: 'fallback',
            links: fallback.links,
            suggestions: fallback.suggestions,
            isError: true,
          }),
        );
        chatSound.play('error');
      } finally {
        typingRef.current = false;
        setIsTyping(false);
      }
    },
    [appendMessage],
  );

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typingRef.current) return;

      const lang = detectLanguage(text);

      if (text.length > CHAT_LIMITS.MAX_MESSAGE_CHARS) {
        const fallback = getFallback('message_too_long', lang);
        appendMessage(
          assistantMessage({
            text: fallback.text,
            lang,
            source: 'fallback',
            links: fallback.links,
            suggestions: fallback.suggestions,
          }),
        );
        chatSound.play('error');
        return;
      }

      if (!/[\p{L}\p{N}]/u.test(text)) {
        const fallback = getFallback('invalid_message', lang);
        appendMessage(
          assistantMessage({
            text: fallback.text,
            lang,
            source: 'fallback',
          }),
        );
        chatSound.play('error');
        return;
      }

      const history = buildHistory(messagesRef.current);
      lastRequestRef.current = { text, history };
      appendMessage({ id: uid(), role: 'user', text, lang, createdAt: Date.now() });
      chatSound.play('send');
      void runAssistant(text, history);
    },
    [appendMessage, runAssistant],
  );

  const retry = useCallback(() => {
    const last = lastRequestRef.current;
    if (!last || typingRef.current) return;

    setMessages((prev) => {
      const next = [...prev];
      while (
        next.length > 0 &&
        next[next.length - 1].role === 'assistant' &&
        (next[next.length - 1].isError || next[next.length - 1].retryable)
      ) {
        next.pop();
      }
      return next;
    });

    void runAssistant(last.text, last.history);
  }, [runAssistant]);

  const resetConversation = useCallback(() => {
    lastRequestRef.current = null;
    setMessages([createWelcomeMessage()]);
    setUnread(0);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
    setUnread(0);
    chatSound.play('open');
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    chatSound.play('close');
  }, []);

  const toggle = useCallback(() => {
    if (openRef.current) {
      setIsOpen(false);
      chatSound.play('close');
    } else {
      setIsOpen(true);
      setUnread(0);
      chatSound.play('open');
    }
  }, []);

  const toggleSound = useCallback(() => {
    // Read the singleton as the source of truth so StrictMode cannot double-toggle.
    const next = !chatSound.enabled;
    chatSound.setEnabled(next);
    if (next) chatSound.play('receive');
    setSoundEnabled(next);
  }, []);

  const changeVolume = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value));
    chatSound.setVolume(clamped);
    setVolume(clamped);
  }, []);

  return {
    isOpen,
    messages,
    isTyping,
    unread,
    soundEnabled,
    volume,
    open,
    close,
    toggle,
    send,
    retry,
    clearConversation: resetConversation,
    newConversation: resetConversation,
    toggleSound,
    changeVolume,
  };
}
