import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Share2, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatBsKeyDisplay, formatNumber, formatRelativeTime } from '../utils/bsCalendar';
import { UI_TEXT } from '../utils/i18n';
import { SportBadge } from '../components/Badges';
import { NewsCard } from '../components/NewsCard';

export const ArticleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, news } = useApp();
  const [copied, setCopied] = useState(false);

  const article = news.find((n) => n.id === id);

  if (!article) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-xl font-extrabold text-[#101D3B]">
          {lang === 'ne' ? 'समाचार भेटिएन' : 'Article not found'}
        </h1>
        <Link
          to="/news"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0752C7] px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {UI_TEXT.backToNews[lang]}
        </Link>
      </main>
    );
  }

  const related = news
    .filter((n) => n.published && n.id !== article.id && n.sport === article.sport)
    .slice(0, 3);
  const fallbackRelated =
    related.length > 0
      ? related
      : news.filter((n) => n.published && n.id !== article.id).slice(0, 3);

  const handleShare = async () => {
    const shareData = {
      title: article.title[lang],
      text: article.summary[lang],
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const paragraphs = article.body[lang].split('\n\n').filter(Boolean);

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8 pb-24 md:pb-14">
      <Link
        to="/news"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#788398] transition-colors hover:text-[#0752C7]"
      >
        <ArrowLeft className="h-4 w-4" />
        {UI_TEXT.backToNews[lang]}
      </Link>

      <article className="mt-4 overflow-hidden rounded-3xl border border-[#E2E7F0] bg-white shadow-card">
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EEF2FA]">
          <img
            src={article.imageUrl}
            alt={article.title[lang]}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SportBadge
                sport={article.sport}
                lang={lang}
                size="md"
                label={article.categoryLabel[lang]}
              />
              {article.isDemoData && (
                <span className="rounded-full border border-[#E2E7F0] bg-[#F5F7FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#788398]">
                  Demo
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E7F0] bg-[#F5F7FC] px-3.5 py-1.5 text-xs font-bold text-[#101D3B] transition-colors hover:border-[#0752C7] hover:bg-[#EBF2FD] hover:text-[#0752C7]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  {UI_TEXT.linkCopied[lang]}
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  {UI_TEXT.share[lang]}
                </>
              )}
            </button>
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug tracking-tight text-[#101D3B]">
            {article.title[lang]}
          </h1>

          <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#4B566C]">
            {article.summary[lang]}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#F0F3F9] py-3.5 text-xs sm:text-sm text-[#788398]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#101D3B]">
              <User className="h-4 w-4 text-[#0752C7]" />
              {article.author ? `${article.author} · ${article.publisher}` : article.publisher}
            </span>
            <span>{formatBsKeyDisplay(article.bsDate, lang)}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {formatRelativeTime(article.publishedAtIso, lang)} ·{' '}
              {formatNumber(article.readTimeMin, lang)} {UI_TEXT.minRead[lang]}
            </span>
          </div>

          <div className="mt-6 space-y-5 text-[15px] sm:text-base leading-[1.85] text-[#101D3B]/90">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {article.tags && article.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2 pt-5 border-t border-[#F0F3F9]">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F5F7FC] px-3 py-1 text-xs font-semibold text-[#4B566C]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {/* Related Articles */}
      {fallbackRelated.length > 0 && (
        <section className="mt-10 space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#101D3B]">
            {UI_TEXT.relatedArticles[lang]}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((item) => (
              <NewsCard key={item.id} article={item} lang={lang} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
