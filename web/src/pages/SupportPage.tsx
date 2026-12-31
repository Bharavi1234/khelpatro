import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Heart, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { NepalFlag } from '../components/NepalFlag';

export const SupportPage: React.FC = () => {
  return (
    <div className="bg-[#101E36] min-h-[75vh]">
      <div className="bg-slate-textured border-b border-[#263754] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
          <div className="inline-flex items-center justify-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F8C]">
            <NepalFlag className="h-4 w-auto" />
            <span>Kamaucha Nepali</span>
          </div>
          <h1 className="mt-3 font-display text-4xl uppercase tracking-tight text-[#F8FAFC] sm:text-5xl">
            Support the Passion.
            <br />
            Support Khel Ko Kura.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#D8E3F6]">
            Every video, every stream and every discussion is made possible by our love for
            Nepali sports. If you enjoy our content, you can support our journey through
            Kamaucha Nepali.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={BRAND_CONFIG.kamauchaSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#C81E3A] px-7 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#D92D45]"
            >
              <Heart className="h-4 w-4" />
              Support Us With Nepali Superchat
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/streams"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#263754] bg-[#13233F] px-7 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F8FAFC] transition-colors hover:border-[#087F8C] hover:text-[#087F8C]"
            >
              Watch Our Live Streams
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-6">
        <div className="rounded-lg border border-[#263754] bg-[#13233F] p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center gap-2.5 font-display text-base text-[#F8FAFC]">
            <ShieldCheck className="h-5 w-5 text-[#087F8C]" />
            <span>Safe &amp; Direct Support via Kamaucha Nepali</span>
          </div>
          <p className="font-sans text-sm leading-relaxed text-[#D8E3F6]">
            This website does not process payments or collect any payment details. Clicking the
            button above opens the creator&apos;s page on{' '}
            <strong className="text-[#F8FAFC]">Kamaucha Nepali</strong> where tips and live
            superchats are handled securely through local Nepali payment options.
          </p>
          <p className="font-sans text-xs text-[#64748B]">
            Destination link:{' '}
            <a
              href={BRAND_CONFIG.kamauchaSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#79D4E2] underline"
            >
              {BRAND_CONFIG.kamauchaSupportUrl}
            </a>
          </p>
        </div>

        <p className="mt-10 text-center font-label text-[12px] font-semibold uppercase tracking-[0.2em] text-[#102347]">
          Jay Khel. <span className="text-[#C81E3A]">Jay Nepal.</span>
        </p>
      </section>
    </div>
  );
};
