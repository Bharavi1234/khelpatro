import React, { useState } from 'react';
import { Briefcase, Check, Copy, Handshake, Mail, Megaphone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { WhatsAppIcon } from './WhatsAppIcon';

const INQUIRY_TYPES = [
  {
    icon: Briefcase,
    title: 'Business Inquiries',
    description: 'Media partnerships, brand campaigns, and commercial opportunities.',
  },
  {
    icon: Megaphone,
    title: 'Sponsorships',
    description: 'Video integrations, tournament coverage, and live watchalong sponsorships.',
  },
  {
    icon: Handshake,
    title: 'Collaborations',
    description: 'Sports creators, athletes, events, and Nepali community initiatives.',
  },
];

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="bg-slate-textured border-t border-[#263754] py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-6">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
              Business &amp; Collaborations
            </p>
            <h2 className="font-display text-3xl uppercase tracking-tight text-[#F8FAFC] sm:text-[44px] sm:leading-[1.05]">
              Let&apos;s Work Together.
            </h2>
            <p className="max-w-lg font-sans text-base leading-relaxed text-[#D8E3F6]">
              For business inquiries, sponsorships, partnerships and collaborations, reach out
              directly by email or WhatsApp.
            </p>

            <div className="space-y-5 pt-2">
              <div className="space-y-2.5">
                <div className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8C5D9]">
                  Official Email
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={BRAND_CONFIG.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#087F8C] px-5 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#1499A8]"
                  >
                    <Mail className="h-4 w-4" />
                    {BRAND_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-[44px] items-center gap-1.5 rounded-full border border-[#263754] bg-[#13233F] px-4 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F8FAFC] transition-colors hover:border-[#087F8C] hover:text-[#087F8C]"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#087F8C]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="font-sans text-xs text-[#B8C5D9]">
                  If Gmail doesn&apos;t open, email us at{' '}
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="font-semibold text-[#79D4E2] underline decoration-[#79D4E2]/30 underline-offset-2 hover:decoration-[#79D4E2]"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                  .
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8C5D9]">
                  WhatsApp
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#087F8C] px-5 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#1499A8]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    CONTACT US ON WHATSAPP
                  </a>
                  <a
                    href={BRAND_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm font-semibold text-[#F8FAFC] underline decoration-[#263754] underline-offset-2 hover:text-[#79D4E2] hover:decoration-[#79D4E2]"
                  >
                    {BRAND_CONFIG.whatsappNumberDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#263754] rounded-lg border border-[#263754] bg-[#13233F] lg:col-span-6">
            {INQUIRY_TYPES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4 p-5 sm:p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#263754] bg-[#0B1528] text-[#79D4E2]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-base text-[#F8FAFC]">{title}</h3>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-[#D8E3F6]">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
