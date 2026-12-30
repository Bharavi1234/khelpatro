import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  Bell,
  CalendarDays,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Plus,
  RotateCcw,
  Star,
  Tags,
  Trash2,
  Trophy,
  Upload,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { canPerform } from '../services/authService';
import { uploadImageAsset } from '../services/dataService';
import { getTodayBs, isoToBs } from '../utils/bsCalendar';
import type {
  AppNotification,
  CalendarEvent,
  Match,
  MatchStatus,
  NewsArticle,
  SportType,
  Tournament,
} from '../data/types';
import { KhelPatroLogo } from '../components/KhelPatroLogo';
import { SportBadge, StatusBadge } from '../components/Badges';

type AdminTab =
  | 'overview'
  | 'news'
  | 'fixtures'
  | 'tournaments'
  | 'categories'
  | 'calendar'
  | 'notifications';

export const AdminDashboardPage: React.FC = () => {
  const {
    adminUser,
    authLoading,
    logoutAdmin,
    matches,
    news,
    tournaments,
    categories,
    calendarEvents,
    notifications,
    saveMatch,
    removeMatch,
    saveNews,
    removeNews,
    saveTournament,
    removeTournament,
    saveCategory,
    saveCalendarEvent,
    removeCalendarEvent,
    saveNotification,
    removeNotification,
    resetDemoData,
  } = useApp();

  const navigate = useNavigate();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Forms state
  const [newsModal, setNewsModal] = useState<Partial<NewsArticle> | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [matchModal, setMatchModal] = useState<Partial<Match> | null>(null);
  const [tournamentForm, setTournamentForm] = useState({
    nameEn: '',
    nameNe: '',
    sport: 'cricket' as SportType,
    locationEn: 'Kathmandu',
    season: '2083 BS',
    popular: true,
  });
  const [eventForm, setEventForm] = useState({
    titleEn: '',
    titleNe: '',
    isoDate: getTodayBs().isoDate,
    sport: 'general' as SportType | 'general',
    isHoliday: false,
  });
  const [notifForm, setNotifForm] = useState({
    titleEn: '',
    titleNe: '',
    messageEn: '',
    messageNe: '',
    type: 'alert' as 'match' | 'news' | 'alert',
    link: '/',
  });

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FC] text-sm font-semibold text-[#788398]">
        Loading admin portal...
      </div>
    );
  }

  if (!adminUser || adminUser.role === 'user') {
    return <Navigate to="/admin" replace />;
  }

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const role = adminUser.role;
  const navItems: { id: AdminTab; label: string; icon: React.ElementType; allowed: boolean }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, allowed: true },
    { id: 'news', label: 'News Manager', icon: Newspaper, allowed: canPerform(role, 'manage_news') },
    { id: 'fixtures', label: 'Fixtures & Scores', icon: Trophy, allowed: canPerform(role, 'manage_fixtures') },
    { id: 'tournaments', label: 'Tournaments', icon: Star, allowed: canPerform(role, 'manage_tournaments') },
    { id: 'categories', label: 'Categories', icon: Tags, allowed: canPerform(role, 'manage_categories') },
    { id: 'calendar', label: 'Calendar Events', icon: CalendarDays, allowed: canPerform(role, 'manage_calendar') },
    { id: 'notifications', label: 'Notifications', icon: Bell, allowed: canPerform(role, 'manage_notifications') },
  ];

  const handleImageUpload = async (file: File) => {
    setUploadingImage(true);
    try {
      const url = await uploadImageAsset(file, 'news');
      setNewsModal((prev) => (prev ? { ...prev, imageUrl: url } : prev));
      notify('Image uploaded successfully.');
    } catch {
      notify('Failed to upload image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const submitNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsModal) return;
    const today = getTodayBs();
    const article: NewsArticle = {
      id: newsModal.id || `news-${Date.now()}`,
      sport: newsModal.sport || 'cricket',
      title: {
        en: newsModal.title?.en || 'Untitled Article',
        ne: newsModal.title?.ne || newsModal.title?.en || 'शीर्षकविहीन समाचार',
      },
      summary: {
        en: newsModal.summary?.en || '',
        ne: newsModal.summary?.ne || newsModal.summary?.en || '',
      },
      body: {
        en: newsModal.body?.en || newsModal.summary?.en || '',
        ne: newsModal.body?.ne || newsModal.summary?.ne || '',
      },
      categoryLabel: {
        en: newsModal.categoryLabel?.en || 'Sports Update',
        ne: newsModal.categoryLabel?.ne || 'खेलकुद समाचार',
      },
      imageUrl: newsModal.imageUrl || '/images/cricket-hero.jpg',
      publisher: newsModal.publisher || 'KhelPatro Desk',
      publishedAtIso: newsModal.publishedAtIso || new Date().toISOString(),
      bsDate: newsModal.bsDate || today.bsDateStr,
      readTimeMin: newsModal.readTimeMin || 3,
      featured: Boolean(newsModal.featured),
      published: newsModal.published ?? true,
      isDemoData: Boolean(adminUser.isDemoSession),
    };
    await saveNews(article);
    setNewsModal(null);
    notify('Article saved.');
  };

  const submitMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchModal) return;
    const iso = matchModal.isoDate || getTodayBs().isoDate;
    const bs = isoToBs(iso).bsDateStr;
    const match: Match = {
      id: matchModal.id || `m-${Date.now()}`,
      sport: matchModal.sport || 'cricket',
      status: matchModal.status || 'upcoming',
      tournamentId: matchModal.tournamentId || tournaments[0]?.id || 't-custom',
      tournamentName: matchModal.tournamentName || tournaments[0]?.name || { en: 'KhelPatro Cup', ne: 'खेलपात्रो कप' },
      isoDate: iso,
      bsDate: bs,
      startTimeNpt: matchModal.startTimeNpt || '15:00',
      venue: matchModal.venue || { en: 'Kathmandu', ne: 'काठमाडौं' },
      broadcast: matchModal.broadcast || '',
      homeTeam: matchModal.homeTeam || {
        id: 'home',
        name: 'Team A',
        nameNe: 'टोली ए',
        shortCode: 'TMA',
        flag: 'TA',
        color: '#0752C7',
      },
      awayTeam: matchModal.awayTeam || {
        id: 'away',
        name: 'Team B',
        nameNe: 'टोली बी',
        shortCode: 'TMB',
        flag: 'TB',
        color: '#E33437',
      },
      resultNote: matchModal.resultNote,
      liveText: matchModal.liveText,
      cricketInnings: matchModal.cricketInnings,
      footballEvents: matchModal.footballEvents,
      footballStats: matchModal.footballStats,
      volleyballSets: matchModal.volleyballSets,
      isDemoData: Boolean(adminUser.isDemoSession),
    };
    await saveMatch(match);
    setMatchModal(null);
    notify('Fixture / result updated.');
  };

  const submitTournament = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tournamentForm.nameEn.trim()) return;
    const t: Tournament = {
      id: `t-${Date.now()}`,
      name: { en: tournamentForm.nameEn.trim(), ne: tournamentForm.nameNe.trim() || tournamentForm.nameEn.trim() },
      sport: tournamentForm.sport,
      season: tournamentForm.season,
      location: { en: tournamentForm.locationEn, ne: tournamentForm.locationEn },
      status: 'upcoming',
      popular: tournamentForm.popular,
      teamsCount: 8,
      startBsDate: getTodayBs().bsDateStr,
      badgeColor: tournamentForm.sport === 'football' ? '#E33437' : tournamentForm.sport === 'volleyball' ? '#3730A3' : '#0752C7',
      shortCode: tournamentForm.nameEn.slice(0, 3).toUpperCase(),
    };
    await saveTournament(t);
    setTournamentForm({ nameEn: '', nameNe: '', sport: 'cricket', locationEn: 'Kathmandu', season: '2083 BS', popular: true });
    notify('Tournament added.');
  };

  const submitEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.titleEn.trim()) return;
    const ev: CalendarEvent = {
      id: `ev-${Date.now()}`,
      title: { en: eventForm.titleEn.trim(), ne: eventForm.titleNe.trim() || eventForm.titleEn.trim() },
      isoDate: eventForm.isoDate,
      bsDate: isoToBs(eventForm.isoDate).bsDateStr,
      sport: eventForm.sport,
      isHoliday: eventForm.isHoliday,
    };
    await saveCalendarEvent(ev);
    setEventForm({ titleEn: '', titleNe: '', isoDate: getTodayBs().isoDate, sport: 'general', isHoliday: false });
    notify('Calendar event added.');
  };

  const submitNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifForm.titleEn.trim()) return;
    const n: AppNotification = {
      id: `notif-${Date.now()}`,
      title: { en: notifForm.titleEn.trim(), ne: notifForm.titleNe.trim() || notifForm.titleEn.trim() },
      message: { en: notifForm.messageEn.trim(), ne: notifForm.messageNe.trim() || notifForm.messageEn.trim() },
      type: notifForm.type,
      link: notifForm.link || '/',
      active: true,
      createdAtIso: new Date().toISOString(),
      read: false,
    };
    await saveNotification(n);
    setNotifForm({ titleEn: '', titleNe: '', messageEn: '', messageNe: '', type: 'alert', link: '/' });
    notify('Notification published.');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FC] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#101D3B] text-white flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <KhelPatroLogo inverted />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/70 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems
            .filter((item) => item.allowed)
            .map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  tab === id
                    ? 'bg-[#0752C7] text-white shadow-sm'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </button>
            ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs font-bold text-white truncate">{adminUser.displayName}</div>
            <div className="text-[11px] uppercase tracking-wider text-blue-200 mt-0.5">
              Role: {adminUser.role.replace('_', ' ')}
            </div>
          </div>

          <div className="flex gap-2">
            <Link
              to="/"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/10 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Site
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logoutAdmin();
                navigate('/admin');
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E33437]/85 py-2 text-xs font-semibold text-white hover:bg-[#E33437]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E2E7F0] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg border border-[#E2E7F0] p-2 text-[#101D3B]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-base sm:text-lg font-extrabold text-[#101D3B]">
              {navItems.find((n) => n.id === tab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {adminUser.isDemoSession && (
              <span className="hidden sm:inline-flex rounded-full bg-[#EBF2FD] px-3 py-1 text-xs font-bold text-[#0752C7]">
                Demo Preview Session
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                notify('Demo data restored to defaults.');
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E7F0] px-3 py-1.5 text-xs font-semibold text-[#788398] hover:text-[#101D3B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          {toast && (
            <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#101D3B] px-4 py-3 text-sm font-semibold text-white shadow-xl">
              {toast}
            </div>
          )}

          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Published News', value: news.filter((n) => n.published).length, color: '#0752C7' },
                  { label: 'Total Fixtures', value: matches.length, color: '#101D3B' },
                  { label: 'Live Matches', value: matches.filter((m) => m.status === 'live').length, color: '#E33437' },
                  { label: 'Tournaments', value: tournaments.length, color: '#3730A3' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[#788398]">
                      {stat.label}
                    </div>
                    <div className="mt-2 text-3xl font-extrabold" style={{ color: stat.color }}>
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#E2E7F0] bg-white p-6 shadow-card">
                <h2 className="text-base font-extrabold text-[#101D3B]">Quick Actions</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {canPerform(role, 'manage_news') && (
                    <button
                      type="button"
                      onClick={() => {
                        setTab('news');
                        setNewsModal({ sport: 'cricket', published: true, featured: false });
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0752C7] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#053F9B]"
                    >
                      <Plus className="h-4 w-4" />
                      Publish News Article
                    </button>
                  )}
                  {canPerform(role, 'manage_fixtures') && (
                    <button
                      type="button"
                      onClick={() => {
                        setTab('fixtures');
                        setMatchModal({
                          sport: 'cricket',
                          status: 'upcoming',
                          isoDate: getTodayBs().isoDate,
                          startTimeNpt: '14:00',
                        });
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E33437] px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                    >
                      <Plus className="h-4 w-4" />
                      Add Fixture / Result
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* NEWS MANAGER */}
          {tab === 'news' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-[#788398]">
                  Manage articles, upload thumbnails, and feature top stories on the homepage.
                </p>
                <button
                  type="button"
                  onClick={() => setNewsModal({ sport: 'cricket', published: true, featured: false })}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0752C7] px-4 py-2 text-sm font-bold text-white hover:bg-[#053F9B]"
                >
                  <Plus className="h-4 w-4" /> New Article
                </button>
              </div>

              <div className="space-y-3">
                {news.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-[#E2E7F0] bg-white p-4 shadow-card"
                  >
                    <img
                      src={item.imageUrl}
                      alt=""
                      className="h-20 w-32 shrink-0 rounded-xl object-cover bg-[#EEF2FA]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <SportBadge sport={item.sport} lang="en" />
                        {item.featured && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            Featured
                          </span>
                        )}
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${item.published ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                          {item.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <h3 className="mt-1 font-bold text-[#101D3B] line-clamp-1">{item.title.en}</h3>
                      <p className="text-xs text-[#788398] line-clamp-1">{item.title.ne}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => saveNews({ ...item, featured: !item.featured })}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${
                          item.featured
                            ? 'border-amber-300 bg-amber-50 text-amber-800'
                            : 'border-[#E2E7F0] text-[#788398]'
                        }`}
                      >
                        <Star className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewsModal(item)}
                        className="rounded-lg border border-[#E2E7F0] px-3 py-1.5 text-xs font-bold text-[#0752C7] hover:bg-[#EBF2FD]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          removeNews(item.id);
                          notify('Article deleted.');
                        }}
                        className="rounded-lg border border-[#E2E7F0] p-1.5 text-[#E33437] hover:bg-[#FDECEC]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FIXTURES & SCORES */}
          {tab === 'fixtures' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-[#788398]">
                  Add fixtures, switch match status, and update live or final scores.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setMatchModal({
                      sport: 'cricket',
                      status: 'upcoming',
                      isoDate: getTodayBs().isoDate,
                      startTimeNpt: '15:00',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0752C7] px-4 py-2 text-sm font-bold text-white hover:bg-[#053F9B]"
                >
                  <Plus className="h-4 w-4" /> Add Fixture
                </button>
              </div>

              <div className="space-y-3">
                {matches.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#E2E7F0] bg-white p-4 shadow-card"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <SportBadge sport={m.sport} lang="en" />
                        <StatusBadge status={m.status} lang="en" />
                        <span className="text-xs text-[#788398]">{m.bsDate} · {m.startTimeNpt} NPT</span>
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-[#101D3B]">
                        {m.homeTeam.name} {m.homeTeam.scoreDisplay ? `(${m.homeTeam.scoreDisplay})` : ''} vs{' '}
                        {m.awayTeam.name} {m.awayTeam.scoreDisplay ? `(${m.awayTeam.scoreDisplay})` : ''}
                      </div>
                      <div className="text-xs text-[#788398]">{m.tournamentName.en}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setMatchModal(m)}
                        className="rounded-lg border border-[#E2E7F0] px-3 py-1.5 text-xs font-bold text-[#0752C7] hover:bg-[#EBF2FD]"
                      >
                        Update Score
                      </button>
                      {canPerform(role, 'manage_tournaments') && (
                        <button
                          type="button"
                          onClick={() => {
                            removeMatch(m.id);
                            notify('Match removed.');
                          }}
                          className="rounded-lg border border-[#E2E7F0] p-1.5 text-[#E33437] hover:bg-[#FDECEC]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TOURNAMENTS */}
          {tab === 'tournaments' && (
            <div className="grid gap-6 md:grid-cols-12">
              <form
                onSubmit={submitTournament}
                className="md:col-span-5 rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card space-y-3.5 h-fit"
              >
                <h2 className="text-base font-extrabold text-[#101D3B]">Add Tournament</h2>
                <input
                  required
                  placeholder="Tournament Name (EN)"
                  value={tournamentForm.nameEn}
                  onChange={(e) => setTournamentForm((p) => ({ ...p, nameEn: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                />
                <input
                  placeholder="प्रतियोगिताको नाम (NE)"
                  value={tournamentForm.nameNe}
                  onChange={(e) => setTournamentForm((p) => ({ ...p, nameNe: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={tournamentForm.sport}
                    onChange={(e) => setTournamentForm((p) => ({ ...p, sport: e.target.value as SportType }))}
                    className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
                  >
                    <option value="cricket">Cricket</option>
                    <option value="football">Football</option>
                    <option value="volleyball">Volleyball</option>
                  </select>
                  <input
                    placeholder="Season"
                    value={tournamentForm.season}
                    onChange={(e) => setTournamentForm((p) => ({ ...p, season: e.target.value }))}
                    className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
                  />
                </div>
                <input
                  placeholder="Venue / City"
                  value={tournamentForm.locationEn}
                  onChange={(e) => setTournamentForm((p) => ({ ...p, locationEn: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                />
                <label className="flex items-center gap-2 text-xs font-semibold text-[#101D3B]">
                  <input
                    type="checkbox"
                    checked={tournamentForm.popular}
                    onChange={(e) => setTournamentForm((p) => ({ ...p, popular: e.target.checked }))}
                  />
                  Show in Popular Tournaments on Homepage
                </label>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0752C7] py-2.5 text-sm font-bold text-white hover:bg-[#053F9B]"
                >
                  Save Tournament
                </button>
              </form>

              <div className="md:col-span-7 space-y-3">
                {tournaments.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E7F0] bg-white p-4 shadow-card"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <SportBadge sport={t.sport} lang="en" />
                        {t.popular && (
                          <span className="rounded-full bg-[#EBF2FD] px-2 py-0.5 text-[10px] font-bold text-[#0752C7]">
                            Popular
                          </span>
                        )}
                      </div>
                      <div className="mt-1 font-bold text-[#101D3B]">{t.name.en}</div>
                      <div className="text-xs text-[#788398]">{t.location.en} · {t.season}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeTournament(t.id);
                        notify('Tournament deleted.');
                      }}
                      className="rounded-lg border border-[#E2E7F0] p-2 text-[#E33437] hover:bg-[#FDECEC]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {tab === 'categories' && (
            <div className="grid gap-4 sm:grid-cols-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        saveCategory({ ...cat, active: !cat.active });
                        notify(`${cat.name.en} updated.`);
                      }}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        cat.active
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {cat.active ? 'Active' : 'Hidden'}
                    </button>
                  </div>
                  <div className="text-lg font-extrabold text-[#101D3B]">{cat.name.en}</div>
                  <div className="text-sm text-[#788398]">{cat.name.ne}</div>
                </div>
              ))}
            </div>
          )}

          {/* CALENDAR EVENTS */}
          {tab === 'calendar' && (
            <div className="grid gap-6 md:grid-cols-12">
              <form
                onSubmit={submitEvent}
                className="md:col-span-5 rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card space-y-3.5 h-fit"
              >
                <h2 className="text-base font-extrabold text-[#101D3B]">Add Calendar Event</h2>
                <input
                  required
                  placeholder="Event Title (EN)"
                  value={eventForm.titleEn}
                  onChange={(e) => setEventForm((p) => ({ ...p, titleEn: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                />
                <input
                  placeholder="शीर्षक (NE)"
                  value={eventForm.titleNe}
                  onChange={(e) => setEventForm((p) => ({ ...p, titleNe: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                />
                <div>
                  <label className="block text-xs font-bold text-[#788398] mb-1">
                    Date (auto-converts to BS: {isoToBs(eventForm.isoDate).bsDateStr})
                  </label>
                  <input
                    type="date"
                    value={eventForm.isoDate}
                    onChange={(e) => setEventForm((p) => ({ ...p, isoDate: e.target.value }))}
                    className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                  />
                </div>
                <select
                  value={eventForm.sport}
                  onChange={(e) => setEventForm((p) => ({ ...p, sport: e.target.value as SportType | 'general' }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                >
                  <option value="general">General / Festival</option>
                  <option value="cricket">Cricket</option>
                  <option value="football">Football</option>
                  <option value="volleyball">Volleyball</option>
                </select>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#101D3B]">
                  <input
                    type="checkbox"
                    checked={eventForm.isHoliday}
                    onChange={(e) => setEventForm((p) => ({ ...p, isHoliday: e.target.checked }))}
                  />
                  Mark as public holiday (red indicator)
                </label>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0752C7] py-2.5 text-sm font-bold text-white hover:bg-[#053F9B]"
                >
                  Add to Patro
                </button>
              </form>

              <div className="md:col-span-7 space-y-3">
                {calendarEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E7F0] bg-white p-4 shadow-card"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#0752C7]">
                        BS {ev.bsDate} · AD {ev.isoDate}
                      </div>
                      <div className="font-bold text-[#101D3B]">{ev.title.en}</div>
                      <div className="text-xs text-[#788398]">{ev.title.ne}</div>
                    </div>
                    {canPerform(role, 'manage_tournaments') && (
                      <button
                        type="button"
                        onClick={() => {
                          removeCalendarEvent(ev.id);
                          notify('Calendar event removed.');
                        }}
                        className="rounded-lg border border-[#E2E7F0] p-2 text-[#E33437] hover:bg-[#FDECEC]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {tab === 'notifications' && (
            <div className="grid gap-6 md:grid-cols-12">
              <form
                onSubmit={submitNotification}
                className="md:col-span-5 rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-card space-y-3.5 h-fit"
              >
                <h2 className="text-base font-extrabold text-[#101D3B]">Send Notification</h2>
                <input
                  required
                  placeholder="Title (EN)"
                  value={notifForm.titleEn}
                  onChange={(e) => setNotifForm((p) => ({ ...p, titleEn: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                />
                <input
                  placeholder="शीर्षक (NE)"
                  value={notifForm.titleNe}
                  onChange={(e) => setNotifForm((p) => ({ ...p, titleNe: e.target.value }))}
                  className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Message (EN)"
                  value={notifForm.messageEn}
                  onChange={(e) => setNotifForm((p) => ({ ...p, messageEn: e.target.value }))}
                  className="w-full rounded-xl border border-[#E2E7F0] p-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={notifForm.type}
                    onChange={(e) => setNotifForm((p) => ({ ...p, type: e.target.value as 'match' | 'news' | 'alert' }))}
                    className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
                  >
                    <option value="match">Match Alert</option>
                    <option value="news">News Alert</option>
                    <option value="alert">General</option>
                  </select>
                  <input
                    placeholder="Link (e.g. /patro)"
                    value={notifForm.link}
                    onChange={(e) => setNotifForm((p) => ({ ...p, link: e.target.value }))}
                    className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0752C7] py-2.5 text-sm font-bold text-white hover:bg-[#053F9B]"
                >
                  Publish Notification
                </button>
              </form>

              <div className="md:col-span-7 space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#E2E7F0] bg-white p-4 shadow-card"
                  >
                    <div>
                      <div className="font-bold text-[#101D3B]">{n.title.en}</div>
                      <p className="text-xs text-[#788398] mt-0.5">{n.message.en}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeNotification(n.id);
                        notify('Notification deleted.');
                      }}
                      className="rounded-lg border border-[#E2E7F0] p-2 text-[#E33437] hover:bg-[#FDECEC]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* News Editor Modal */}
      {newsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101D3B]/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitNews}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#101D3B]">
                {newsModal.id ? 'Edit Article' : 'Publish New Article'}
              </h2>
              <button type="button" onClick={() => setNewsModal(null)} className="text-[#788398] hover:text-[#101D3B]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select
                value={newsModal.sport || 'cricket'}
                onChange={(e) => setNewsModal((p) => ({ ...p, sport: e.target.value as SportType }))}
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              >
                <option value="cricket">Cricket</option>
                <option value="football">Football</option>
                <option value="volleyball">Volleyball</option>
              </select>
              <input
                placeholder="Publisher"
                value={newsModal.publisher || ''}
                onChange={(e) => setNewsModal((p) => ({ ...p, publisher: e.target.value }))}
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              />
            </div>

            <input
              required
              placeholder="Headline (English)"
              value={newsModal.title?.en || ''}
              onChange={(e) =>
                setNewsModal((p) => ({ ...p, title: { en: e.target.value, ne: p?.title?.ne || '' } }))
              }
              className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
            />
            <input
              placeholder="शीर्षक (Nepali)"
              value={newsModal.title?.ne || ''}
              onChange={(e) =>
                setNewsModal((p) => ({ ...p, title: { en: p?.title?.en || '', ne: e.target.value } }))
              }
              className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Summary (English)"
              value={newsModal.summary?.en || ''}
              onChange={(e) =>
                setNewsModal((p) => ({ ...p, summary: { en: e.target.value, ne: p?.summary?.ne || '' } }))
              }
              className="w-full rounded-xl border border-[#E2E7F0] p-3 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Body (English)"
              value={newsModal.body?.en || ''}
              onChange={(e) =>
                setNewsModal((p) => ({ ...p, body: { en: e.target.value, ne: p?.body?.ne || '' } }))
              }
              className="w-full rounded-xl border border-[#E2E7F0] p-3 text-sm"
            />

            <div className="space-y-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E2E7F0] bg-[#F5F7FC] px-4 py-2 text-xs font-bold text-[#0752C7] hover:bg-[#EBF2FD]">
                <Upload className="h-4 w-4" />
                {uploadingImage ? 'Uploading...' : 'Upload Thumbnail Image'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageUpload(f);
                  }}
                />
              </label>
              {newsModal.imageUrl && (
                <img src={newsModal.imageUrl} alt="Preview" className="h-28 w-full rounded-xl object-cover" />
              )}
            </div>

            <div className="flex items-center gap-6 text-xs font-semibold">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newsModal.published ?? true}
                  onChange={(e) => setNewsModal((p) => ({ ...p, published: e.target.checked }))}
                />
                Published
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(newsModal.featured)}
                  onChange={(e) => setNewsModal((p) => ({ ...p, featured: e.target.checked }))}
                />
                Feature on Homepage
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setNewsModal(null)}
                className="rounded-xl border border-[#E2E7F0] px-4 py-2 text-sm font-bold text-[#788398]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0752C7] px-5 py-2 text-sm font-bold text-white hover:bg-[#053F9B]"
              >
                Save Article
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Match Editor Modal */}
      {matchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101D3B]/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitMatch}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#101D3B]">
                {matchModal.id ? 'Update Fixture / Score' : 'Add New Fixture'}
              </h2>
              <button type="button" onClick={() => setMatchModal(null)} className="text-[#788398]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select
                value={matchModal.sport || 'cricket'}
                onChange={(e) => setMatchModal((p) => ({ ...p, sport: e.target.value as SportType }))}
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              >
                <option value="cricket">Cricket</option>
                <option value="football">Football</option>
                <option value="volleyball">Volleyball</option>
              </select>
              <select
                value={matchModal.status || 'upcoming'}
                onChange={(e) => setMatchModal((p) => ({ ...p, status: e.target.value as MatchStatus }))}
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              >
                <option value="upcoming">Upcoming</option>
                <option value="live">LIVE</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={matchModal.isoDate || getTodayBs().isoDate}
                onChange={(e) => setMatchModal((p) => ({ ...p, isoDate: e.target.value }))}
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              />
              <input
                type="time"
                value={matchModal.startTimeNpt || '15:00'}
                onChange={(e) => setMatchModal((p) => ({ ...p, startTimeNpt: e.target.value }))}
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Home Team"
                value={matchModal.homeTeam?.name || ''}
                onChange={(e) =>
                  setMatchModal((p) => ({
                    ...p,
                    homeTeam: {
                      id: p?.homeTeam?.id || 'home',
                      name: e.target.value,
                      nameNe: p?.homeTeam?.nameNe || e.target.value,
                      shortCode: e.target.value.slice(0, 3).toUpperCase(),
                      flag: e.target.value.slice(0, 2).toUpperCase(),
                      color: p?.homeTeam?.color || '#0752C7',
                      scoreDisplay: p?.homeTeam?.scoreDisplay,
                    },
                  }))
                }
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              />
              <input
                placeholder="Home Score"
                value={matchModal.homeTeam?.scoreDisplay || ''}
                onChange={(e) =>
                  setMatchModal((p) => ({
                    ...p,
                    homeTeam: {
                      ...(p?.homeTeam || { id: 'home', name: 'Home', nameNe: 'होम', shortCode: 'HM', flag: 'HM', color: '#0752C7' }),
                      scoreDisplay: e.target.value,
                    },
                  }))
                }
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Away Team"
                value={matchModal.awayTeam?.name || ''}
                onChange={(e) =>
                  setMatchModal((p) => ({
                    ...p,
                    awayTeam: {
                      id: p?.awayTeam?.id || 'away',
                      name: e.target.value,
                      nameNe: p?.awayTeam?.nameNe || e.target.value,
                      shortCode: e.target.value.slice(0, 3).toUpperCase(),
                      flag: e.target.value.slice(0, 2).toUpperCase(),
                      color: p?.awayTeam?.color || '#E33437',
                      scoreDisplay: p?.awayTeam?.scoreDisplay,
                    },
                  }))
                }
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              />
              <input
                placeholder="Away Score"
                value={matchModal.awayTeam?.scoreDisplay || ''}
                onChange={(e) =>
                  setMatchModal((p) => ({
                    ...p,
                    awayTeam: {
                      ...(p?.awayTeam || { id: 'away', name: 'Away', nameNe: 'अवे', shortCode: 'AW', flag: 'AW', color: '#E33437' }),
                      scoreDisplay: e.target.value,
                    },
                  }))
                }
                className="h-10 rounded-xl border border-[#E2E7F0] px-3 text-sm"
              />
            </div>

            <input
              placeholder="Live Status / Result Summary"
              value={matchModal.resultNote?.en || matchModal.liveText?.en || ''}
              onChange={(e) =>
                setMatchModal((p) => ({
                  ...p,
                  resultNote: { en: e.target.value, ne: e.target.value },
                  liveText: p?.status === 'live' ? { en: e.target.value, ne: e.target.value } : p?.liveText,
                }))
              }
              className="h-10 w-full rounded-xl border border-[#E2E7F0] px-3 text-sm"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setMatchModal(null)}
                className="rounded-xl border border-[#E2E7F0] px-4 py-2 text-sm font-bold text-[#788398]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#0752C7] px-5 py-2 text-sm font-bold text-white hover:bg-[#053F9B]"
              >
                Save Match
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
