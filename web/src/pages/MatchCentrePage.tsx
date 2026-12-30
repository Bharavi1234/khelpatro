import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Calendar,
  Clock,
  MapPin,
  RefreshCw,
  Tv,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatBsKeyDisplay, formatNptTime } from '../utils/bsCalendar';
import { UI_TEXT } from '../utils/i18n';
import { SportBadge, StatusBadge, TeamEmblem } from '../components/Badges';
import { DemoDataBanner } from '../components/DemoDataBanner';

export const MatchCentrePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, matches } = useApp();
  const [activeInnings, setActiveInnings] = useState(0);

  const match = matches.find((m) => m.id === id);

  if (!match) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-xl font-extrabold text-[#101D3B]">
          {lang === 'ne' ? 'खेल भेटिएन' : 'Match not found'}
        </h1>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0752C7] px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {UI_TEXT.backToHome[lang]}
        </Link>
      </main>
    );
  }

  const innings = match.cricketInnings ?? [];
  const currentInnings = innings[activeInnings] ?? innings[0];

  const homeSetsWon =
    match.volleyballSets?.filter((s) => s.homePoints > s.awayPoints).length ?? 0;
  const awaySetsWon =
    match.volleyballSets?.filter((s) => s.awayPoints > s.homePoints).length ?? 0;

  return (
    <main className="mx-auto max-w-5xl px-4 py-5 sm:px-6 lg:px-8 space-y-6 pb-24 md:pb-14">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#788398] transition-colors hover:text-[#0752C7]"
        >
          <ArrowLeft className="h-4 w-4" />
          {UI_TEXT.backToHome[lang]}
        </Link>
        <span className="text-xs font-bold uppercase tracking-wider text-[#788398]">
          {UI_TEXT.matchCentre[lang]}
        </span>
      </div>

      <DemoDataBanner />

      {/* Scoreboard Hero */}
      <section className="overflow-hidden rounded-3xl border border-[#E2E7F0] bg-white shadow-card">
        <div
          className={`px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold ${
            match.status === 'live'
              ? 'bg-[#E33437] text-white'
              : match.status === 'upcoming'
                ? 'bg-[#0752C7] text-white'
                : 'bg-[#101D3B] text-white'
          }`}
        >
          <div className="flex items-center gap-2">
            <span>{match.tournamentName[lang]}</span>
            {match.matchFormat && (
              <>
                <span className="opacity-60">•</span>
                <span>{match.matchFormat}</span>
              </>
            )}
          </div>
          <StatusBadge status={match.status} lang={lang} />
        </div>

        <div className="p-5 sm:p-8">
          <div className="grid grid-cols-3 items-center gap-2 sm:gap-6">
            {/* Home Team */}
            <div className="flex flex-col items-center text-center">
              <TeamEmblem
                flag={match.homeTeam.flag}
                shortCode={match.homeTeam.shortCode}
                color={match.homeTeam.color}
                size="lg"
              />
              <h2 className="mt-2.5 text-sm sm:text-lg font-extrabold text-[#101D3B]">
                {lang === 'ne' ? match.homeTeam.nameNe : match.homeTeam.name}
              </h2>
              {match.homeTeam.scoreDisplay && (
                <div className="mt-1.5 text-xl sm:text-3xl font-extrabold text-[#0752C7] tabular-nums">
                  {match.homeTeam.scoreDisplay}
                </div>
              )}
              {match.homeTeam.subScore && (
                <div className="text-xs font-semibold text-[#788398]">
                  {match.homeTeam.subScore}
                </div>
              )}
            </div>

            {/* Center VS / Status */}
            <div className="flex flex-col items-center justify-center text-center">
              <SportBadge sport={match.sport} lang={lang} size="md" />
              <div className="mt-2 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#788398]">
                VS
              </div>
              {match.status === 'upcoming' && (
                <div className="mt-2 rounded-full bg-[#EBF2FD] px-3 py-1 text-xs font-bold text-[#0752C7]">
                  {formatNptTime(match.startTimeNpt, lang)}
                </div>
              )}
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center text-center">
              <TeamEmblem
                flag={match.awayTeam.flag}
                shortCode={match.awayTeam.shortCode}
                color={match.awayTeam.color}
                size="lg"
              />
              <h2 className="mt-2.5 text-sm sm:text-lg font-extrabold text-[#101D3B]">
                {lang === 'ne' ? match.awayTeam.nameNe : match.awayTeam.name}
              </h2>
              {match.awayTeam.scoreDisplay && (
                <div className="mt-1.5 text-xl sm:text-3xl font-extrabold text-[#0752C7] tabular-nums">
                  {match.awayTeam.scoreDisplay}
                </div>
              )}
              {match.awayTeam.subScore && (
                <div className="text-xs font-semibold text-[#788398]">
                  {match.awayTeam.subScore}
                </div>
              )}
            </div>
          </div>

          {/* Summary / Toss / Live strip */}
          {(match.liveText || match.resultNote || match.toss) && (
            <div
              className={`mt-6 rounded-2xl px-4 py-3 text-center text-sm font-semibold ${
                match.status === 'live'
                  ? 'bg-[#FDECEC] text-[#B91C1C]'
                  : 'bg-[#F5F7FC] text-[#101D3B]'
              }`}
            >
              {match.liveText?.[lang] ?? match.resultNote?.[lang] ?? match.toss?.[lang]}
            </div>
          )}

          {/* Meta details */}
          <div className="mt-5 grid gap-3 border-t border-[#F0F3F9] pt-4 text-xs sm:text-sm text-[#4B566C] sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-[#0752C7]" />
              <span>
                {formatBsKeyDisplay(match.bsDate, lang)} ({match.isoDate})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#E33437]" />
              <span className="truncate">{match.venue[lang]}</span>
            </div>
            <div className="flex items-center gap-2">
              {match.broadcast ? (
                <>
                  <Tv className="h-4 w-4 shrink-0 text-[#0752C7]" />
                  <span className="truncate">{match.broadcast}</span>
                </>
              ) : (
                <>
                  <Clock className="h-4 w-4 shrink-0 text-[#0752C7]" />
                  <span>{formatNptTime(match.startTimeNpt, lang)}</span>
                </>
              )}
            </div>
          </div>

          {match.playerOfMatch && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-xs font-bold text-amber-800">
              <Award className="h-4 w-4" />
              {lang === 'ne' ? 'प्लेयर अफ द म्याच:' : 'Player of the Match:'} {match.playerOfMatch}
            </div>
          )}
        </div>
      </section>

      {/* CRICKET SCORECARD */}
      {match.sport === 'cricket' && innings.length > 0 && currentInnings && (
        <section className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {innings.map((inn, idx) => (
              <button
                key={inn.teamCode}
                type="button"
                onClick={() => setActiveInnings(idx)}
                className={`rounded-full px-5 py-2 text-sm font-bold border transition-all ${
                  idx === activeInnings
                    ? 'border-[#0752C7] bg-[#0752C7] text-white shadow-sm'
                    : 'border-[#E2E7F0] bg-white text-[#101D3B] hover:border-[#0752C7]/40'
                }`}
              >
                {inn.teamCode} · {inn.score} ({inn.overs})
              </button>
            ))}
          </div>

          {/* Batting table */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E7F0] bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-[#E2E7F0] bg-[#F8FAFE] px-5 py-3.5">
              <h3 className="text-sm sm:text-base font-extrabold text-[#101D3B]">
                {currentInnings.teamName} — {lang === 'ne' ? 'ब्याटिङ' : 'Batting'}
              </h3>
              <span className="text-xs font-bold text-[#0752C7]">
                CRR: {currentInnings.runRate}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#F0F3F9] text-xs font-bold uppercase text-[#788398]">
                    <th className="px-5 py-3">{lang === 'ne' ? 'ब्याटर' : 'Batter'}</th>
                    <th className="px-3 py-3 text-right">R</th>
                    <th className="px-3 py-3 text-right">B</th>
                    <th className="px-3 py-3 text-right">4s</th>
                    <th className="px-3 py-3 text-right">6s</th>
                    <th className="px-5 py-3 text-right">SR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F3F9]">
                  {currentInnings.batting.map((row) => (
                    <tr key={row.batter} className="hover:bg-[#F8FAFE]">
                      <td className="px-5 py-3">
                        <div className="font-bold text-[#101D3B]">
                          {row.batter}
                          {row.isNotOut && <span className="text-[#0752C7]">*</span>}
                        </div>
                        <div className="text-xs text-[#788398]">{row.dismissal}</div>
                      </td>
                      <td className="px-3 py-3 text-right font-extrabold text-[#101D3B] tabular-nums">
                        {row.runs}
                      </td>
                      <td className="px-3 py-3 text-right text-[#4B566C] tabular-nums">
                        {row.balls}
                      </td>
                      <td className="px-3 py-3 text-right text-[#4B566C] tabular-nums">
                        {row.fours}
                      </td>
                      <td className="px-3 py-3 text-right text-[#4B566C] tabular-nums">
                        {row.sixes}
                      </td>
                      <td className="px-5 py-3 text-right font-semibold text-[#4B566C] tabular-nums">
                        {row.strikeRate.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E7F0] bg-[#F8FAFE] px-5 py-3 text-xs text-[#4B566C]">
              <span>
                <strong>Extras:</strong> {currentInnings.extras}
              </span>
              <span className="font-bold text-[#101D3B]">
                Total: {currentInnings.score} ({currentInnings.overs} ov)
              </span>
            </div>
          </div>

          {/* Fall of Wickets */}
          {currentInnings.fallOfWickets.length > 0 && (
            <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card">
              <h3 className="text-sm font-extrabold text-[#101D3B]">
                {lang === 'ne' ? 'विकेट पतन (Fall of Wickets)' : 'Fall of Wickets'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {currentInnings.fallOfWickets.map((fow) => (
                  <span
                    key={fow}
                    className="rounded-full border border-[#E2E7F0] bg-[#F5F7FC] px-3 py-1 text-xs font-semibold text-[#101D3B]"
                  >
                    {fow}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Bowling table */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E7F0] bg-white shadow-card">
            <div className="border-b border-[#E2E7F0] bg-[#F8FAFE] px-5 py-3.5">
              <h3 className="text-sm sm:text-base font-extrabold text-[#101D3B]">
                {lang === 'ne' ? 'बलिङ तथ्याङ्क' : 'Bowling'}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#F0F3F9] text-xs font-bold uppercase text-[#788398]">
                    <th className="px-5 py-3">{lang === 'ne' ? 'बलर' : 'Bowler'}</th>
                    <th className="px-3 py-3 text-right">O</th>
                    <th className="px-3 py-3 text-right">M</th>
                    <th className="px-3 py-3 text-right">R</th>
                    <th className="px-3 py-3 text-right">W</th>
                    <th className="px-5 py-3 text-right">Econ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F3F9]">
                  {currentInnings.bowling.map((row) => (
                    <tr key={row.bowler} className="hover:bg-[#F8FAFE]">
                      <td className="px-5 py-3 font-bold text-[#101D3B]">{row.bowler}</td>
                      <td className="px-3 py-3 text-right text-[#4B566C] tabular-nums">{row.overs}</td>
                      <td className="px-3 py-3 text-right text-[#4B566C] tabular-nums">{row.maidens}</td>
                      <td className="px-3 py-3 text-right text-[#4B566C] tabular-nums">{row.runs}</td>
                      <td className="px-3 py-3 text-right font-extrabold text-[#0752C7] tabular-nums">
                        {row.wickets}
                      </td>
                      <td className="px-5 py-3 text-right font-semibold text-[#4B566C] tabular-nums">
                        {row.economy.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* FOOTBALL TIMELINE & STATS */}
      {match.sport === 'football' && (match.footballEvents?.length || match.footballStats?.length) && (
        <div className="grid gap-6 md:grid-cols-12">
          <section className="md:col-span-7 rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card">
            <h3 className="text-base font-extrabold text-[#101D3B]">
              {lang === 'ne' ? 'म्याच टाइमलाइन' : 'Match Timeline'}
            </h3>
            <div className="mt-4 space-y-3">
              {(match.footballEvents ?? []).map((ev, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 rounded-xl border border-[#F0F3F9] p-3 ${
                    ev.team === 'home' ? 'bg-[#F8FAFE]' : 'bg-white'
                  }`}
                >
                  <span className="w-10 shrink-0 text-center text-xs font-extrabold text-[#0752C7]">
                    {ev.minute}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      ev.type === 'goal'
                        ? 'bg-emerald-100 text-emerald-700'
                        : ev.type === 'yellow'
                          ? 'bg-amber-100 text-amber-700'
                          : ev.type === 'red'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-[#0752C7]'
                    }`}
                  >
                    {ev.type === 'goal'
                      ? '⚽'
                      : ev.type === 'yellow'
                        ? '■'
                        : ev.type === 'red'
                          ? '■'
                          : <RefreshCw className="h-3.5 w-3.5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[#101D3B]">{ev.player}</div>
                    {ev.detail && <div className="text-xs text-[#788398]">{ev.detail}</div>}
                  </div>
                  <span className="text-[11px] font-bold text-[#788398]">
                    {ev.team === 'home' ? match.homeTeam.shortCode : match.awayTeam.shortCode}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="md:col-span-5 rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card">
            <h3 className="text-base font-extrabold text-[#101D3B]">
              {lang === 'ne' ? 'खेल तथ्याङ्क' : 'Match Stats'}
            </h3>
            <div className="mt-4 space-y-4">
              {(match.footballStats ?? []).map((st, idx) => {
                const pct = st.homePct ?? 50;
                return (
                  <div key={idx}>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-[#0752C7]">{st.home}</span>
                      <span className="text-[#788398]">{st.label[lang]}</span>
                      <span className="text-[#E33437]">{st.away}</span>
                    </div>
                    <div className="mt-1.5 flex h-2 overflow-hidden rounded-full bg-[#E33437]/20">
                      <div
                        className="h-full bg-[#0752C7] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* VOLLEYBALL SET SCORES */}
      {match.sport === 'volleyball' && match.volleyballSets && match.volleyballSets.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-[#E2E7F0] bg-white shadow-card">
          <div className="flex items-center justify-between border-b border-[#E2E7F0] bg-[#F8FAFE] px-5 py-3.5">
            <h3 className="text-base font-extrabold text-[#101D3B]">
              {lang === 'ne' ? 'सेट-अनुसार स्कोर' : 'Set-by-Set Scores'}
            </h3>
            <span className="text-xs font-bold text-[#0752C7]">
              {match.homeTeam.shortCode} {homeSetsWon} – {awaySetsWon} {match.awayTeam.shortCode}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-center text-sm">
              <thead>
                <tr className="border-b border-[#F0F3F9] text-xs font-bold uppercase text-[#788398]">
                  <th className="px-5 py-3 text-left">{lang === 'ne' ? 'टोली' : 'Team'}</th>
                  {match.volleyballSets.map((s) => (
                    <th key={s.setNumber} className="px-4 py-3">
                      S{s.setNumber}
                    </th>
                  ))}
                  <th className="px-5 py-3 bg-[#EBF2FD] text-[#0752C7]">
                    {lang === 'ne' ? 'सेट' : 'Sets'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F3F9]">
                <tr>
                  <td className="px-5 py-4 text-left font-bold text-[#101D3B]">
                    {lang === 'ne' ? match.homeTeam.nameNe : match.homeTeam.name}
                  </td>
                  {match.volleyballSets.map((s) => (
                    <td
                      key={s.setNumber}
                      className={`px-4 py-4 font-bold tabular-nums ${
                        s.homePoints > s.awayPoints ? 'text-[#0752C7]' : 'text-[#788398]'
                      }`}
                    >
                      {s.homePoints}
                    </td>
                  ))}
                  <td className="px-5 py-4 bg-[#EBF2FD] font-extrabold text-lg text-[#0752C7]">
                    {homeSetsWon}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 text-left font-bold text-[#101D3B]">
                    {lang === 'ne' ? match.awayTeam.nameNe : match.awayTeam.name}
                  </td>
                  {match.volleyballSets.map((s) => (
                    <td
                      key={s.setNumber}
                      className={`px-4 py-4 font-bold tabular-nums ${
                        s.awayPoints > s.homePoints ? 'text-[#0752C7]' : 'text-[#788398]'
                      }`}
                    >
                      {s.awayPoints}
                    </td>
                  ))}
                  <td className="px-5 py-4 bg-[#EBF2FD] font-extrabold text-lg text-[#0752C7]">
                    {awaySetsWon}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Upcoming match empty scorecard notice */}
      {match.status === 'upcoming' && (
        <section className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center">
          <Clock className="mx-auto h-9 w-9 text-[#0752C7]" />
          <h3 className="mt-3 text-base font-extrabold text-[#101D3B]">
            {lang === 'ne' ? 'खेल सुरु हुन बाँकी छ' : 'Match has not started yet'}
          </h3>
          <p className="mt-1 text-sm text-[#788398]">
            {lang === 'ne'
              ? `खेल ${formatBsKeyDisplay(match.bsDate, lang)} ${formatNptTime(match.startTimeNpt, lang)} मा सुरु हुनेछ।`
              : `Scheduled for ${formatBsKeyDisplay(match.bsDate, lang)} at ${formatNptTime(match.startTimeNpt, lang)}.`}
          </p>
        </section>
      )}
    </main>
  );
};
