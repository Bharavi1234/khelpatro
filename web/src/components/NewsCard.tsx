import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import type { Language, NewsArticle } from '../data/types';
import { formatRelativeTime } from '../utils/bsCalendar';
import { getSportLabel } from '../utils/i18n';
import { SportBadge } from './Badges';

interface NewsCardProps {
  article: NewsArticle;
  lang: Language;
  variant?: 'default' | 'featured' | 'horizontal';
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  lang,
  variant = 'default',
}) => {
  if (variant === 'featured') {
    return (
      <Link
        to={`/news/${article.id}`}
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#E2E7F0] bg-[#101D3B] shadow-card transition-all hover:shadow-card-hover min-h-[270px] sm:min-h-[320px]"
      >
        <img
          src={article.imageUrl}
          alt={article.title[lang]}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101D3B] via-[#101D3B]/55 to-transparent" />
        <div className="relative mt-auto p-5 sm:p-6 text-white">
          <div className="mb-2.5 flex items-center gap-2">
            <SportBadge
              sport={article.sport}
              lang={lang}
              label={article.categoryLabel[lang]}
            />
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold leading-snug tracking-tight group-hover:text-blue-200 transition-colors">
            {article.title[lang]}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs sm:text-sm text-white/80 leading-relaxed">
            {article.summary[lang]}
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-white/75">
            <span className="font-semibold text-white/95">{article.publisher}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>•</span>
            <span>{formatRelativeTime(article.publishedAtIso, lang)}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    /* Exact horizontal card style matching Reference Screenshot 1 */
    return (
      <Link
        to={`/news/${article.id}`}
        className="group flex items-center gap-4 rounded-2xl border border-[#E2E7F0] bg-white p-3.5 shadow-card transition-all hover:-translate-y-0.5 hover:border-[#0752C7]/30 hover:shadow-card-hover"
      >
        <div className="h-[88px] w-[88px] sm:h-[96px] sm:w-[116px] shrink-0 overflow-hidden rounded-2xl bg-[#EEF2FA]">
          <img
            src={article.imageUrl}
            alt={article.title[lang]}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
          <span className="text-xs font-bold text-[#0752C7]">
            {getSportLabel(article.sport, lang)}
          </span>
          <h3 className="line-clamp-2 text-[15px] sm:text-base font-extrabold leading-snug text-[#101D3B] group-hover:text-[#0752C7] transition-colors">
            {article.title[lang]}
          </h3>
          <div className="flex items-center gap-1 text-xs font-medium text-[#788398]">
            <span className="truncate">{article.publisher}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            <span>•</span>
            <span className="shrink-0">{formatRelativeTime(article.publishedAtIso, lang)}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/news/${article.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E7F0] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EEF2FA]">
        <img
          src={article.imageUrl}
          alt={article.title[lang]}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-bold text-[#0752C7]">
          {getSportLabel(article.sport, lang)}
        </span>
        <h3 className="mt-1 line-clamp-2 text-[15px] font-extrabold leading-snug text-[#101D3B] group-hover:text-[#0752C7] transition-colors">
          {article.title[lang]}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#788398]">
          {article.summary[lang]}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3.5 text-[11px] text-[#788398]">
          <span className="inline-flex items-center gap-0.5 font-semibold text-[#101D3B]/75 truncate">
            {article.publisher}
            <ArrowUpRight className="h-3 w-3 shrink-0" />
          </span>
          <span className="inline-flex shrink-0 items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatRelativeTime(article.publishedAtIso, lang)}
          </span>
        </div>
      </div>
    </Link>
  );
};
