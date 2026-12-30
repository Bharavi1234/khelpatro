import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Tv } from 'lucide-react';
import type { Language, Match } from '../data/types';
import { formatBsKeyDisplay, formatNumber } from '../utils/bsCalendar';
import { getSportLabel, UI_TEXT } from '../utils/i18n';
import { SportIcon, StatusBadge, TeamEmblem } from './Badges';

interface MatchCardProps {
  match: Match;
  lang: Language;
  showDate?: boolean;
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, lang, showDate = false }) => {
  const isLive = match.status === 'live';
  const isUpcoming = match.status === 'upcoming';
  const formattedTime = lang === 'ne' ? formatNumber(match.startTimeNpt, 'ne') : match.startTimeNpt;

  return (
    <Link
      to={`/match/${match.id}`}
      className={`group block overflow-hidden rounded-2xl border bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover ${
        isLive ? 'border-[#E33437]/30 ring-1 ring-[#E33437]/10' : 'border-[#E2E7F0]'
      }`}
    >
      {/* Top Row: Sport icon + Competition + Sport/Status + Chevron (matching Screenshot 3 & 4) */}
      <div className="flex items-center justify-between gap-2 border-b border-[#F1F4FA] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`shrink-0 ${
              match.sport === 'football'
                ? 'text-[#E33437]'
                : match.sport === 'volleyball'
                  ? 'text-[#3730A3]'
                  : 'text-[#0752C7]'
            }`}
          >
            <SportIcon sport={match.sport} className="h-4 w-4" />
          </span>
          <span className="truncate text-xs sm:text-[13px] font-bold text-[#101D3B]">
            {match.tournamentName[lang]}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {isLive ? (
            <StatusBadge status="live" lang={lang} />
          ) : (
            <span className="text-[11px] font-semibold text-[#788398]">
              {getSportLabel(match.sport, lang)}
            </span>
          )}
          <ChevronRight className="h-4 w-4 text-[#788398] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0752C7]" />
        </div>
      </div>

      {/* Center Content */}
      <div className="px-4 py-4">
        {isUpcoming ? (
          /* Exact 3-column centered layout from Reference Screenshot 3 */
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="flex flex-col items-center text-center min-w-0">
              <TeamEmblem
                flag={match.homeTeam.flag}
                shortCode={match.homeTeam.shortCode}
                color={match.homeTeam.color}
                size="md"
              />
              <span className="mt-2 w-full truncate text-xs sm:text-sm font-bold text-[#101D3B]">
                {lang === 'ne' ? match.homeTeam.nameNe : match.homeTeam.name}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center px-2 text-center">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#101D3B] tabular-nums leading-none">
                {formattedTime}
              </span>
              <span className="mt-1 text-[11px] font-medium text-[#788398]">
                {showDate ? formatBsKeyDisplay(match.bsDate, lang, false) : UI_TEXT.nepalTime[lang]}
              </span>
            </div>

            <div className="flex flex-col items-center text-center min-w-0">
              <TeamEmblem
                flag={match.awayTeam.flag}
                shortCode={match.awayTeam.shortCode}
                color={match.awayTeam.color}
                size="md"
              />
              <span className="mt-2 w-full truncate text-xs sm:text-sm font-bold text-[#101D3B]">
                {lang === 'ne' ? match.awayTeam.nameNe : match.awayTeam.name}
              </span>
            </div>
          </div>
        ) : (
          /* Live / Completed score rows */
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <TeamEmblem
                  flag={match.homeTeam.flag}
                  shortCode={match.homeTeam.shortCode}
                  color={match.homeTeam.color}
                  size="sm"
                />
                <span className="truncate text-[15px] font-bold text-[#101D3B]">
                  {lang === 'ne' ? match.homeTeam.nameNe : match.homeTeam.name}
                </span>
              </div>
              <div className="flex shrink-0 items-baseline gap-1.5 tabular-nums">
                <span className="text-lg font-extrabold text-[#101D3B]">
                  {match.homeTeam.scoreDisplay ?? '—'}
                </span>
                {match.homeTeam.subScore && (
                  <span className="text-[11px] font-medium text-[#788398]">
                    {match.homeTeam.subScore}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <TeamEmblem
                  flag={match.awayTeam.flag}
                  shortCode={match.awayTeam.shortCode}
                  color={match.awayTeam.color}
                  size="sm"
                />
                <span className="truncate text-[15px] font-bold text-[#101D3B]">
                  {lang === 'ne' ? match.awayTeam.nameNe : match.awayTeam.name}
                </span>
              </div>
              <div className="flex shrink-0 items-baseline gap-1.5 tabular-nums">
                <span className="text-lg font-extrabold text-[#101D3B]">
                  {match.awayTeam.scoreDisplay ?? '—'}
                </span>
                {match.awayTeam.subScore && (
                  <span className="text-[11px] font-medium text-[#788398]">
                    {match.awayTeam.subScore}
                  </span>
                )}
              </div>
            </div>

            {(match.liveText || match.resultNote) && (
              <div
                className={`mt-2 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  isLive
                    ? 'bg-[#FDECEC] text-[#B91C1C]'
                    : 'bg-[#F5F7FC] text-[#4B566C]'
                }`}
              >
                {isLive ? match.liveText?.[lang] : match.resultNote?.[lang]}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Broadcast Bar (matching Screenshot 3) */}
      {(match.broadcast || showDate) && (
        <div className="flex items-center justify-between border-t border-[#F1F4FA] bg-[#FAFBFD] px-4 py-2 text-[11px] font-medium text-[#788398]">
          {match.broadcast ? (
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <Tv className="h-3.5 w-3.5 shrink-0 text-[#0752C7]" />
              <span className="truncate text-[#4B566C]">{match.broadcast}</span>
            </span>
          ) : (
            <span>{UI_TEXT.nepalTime[lang]}</span>
          )}
          <span className="shrink-0 font-semibold text-[#0752C7]">
            {showDate && !isUpcoming
              ? formatBsKeyDisplay(match.bsDate, lang, false)
              : isUpcoming
                ? UI_TEXT.upcoming[lang]
                : UI_TEXT.completed[lang]}
          </span>
        </div>
      )}
    </Link>
  );
};
