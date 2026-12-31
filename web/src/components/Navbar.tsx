import React, { useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#videos', label: 'Videos' },
  { href: '#creator', label: 'Sagar Basnet' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3E7EC] bg-white/95 backdrop-blur-sm">
      {/* Subtle 2px Nepal flag-inspired top ribbon */}
      <div className="flex h-[3px] w-full" aria-hidden="true">
        <span className="w-1/2 bg-[#003893]" />
        <span className="w-1/2 bg-[#DC143C]" />
      </div>

      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Original Khel Ko Kura teal logo */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 focus:outline-none"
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
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#55606E] transition-colors hover:text-[#141C24]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#DC143C] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B81031]"
          >
            <Play className="h-3 w-3 fill-current" />
            Subscribe
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E3E7EC] text-[#141C24] hover:border-[#128487] hover:text-[#128487]"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E3E7EC] bg-white px-5 pb-5 pt-3">
          <nav className="flex flex-col divide-y divide-[#F0F2F5]" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-semibold text-[#141C24] hover:text-[#128487]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#DC143C] text-xs font-bold uppercase tracking-[0.08em] text-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Subscribe on YouTube
          </a>
        </div>
      )}
    </header>
  );
};
