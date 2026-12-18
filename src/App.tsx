import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { InteractiveDemo } from './components/sections/InteractiveDemo';
import { TechStack } from './components/sections/TechStack';
import { Philosophy } from './components/sections/Philosophy';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col selection:bg-emerald-500/20 selection:text-emerald-400">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Projects />
          <InteractiveDemo />
          <TechStack />
          <Philosophy />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
