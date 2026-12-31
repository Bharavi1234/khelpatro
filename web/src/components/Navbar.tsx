import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Play, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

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
      className="sticky top-0 z-50 border-b border-[#E5E5E1] bg-[#FAF9F7]/95 backdrop-blur-md"
      style={{ transform: 'translateZ(0)' }}
    >
      {/* Subtle Nepal red & blue accent line */}
      <div className="flex h-[3px] w-full" aria-hidden="true">
        <span className="w-1/2 bg-[#003893]" />
        <span className="w-1/2 bg-[#DC143C]" />
      </div>

      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Original Khel Ko Kura Logo on neutral white/warm surface */}
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="Khel Ko Kura Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E1] bg-white p-1.5 shadow-sm">
            <img
              src="/brand/kkk-mark-teal.png"
              alt="Khel Ko Kura logo"
              className="h-full w-full object-contain"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="inline-flex items-center gap-1.5 font-display text-[15px] font-extrabold tracking-tight text-[#141C24]">
              {BRAND_CONFIG.displayName}
              <NepalFlag className="h-3.5 w-auto" />
            </span>
            <span className="mt-1 text-[11px] font-semibold text-[#128487]">
              {YOUTUBE_CONFIG.CHANNEL_HANDLE}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="whitespace-nowrap text-sm font-medium text-[#55606E] transition-colors hover:text-[#141C24]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Subscribe Action */}
        <div className="hidden lg:flex shrink-0 items-center">
          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#128487] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#0E6B6E]"
          >
            <Play className="h-3 w-3 fill-current" />
            Subscribe
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E3E7EC] bg-white text-[#141C24] hover:border-[#128487] hover:text-[#128487]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E5E1] bg-white px-5 pb-5 pt-3">
          <nav className="flex flex-col divide-y divide-[#F0F1EE]" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-semibold text-[#141C24] hover:text-[#128487]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#128487] text-xs font-bold uppercase tracking-[0.08em] text-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Subscribe on YouTube
          </a>
        </div>
      )}
    </header>
  );
};
