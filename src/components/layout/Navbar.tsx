import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, Mail, Globe } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { profileData } from '../../data/profileData';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.projects, href: "#projects" },
    { name: t.stack, href: "#stack" },
    { name: t.demo, href: "#demo" },
    { name: t.values, href: "#values" },
    { name: t.contact, href: "#contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#080c14]/85 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-lg shadow-black/20' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Terminal className="w-5 h-5 text-slate-950 font-bold" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              <span>{profileData.name}</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono">Full-Stack & Systems</div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 border border-slate-800/60 rounded-full px-4 py-1.5 shadow-inner">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-slate-800/70 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons, Language Toggle & Social */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Switcher */}
          <div className="flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono font-semibold">
            <button
              onClick={() => setLang('th')}
              className={`px-2 py-1 rounded transition-all flex items-center gap-1 ${
                lang === 'th'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="ภาษาไทย"
            >
              <span>🇹🇭 TH</span>
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded transition-all flex items-center gap-1 ${
                lang === 'en'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="English"
            >
              <span>🇬🇧 EN</span>
            </button>
          </div>

          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            title="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 rounded-lg transition-all shadow-sm shadow-emerald-500/30 hover:shadow-emerald-500/50"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{t.getInTouch}</span>
          </a>
        </div>

        {/* Mobile menu toggle & quick lang toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <div className="flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono font-semibold">
            <button
              onClick={() => setLang('th')}
              className={`px-1.5 py-0.5 rounded ${lang === 'th' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'}`}
            >
              TH
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-1.5 py-0.5 rounded ${lang === 'en' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'}`}
            >
              EN
            </button>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0f1d] border-b border-slate-800 px-4 py-5 shadow-2xl">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-emerald-400 py-1.5 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-white"
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-semibold bg-emerald-500 text-slate-950 px-3.5 py-2 rounded-lg"
              >
                {t.getInTouch}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
