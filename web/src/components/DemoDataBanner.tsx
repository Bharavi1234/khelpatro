import React from 'react';
import { Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_TEXT } from '../utils/i18n';

export const DemoDataBanner: React.FC = () => {
  const { lang, isDemoMode } = useApp();
  if (!isDemoMode) return null;

  return (
    <div className="flex items-start sm:items-center gap-2.5 rounded-xl border border-[#0752C7]/20 bg-[#EBF2FD]/80 px-3.5 py-2.5 text-xs text-[#101D3B]">
      <Info className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-[#0752C7]" />
      <p className="leading-relaxed">
        <strong className="font-bold text-[#0752C7]">{UI_TEXT.demoBannerTitle[lang]}:</strong>{' '}
        <span className="text-[#101D3B]/80">{UI_TEXT.demoBannerText[lang]}</span>
      </p>
    </div>
  );
};
