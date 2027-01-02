import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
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
    <footer className="bg-[#071020] text-[#F8FAFC]">
      <div className="h-1 w-full bg-tricolor-hairline" />
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#087F8C] bg-[#F8FAFC] p-1">
                <img
                  src="/brand/kkk-mark-teal.png"
                  alt="Khel Ko Kura logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <div className="font-display text-[17px] tracking-tight text-[#F8FAFC]">
                  {BRAND_CONFIG.displayName}
                </div>
                <div className="font-label text-[11px] font-medium tracking-wide text-[#79D4E2]">
                  {YOUTUBE_CONFIG.CHANNEL_HANDLE}
                </div>
              </div>
            </Link>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-[#D8E3F6]">
              Nepali sports YouTube channel founded by {BRAND_CONFIG.founder}. Representing
              every true sports fan.
            </p>
            <div className="space-y-1.5">
              <a
                href={BRAND_CONFIG.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-[#D8E3F6] hover:text-[#79D4E2]"
              >
                <Mail className="h-4 w-4 text-[#79D4E2]" />
                {BRAND_CONFIG.email}
              </a>
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-[#D8E3F6] hover:text-[#79D4E2]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#79D4E2]" />
                {BRAND_CONFIG.whatsappNumberDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8C5D9]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-sans text-[#D8E3F6] transition-colors hover:text-[#79D4E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79D4E2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071020]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8C5D9]">
              Official Links
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={YOUTUBE_CONFIG.CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#087F8C] px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#1499A8]"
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
                    className="inline-flex items-center gap-1 rounded-full border border-[#263754] bg-[#13233F] px-3.5 py-2 font-label text-[11px] font-semibold text-[#F8FAFC] hover:border-[#79D4E2]"
                  >
                    {social.label}
                  </a>
                ))}
            </div>
            <p className="pt-1 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8FAFC]">
              Jay Khel. <span className="text-[#FFB3B3]">Jay Nepal.</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#263754] pt-5 font-sans text-xs text-[#B8C5D9] sm:flex-row">
          <span>&copy; 2026 Khel Ko Kura. All Rights Reserved.</span>
          <span>
            Channel ID: <code className="text-[#D8E3F6]">{YOUTUBE_CONFIG.CHANNEL_ID}</code>
          </span>
        </div>
      </div>
    </footer>
  );
};
