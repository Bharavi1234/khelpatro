import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SportFilter } from '../data/types';
import { SportFilterPills } from '../components/SportFilterPills';
import { NewsCard } from '../components/NewsCard';
import { DemoDataBanner } from '../components/DemoDataBanner';

export const NewsPage: React.FC = () => {
  const { lang, news } = useApp();
  const [sportFilter, setSportFilter] = useState<SportFilter>('all');
  const [query, setQuery] = useState('');

  const publishedNews = useMemo(
    () =>
      news
        .filter((n) => n.published)
        .sort((a, b) => b.publishedAtIso.localeCompare(a.publishedAtIso)),
    [news]
  );

  const counts = useMemo(
    () => ({
      all: publishedNews.length,
      cricket: publishedNews.filter((n) => n.sport === 'cricket').length,
      football: publishedNews.filter((n) => n.sport === 'football').length,
      volleyball: publishedNews.filter((n) => n.sport === 'volleyball').length,
    }),
    [publishedNews]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedNews.filter((n) => {
      if (sportFilter !== 'all' && n.sport !== sportFilter) return false;
      if (!q) return true;
      return (
        n.title.en.toLowerCase().includes(q) ||
        n.title.ne.includes(q) ||
        n.summary.en.toLowerCase().includes(q) ||
        n.summary.ne.includes(q) ||
        n.publisher.toLowerCase().includes(q)
      );
    });
  }, [publishedNews, sportFilter, query]);

  const leadArticle =
    !query && sportFilter === 'all' ? filtered.find((n) => n.featured) ?? null : null;
  const feedArticles = leadArticle ? filtered.filter((n) => n.id !== leadArticle.id) : filtered;

  return (
    <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 space-y-5 pb-24 md:pb-12">
      {/* Header matching Reference Screenshot 1 ("खेल समाचार") */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101D3B]">
          {lang === 'ne' ? 'खेल समाचार' : 'Sports News'}
        </h1>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#788398]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'ne' ? 'समाचार खोज्नुहोस्...' : 'Search news...'}
            className="h-10 w-full rounded-full border border-[#E2E7F0] bg-white pl-10 pr-9 text-sm text-[#101D3B] placeholder:text-[#788398] focus:border-[#0752C7] focus:outline-none focus:ring-2 focus:ring-[#0752C7]/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#788398] hover:text-[#101D3B]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <SportFilterPills
        value={sportFilter}
        onChange={setSportFilter}
        lang={lang}
        counts={counts}
      />

      {/* Screenshot-faithful horizontal feed on mobile, featured + clean 2-col feed on desktop */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white py-14 text-center text-sm text-[#788398]">
          {lang === 'ne' ? 'कुनै समाचार फेला परेन।' : 'No matching articles found.'}
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12 items-start">
          {leadArticle && (
            <div className="lg:col-span-5 hidden lg:block lg:sticky lg:top-24">
              <NewsCard article={leadArticle} lang={lang} variant="featured" />
            </div>
          )}

          <div className={`${leadArticle ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-3.5`}>
            {/* Show lead article in horizontal style on mobile so it matches Screenshot 1 directly */}
            {leadArticle && (
              <div className="lg:hidden">
                <NewsCard article={leadArticle} lang={lang} variant="horizontal" />
              </div>
            )}
            {feedArticles.map((article) => (
              <NewsCard key={article.id} article={article} lang={lang} variant="horizontal" />
            ))}
          </div>
        </div>
      )}

      <DemoDataBanner />
    </main>
  );
};
