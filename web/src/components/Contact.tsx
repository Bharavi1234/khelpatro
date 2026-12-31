import React, { useState } from 'react';
import { Briefcase, Check, Copy, Handshake, Mail, Megaphone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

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
    <section id="contact" className="bg-white py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Contact Details */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
              Business &amp; Collaborations
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#141C24] sm:text-[38px]">
              Let&apos;s Work Together.
            </h2>
            <p className="max-w-lg text-[15px] leading-relaxed text-[#55606E]">
              For business inquiries, sponsorships, partnerships and collaborations, reach out
              directly by email.
            </p>

            <div className="pt-2 space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#75808E]">
                Official Email
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#003893] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#002A70]"
                >
                  <Mail className="h-4 w-4" />
                  {BRAND_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-[44px] items-center gap-1.5 rounded-md border border-[#CBD2DA] bg-white px-4 text-xs font-bold uppercase tracking-[0.06em] text-[#141C24] transition-colors hover:border-[#128487] hover:text-[#128487]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#128487]" />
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
            </div>
          </div>

          {/* Clean Rectangular Inquiry Rows */}
          <div className="lg:col-span-6 divide-y divide-[#E3E7EC] rounded-lg border border-[#E3E7EC] bg-[#F6F7F9]">
            {INQUIRY_TYPES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4 p-5 sm:p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E3E7EC] bg-white text-[#128487]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#141C24]">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#55606E]">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
