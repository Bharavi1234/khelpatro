import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import type { ChatLink } from '../../chat/core/types';
import { isInternalHref, safeHref } from '../../chat/core/links';

/** Renders verified action links. Internal paths use SPA navigation. */
export const ChatActionLinks: React.FC<{ links: ChatLink[]; onNavigate?: () => void }> = ({
  links,
  onNavigate,
}) => {
  const navigate = useNavigate();

  if (!links || links.length === 0) return null;

  const safeLinks = links
    .map((link) => ({ link, href: safeHref(link.href) }))
    .filter((entry): entry is { link: ChatLink; href: string } => Boolean(entry.href));

  if (safeLinks.length === 0) return null;

  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {safeLinks.map(({ link, href }) => {
        const isWhatsApp = link.kind === 'whatsapp' || /wa\.me|whatsapp/i.test(href);
        const isEmail = link.kind === 'email' || href.startsWith('mailto:');
        const isInternal = link.kind === 'internal' || isInternalHref(href);

        const classes = isWhatsApp
          ? 'inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-[#087F8C] px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1499A8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-1'
          : 'inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#087F8C]/30 bg-[#F0FAFA] px-3 py-1.5 text-[11.5px] font-semibold text-[#00646F] transition-colors hover:border-[#087F8C] hover:bg-[#087F8C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-1';

        const content = (
          <>
            {isWhatsApp ? (
              <WhatsAppIcon className="h-3.5 w-3.5" />
            ) : isEmail ? (
              <Mail className="h-3.5 w-3.5" />
            ) : isInternal ? (
              <ArrowRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowUpRight className="h-3.5 w-3.5" />
            )}
            <span>{link.label}</span>
          </>
        );

        if (isInternal) {
          return (
            <button
              key={href + link.label}
              type="button"
              className={classes}
              onClick={() => {
                navigate(href);
                onNavigate?.();
              }}
            >
              {content}
            </button>
          );
        }

        return (
          <a
            key={href + link.label}
            href={href}
            target={isEmail ? undefined : '_blank'}
            rel={isEmail ? undefined : 'noopener noreferrer'}
            className={classes}
          >
            {content}
          </a>
        );
      })}
    </div>
  );
};
