import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AdminUser,
  AppNotification,
  CalendarEvent,
  Language,
  Match,
  NewsArticle,
  SportCategory,
  Tournament,
  UserRole,
} from '../data/types';
import {
  DEMO_CALENDAR_EVENTS,
  DEMO_CATEGORIES,
  DEMO_MATCHES,
  DEMO_NEWS,
  DEMO_NOTIFICATIONS,
  DEMO_TOURNAMENTS,
} from '../data/demoData';
import {
  clearLocalStore,
  deleteDocument,
  fetchAllFromFirestore,
  loadLocalStore,
  saveLocalStore,
  upsertDocument,
} from '../services/dataService';
import {
  signInDemoAdmin,
  signOutAdmin,
  subscribeToAuth,
} from '../services/authService';
import { isFirebaseConfigured } from '../services/firebase';

const LANG_KEY = 'khelpatro_lang';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;

  matches: Match[];
  news: NewsArticle[];
  tournaments: Tournament[];
  categories: SportCategory[];
  calendarEvents: CalendarEvent[];
  notifications: AppNotification[];

  isDemoMode: boolean;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  unreadCount: number;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;

  // Auth
  adminUser: AdminUser | null;
  authLoading: boolean;
  loginDemoAdmin: (role: UserRole) => void;
  logoutAdmin: () => Promise<void>;

  // Admin CRUD
  saveMatch: (match: Match) => Promise<void>;
  removeMatch: (id: string) => Promise<void>;
  saveNews: (article: NewsArticle) => Promise<void>;
  removeNews: (id: string) => Promise<void>;
  saveTournament: (tournament: Tournament) => Promise<void>;
  removeTournament: (id: string) => Promise<void>;
  saveCategory: (category: SportCategory) => Promise<void>;
  saveCalendarEvent: (ev: CalendarEvent) => Promise<void>;
  removeCalendarEvent: (id: string) => Promise<void>;
  saveNotification: (notif: AppNotification) => Promise<void>;
  removeNotification: (id: string) => Promise<void>;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'ne';
  });

  const initialLocal = useMemo(() => loadLocalStore(), []);

  const [matches, setMatches] = useState<Match[]>(initialLocal?.matches ?? DEMO_MATCHES);
  const [news, setNews] = useState<NewsArticle[]>(initialLocal?.news ?? DEMO_NEWS);
  const [tournaments, setTournaments] = useState<Tournament[]>(
    initialLocal?.tournaments ?? DEMO_TOURNAMENTS
  );
  const [categories, setCategories] = useState<SportCategory[]>(
    initialLocal?.categories ?? DEMO_CATEGORIES
  );
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(
    initialLocal?.calendarEvents ?? DEMO_CALENDAR_EVENTS
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(
    initialLocal?.notifications ?? DEMO_NOTIFICATIONS
  );

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [usingFirestore, setUsingFirestore] = useState(false);

  const setLang = (next: Language) => {
    setLangState(next);
    localStorage.setItem(LANG_KEY, next);
  };

  const toggleLang = () => setLang(lang === 'ne' ? 'en' : 'ne');

  // Auth listener
  useEffect(() => {
    const unsub = subscribeToAuth((user) => {
      setAdminUser(user);
      setAuthLoading(false);
    });
    return unsub;
  }, []);

  // Optional Firestore hydration when configured
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    fetchAllFromFirestore().then((remote) => {
      if (!remote) return;
      setUsingFirestore(true);
      if (remote.matches) setMatches(remote.matches);
      if (remote.news) setNews(remote.news);
      if (remote.tournaments) setTournaments(remote.tournaments);
      if (remote.categories) setCategories(remote.categories);
      if (remote.calendarEvents) setCalendarEvents(remote.calendarEvents);
      if (remote.notifications) setNotifications(remote.notifications);
    });
  }, []);

  // Persist local preview edits
  useEffect(() => {
    saveLocalStore({ matches, news, tournaments, categories, calendarEvents, notifications });
  }, [matches, news, tournaments, categories, calendarEvents, notifications]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.active && !n.read).length,
    [notifications]
  );

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const loginDemoAdmin = (role: UserRole) => {
    const user = signInDemoAdmin(role);
    setAdminUser(user);
  };

  const logoutAdmin = async () => {
    await signOutAdmin();
    setAdminUser(null);
  };

  // Helper to upsert in list
  const upsertInList = <T extends { id: string }>(list: T[], item: T): T[] => {
    const idx = list.findIndex((x) => x.id === item.id);
    if (idx >= 0) {
      const copy = [...list];
      copy[idx] = item;
      return copy;
    }
    return [item, ...list];
  };

  const saveMatch = async (match: Match) => {
    setMatches((prev) => upsertInList(prev, { ...match, updatedAt: new Date().toISOString() }));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await upsertDocument('matches', match).catch(() => {});
    }
  };

  const removeMatch = async (id: string) => {
    setMatches((prev) => prev.filter((m) => m.id !== id));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await deleteDocument('matches', id).catch(() => {});
    }
  };

  const saveNews = async (article: NewsArticle) => {
    setNews((prev) => upsertInList(prev, article));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await upsertDocument('news', article).catch(() => {});
    }
  };

  const removeNews = async (id: string) => {
    setNews((prev) => prev.filter((n) => n.id !== id));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await deleteDocument('news', id).catch(() => {});
    }
  };

  const saveTournament = async (tournament: Tournament) => {
    setTournaments((prev) => upsertInList(prev, tournament));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await upsertDocument('tournaments', tournament).catch(() => {});
    }
  };

  const removeTournament = async (id: string) => {
    setTournaments((prev) => prev.filter((t) => t.id !== id));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await deleteDocument('tournaments', id).catch(() => {});
    }
  };

  const saveCategory = async (category: SportCategory) => {
    setCategories((prev) => upsertInList(prev, category).sort((a, b) => a.order - b.order));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await upsertDocument('categories', category).catch(() => {});
    }
  };

  const saveCalendarEvent = async (ev: CalendarEvent) => {
    setCalendarEvents((prev) => upsertInList(prev, ev));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await upsertDocument('calendarEvents', ev).catch(() => {});
    }
  };

  const removeCalendarEvent = async (id: string) => {
    setCalendarEvents((prev) => prev.filter((e) => e.id !== id));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await deleteDocument('calendarEvents', id).catch(() => {});
    }
  };

  const saveNotification = async (notif: AppNotification) => {
    setNotifications((prev) => upsertInList(prev, notif));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await upsertDocument('notifications', notif).catch(() => {});
    }
  };

  const removeNotification = async (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    if (isFirebaseConfigured && !adminUser?.isDemoSession) {
      await deleteDocument('notifications', id).catch(() => {});
    }
  };

  const resetDemoData = () => {
    clearLocalStore();
    setMatches(DEMO_MATCHES);
    setNews(DEMO_NEWS);
    setTournaments(DEMO_TOURNAMENTS);
    setCategories(DEMO_CATEGORIES);
    setCalendarEvents(DEMO_CALENDAR_EVENTS);
    setNotifications(DEMO_NOTIFICATIONS);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        matches,
        news,
        tournaments,
        categories,
        calendarEvents,
        notifications,
        isDemoMode: !usingFirestore,
        isSearchOpen,
        setIsSearchOpen,
        isNotificationsOpen,
        setIsNotificationsOpen,
        unreadCount,
        markAllNotificationsRead,
        markNotificationRead,
        adminUser,
        authLoading,
        loginDemoAdmin,
        logoutAdmin,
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
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
