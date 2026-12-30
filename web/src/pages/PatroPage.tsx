import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SportFilter } from '../data/types';
import {
  BS_MONTHS_EN,
  BS_MONTHS_NE,
  formatAdDateDisplay,
  formatBsDateDisplay,
  formatNumber,
  getBsMonthGrid,
  getBsYearOptions,
  getDaysInBsMonth,
  getEnglishMonthSpan,
  getMonthName,
  getTodayBs,
  getWeekdayName,
  isoToBs,
  shiftBsMonth,
} from '../utils/bsCalendar';
import { UI_TEXT } from '../utils/i18n';
import { SportFilterPills } from '../components/SportFilterPills';
import { MatchCard } from '../components/MatchCard';
import { DemoDataBanner } from '../components/DemoDataBanner';

export const PatroPage: React.FC = () => {
  const { lang, matches, calendarEvents } = useApp();
  const [searchParams] = useSearchParams();
  const todayBs = useMemo(() => getTodayBs(), []);

  const initialSport = (searchParams.get('sport') as SportFilter) || 'all';
  const [sportFilter, setSportFilter] = useState<SportFilter>(
    ['all', 'cricket', 'football', 'volleyball'].includes(initialSport) ? initialSport : 'all'
  );
  const [viewYear, setViewYear] = useState(todayBs.year);
  const [viewMonth, setViewMonth] = useState(todayBs.month);
  const [selectedIso, setSelectedIso] = useState(todayBs.isoDate);

  const yearOptions = useMemo(() => getBsYearOptions(), []);
  const grid = useMemo(() => getBsMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);
  const monthDaysCount = useMemo(() => getDaysInBsMonth(viewYear, viewMonth), [viewYear, viewMonth]);
  const englishSpan = useMemo(() => getEnglishMonthSpan(viewYear, viewMonth), [viewYear, viewMonth]);

  const filteredMatches = useMemo(() => {
    if (sportFilter === 'all') return matches;
    return matches.filter((m) => m.sport === sportFilter);
  }, [matches, sportFilter]);

  const matchesByIso = useMemo(() => {
    const map: Record<string, typeof matches> = {};
    for (const m of filteredMatches) {
      if (!map[m.isoDate]) map[m.isoDate] = [];
      map[m.isoDate].push(m);
    }
    return map;
  }, [filteredMatches]);

  const eventsByIso = useMemo(() => {
    const map: Record<string, typeof calendarEvents> = {};
    for (const ev of calendarEvents) {
      if (sportFilter !== 'all' && ev.sport !== 'general' && ev.sport !== sportFilter) continue;
      if (!map[ev.isoDate]) map[ev.isoDate] = [];
      map[ev.isoDate].push(ev);
    }
    return map;
  }, [calendarEvents, sportFilter]);

  const selectedInfo = useMemo(() => isoToBs(selectedIso), [selectedIso]);
  const selectedMatches = useMemo(
    () => (matchesByIso[selectedIso] ?? []).sort((a, b) => a.startTimeNpt.localeCompare(b.startTimeNpt)),
    [matchesByIso, selectedIso]
  );
  const selectedCalEvents = useMemo(() => eventsByIso[selectedIso] ?? [], [eventsByIso, selectedIso]);

  const monthCounts = useMemo(() => {
    const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
    const inMonth = matches.filter((m) => m.bsDate.startsWith(monthPrefix));
    return {
      all: inMonth.length,
      cricket: inMonth.filter((m) => m.sport === 'cricket').length,
      football: inMonth.filter((m) => m.sport === 'football').length,
      volleyball: inMonth.filter((m) => m.sport === 'volleyball').length,
    };
  }, [matches, viewYear, viewMonth]);

  const handleShiftMonth = (delta: number) => {
    const next = shiftBsMonth(viewYear, viewMonth, delta);
    setViewYear(next.year);
    setViewMonth(next.month);
  };

  const goToday = () => {
    setViewYear(todayBs.year);
    setViewMonth(todayBs.month);
    setSelectedIso(todayBs.isoDate);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 space-y-5 pb-24 md:pb-12">
      {/* Top heading row matching Reference Screenshot 2 */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101D3B]">
            {getMonthName(viewMonth, lang)} {formatNumber(viewYear, lang)}
          </h1>
          <p className="mt-0.5 text-sm font-medium text-[#788398]">
            {englishSpan} · {formatNumber(monthDaysCount, lang)}{' '}
            {lang === 'ne' ? 'दिन' : 'days'}
          </p>
        </div>

        <button
          type="button"
          onClick={goToday}
          className="mt-1 shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-[#0752C7] transition-colors hover:bg-[#EBF2FD]"
        >
          {UI_TEXT.today[lang]}
        </button>
      </div>

      {/* Sport Filters */}
      <SportFilterPills
        value={sportFilter}
        onChange={setSportFilter}
        lang={lang}
        counts={monthCounts}
      />

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Clean Airy Calendar Card matching Screenshot 2 */}
        <section className="lg:col-span-7 rounded-3xl border border-[#E2E7F0] bg-white p-4 sm:p-6 shadow-card">
          {/* Month / Year Switcher */}
          <div className="mb-4 flex items-center justify-between gap-2 pb-3 border-b border-[#F1F4FA]">
            <button
              type="button"
              onClick={() => handleShiftMonth(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E7F0] text-[#101D3B] hover:border-[#0752C7] hover:bg-[#EBF2FD] hover:text-[#0752C7]"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                aria-label="Select BS month"
                className="h-9 rounded-full border border-[#E2E7F0] bg-[#F5F7FC] px-3.5 text-sm font-bold text-[#101D3B] focus:border-[#0752C7] focus:outline-none"
              >
                {(lang === 'ne' ? BS_MONTHS_NE : BS_MONTHS_EN).map((m, idx) => (
                  <option key={m} value={idx}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                aria-label="Select BS year"
                className="h-9 rounded-full border border-[#E2E7F0] bg-[#F5F7FC] px-3.5 text-sm font-bold text-[#101D3B] focus:border-[#0752C7] focus:outline-none"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {formatNumber(y, lang)}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => handleShiftMonth(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E7F0] text-[#101D3B] hover:border-[#0752C7] hover:bg-[#EBF2FD] hover:text-[#0752C7]"
              aria-label="Next month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Row */}
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {[0, 1, 2, 3, 4, 5, 6].map((wd) => (
              <div
                key={wd}
                className={`py-1 text-xs font-semibold ${
                  wd === 6 ? 'text-[#E33437]' : 'text-[#788398]'
                }`}
              >
                {getWeekdayName(wd, lang, true)}
              </div>
            ))}
          </div>

          {/* Screenshot 2 Styled Borderless Cells with Soft Blue Event Tiles */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {grid.map((cell) => {
              const dayMatches = matchesByIso[cell.info.isoDate] ?? [];
              const dayEvents = eventsByIso[cell.info.isoDate] ?? [];
              const hasHoliday = dayEvents.some((e) => e.isHoliday);
              const isSelected = cell.info.isoDate === selectedIso;
              const hasSports = dayMatches.length > 0;

              return (
                <button
                  key={cell.info.isoDate}
                  type="button"
                  onClick={() => {
                    setSelectedIso(cell.info.isoDate);
                    if (!cell.isCurrentMonth) {
                      setViewYear(cell.info.year);
                      setViewMonth(cell.info.month);
                    }
                  }}
                  title={`${formatBsDateDisplay(cell.info, lang)} (${formatAdDateDisplay(cell.info.gregorian)})`}
                  className={`relative flex aspect-square flex-col items-center justify-center rounded-2xl transition-all ${
                    isSelected
                      ? 'bg-[#0752C7] text-white shadow-sm'
                      : !cell.isCurrentMonth
                        ? 'text-[#788398]/35 hover:bg-[#F5F7FC]'
                        : hasSports
                          ? 'bg-[#EEF4FD] text-[#0752C7] hover:bg-[#DCEAFE]'
                          : cell.isToday
                            ? 'bg-[#EEF4FD] text-[#0752C7] ring-1 ring-[#0752C7]/40'
                            : hasHoliday
                              ? 'text-[#E33437] hover:bg-[#FDECEC]/60'
                              : cell.isSaturday
                                ? 'text-[#101D3B] hover:bg-[#F5F7FC]'
                                : 'text-[#101D3B] hover:bg-[#F5F7FC]'
                  }`}
                >
                  <span className="text-[15px] sm:text-lg font-bold leading-none">
                    {formatNumber(cell.info.day, lang)}
                  </span>
                  <span
                    className={`mt-0.5 text-[9px] font-medium leading-none ${
                      isSelected
                        ? 'text-blue-100/90'
                        : !cell.isCurrentMonth
                          ? 'text-[#788398]/30'
                          : 'text-[#788398]/80'
                    }`}
                  >
                    {cell.info.gregorian.getDate()}
                  </span>

                  {/* Event Dot directly below numeral (matching Screenshot 2) */}
                  <div className="mt-1 flex h-1.5 items-center justify-center gap-0.5">
                    {hasSports ? (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-[#0752C7]'
                        }`}
                      />
                    ) : hasHoliday ? (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? 'bg-[#FFD6D6]' : 'bg-[#E33437]'
                        }`}
                      />
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Centered Legend matching Reference Screenshot 2 */}
          <div className="mt-5 flex items-center justify-center gap-5 border-t border-[#F1F4FA] pt-3.5 text-xs font-bold text-[#0752C7]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0752C7]" />
              {lang === 'ne' ? 'खेल हुने दिन' : 'Match Day'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#E33437]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E33437]" />
              {lang === 'ne' ? 'बिदा / पर्व' : 'Holiday / Event'}
            </span>
          </div>
        </section>

        {/* Selected Date Schedule Panel matching Screenshot 2 bottom */}
        <aside className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="px-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#101D3B]">
              {formatBsDateDisplay(selectedInfo, lang, false)} •{' '}
              {getWeekdayName(selectedInfo.weekDay, lang)}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#788398]">
              {formatAdDateDisplay(selectedInfo.gregorian)} • {UI_TEXT.nepalTime[lang]}
              {selectedMatches.length > 0 &&
                ` • ${formatNumber(selectedMatches.length, lang)} ${
                  lang === 'ne' ? 'खेल' : 'matches'
                }`}
            </p>
          </div>

          {selectedCalEvents.length > 0 && (
            <div className="space-y-2">
              {selectedCalEvents.map((ev) => (
                <div
                  key={ev.id}
                  className={`flex items-start gap-2.5 rounded-2xl border p-3.5 ${
                    ev.isHoliday
                      ? 'border-[#E33437]/25 bg-[#FDECEC]/65'
                      : 'border-[#0752C7]/20 bg-[#EBF2FD]/65'
                  }`}
                >
                  <Sparkles
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      ev.isHoliday ? 'text-[#E33437]' : 'text-[#0752C7]'
                    }`}
                  />
                  <div>
                    <div className="text-sm font-bold text-[#101D3B]">{ev.title[lang]}</div>
                    {(ev.tithi || ev.note) && (
                      <p className="mt-0.5 text-xs text-[#4B566C]">
                        {ev.tithi ? `${ev.tithi} · ` : ''}
                        {ev.note?.[lang]}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-3">
            {selectedMatches.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center text-sm text-[#788398]">
                {UI_TEXT.noMatchesFound[lang]}
              </div>
            ) : (
              selectedMatches.map((m) => (
                <MatchCard key={m.id} match={m} lang={lang} />
              ))
            )}
          </div>
        </aside>
      </div>

      <DemoDataBanner />
    </main>
  );
};
