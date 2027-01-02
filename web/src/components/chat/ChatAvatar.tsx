import React, { useState } from 'react';

const AVATAR_WEBP_SRCSET = [
  '/brand/chat-assistant-avatar-64.webp 64w',
  '/brand/chat-assistant-avatar-128.webp 128w',
  '/brand/chat-assistant-avatar-192.webp 192w',
  '/brand/chat-assistant-avatar.webp 320w',
].join(', ');
const AVATAR_PNG_SRC = '/brand/chat-assistant-avatar.png';
const FALLBACK_SRC = '/brand/kkk-mark-teal.png';

interface ChatAvatarProps {
  size?: number;
  /** Extra classes for the outer circular frame. */
  className?: string;
  /** When true, show the framed ring treatment. */
  framed?: boolean;
}

/**
 * Circular Sagar Basnet avatar with responsive WebP sources and a PNG
 * fallback. Falls back to the official KKK mark if an optimized asset is
 * missing or fails to load (never breaks the chat).
 */
export const ChatAvatar: React.FC<ChatAvatarProps> = ({ size = 40, className = '', framed = true }) => {
  const [failed, setFailed] = useState(false);
  const dimension = { width: size, height: size };

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_35%,#FFFFFF_0%,#EAF6F7_72%,#D2ECEF_100%)] ${
        framed ? 'ring-2 ring-[#1499A8]/45 ring-offset-1 ring-offset-white/80' : ''
      } ${className}`}
      style={dimension}
      aria-hidden="true"
    >
      {!failed ? (
        <picture className="h-full w-full">
          {/* Responsive WebP variants (2–9 KB each) with PNG fallback. */}
          <source srcSet={AVATAR_WEBP_SRCSET} sizes={`${size}px`} type="image/webp" />
          <img
            src={AVATAR_PNG_SRC}
            alt=""
            width={size}
            height={size}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
            className="h-full w-full scale-[1.03] object-cover object-top"
          />
        </picture>
      ) : (
        <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0B1528] p-[18%]">
          <img
            src={FALLBACK_SRC}
            alt=""
            width={size}
            height={size}
            draggable={false}
            className="h-full w-full object-contain"
          />
        </span>
      )}
    </span>
  );
};
