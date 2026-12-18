import React, { useState } from 'react';
import { ArrowDown, Copy, Check, Terminal, ExternalLink, ShieldCheck, Cpu, Database, Zap, Sparkles } from 'lucide-react';
import { profileData } from '../../data/profileData';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import confetti from 'canvas-confetti';

export const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#10b981', '#06b6d4', '#818cf8']
    });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Gradients & Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/15 via-purple-500/10 to-cyan-500/10 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        {/* Availability Status Badge & AI Tooling Tag */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium backdrop-blur-sm shadow-sm shadow-emerald-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{profileData.availability[lang]}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.aiTag}</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
            {t.headlinePrefix}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
              {t.headlineHighlight1}
            </span>
            {t.headlineMid}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">
              {t.headlineHighlight2}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-10 max-w-3xl">
            {t.bio}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
            >
              <span>{t.ctaProjects}</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-sm transition-all hover:border-slate-600 hover:-translate-y-0.5"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>{t.ctaDemo}</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/80 text-slate-400 hover:text-white border border-slate-800 text-xs font-mono transition-all"
              title="Click to copy email"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-sans font-medium">{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{profileData.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-slate-800/80">
          <div className="p-4 rounded-xl bg-slate-900/40 border border-purple-500/20 backdrop-blur-sm hover:border-purple-500/40 transition-colors">
            <div className="flex items-center gap-2 text-purple-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-purple-300/80">{t.stats.ai.tag}</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">{t.stats.ai.title}</div>
            <div className="text-[11px] text-slate-400 mt-1">{t.stats.ai.desc}</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-cyan-400 mb-1">
              <Cpu className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">{t.stats.hardware.tag}</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">{t.stats.hardware.title}</div>
            <div className="text-[11px] text-slate-400 mt-1">{t.stats.hardware.desc}</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">{t.stats.offline.tag}</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">{t.stats.offline.title}</div>
            <div className="text-[11px] text-slate-400 mt-1">{t.stats.offline.desc}</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-blue-400 mb-1">
              <Database className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">{t.stats.saas.tag}</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">{t.stats.saas.title}</div>
            <div className="text-[11px] text-slate-400 mt-1">{t.stats.saas.desc}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
