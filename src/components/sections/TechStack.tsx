import React from 'react';
import { skillsData } from '../../data/skillsData';
import { Layers, CheckCircle2, Cpu, Layout, Server, Cloud, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';

export const TechStack: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].stack;

  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 'Layout': return <Layout className="w-5 h-5 text-emerald-400" />;
      case 'Server': return <Server className="w-5 h-5 text-cyan-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-amber-400" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-indigo-400" />;
      default: return <Layers className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="stack" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.heading}
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md font-normal leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillsData.map((category, idx) => {
            const isFeatured = idx === 0;
            return (
              <div
                key={idx}
                className={`p-6 sm:p-7 rounded-2xl bg-[#0d1322] border transition-all flex flex-col justify-between ${
                  isFeatured 
                    ? 'md:col-span-2 border-purple-500/40 bg-gradient-to-br from-[#0d1322] via-[#120f24] to-[#0d1322] shadow-xl shadow-purple-950/20' 
                    : 'border-slate-800/80 hover:border-slate-700/80'
                }`}
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl border ${
                        isFeatured 
                          ? 'bg-purple-950/50 border-purple-500/30' 
                          : 'bg-slate-900 border-slate-800'
                      }`}>
                        {getCategoryIcon(category.icon)}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                          <span>{category.title[lang]}</span>
                          {isFeatured && (
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                              {t.coreMultiplier}
                            </span>
                          )}
                        </h3>
                        <div className="text-xs text-slate-400 mt-0.5">
                          {category.description[lang]}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills Badges Grid */}
                  <div className={`grid gap-2.5 mt-6 ${
                    isFeatured 
                      ? 'grid-cols-1 sm:grid-cols-3' 
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}>
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`p-3 rounded-xl border transition-all ${
                          skill.highlight
                            ? isFeatured 
                              ? 'bg-slate-900/90 border-purple-500/25 hover:border-purple-500/50' 
                              : 'bg-slate-900/90 border-slate-800/90 hover:border-slate-700'
                            : 'bg-slate-950/40 border-slate-900 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold ${
                            skill.highlight 
                              ? isFeatured ? 'text-purple-200' : 'text-white' 
                              : 'text-slate-300'
                          }`}>
                            {skill.name}
                          </span>
                          {skill.highlight && (
                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              isFeatured ? 'bg-purple-400' : 'bg-emerald-400'
                            }`} />
                          )}
                        </div>
                        {skill.note && (
                          <div className="text-[11px] text-slate-400 mt-1 font-mono">
                            {skill.note[lang]}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer indicator */}
                <div className="pt-6 mt-6 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>{isFeatured ? t.dailyToolchain : t.verifiedLabel}</span>
                  <span className={`flex items-center gap-1 ${isFeatured ? 'text-purple-400' : 'text-emerald-400'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isFeatured ? t.multiplierBadge : t.battleTested}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
