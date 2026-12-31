import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Play, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true, isHash: false },
  { to: '/streams', label: 'Streams', end: false, isHash: false },
  { to: '/channels', label: 'Channels', end: false, isHash: false },
  { to: '/#journey', label: 'Our Journey', end: false, isHash: true },
  { to: '/sponsor', label: 'Sponsor Us', end: false, isHash: false },
  { to: '/support', label: 'Support Us', end: false, isHash: false },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = (active: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      active
        ? 'text-[#128487] font-semibold'
        : 'text-[#55606E] hover:text-[#141C24]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3E7EC]/90 bg-white/95 backdrop-blur-md">
      {/* Thin Nepal-inspired crimson & blue top ribbon */}
      <div className="flex h-[3px] w-full" aria-hidden="true">
        <span className="w-1/2 bg-[#003893]" />
        <span className="w-1/2 bg-[#DC143C]" />
      </div>

      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Official Khel Ko Kura teal logo */}
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="Khel Ko Kura Home"
        >
          <img
            src="/brand/kkk-mark-teal.png"
            alt="Khel Ko Kura logo"
            className="h-9 w-auto object-contain"
          />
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
          {NAV_ITEMS.map((item) =>
            item.isHash ? (
              <a key={item.to} href={item.to} className={linkClass(false)}>
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => linkClass(isActive)}
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex shrink-0 items-center gap-2.5">
          <Link
            to="/support"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#128487]/35 bg-[#ECF6F6] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#128487] transition-colors hover:bg-[#128487] hover:text-white"
          >
            <Heart className="h-3.5 w-3.5" />
            Support
          </Link>
          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#DC143C] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B81031]"
          >
            <Play className="h-3 w-3 fill-current" />
            Subscribe
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E3E7EC] text-[#141C24] hover:border-[#128487] hover:text-[#128487]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E3E7EC] bg-white px-5 pb-5 pt-3">
          <nav className="flex flex-col divide-y divide-[#F0F2F5]" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) =>
              item.isHash ? (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-semibold text-[#141C24] hover:text-[#128487]"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-3 text-sm font-semibold ${
                      isActive ? 'text-[#128487]' : 'text-[#141C24] hover:text-[#128487]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              to="/support"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-[#128487]/35 bg-[#ECF6F6] text-xs font-bold uppercase tracking-[0.06em] text-[#128487]"
            >
              <Heart className="h-3.5 w-3.5" />
              Support
            </Link>
            <a
              href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-[#DC143C] text-xs font-bold uppercase tracking-[0.06em] text-white"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Subscribe
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
