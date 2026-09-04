import React from 'react';
import { Languages, CheckCircle2, MessageSquareText } from 'lucide-react';
import { candidateData } from '../data/portfolioData';

export const LanguagesSection: React.FC = () => {
  return (
    <section id="languages" className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-8 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-2">
            <span>Multilingual Communication</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Languages
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            Fluent multilingual capabilities suited for regional GCC corporate operations and diverse customer interactions.
          </p>
        </div>

        {/* 3 Languages (No percentage bars or fake proficiency meters) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {candidateData.languages.map((lang, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-sky-300 transition-all text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold text-base">
                    <Languages className="w-5 h-5 text-sky-700" />
                  </div>
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                    {lang.badge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                  {lang.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang.context}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Active Spoken & Written Capability</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
