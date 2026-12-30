import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarDays, Home, Newspaper, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_TEXT } from '../utils/i18n';
import { KhelPatroLogo } from './KhelPatroLogo';

export const Footer: React.FC = () => {
  const { lang } = useApp();
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="mt-12 border-t border-[#E2E7F0] bg-[#101D3B] text-white pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <KhelPatroLogo inverted />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-blue-100/75">
              {lang === 'ne'
                ? 'नेपाली खेलकुदको भरपर्दो पात्रो, प्रत्यक्ष स्कोर, खेल तालिका र समाचार पोर्टल।'
                : "Nepal's trusted Bikram Sambat sports calendar, match centre, and editorial news platform."}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-200/80">
              {lang === 'ne' ? 'मुख्य खण्डहरू' : 'Navigation'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/" className="inline-flex items-center gap-2 text-blue-100/85 hover:text-white">
                  <Home className="h-4 w-4 text-[#FF8587]" />
                  {UI_TEXT.navHome[lang]}
                </Link>
              </li>
              <li>
                <Link to="/patro" className="inline-flex items-center gap-2 text-blue-100/85 hover:text-white">
                  <CalendarDays className="h-4 w-4 text-[#FF8587]" />
                  {UI_TEXT.navPatro[lang]}
                </Link>
              </li>
              <li>
                <Link to="/news" className="inline-flex items-center gap-2 text-blue-100/85 hover:text-white">
                  <Newspaper className="h-4 w-4 text-[#FF8587]" />
                  {UI_TEXT.navNews[lang]}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="inline-flex items-center gap-2 text-blue-100/85 hover:text-white">
                  <ShieldCheck className="h-4 w-4 text-[#FF8587]" />
                  {UI_TEXT.navAdmin[lang]}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-200/80">
              {lang === 'ne' ? 'खेलकुद जानकारी' : 'Coverage'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/75">
              {lang === 'ne'
                ? 'क्रिकेट, फुटबल र भलिबलका राष्ट्रिय तथा अन्तर्राष्ट्रिय प्रतियोगिताहरू नेपाल समय (NPT) अनुसार।'
                : 'National and international Cricket, Football, and Volleyball fixtures scheduled accurately in Nepal Standard Time (NPT).'}
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-blue-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {lang === 'ne' ? 'प्रदर्शनी तथ्याङ्क मोड सक्रिय' : 'Demo Data Preview Ready'}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-blue-100/60">
          <span>© 2083 BS / 2026 KhelPatro (खेलपात्रो). All rights reserved.</span>
          <span>
            {lang === 'ne'
              ? 'बिक्रम संवत् र नेपाल समय (UTC+05:45) मा आधारित'
              : 'Powered by accurate Bikram Sambat & Nepal Time (UTC+05:45)'}
          </span>
        </div>
      </div>
    </footer>
  );
};
