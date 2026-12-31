import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Heart, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { NepalFlag } from '../components/NepalFlag';

export const SupportPage: React.FC = () => {
  return (
    <div className="kkk-bg-page min-h-[75vh]">
      <div className="border-b border-[#E3E7EC] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#128487]">
            <NepalFlag className="h-4 w-auto" />
            <span>Kamaucha Nepali</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#141C24] sm:text-5xl">
            Support the Passion.
            <br />
            Support Khel Ko Kura.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55606E]">
            Every video, every stream and every discussion is made possible by our love for
            Nepali sports. If you enjoy our content, you can support our journey through
            Kamaucha Nepali.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={BRAND_CONFIG.kamauchaSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#DC143C] px-7 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B81031]"
            >
              <Heart className="h-4 w-4" />
              Support Us With Nepali Superchat
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/streams"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#CBD2DA] bg-white px-7 text-xs font-bold uppercase tracking-[0.08em] text-[#141C24] transition-colors hover:border-[#128487] hover:text-[#128487]"
            >
              Watch Our Live Streams
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <div className="rounded-lg border border-[#E3E7EC] bg-[#F6FAFA] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#141C24]">
            <ShieldCheck className="h-5 w-5 text-[#128487]" />
            <span>Safe &amp; Direct Support via Kamaucha Nepali</span>
          </div>
          <p className="text-sm leading-relaxed text-[#55606E]">
            This website does not process payments or collect any payment details. Clicking the
            button above opens the creator&apos;s page on{' '}
            <strong className="text-[#141C24]">Kamaucha Nepali</strong> where tips and live
            superchats are handled securely through local Nepali payment options.
          </p>
          <p className="text-xs font-medium text-[#75808E]">
            Destination link:{' '}
            <a
              href={BRAND_CONFIG.kamauchaSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#003893] underline"
            >
              {BRAND_CONFIG.kamauchaSupportUrl}
            </a>
          </p>
        </div>

        <p className="mt-10 text-center font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#003893]">
          Jay Khel. <span className="text-[#DC143C]">Jay Nepal.</span>
        </p>
      </section>
    </div>
  );
};
