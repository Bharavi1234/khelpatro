import React from 'react';
import { MessageCircle } from 'lucide-react';
import { ChatAvatar } from './ChatAvatar';

interface ChatLauncherProps {
  isOpen: boolean;
  unread: number;
  onToggle: () => void;
}

/** Bottom-right floating button: circular Sagar Basnet avatar + chat badge. */
export const ChatLauncher: React.FC<ChatLauncherProps> = ({ isOpen, unread, onToggle }) => {
  return (
    <button
      id="kkk-chat-launcher"
      type="button"
      onClick={onToggle}
      aria-label={isOpen ? 'Close Khel Ko Kura Assistant' : 'Open Khel Ko Kura Assistant chat'}
      aria-expanded={isOpen}
      aria-controls="kkk-chat-panel"
      data-open={isOpen}
      title="Chat with Khel Ko Kura Assistant"
      className="kkk-chat-launcher fixed right-[max(1.05rem,env(safe-area-inset-right))] z-[95] inline-flex h-[62px] w-[62px] items-center justify-center rounded-full bg-gradient-to-br from-white to-[#F1F7F7] p-[3px] shadow-[0_14px_36px_-10px_rgba(7,16,32,0.6),0_0_0_1px_rgba(11,21,40,0.08),0_0_0_4px_rgba(20,153,168,0.08)] transition-transform duration-200 ease-out hover:scale-[1.06] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1499A8]/55 active:scale-95 sm:right-6 sm:h-[68px] sm:w-[68px]"
    >
      <ChatAvatar size={56} framed={false} className="rounded-full sm:!h-[62px] sm:!w-[62px]" />

      {/* Chat affordance badge */}
      <span className="absolute -bottom-0.5 -right-0.5 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-gradient-to-br from-[#1499A8] to-[#087F8C] text-white shadow-sm ring-[2.5px] ring-white">
        <MessageCircle className="h-3 w-3" strokeWidth={2.4} />
      </span>

      {/* Unread count */}
      {unread > 0 && (
        <span
          aria-label={`${unread} unread messages`}
          className="absolute -left-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C81E3A] px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white"
        >
          {unread > 9 ? '9+' : unread}
        </span>
      )}
    </button>
  );
};
