import React from 'react';
import { 
  Briefcase, 
  Target, 
  Users, 
  Globe2, 
  Store, 
  HeartHandshake, 
  Compass, 
  Smartphone, 
  Car,
  ChevronRight
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';

export const CareerHighlights: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    'hl-1': Briefcase,
    'hl-2': Target,
    'hl-3': Users,
    'hl-4': Globe2,
    'hl-5': Store,
    'hl-6': HeartHandshake,
    'hl-7': Compass,
    'hl-8': Smartphone,
    'hl-9': Car,
  };

  return (
    <section id="highlights" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Core Qualifications</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Career Highlights
          </h2>
          <p className="mt-2 text-base text-slate-600">
            A comprehensive overview of key professional milestones, core commercial strengths, and specialized capabilities.
          </p>
        </div>

        {/* 9 Highlight Cards (Strictly from CV, No fake percentages or statistics) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {candidateData.careerHighlights.map((hl) => {
            const Icon = iconMap[hl.id] || Briefcase;
            return (
              <div
                key={hl.id}
                id={`highlight-card-${hl.id}`}
                className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-300 transition-all text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                      {hl.category}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center group-hover:bg-sky-700 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-sky-800 transition-colors">
                    {hl.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {hl.subtitle}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-sky-700 group-hover:text-sky-900">
                  <span>Verified CV Competency</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
