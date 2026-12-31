import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { YOUTUBE_CONFIG } from '../config/youtube';
import { NepalFlag } from './NepalFlag';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/streams', label: 'Streams' },
  { to: '/channels', label: 'Channels' },
  { to: '/sponsor', label: 'Sponsor Us' },
  { to: '/support', label: 'Support Us' },
];

export const Footer: React.FC = () => {
  const activeSocials = BRAND_CONFIG.socialLinks.filter((s) => Boolean(s.url));

  return (
    <footer className="kkk-bg-mist border-t border-[#E3E7EC] text-[#141C24]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/brand/kkk-mark-teal.png"
                alt="Khel Ko Kura logo"
                className="h-8 w-auto"
              />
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
            <p className="text-sm text-[#55606E]">{BRAND_CONFIG.tagline}</p>
            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141C24] hover:text-[#003893]"
            >
              <Mail className="h-4 w-4 text-[#128487]" />
              {BRAND_CONFIG.email}
            </a>
          </div>

          {/* Pages */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#75808E]">
              Explore
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#55606E] transition-colors hover:text-[#128487]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/#journey"
                  className="text-[#55606E] transition-colors hover:text-[#128487]"
                >
                  Our Journey
                </a>
              </li>
            </ul>
          </div>

          {/* Follow & Support */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#75808E]">
              Connect
            </h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={YOUTUBE_CONFIG.SUBSCRIBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-[#DC143C] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white hover:bg-[#B81031]"
              >
                Subscribe
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={BRAND_CONFIG.kamauchaSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#128487]/35 bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#128487] hover:bg-[#ECF6F6]"
              >
                Support
              </a>
              {activeSocials
                .filter((s) => s.id !== 'youtube')
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[#CBD2DA] bg-white px-3 py-2 text-xs font-semibold text-[#141C24] hover:border-[#128487]"
                  >
                    {social.label}
                  </a>
                ))}
            </div>
            <p className="pt-1 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#003893]">
              Jay Khel. <span className="text-[#DC143C]">Jay Nepal.</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#E3E7EC] pt-5 text-xs text-[#75808E]">
          <span>© 2026 Khel Ko Kura. All Rights Reserved.</span>
          <span>
            YouTube Channel ID: <code className="text-[#55606E]">{YOUTUBE_CONFIG.CHANNEL_ID}</code>
          </span>
        </div>
      </div>

      {/* Subtle matching bottom Nepal ribbon */}
      <div className="flex h-[3px] w-full" aria-hidden="true">
        <span className="w-1/2 bg-[#DC143C]" />
        <span className="w-1/2 bg-[#003893]" />
      </div>
    </footer>
  );
};
