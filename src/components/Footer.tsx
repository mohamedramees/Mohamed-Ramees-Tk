import React from 'react';
import { ChevronUp } from 'lucide-react';
import { candidateData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b141a] text-white border-t border-white/[0.08] py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">
            {candidateData.name}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {candidateData.title}
          </p>
          <p className="text-[11px] text-[#25D366] font-medium mt-1">
            {candidateData.locationBadge}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} All rights reserved</span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-[#25D366] transition-colors cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
