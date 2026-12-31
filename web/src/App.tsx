import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { FeaturedVideos } from './components/FeaturedVideos';
import { Creator } from './components/Creator';
import { Milestones } from './components/Milestones';
import { Community } from './components/Community';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-[#141C24]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedVideos />
        <Creator />
        <Milestones />
        <Community />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
