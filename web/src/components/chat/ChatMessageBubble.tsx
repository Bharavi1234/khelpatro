import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import type { ChatMessage } from '../../chat/core/types';
import { getChatUiCopy } from '../../chat/core/uiCopy';
import { ChatAvatar } from './ChatAvatar';
import { ChatRichText } from './ChatRichText';
import { ChatActionLinks } from './ChatActionLinks';

function formatTimestamp(createdAt: number): string {
  try {
    return new Date(createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch {
    return '';
  }
}

function formatFullTimestamp(createdAt: number): string {
  try {
    return new Date(createdAt).toLocaleString();
  } catch {
    return '';
  }
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Fall through to the legacy copy path. */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

interface ChatMessageBubbleProps {
  message: ChatMessage;
  onRetry: () => void;
  onNavigate?: () => void;
}

export const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({
  message,
  onRetry,
  onNavigate,
}) => {
  const isUser = message.role === 'user';
  const time = formatTimestamp(message.createdAt);
  const fullTime = formatFullTimestamp(message.createdAt);
  const ui = getChatUiCopy(message.lang ?? 'en');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(message.text);
    setCopyState(ok ? 'copied' : 'failed');
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyState('idle'), 1900);
  };

  if (isUser) {
    return (
      <div className="kkk-chat-msg flex flex-col items-end" data-chat-message={message.id} data-role="user">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-[#087F8C] to-[#0B6F7C] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-white shadow-[0_6px_18px_-8px_rgba(8,127,140,0.65)]">
          <p className="whitespace-pre-line break-words">{message.text}</p>
        </div>
        {time && (
          <span
            title={fullTime}
            className="mt-1 pr-1 text-[10px] font-medium text-[#7B8797]"
          >
            {time}
          </span>
        )}
      </div>
    );
  }

  const copyLabel =
    copyState === 'copied' ? ui.copied : copyState === 'failed' ? ui.copyFailed : ui.copy;

  const sourceBadge =
    message.source === 'local-faq' || message.source === 'faq'
      ? { label: ui.sourceFaq, className: 'bg-[#E6F5F7] text-[#00646F] border-[#087F8C]/20' }
      : message.source === 'ai'
        ? { label: ui.sourceAi, className: 'bg-[#EEF2F9] text-[#1B3A63] border-[#1B3A63]/15' }
        : message.source === 'fallback' && !message.isError
          ? { label: ui.sourceFallback, className: 'bg-[#FFF3E2] text-[#7A4A06] border-[#D9A34E]/25' }
          : null;

  return (
    <div
      className="kkk-chat-msg flex items-start gap-2.5"
      data-chat-message={message.id}
      data-role="assistant"
      data-source={message.source ?? undefined}
    >
      <ChatAvatar size={30} className="mt-0.5 shadow-[0_2px_8px_-2px_rgba(7,16,32,0.35)]" />
      <div className="flex min-w-0 max-w-[86%] flex-col">
        <div
          className={`rounded-2xl rounded-bl-md border px-3.5 py-2.5 shadow-[0_8px_24px_-18px_rgba(7,16,32,0.45)] ${
            message.isError
              ? 'border-[#C81E3A]/30 bg-[#FFF6F7]'
              : message.isWelcome
                ? 'border-[#087F8C]/20 bg-gradient-to-br from-white via-white to-[#F0FAFA]'
                : 'border-[#E4DDD1] bg-white'
          }`}
        >
          {message.isWelcome && (
            <p className="mb-1 flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#087F8C]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#087F8C]" />
              {ui.welcomeEyebrow}
            </p>
          )}
          <ChatRichText text={message.text} onNavigate={onNavigate} />
          {message.links && message.links.length > 0 && (
            <ChatActionLinks links={message.links} onNavigate={onNavigate} />
          )}
          {(message.isError || message.retryable) && (
            <button
              type="button"
              onClick={onRetry}
              className={`mt-2 inline-flex min-h-[30px] items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                message.isError
                  ? 'border-[#C81E3A]/30 bg-white text-[#B6092F] hover:bg-[#C81E3A] hover:text-white focus-visible:ring-[#C81E3A]/50'
                  : 'border-[#087F8C]/30 bg-[#F0FAFA] text-[#00646F] hover:bg-[#087F8C] hover:text-white focus-visible:ring-[#087F8C]/50'
              }`}
            >
              <RotateCcw className="h-3 w-3" />
              {ui.retry}
            </button>
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 pl-1">
          {sourceBadge && (
            <span
              className={`inline-flex items-center rounded-full border px-1.5 py-[1px] text-[9.5px] font-bold tracking-wide ${sourceBadge.className}`}
            >
              {sourceBadge.label}
            </span>
          )}
          {time && (
            <span title={fullTime} className="text-[10px] font-medium text-[#7B8797]">
              {time}
            </span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copyLabel}
            title={copyLabel}
            className={`inline-flex min-h-[24px] items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40 ${
              copyState === 'copied'
                ? 'text-[#087F8C]'
                : copyState === 'failed'
                  ? 'text-[#B6092F]'
                  : 'text-[#7B8797] hover:bg-[#087F8C]/5 hover:text-[#00646F]'
            }`}
          >
            {copyState === 'copied' ? (
              <Check className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
            <span aria-live="polite">{copyLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
