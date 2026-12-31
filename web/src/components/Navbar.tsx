import React, { useState } from 'react';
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

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const resolveHref = (href: string) => (pathname === '/' ? href.replace('/', '') : href);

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
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="whitespace-nowrap font-sans text-[15px] font-medium text-[#1D3152] transition-colors duration-200 hover:text-[#087F8C]"
            >
              {item.label}
            </a>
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
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[#CBD5E1] bg-white text-[#1D3152] hover:border-[#087F8C] hover:text-[#087F8C] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCE5EC] bg-white px-5 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col divide-y divide-[#E8EDF2]" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-[#1D3152] hover:text-[#087F8C]"
              >
                {item.label}
              </a>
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
