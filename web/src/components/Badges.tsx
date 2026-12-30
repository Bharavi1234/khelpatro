import React from 'react';
import { CircleDot, Trophy, Volleyball } from 'lucide-react';
import type { Language, MatchStatus, SportType } from '../data/types';
import { getSportLabel, getStatusLabel } from '../utils/i18n';

export const SPORT_STYLES: Record<SportType, { bg: string; text: string; dot: string; border: string }> = {
  cricket: {
    bg: 'bg-[#EBF2FD]',
    text: 'text-[#0752C7]',
    dot: 'bg-[#0752C7]',
    border: 'border-[#0752C7]/20',
  },
  football: {
    bg: 'bg-[#FDECEC]',
    text: 'text-[#E33437]',
    dot: 'bg-[#E33437]',
    border: 'border-[#E33437]/20',
  },
  volleyball: {
    bg: 'bg-[#EEF2FF]',
    text: 'text-[#3730A3]',
    dot: 'bg-[#3730A3]',
    border: 'border-[#3730A3]/20',
  },
};

export const SportIcon: React.FC<{ sport: SportType; className?: string }> = ({
  sport,
  className = 'h-3.5 w-3.5',
}) => {
  if (sport === 'cricket') return <Trophy className={className} />;
  if (sport === 'football') return <CircleDot className={className} />;
  return <Volleyball className={className} />;
};

export const SportBadge: React.FC<{
  sport: SportType;
  lang: Language;
  size?: 'sm' | 'md';
  label?: string;
}> = ({ sport, lang, size = 'sm', label }) => {
  const style = SPORT_STYLES[sport];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold ${style.bg} ${style.text} ${
        size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {label ?? getSportLabel(sport, lang)}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: MatchStatus; lang: Language }> = ({ status, lang }) => {
  if (status === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E33437] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-white animate-live-dot" />
        {getStatusLabel(status, lang)}
      </span>
    );
  }
  if (status === 'upcoming') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF2FD] px-2.5 py-0.5 text-[11px] font-semibold text-[#0752C7]">
        {getStatusLabel(status, lang)}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF1F6] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B566C]">
      {getStatusLabel(status, lang)}
    </span>
  );
};

export const TeamEmblem: React.FC<{
  flag: string;
  shortCode: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ flag, shortCode, color, size = 'md' }) => {
  const isEmoji = /\p{Extended_Pictographic}/u.test(flag);
  const dim =
    size === 'sm'
      ? 'h-8 w-8 text-xs'
      : size === 'lg'
        ? 'h-14 w-14 text-2xl'
        : 'h-10 w-10 text-base';

  if (isEmoji) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#E2E7F0] bg-[#F8FAFE] ${dim}`}
        aria-hidden="true"
      >
        {flag}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-extrabold text-white shadow-sm ${dim} ${
        size === 'lg' ? 'text-base' : size === 'sm' ? 'text-[10px]' : 'text-xs'
      }`}
      style={{ backgroundColor: color || '#0752C7' }}
      aria-hidden="true"
    >
      {shortCode.slice(0, 3)}
    </span>
  );
};
