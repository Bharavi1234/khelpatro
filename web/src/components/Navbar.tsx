import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Bell,
  CalendarDays,
  Globe,
  Home,
  Newspaper,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatNumber } from '../utils/bsCalendar';
import { UI_TEXT } from '../utils/i18n';
import { KhelPatroLogo } from './KhelPatroLogo';

export const Navbar: React.FC = () => {
  const {
    lang,
    toggleLang,
    unreadCount,
    setIsSearchOpen,
    setIsNotificationsOpen,
  } = useApp();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) return null;

  const navItems = [
    { to: '/', label: UI_TEXT.navHome[lang], icon: Home, end: true },
    { to: '/patro', label: UI_TEXT.navPatro[lang], icon: CalendarDays, end: false },
    { to: '/news', label: UI_TEXT.navNews[lang], icon: Newspaper, end: false },
  ];

  return (
    <>
      {/* Desktop & Mobile Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#E2E7F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0 focus:outline-none">
            <KhelPatroLogo />
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-1 rounded-full border border-[#E2E7F0] bg-[#F5F7FC] p-1">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#0752C7] text-white shadow-sm'
                      : 'text-[#101D3B]/80 hover:bg-white hover:text-[#0752C7]'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E2E7F0] bg-[#F5F7FC] px-3 text-xs font-bold text-[#101D3B] transition-colors hover:border-[#0752C7]/40 hover:text-[#0752C7]"
              title={lang === 'ne' ? 'Switch to English' : 'नेपालीमा बदल्नुहोस्'}
            >
              <Globe className="h-3.5 w-3.5 text-[#0752C7]" />
              <span>{lang === 'ne' ? 'EN' : 'ने'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E7F0] bg-white text-[#101D3B] transition-colors hover:border-[#0752C7]/40 hover:bg-[#EBF2FD] hover:text-[#0752C7]"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsNotificationsOpen(true)}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E7F0] bg-white text-[#101D3B] transition-colors hover:border-[#0752C7]/40 hover:bg-[#EBF2FD] hover:text-[#0752C7]"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E33437] px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {formatNumber(unreadCount, lang)}
                </span>
              )}
            </button>

            <Link
              to="/admin"
              title={UI_TEXT.navAdmin[lang]}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E2E7F0] bg-white px-3 text-xs font-semibold text-[#101D3B] transition-colors hover:border-[#0752C7]/40 hover:bg-[#EBF2FD] hover:text-[#0752C7]"
            >
              <ShieldCheck className="h-4 w-4 text-[#0752C7]" />
              <span>{UI_TEXT.navAdmin[lang]}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation (matching KhelPatro mobile app) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E7F0] bg-white/95 backdrop-blur-md shadow-nav md:hidden safe-bottom"
      >
        <div className="mx-auto grid max-w-md grid-cols-3">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-[#0752C7]' : 'text-[#788398]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute top-0 h-0.5 w-10 rounded-full bg-[#0752C7]" />
                  )}
                  <span
                    className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                      isActive ? 'bg-[#EBF2FD]' : ''
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
                  </span>
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};
