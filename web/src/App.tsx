import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { StreamsPage } from './pages/StreamsPage';
import { ChannelsPage } from './pages/ChannelsPage';
import { SponsorPage } from './pages/SponsorPage';
import { SupportPage } from './pages/SupportPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white text-[#141C24]">
        <Navbar />
        <main className="relative z-0 flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/streams" element={<StreamsPage />} />
            <Route path="/channels" element={<ChannelsPage />} />
            <Route path="/sponsor" element={<SponsorPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
