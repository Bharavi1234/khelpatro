import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ListTree,
  MonitorPlay,
  Radio,
  Send,
  ShieldCheck,
  SquarePen,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ChatbotApi } from '../../chat/useChatbot';
import type { ChatLanguage, ChatTopicId } from '../../chat/core/types';
import {
  CHAT_TOPICS,
  getFaqsForTopic,
  getLocalizedQuestion,
  localizeSuggestion,
  type ChatTopic,
} from '../../chat/core/topics';
import { getChatUiCopy } from '../../chat/core/uiCopy';
import { BRAND_CONFIG } from '../../config/brand';
import { YOUTUBE_CONFIG } from '../../config/youtube';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { ChatAvatar } from './ChatAvatar';
import { ChatMessageBubble } from './ChatMessageBubble';
import { TypingIndicator } from './TypingIndicator';

const HEADER_ICON_BTN =
  'inline-flex h-10 w-10 items-center justify-center rounded-full text-[#D8E3F6] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79D4E2]';

const SHORTCUT_BTN =
  'inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DCE7EA] bg-white text-[#00646F] transition-colors hover:border-[#087F8C] hover:bg-[#087F8C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40';

type ConfirmAction = 'clear' | 'new' | null;

function topicLabel(topic: ChatTopic, lang: ChatLanguage): string {
  if (lang === 'ne') return topic.label.ne;
  if (lang === 'roman-ne') return topic.label.roman;
  return topic.label.en;
}

interface ChatPanelProps {
  chat: ChatbotApi;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ chat }) => {
  const {
    isOpen,
    messages,
    isTyping,
    soundEnabled,
    volume,
    send,
    retry,
    close,
    clearConversation,
    newConversation,
    toggleSound,
    changeVolume,
  } = chat;

  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [soundOpen, setSoundOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const [topicOpen, setTopicOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<ChatTopicId | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const confirmTimerRef = useRef<number | null>(null);

  const activeLang = useMemo<ChatLanguage>(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      const lang = messages[i].lang;
      if (lang) return lang;
    }
    return 'en';
  }, [messages]);
  const ui = getChatUiCopy(activeLang);

  const lastMessage = messages[messages.length - 1];
  const activeSuggestions =
    !isTyping && lastMessage?.role === 'assistant' && lastMessage.suggestions?.length
      ? lastMessage.suggestions
      : [];
  const showSuggestions = activeSuggestions.length > 0 && !topicOpen;

  const topicQuestions = useMemo(() => {
    if (!activeTopic) return [];
    return getFaqsForTopic(activeTopic).map((item) => ({
      id: item.id,
      label: getLocalizedQuestion(item, activeLang),
    }));
  }, [activeTopic, activeLang]);

  /* Auto-scroll to the newest message / typing indicator, with delayed
     corrections for link/table layout shifts. */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ top: el.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' });
    const t1 = window.setTimeout(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: 'auto' });
    }, 200);
    const t2 = window.setTimeout(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: 'auto' });
    }, 480);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [messages, isTyping, topicOpen]);

  /* Focus management when the panel opens. */
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(pointer: fine)').matches) {
        textareaRef.current?.focus();
      } else {
        panelRef.current?.focus();
      }
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    }, 260);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  /* Escape closes popovers confirmations first, then the panel. Tab stays
     within the open panel for keyboard accessibility. */
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (soundOpen) {
          setSoundOpen(false);
          return;
        }
        if (confirmAction) {
          setConfirmAction(null);
          return;
        }
        if (topicOpen) {
          setTopicOpen(false);
          setActiveTopic(null);
          return;
        }
        close();
        return;
      }

      if (event.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusable = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'button:not([disabled]):not([tabindex="-1"]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.getClientRects().length > 0 && el.getAttribute('aria-hidden') !== 'true');
        if (focusable.length === 0) {
          event.preventDefault();
          panel.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (!panel.contains(active)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, soundOpen, confirmAction, topicOpen, close]);

  /* Auto-grow the textarea up to ~4 rows. */
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  }, [input]);

  useEffect(() => {
    return () => {
      if (confirmTimerRef.current) window.clearTimeout(confirmTimerRef.current);
    };
  }, []);

  const handleClose = () => {
    setSoundOpen(false);
    setConfirmAction(null);
    setTopicOpen(false);
    setActiveTopic(null);
    close();
  };

  /** Close the panel on small screens after navigating so the new page is visible. */
  const handleInternalNavigate = () => {
    if (window.innerWidth < 640) {
      handleClose();
    }
  };

  const handleSubmit = (event?: React.FormEvent) => {
    event?.preventDefault();
    const value = input.trim();
    if (!value || isTyping) return;
    send(value);
    setInput('');
    setTopicOpen(false);
    setActiveTopic(null);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (el) el.style.height = 'auto';
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const scheduleConfirmReset = () => {
    if (confirmTimerRef.current) window.clearTimeout(confirmTimerRef.current);
    confirmTimerRef.current = window.setTimeout(() => setConfirmAction(null), 4200);
  };

  const askConfirm = (action: Exclude<ConfirmAction, null>) => {
    if (action === 'new' && messages.length <= 1) {
      newConversation();
      setTopicOpen(false);
      setActiveTopic(null);
      textareaRef.current?.focus();
      return;
    }
    setSoundOpen(false);
    setConfirmAction(action);
    scheduleConfirmReset();
  };

  const confirmActionNow = () => {
    if (confirmTimerRef.current) window.clearTimeout(confirmTimerRef.current);
    const action = confirmAction;
    setConfirmAction(null);
    if (action === 'clear') clearConversation();
    else if (action === 'new') newConversation();
    setTopicOpen(false);
    setActiveTopic(null);
    requestAnimationFrame(() => textareaRef.current?.focus());
  };

  const toggleTopics = () => {
    setConfirmAction(null);
    setTopicOpen((value) => {
      if (value) setActiveTopic(null);
      return !value;
    });
  };

  const handleSuggestion = (suggestion: string) => {
    send(localizeSuggestion(suggestion, activeLang));
  };

  const handleTopicQuestion = (question: string) => {
    send(question);
    setTopicOpen(false);
    setActiveTopic(null);
  };

  return (
    <section
      id="kkk-chat-panel"
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-label="Khel Ko Kura Assistant chat"
      aria-hidden={!isOpen}
      data-open={isOpen}
      tabIndex={-1}
      className="kkk-chat-panel fixed inset-x-3 bottom-[max(0.7rem,env(safe-area-inset-bottom))] z-[100] flex h-[min(80dvh,700px)] max-h-[calc(100dvh-5.25rem)] flex-col overflow-hidden rounded-[24px] border border-[#0B1528]/10 bg-[#FBF7F0] shadow-[0_30px_90px_-18px_rgba(7,16,32,0.68)] outline-none sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[650px] sm:w-[420px] sm:max-h-[calc(100dvh-3rem)]"
    >
      {/* Header */}
      <div className="relative bg-gradient-to-r from-[#071020] via-[#0B1528] to-[#102347] px-3.5 pb-3 pt-3.5 sm:px-4">
        <div className="flex items-center gap-2.5">
          <ChatAvatar size={42} className="shadow-[0_4px_14px_-4px_rgba(20,153,168,0.65)]" />
          <div className="min-w-0 flex-1">
            <h2
              id="kkk-chat-title"
              className="truncate font-display text-[15.5px] leading-tight tracking-wide text-white"
            >
              Khel Ko Kura Assistant
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-[10.5px] font-semibold text-[#9FD9E0]">
              <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4A7] shadow-[0_0_0_2px_rgba(45,212,167,0.18)]" />
              <span className="truncate">{ui.online}</span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            {/* New conversation */}
            <button
              type="button"
              className={HEADER_ICON_BTN}
              aria-label={ui.newConversation}
              title={ui.newConversation}
              onClick={() => askConfirm('new')}
            >
              <SquarePen className="h-[17px] w-[17px]" />
            </button>

            {/* Sound settings */}
            <div className="relative">
              <button
                type="button"
                className={HEADER_ICON_BTN}
                aria-label={`${ui.soundSettings} (${soundEnabled ? ui.soundOn : ui.soundOff})`}
                aria-expanded={soundOpen}
                aria-haspopup="dialog"
                onClick={() => {
                  setConfirmAction(null);
                  setSoundOpen((value) => !value);
                }}
              >
                {soundEnabled ? (
                  <Volume2 className="h-[18px] w-[18px]" />
                ) : (
                  <VolumeX className="h-[18px] w-[18px]" />
                )}
              </button>

              {soundOpen && (
                <>
                  <button
                    type="button"
                    aria-label={ui.closeSoundSettings}
                    tabIndex={-1}
                    className="fixed inset-0 z-[1] cursor-default bg-transparent"
                    onClick={() => setSoundOpen(false)}
                  />
                  <div
                    role="dialog"
                    aria-label={ui.soundSettings}
                    className="absolute right-0 top-12 z-[2] w-64 rounded-2xl border border-[#E7DECF] bg-white p-3.5 text-left shadow-[0_18px_44px_-10px_rgba(7,16,32,0.45)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[12.5px] font-bold text-[#0B1528]">{ui.soundEffects}</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={soundEnabled}
                        aria-label={ui.toggleSound}
                        onClick={toggleSound}
                        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-1 ${
                          soundEnabled ? 'bg-[#087F8C]' : 'bg-[#CBD5E1]'
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all duration-200 ${
                            soundEnabled ? 'left-[18px]' : 'left-0.5'
                          }`}
                        />
                      </button>
                    </div>
                    <label
                      htmlFor="kkk-chat-volume"
                      className="mt-3 block text-[11px] font-bold uppercase tracking-wide text-[#55606E]"
                    >
                      {ui.volume}
                    </label>
                    <input
                      id="kkk-chat-volume"
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={volume}
                      disabled={!soundEnabled}
                      onChange={(event) => changeVolume(Number(event.target.value))}
                      className="kkk-chat-range mt-1.5 w-full accent-[#087F8C] disabled:cursor-not-allowed disabled:opacity-40"
                    />
                    <p className="mt-1.5 text-[10.5px] leading-snug text-[#677386]">{ui.soundHint}</p>
                  </div>
                </>
              )}
            </div>

            {/* Clear conversation */}
            <button
              type="button"
              className={HEADER_ICON_BTN}
              aria-label={ui.clearConversation}
              title={ui.clearConversation}
              onClick={() => askConfirm('clear')}
            >
              <Trash2 className="h-[17px] w-[17px]" />
            </button>

            {/* Close */}
            <button
              type="button"
              className={HEADER_ICON_BTN}
              aria-label={ui.closeChat}
              onClick={handleClose}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#1499A8] via-[#087F8C]/60 to-transparent" />
      </div>

      {/* Confirmation strip */}
      {confirmAction && (
        <div
          className="flex items-center justify-between gap-2 border-b border-[#E7DECF] bg-[#FFF3E2] px-3.5 py-2"
          role="alert"
        >
          <span className="text-[11.5px] font-bold text-[#7A4A06]">
            {confirmAction === 'clear' ? ui.clearPrompt : ui.newPrompt}
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={confirmActionNow}
              className="min-h-[28px] rounded-full bg-[#C81E3A] px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#B6092F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E3A]/50"
            >
              {confirmAction === 'clear' ? ui.clearConfirm : ui.newConfirm}
            </button>
            <button
              type="button"
              onClick={() => setConfirmAction(null)}
              className="min-h-[28px] rounded-full border border-[#D6DFEB] bg-white px-3 py-1 text-[11px] font-bold text-[#3E494A] transition-colors hover:bg-[#F4F6F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40"
            >
              {ui.cancel}
            </button>
          </div>
        </div>
      )}

      {/* Messages */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
        aria-busy={isTyping}
        className="kkk-chat-scroll min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-[#FBF7F0] px-3.5 py-4 sm:px-4"
      >
        {messages.map((message) => (
          <ChatMessageBubble
            key={message.id}
            message={message}
            onRetry={retry}
            onNavigate={handleInternalNavigate}
          />
        ))}
        {isTyping && <TypingIndicator label={ui.typing} assistantName={ui.assistant} />}
      </div>

      {/* Topic browser, quick shortcuts and suggestions */}
      <div className="border-t border-[#E7DECF] bg-[#FFFDF8] px-3.5 pb-2 pt-2 sm:px-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={toggleTopics}
            aria-expanded={topicOpen}
            aria-controls="kkk-chat-topics"
            className="inline-flex min-h-[30px] items-center gap-1.5 rounded-full border border-[#DCE7EA] bg-white px-2.5 py-1 text-[11px] font-bold text-[#00646F] transition-colors hover:border-[#087F8C] hover:bg-[#087F8C]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40"
          >
            {topicOpen ? (
              <ChevronLeft className="h-3.5 w-3.5" />
            ) : (
              <ListTree className="h-3.5 w-3.5" />
            )}
            {topicOpen ? ui.backToTopics : ui.browseTopics}
          </button>

          <div
            className="flex items-center gap-1"
            role="group"
            aria-label={ui.quickLinksLabel}
          >
            <a
              href={YOUTUBE_CONFIG.CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open YouTube channel"
              title="YouTube — @Khelkokura"
              className={SHORTCUT_BTN}
            >
              <MonitorPlay className="h-3.5 w-3.5" />
            </a>
            <a
              href={BRAND_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title={`WhatsApp ${BRAND_CONFIG.whatsappNumberDisplay}`}
              className={SHORTCUT_BTN}
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                navigate('/streams');
                handleInternalNavigate();
              }}
              aria-label="Open Streams page"
              title="Streams page"
              className={SHORTCUT_BTN}
            >
              <Radio className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {topicOpen && (
          <div
            id="kkk-chat-topics"
            role="region"
            aria-label={ui.browseTopics}
            className="kkk-chat-scroll mt-2 max-h-[188px] overflow-y-auto rounded-2xl border border-[#E4DDD1] bg-white p-2.5 shadow-[0_8px_20px_-16px_rgba(7,16,32,0.4)]"
          >
            {activeTopic ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTopic(null)}
                    className="inline-flex min-h-[26px] items-center gap-1 rounded-full px-1.5 text-[10.5px] font-bold text-[#00646F] hover:bg-[#087F8C]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40"
                  >
                    <ChevronLeft className="h-3 w-3" />
                    {ui.backToTopics}
                  </button>
                  <span className="text-[10.5px] font-bold text-[#7B8797]">{ui.topicQuestions}</span>
                </div>
                <div className="mt-1.5 grid gap-1">
                  {topicQuestions.map((question) => (
                    <button
                      key={question.id}
                      type="button"
                      onClick={() => handleTopicQuestion(question.label)}
                      className="flex min-h-[34px] w-full items-center justify-between gap-2 rounded-xl border border-transparent bg-[#F6FAFA] px-2.5 py-1.5 text-left text-[11.5px] font-semibold leading-snug text-[#123242] transition-colors hover:border-[#087F8C]/30 hover:bg-[#EAF6F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40"
                    >
                      <span>{question.label}</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#087F8C]" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p className="px-0.5 text-[10.5px] font-bold uppercase tracking-wide text-[#7B8797]">
                  {ui.chooseTopic}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {CHAT_TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setActiveTopic(topic.id)}
                      className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-[#087F8C]/25 bg-[#F4FAFA] px-2.5 py-1 text-[11px] font-bold text-[#00646F] transition-colors hover:border-[#087F8C] hover:bg-[#087F8C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40"
                    >
                      {topicLabel(topic, activeLang)}
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {showSuggestions && (
          <div
            className="kkk-chat-chips mt-1.5 flex gap-2 overflow-x-auto overscroll-x-contain pb-0.5"
            aria-label={ui.suggestions}
          >
            {activeSuggestions.map((suggestion, index) => {
              const label = localizeSuggestion(suggestion, activeLang);
              return (
                <button
                  key={`${suggestion}-${index}`}
                  type="button"
                  onClick={() => handleSuggestion(suggestion)}
                  className="inline-flex min-h-[32px] shrink-0 items-center rounded-full border border-[#087F8C]/30 bg-white px-3 py-1.5 text-[12px] font-semibold text-[#00646F] shadow-sm transition-colors duration-150 hover:border-[#087F8C] hover:bg-[#087F8C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/50"
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-[#E7DECF] bg-[#FFFDF8] px-3 pb-2.5 pt-2.5 sm:px-3.5"
      >
        <div className="flex items-end gap-2 rounded-2xl border border-[#D6DFEB] bg-white px-2 py-1.5 shadow-sm transition-shadow focus-within:border-[#087F8C] focus-within:ring-2 focus-within:ring-[#087F8C]/15">
          <label htmlFor="kkk-chat-input" className="sr-only">
            {ui.typeMessage}
          </label>
          <textarea
            id="kkk-chat-input"
            ref={textareaRef}
            rows={1}
            value={input}
            maxLength={500}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={ui.placeholder}
            className="max-h-24 min-w-0 flex-1 resize-none bg-transparent px-1.5 py-1.5 text-[13.5px] leading-snug text-[#141C24] placeholder:text-[#9AA5B5] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            aria-label={ui.send}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#087F8C] text-white shadow-sm transition-all duration-150 hover:bg-[#1499A8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:bg-[#B9C6D2]"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
          <p className="flex min-w-0 items-center gap-1 text-[10px] font-medium leading-tight text-[#8792A3]">
            <ShieldCheck className="h-3 w-3 shrink-0 text-[#087F8C]/70" />
            <span className="truncate">{ui.disclaimer}</span>
          </p>
          {input.length > 400 && (
            <span
              className={`shrink-0 text-[10px] font-bold ${
                input.length >= 500 ? 'text-[#C81E3A]' : 'text-[#8792A3]'
              }`}
            >
              {500 - input.length}
            </span>
          )}
        </div>
      </form>
    </section>
  );
};
