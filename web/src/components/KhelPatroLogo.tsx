import React from 'react';

interface KhelPatroLogoProps {
  compact?: boolean;
  inverted?: boolean;
  className?: string;
}

/**
 * Official Khelpatro emblem matching the mobile app reference:
 * circular blue calendar ring with two binding tabs, sweeping red sports
 * swoosh inside, and Red "Khel" + Blue "patro" wordmark.
 */
export const KhelPatroLogo: React.FC<KhelPatroLogoProps> = ({
  compact = false,
  inverted = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" aria-hidden="true">
          {/* Top calendar ring tabs */}
          <rect
            x="19"
            y="5"
            width="5"
            height="10"
            rx="2.5"
            transform="rotate(-12 19 5)"
            fill={inverted ? '#FFFFFF' : '#0752C7'}
          />
          <rect
            x="40"
            y="4"
            width="5"
            height="10"
            rx="2.5"
            transform="rotate(12 40 4)"
            fill={inverted ? '#FFFFFF' : '#0752C7'}
          />
          {/* Blue circular calendar badge */}
          <circle
            cx="32"
            cy="34"
            r="23"
            fill={inverted ? 'rgba(255,255,255,0.12)' : '#FFFFFF'}
            stroke={inverted ? '#FFFFFF' : '#0752C7'}
            strokeWidth="5"
          />
          {/* Inner top blue calendar arc accent */}
          <path
            d="M15 24C19.5 17.5 25.5 15 32 15C38.5 15 44.5 17.5 49 24"
            stroke={inverted ? '#93C5FD' : '#0752C7'}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* Sweeping red dynamic runner/ball swoosh */}
          <path
            d="M11 38.5C21 35 30 30 47 22.5"
            stroke="#E33437"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M21 48C26 40 31.5 34.5 43.5 31.5"
            stroke="#E33437"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="38" cy="24" r="3.4" fill="#E33437" />
        </svg>
      </div>

      {!compact && (
        <span className="text-[21px] font-extrabold tracking-tight leading-none">
          <span className={inverted ? 'text-[#FF6B6E]' : 'text-[#E33437]'}>Khel</span>
          <span className={inverted ? 'text-white' : 'text-[#0752C7]'}>patro</span>
        </span>
      )}
    </div>
  );
};
