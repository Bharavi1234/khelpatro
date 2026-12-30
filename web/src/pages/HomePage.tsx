import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SportFilter } from '../data/types';
import {
  addDaysToIso,
  formatAdDateDisplay,
  formatBsDateDisplay,
  formatNumber,
  getBsMonthGrid,
  getMonthName,
  getNepaliWeek,
  getTodayBs,
  getWeekdayName,
} from '../utils/bsCalendar';
import { getSportLabel, UI_TEXT } from '../utils/i18n';
import { MatchCard } from '../components/MatchCard';
import { NewsCard } from '../components/NewsCard';
import { SportFilterPills } from '../components/SportFilterPills';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { SportBadge, SportIcon } from '../components/Badges';

export const HomePage: React.FC = () => {
  const { lang, matches, news, tournaments, calendarEvents } = useApp();
  const todayBs = useMemo(() => getTodayBs(), []);

  const [weekAnchorIso, setWeekAnchorIso] = useState(todayBs.isoDate);
  const [selectedIso, setSelectedIso] = useState(todayBs.isoDate);
  const [sportFilter, setSportFilter] = useState<SportFilter>('all');

  const weekDays = useMemo(() => getNepaliWeek(weekAnchorIso), [weekAnchorIso]);
  const miniMonthGrid = useMemo(
    () => getBsMonthGrid(todayBs.year, todayBs.month),
    [todayBs.year, todayBs.month]
  );

  const matchesByIso = useMemo(() => {
    const map: Record<string, typeof matches> = {};
    for (const m of matches) {
      if (!map[m.isoDate]) map[m.isoDate] = [];
      map[m.isoDate].push(m);
    }
    return map;
  }, [matches]);

  const todayEvents = useMemo(
    () => matchesByIso[todayBs.isoDate] ?? [],
    [matchesByIso, todayBs.isoDate]
  );

  const todayCountsBySport = useMemo(
    () => ({
      football: todayEvents.filter((m) => m.sport === 'football').length,
      cricket: todayEvents.filter((m) => m.sport === 'cricket').length,
      volleyball: todayEvents.filter((m) => m.sport === 'volleyball').length,
    }),
    [todayEvents]
  );

  const selectedDayMatches = useMemo(() => {
    const list = matchesByIso[selectedIso] ?? [];
    if (sportFilter === 'all') return list;
    return list.filter((m) => m.sport === sportFilter);
  }, [matchesByIso, selectedIso, sportFilter]);

  const selectedCounts = useMemo(() => {
    const list = matchesByIso[selectedIso] ?? [];
    return {
      all: list.length,
      cricket: list.filter((m) => m.sport === 'cricket').length,
      football: list.filter((m) => m.sport === 'football').length,
      volleyball: list.filter((m) => m.sport === 'volleyball').length,
    };
  }, [matchesByIso, selectedIso]);

  const upcomingMatches = useMemo(
    () =>
      matches
        .filter((m) => m.status === 'upcoming' && m.isoDate !== selectedIso)
        .sort((a, b) => a.isoDate.localeCompare(b.isoDate) || a.startTimeNpt.localeCompare(b.startTimeNpt))
        .slice(0, 4),
    [matches, selectedIso]
  );

  const recentResults = useMemo(
    () =>
      matches
        .filter((m) => m.status === 'completed')
        .sort((a, b) => b.isoDate.localeCompare(a.isoDate))
        .slice(0, 3),
    [matches]
  );

  const featuredNews = useMemo(
    () => news.filter((n) => n.published).slice(0, 4),
    [news]
  );

  const todayHoliday = useMemo(
    () => calendarEvents.find((e) => e.isoDate === todayBs.isoDate && e.isHoliday),
    [calendarEvents, todayBs.isoDate]
  );

  const selectedDayInfo = useMemo(
    () =>
      weekDays.find((d) => d.isoDate === selectedIso) ??
      miniMonthGrid.find((c) => c.info.isoDate === selectedIso)?.info ??
      todayBs,
    [weekDays, miniMonthGrid, selectedIso, todayBs]
  );

  const isSelectedToday = selectedIso === todayBs.isoDate;

  return (
    <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 space-y-6 pb-24 md:pb-12">
      {/* 1. Blue Himalayan Sports Banner (matching Reference Screenshot 4) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0752C7] via-[#0645AC] to-[#0A2558] p-6 sm:p-8 lg:p-9 text-white shadow-banner">
        {/* Stylized Himalayan Peak + Stadium Floodlight Vector Artwork */}
        <svg
          className="pointer-events-none absolute right-0 bottom-0 h-full w-auto max-w-[68%] sm:max-w-[52%] select-none"
          viewBox="0 0 420 220"
          fill="none"
          preserveAspectRatio="xMaxYMax slice"
          aria-hidden="true"
        >
          {/* Soft ambient glow */}
          <circle cx="290" cy="70" r="95" fill="rgba(147, 197, 253, 0.16)" />
          {/* Distant ridge */}
          <path d="M120 220L215 110L295 170L365 115L420 165V220H120Z" fill="rgba(255,255,255,0.12)" />
          {/* Main snow-capped Himalayan peak */}
          <path d="M140 220L275 45L420 220H140Z" fill="#60A5FA" fillOpacity="0.45" />
          <path d="M275 45L345 220H420L275 45Z" fill="#0B3B91" fillOpacity="0.65" />
          {/* Snow cap highlight */}
          <path
            d="M275 45L232 102L252 96L266 112L284 95L302 109L316 98L275 45Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
          {/* Foreground dark navy ridge */}
          <path d="M0 220L155 155L255 190L360 135L420 175V220H0Z" fill="#101D3B" fillOpacity="0.58" />
          {/* Stadium Floodlight Tower */}
          <g transform="translate(345 55)">
            <rect x="20" y="38" width="5" height="125" fill="#101D3B" opacity="0.85" />
            <rect x="3" y="8" width="40" height="32" rx="5" fill="#101D3B" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* Light grid dots */}
            <circle cx="12" cy="17" r="2.6" fill="#FFFFFF" />
            <circle cx="23" cy="17" r="2.6" fill="#FFFFFF" />
            <circle cx="34" cy="17" r="2.6" fill="#FFFFFF" />
            <circle cx="12" cy="27" r="2.6" fill="#FFFFFF" />
            <circle cx="23" cy="27" r="2.6" fill="#FFFFFF" />
            <circle cx="34" cy="27" r="2.6" fill="#FFFFFF" />
          </g>
        </svg>

        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-100">
            <span className="h-2 w-2 rounded-full bg-[#FF5A5D] animate-live-dot" />
            <span>
              {lang === 'ne' ? 'आज' : 'Today'} • {getWeekdayName(todayBs.weekDay, lang)}
              {todayHoliday ? ` • ${todayHoliday.title[lang]}` : ''}
            </span>
          </div>

          <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-tight">
            {formatBsDateDisplay(todayBs, lang)}
          </h1>

          <p className="mt-2 text-sm sm:text-base font-medium text-blue-100/90">
            {formatAdDateDisplay(todayBs.gregorian)} • {formatNumber(todayEvents.length, lang)}{' '}
            {lang === 'ne' ? 'खेल' : 'matches today'}
          </p>
        </div>
      </section>

      {/* 2. Calendar Overview Card (Screenshot 4 mini-month + Screenshot 3 weekly strip) */}
      <section className="rounded-3xl border border-[#E2E7F0] bg-white p-5 sm:p-6 shadow-card">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          {/* Left: Event count + Category breakdown */}
          <div className="md:col-span-4 space-y-3">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0752C7] leading-none">
                {formatNumber(todayEvents.length, lang)}{' '}
                <span className="text-2xl sm:text-3xl">{lang === 'ne' ? 'खेल' : 'Events'}</span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#788398]">
                {getMonthName(todayBs.month, lang)} {formatNumber(todayBs.year, lang)} •{' '}
                {UI_TEXT.todaysSports[lang]}
              </p>
            </div>

            <div className="space-y-2 pt-1">
              {(['football', 'cricket', 'volleyball'] as const).map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => setSportFilter(sport)}
                  className="flex w-full max-w-[200px] items-center justify-between rounded-xl border border-transparent px-2 py-1 text-sm font-semibold text-[#101D3B] transition-colors hover:border-[#E2E7F0] hover:bg-[#F5F7FC]"
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={
                        sport === 'football'
                          ? 'text-[#E33437]'
                          : sport === 'volleyball'
                            ? 'text-[#3730A3]'
                            : 'text-[#0752C7]'
                      }
                    >
                      <SportIcon sport={sport} className="h-4 w-4" />
                    </span>
                    {getSportLabel(sport, lang)}
                  </span>
                  <span className="text-[#788398] font-bold">
                    • {formatNumber(todayCountsBySport[sport], lang)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Compact BS Mini-Calendar (Desktop/Tablet) matching Screenshot 4 */}
          <div className="hidden md:block md:col-span-8 md:border-l md:border-[#F0F3F9] md:pl-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#788398]">
                {getMonthName(todayBs.month, lang)} {formatNumber(todayBs.year, lang)}
              </span>
              <Link
                to="/patro"
                className="text-xs font-bold text-[#0752C7] hover:underline"
              >
                {UI_TEXT.openPatro[lang]} ›
              </Link>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#788398] mb-1">
              {[0, 1, 2, 3, 4, 5, 6].map((wd) => (
                <div key={wd}>{getWeekdayName(wd, lang, true)}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {miniMonthGrid.map((cell) => {
                const hasEvents = (matchesByIso[cell.info.isoDate] ?? []).length > 0;
                const isSelected = cell.info.isoDate === selectedIso;
                return (
                  <button
                    key={cell.info.isoDate}
                    type="button"
                    onClick={() => setSelectedIso(cell.info.isoDate)}
                    className={`relative flex h-9 flex-col items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#0752C7] text-white shadow-sm'
                        : !cell.isCurrentMonth
                          ? 'text-[#788398]/30'
                          : hasEvents
                            ? 'bg-[#EEF4FD] text-[#0752C7] hover:bg-[#DCEAFE]'
                            : 'text-[#101D3B] hover:bg-[#F5F7FC]'
                    }`}
                  >
                    <span>{formatNumber(cell.info.day, lang)}</span>
                    {hasEvents && (
                      <span
                        className={`mt-0.5 h-1 w-1 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-[#0752C7]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile: Horizontal Nepali Week Strip matching Screenshot 3 */}
          <div className="md:hidden space-y-2.5 border-t border-[#F0F3F9] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#788398]">
                {UI_TEXT.weekOverview[lang]}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setWeekAnchorIso((iso) => addDaysToIso(iso, -7))}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E7F0] text-[#101D3B]"
                  aria-label="Previous week"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setWeekAnchorIso((iso) => addDaysToIso(iso, 7))}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E7F0] text-[#101D3B]"
                  aria-label="Next week"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1">
              {weekDays.map((day) => {
                const isSelected = day.isoDate === selectedIso;
                const hasEvents = (matchesByIso[day.isoDate] ?? []).length > 0;
                return (
                  <button
                    key={day.isoDate}
                    type="button"
                    onClick={() => setSelectedIso(day.isoDate)}
                    className={`flex flex-col items-center justify-center rounded-2xl py-2.5 transition-all ${
                      isSelected
                        ? 'bg-[#0752C7] text-white shadow-sm'
                        : 'text-[#101D3B] hover:bg-[#F5F7FC]'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-semibold ${
                        isSelected ? 'text-blue-100' : 'text-[#788398]'
                      }`}
                    >
                      {getWeekdayName(day.weekDay, lang, true)}
                    </span>
                    <span className="mt-1 text-base font-extrabold leading-none">
                      {formatNumber(day.day, lang)}
                    </span>
                    <div className="mt-1.5 h-1.5">
                      {hasEvents && (
                        <span
                          className={`block h-1.5 w-1.5 rounded-full ${
                            isSelected ? 'bg-white' : 'bg-[#0752C7]'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Today's Sports ("आजका खेल" + "पात्रो हेर्नुहोस् ›") */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#101D3B]">
            {isSelectedToday
              ? lang === 'ne'
                ? 'आजका खेल'
                : "Today's Matches"
              : `${formatBsDateDisplay(selectedDayInfo, lang, false)} — ${
                  lang === 'ne' ? 'खेलहरू' : 'Matches'
                }`}
          </h2>
          <Link
            to="/patro"
            className="inline-flex shrink-0 items-center gap-0.5 text-sm font-bold text-[#0752C7] hover:underline"
          >
            {lang === 'ne' ? 'पात्रो हेर्नुहोस्' : 'View Patro'}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <SportFilterPills
          value={sportFilter}
          onChange={setSportFilter}
          lang={lang}
          counts={selectedCounts}
        />

        {selectedDayMatches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white px-6 py-10 text-center text-sm text-[#788398]">
            {UI_TEXT.noMatchesFound[lang]}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {selectedDayMatches.map((match) => (
              <MatchCard key={match.id} match={match} lang={lang} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Featured Sports News */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-[#E33437]" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#101D3B]">
              {UI_TEXT.featuredNews[lang]}
            </h2>
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#0752C7] hover:underline"
          >
            {UI_TEXT.viewAll[lang]}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {featuredNews[0] && (
              <NewsCard article={featuredNews[0]} lang={lang} variant="featured" />
            )}
          </div>
          <div className="flex flex-col gap-3.5 lg:col-span-6">
            {featuredNews.slice(1, 4).map((article) => (
              <NewsCard key={article.id} article={article} lang={lang} variant="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Upcoming Matches & Recent Results */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#101D3B]">
              {UI_TEXT.upcomingMatches[lang]}
            </h2>
            <Link
              to="/patro"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#0752C7] hover:underline"
            >
              {UI_TEXT.viewAll[lang]}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {upcomingMatches.map((m) => (
              <MatchCard key={m.id} match={m} lang={lang} showDate />
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#101D3B]">
            {UI_TEXT.recentResults[lang]}
          </h2>
          <div className="space-y-3.5">
            {recentResults.map((m) => (
              <MatchCard key={m.id} match={m} lang={lang} showDate />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Popular Tournaments */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-[#0752C7]" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#101D3B]">
            {UI_TEXT.popularTournaments[lang]}
          </h2>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {tournaments.filter((t) => t.popular).map((t) => (
            <Link
              key={t.id}
              to={`/patro?sport=${t.sport}`}
              className="group flex items-center gap-3.5 rounded-2xl border border-[#E2E7F0] bg-white p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-[#0752C7]/40 hover:shadow-card-hover"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold text-white shadow-sm"
                style={{ backgroundColor: t.badgeColor }}
              >
                {t.shortCode}
              </div>
              <div className="min-w-0 flex-1">
                <SportBadge sport={t.sport} lang={lang} />
                <h3 className="mt-1 truncate text-sm font-bold text-[#101D3B] group-hover:text-[#0752C7]">
                  {t.name[lang]}
                </h3>
                <p className="truncate text-xs text-[#788398]">{t.location[lang]}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#788398] group-hover:text-[#0752C7]" />
            </Link>
          ))}
        </div>
      </section>

      <DemoDataBanner />
    </main>
  );
};
