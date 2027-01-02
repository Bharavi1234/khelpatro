import React from 'react';
import { ChatAvatar } from './ChatAvatar';

interface TypingIndicatorProps {
  label?: string;
  assistantName?: string;
}

/** Three-dot typing indicator shown while the assistant is preparing a reply. */
export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  label = 'Typing',
  assistantName = 'Khel Ko Kura Assistant',
}) => {
  return (
    <div
      className="kkk-chat-msg flex items-start gap-2.5"
      role="status"
      aria-label={`${assistantName}: ${label}`}
    >
      <ChatAvatar size={30} className="mt-0.5" />
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-[#E4DDD1] bg-white px-4 py-3 shadow-sm">
        <span className="kkk-chat-dot h-2 w-2 rounded-full bg-[#087F8C]" style={{ animationDelay: '0ms' }} />
        <span className="kkk-chat-dot h-2 w-2 rounded-full bg-[#087F8C]" style={{ animationDelay: '150ms' }} />
        <span className="kkk-chat-dot h-2 w-2 rounded-full bg-[#087F8C]" style={{ animationDelay: '300ms' }} />
        <span className="sr-only">{label}</span>
      </div>
    </div>
  );
};
