import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Newspaper, Search, Trophy, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_TEXT } from '../utils/i18n';
import { SportBadge, StatusBadge } from './Badges';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, lang, matches, news, tournaments } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    if (isSearchOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return {
        matches: matches.slice(0, 3),
        news: news.filter((n) => n.published).slice(0, 3),
        tournaments: tournaments.slice(0, 2),
      };
    }
    return {
      matches: matches.filter(
        (m) =>
          m.homeTeam.name.toLowerCase().includes(q) ||
          m.homeTeam.nameNe.includes(q) ||
          m.awayTeam.name.toLowerCase().includes(q) ||
          m.awayTeam.nameNe.includes(q) ||
          m.tournamentName.en.toLowerCase().includes(q) ||
          m.tournamentName.ne.includes(q) ||
          m.sport.includes(q)
      ),
      news: news.filter(
        (n) =>
          n.published &&
          (n.title.en.toLowerCase().includes(q) ||
            n.title.ne.includes(q) ||
            n.summary.en.toLowerCase().includes(q) ||
            n.summary.ne.includes(q) ||
            n.sport.includes(q))
      ),
      tournaments: tournaments.filter(
        (t) =>
          t.name.en.toLowerCase().includes(q) ||
          t.name.ne.includes(q) ||
          t.sport.includes(q)
      ),
    };
  }, [q, matches, news, tournaments]);

  if (!isSearchOpen) return null;

  const go = (path: string) => {
    setIsSearchOpen(false);
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#101D3B]/45 p-4 pt-16 sm:pt-24 backdrop-blur-sm"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2E7F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E2E7F0] px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-[#0752C7]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_TEXT.searchPlaceholder[lang]}
            className="w-full bg-transparent text-sm sm:text-base text-[#101D3B] placeholder:text-[#788398] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#788398] hover:bg-[#F5F7FC] hover:text-[#101D3B]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {/* Matches */}
          {results.matches.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#788398]">
                <Trophy className="h-3.5 w-3.5 text-[#0752C7]" />
                {lang === 'ne' ? 'खेलहरू' : 'Matches'}
              </div>
              <div className="space-y-2">
                {results.matches.slice(0, 5).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => go(`/match/${m.id}`)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#E2E7F0] bg-[#F8FAFE] px-3.5 py-2.5 text-left transition-colors hover:border-[#0752C7]/40 hover:bg-[#EBF2FD]"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[#101D3B]">
                        {lang === 'ne' ? m.homeTeam.nameNe : m.homeTeam.name} vs{' '}
                        {lang === 'ne' ? m.awayTeam.nameNe : m.awayTeam.name}
                      </div>
                      <div className="truncate text-xs text-[#788398]">
                        {m.tournamentName[lang]}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <SportBadge sport={m.sport} lang={lang} />
                      <StatusBadge status={m.status} lang={lang} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* News */}
          {results.news.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#788398]">
                <Newspaper className="h-3.5 w-3.5 text-[#E33437]" />
                {lang === 'ne' ? 'समाचार' : 'News'}
              </div>
              <div className="space-y-2">
                {results.news.slice(0, 5).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => go(`/news/${n.id}`)}
                    className="flex w-full items-center gap-3 rounded-xl border border-[#E2E7F0] bg-white p-2.5 text-left transition-colors hover:border-[#0752C7]/40 hover:bg-[#F5F7FC]"
                  >
                    <img
                      src={n.imageUrl}
                      alt=""
                      className="h-12 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="line-clamp-1 text-sm font-bold text-[#101D3B]">
                        {n.title[lang]}
                      </div>
                      <div className="text-xs text-[#788398]">{n.publisher}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matches.length === 0 &&
            results.news.length === 0 &&
            results.tournaments.length === 0 && (
              <div className="py-10 text-center text-sm text-[#788398]">
                {lang === 'ne'
                  ? `"${query}" सँग मिल्ने नतिजा भेटिएन।`
                  : `No results found for "${query}".`}
              </div>
            )}
        </div>
      </div>
    </div>
  );
};
