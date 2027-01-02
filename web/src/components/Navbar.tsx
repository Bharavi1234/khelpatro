import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Play, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';

const NAV_ITEMS = [
  { href: '/#home', label: 'Home' },
  { href: '/#popular-streams', label: 'Popular Streams' },
  { href: '/#channels', label: 'Channels' },
  { href: '/#journey', label: 'Our Journey' },
  { href: '/#sponsor', label: 'Sponsor Us' },
  { href: '/#support', label: 'Support Us' },
];

const MOBILE_NAV_ID = 'kkk-mobile-navigation';
const MOBILE_MENU_BUTTON_ID = 'kkk-mobile-menu-button';

export const Navbar: React.FC = () => {
  const location = useLocation();
  // Tie the mobile menu to the current history entry key, so any navigation
  // (link click, browser back/forward, or a hash change) automatically closes
  // it without a setState-in-effect cascade.
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const mobileOpen = openMenuKey === location.key;
  const closeMobileMenu = () => setOpenMenuKey(null);

  // Escape closes the mobile menu and returns focus to the menu button.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenMenuKey(null);
      document.getElementById(MOBILE_MENU_BUTTON_ID)?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#DCE5EC] bg-white shadow-[0_1px_0_rgba(11,21,40,0.04)]"
      style={{ transform: 'translateZ(0)' }}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label="Khel Ko Kura Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#087F8C] bg-[#F8FAFC] p-1 shadow-sm">
            <img
              src="/brand/kkk-mark-teal.png"
              alt="Khel Ko Kura logo"
              className="h-full w-full object-contain"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[17px] tracking-tight text-[#0B1528]">
              {BRAND_CONFIG.displayName}
            </span>
            <span className="mt-1 font-label text-[11px] font-semibold tracking-wide text-[#087F8C]">
              {YOUTUBE_CONFIG.CHANNEL_HANDLE}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              aria-current={location.hash === item.href.slice(1) ? 'location' : undefined}
              className="whitespace-nowrap rounded-sm font-sans text-[15px] font-medium text-[#1D3152] transition-colors duration-200 hover:text-[#087F8C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center lg:flex">
          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#087F8C] px-5 py-2.5 font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-[#1499A8]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Subscribe
          </a>
        </div>

        <button
          id={MOBILE_MENU_BUTTON_ID}
          type="button"
          onClick={() => setOpenMenuKey((current) => (current === location.key ? null : location.key))}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#1D3152] hover:border-[#087F8C] hover:text-[#087F8C] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls={MOBILE_NAV_ID}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCE5EC] bg-white px-5 pb-5 pt-3 lg:hidden">
          <nav
            id={MOBILE_NAV_ID}
            className="flex flex-col divide-y divide-[#E8EDF2]"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={closeMobileMenu}
                aria-current={location.hash === item.href.slice(1) ? 'location' : undefined}
                className="rounded-sm py-3 text-sm font-medium text-[#1D3152] hover:text-[#087F8C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#087F8C] font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Subscribe on YouTube
          </a>
        </div>
      )}
    </header>
  );
};
