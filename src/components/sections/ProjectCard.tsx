import React, { useState } from 'react';
import { ProjectCaseStudy } from '../../types/portfolio';
import { 
  CheckCircle2, Layers, WifiOff, Printer, LayoutDashboard, Tablet, 
  Percent, QrCode, Cloud, Monitor, Sparkles 
} from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'architecture'>('overview');
  const { lang } = useLanguage();
  const t = translations[lang].projects;

  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'WifiOff': return <WifiOff className="w-5 h-5 text-amber-400" />;
      case 'Printer': return <Printer className="w-5 h-5 text-emerald-400" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-cyan-400" />;
      case 'Monitor': return <Monitor className="w-5 h-5 text-blue-400" />;
      case 'LayoutDashboard': return <LayoutDashboard className="w-5 h-5 text-indigo-400" />;
      case 'Tablet': return <Tablet className="w-5 h-5 text-purple-400" />;
      case 'Percent': return <Percent className="w-5 h-5 text-rose-400" />;
      case 'QrCode': return <QrCode className="w-5 h-5 text-emerald-400" />;
      default: return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="rounded-2xl bg-[#0d1322] border border-slate-800/80 overflow-hidden shadow-2xl transition-all duration-300 hover:border-slate-700/80">
      {/* Top Header Bar */}
      <div className="px-6 py-5 border-b border-slate-800/80 bg-slate-900/50 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {project.badge[lang]}
          </span>
          <span className="text-xs text-slate-400 font-mono">{project.period}</span>
        </div>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>{t.sourceCode}</span>
            </a>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {/* Title and Role */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="text-xs text-emerald-400 font-mono uppercase tracking-wider mb-1">
              {project.role[lang]}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-slate-400 mt-1 font-medium">
              {project.subtitle[lang]}
            </p>
          </div>
          {project.logoUrl && (
            <div className="w-14 h-14 rounded-2xl bg-slate-900/90 border border-slate-800 p-2.5 flex items-center justify-center shrink-0 shadow-lg">
              <img src={project.logoUrl} alt={project.title} className="w-full h-full object-contain" />
            </div>
          )}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {project.metrics.map((metric, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/60">
              <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-slate-300 mt-0.5">
                {metric.label[lang]}
              </div>
              {metric.detail && (
                <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">
                  {metric.detail[lang]}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tabs switcher */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === 'overview'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.tabs.overview}
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === 'features'
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.tabs.features}
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === 'architecture'
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.tabs.architecture}
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="p-4 sm:p-5 rounded-xl bg-rose-500/5 border border-rose-500/15">
              <div className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <span>{t.challengeTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.problem[lang]}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-emerald-500/5 border border-emerald-500/15">
              <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <span>{t.solutionTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.solution[lang]}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {project.features.map((feat, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-slate-800 border border-slate-700/50">
                    {getFeatureIcon(feat.iconName)}
                  </div>
                  <h4 className="text-sm font-bold text-white">{feat.title[lang]}</h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.description[lang]}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="mb-8 p-5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <div className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>{t.architectureTitle}</span>
            </div>
            <ul className="space-y-2.5">
              {project.architectureHighlights[lang].map((highlight, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack Badges */}
        <div className="pt-4 border-t border-slate-800/80">
          <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2.5">
            {t.techTitle}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-200 border border-slate-700/60 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
