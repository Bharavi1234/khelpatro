import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';
import { WhatsAppIcon } from './WhatsAppIcon';

const FOOTER_LINKS = [
  { href: '/#home', label: 'Home' },
  { href: '/#popular-streams', label: 'Popular Streams' },
  { href: '/#channels', label: 'Channels' },
  { href: '/#journey', label: 'Our Journey' },
  { href: '/#sponsor', label: 'Sponsor Us' },
  { href: '/#support', label: 'Support Us' },
];

export const Footer: React.FC = () => {
  const activeSocials = BRAND_CONFIG.socialLinks.filter((s) => Boolean(s.url));

  return (
    <footer className="border-t border-[#E5E5E1] bg-white text-[#141C24]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E1] bg-[#FAF9F7] p-1.5">
                <img
                  src="/brand/kkk-mark-teal.png"
                  alt="Khel Ko Kura logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <div className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold tracking-tight text-[#141C24]">
                  {BRAND_CONFIG.displayName}
                  <NepalFlag className="h-3.5 w-auto" />
                </div>
                <div className="text-xs font-semibold text-[#128487]">
                  {YOUTUBE_CONFIG.CHANNEL_HANDLE}
                </div>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#55606E]">
              Nepali sports YouTube channel founded by {BRAND_CONFIG.founder}. Representing
              every true sports fan.
            </p>
            <div className="space-y-1.5">
              <a
                href={BRAND_CONFIG.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#141C24] hover:text-[#003893]"
              >
                <Mail className="h-4 w-4 text-[#128487]" />
                {BRAND_CONFIG.email}
              </a>
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#141C24] hover:text-[#128487]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#128487]" />
                {BRAND_CONFIG.whatsappNumberDisplay}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#75808E]">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#55606E] transition-colors hover:text-[#128487]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#75808E]">
              Official Links
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={YOUTUBE_CONFIG.CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#128487] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white hover:bg-[#0E6B6E]"
              >
                YouTube
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              {activeSocials
                .filter((s) => s.id !== 'youtube')
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#CBD2DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#141C24] hover:border-[#128487]"
                  >
                    {social.label}
                  </a>
                ))}
            </div>
            <p className="inline-flex items-center gap-1.5 pt-1 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-[#003893]">
              <span>
                Jay Khel. <span className="text-[#DC143C]">Jay Nepal.</span>
              </span>
              <NepalFlag className="h-3 w-auto" />
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#E5E5E1] pt-5 text-xs text-[#75808E]">
          <span>© 2026 Khel Ko Kura. All Rights Reserved.</span>
          <span>
            Channel ID: <code className="text-[#55606E]">{YOUTUBE_CONFIG.CHANNEL_ID}</code>
          </span>
        </div>
      </div>

      {/* Matching bottom Nepal accent bar */}
      <div className="flex h-[3px] w-full" aria-hidden="true">
        <span className="w-1/2 bg-[#DC143C]" />
        <span className="w-1/2 bg-[#003893]" />
      </div>
    </footer>
  );
};
