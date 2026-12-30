import React from 'react';
import type { Language, SportFilter } from '../data/types';
import { formatNumber } from '../utils/bsCalendar';
import { getSportLabel } from '../utils/i18n';

interface SportFilterPillsProps {
  value: SportFilter;
  onChange: (value: SportFilter) => void;
  lang: Language;
  counts?: Partial<Record<SportFilter, number>>;
}

const OPTIONS: SportFilter[] = ['all', 'cricket', 'football', 'volleyball'];

export const SportFilterPills: React.FC<SportFilterPillsProps> = ({
  value,
  onChange,
  lang,
  counts,
}) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
      {OPTIONS.map((opt) => {
        const active = value === opt;
        const count = counts?.[opt];
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all border ${
              active
                ? 'border-[#0752C7] bg-[#0752C7] text-white shadow-sm'
                : 'border-[#E2E7F0] bg-white text-[#101D3B]/80 hover:border-[#0752C7]/40 hover:text-[#0752C7]'
            }`}
          >
            <span>{getSportLabel(opt, lang)}</span>
            {typeof count === 'number' && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                  active ? 'bg-white/20 text-white' : 'bg-[#F5F7FC] text-[#788398]'
                }`}
              >
                {formatNumber(count, lang)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
