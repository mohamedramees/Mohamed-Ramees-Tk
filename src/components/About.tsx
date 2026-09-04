import React from 'react';
import { Briefcase, Users, TrendingUp, Globe2, Layers } from 'lucide-react';
import { candidateData } from '../data/portfolioData';

export const About: React.FC = () => {
  const snapshotCards = [
    {
      metric: '11+ Years',
      label: 'Professional Experience',
      icon: Briefcase,
    },
    {
      metric: 'Sales',
      label: 'Customer & Field Sales',
      icon: Users,
    },
    {
      metric: 'Business Development',
      label: 'Partnerships & Growth',
      icon: TrendingUp,
    },
    {
      metric: 'Oman / GCC',
      label: 'Business Development Exposure',
      icon: Globe2,
    }
  ];

  return (
    <section id="snapshot" className="py-12 sm:py-16 bg-[#0b141a] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-left mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111b21] border border-white/[0.08] text-[#25D366] text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
            <span>Profile Overview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Professional Snapshot
          </h2>
          
          <div className="mt-3 space-y-2 text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            <p>
              Experienced, versatile commercial professional with <strong className="text-white font-semibold">11+ years of experience</strong> across sales, business development, retail, automotive and technology.
            </p>
            <p>
              Demonstrated track record from corporate automotive relationship management at Maruti Suzuki to international GCC market expansion as Business Development Head in Muscat, Oman.
            </p>
          </div>
        </div>

        {/* 4 Compact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {snapshotCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-[#111b21] border border-white/[0.08] hover:border-[#25D366]/40 transition-all text-left flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl sm:text-2xl font-extrabold text-[#25D366] tracking-tight group-hover:text-emerald-400 transition-colors">
                    {card.metric}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-white/[0.04] text-slate-400 flex items-center justify-center group-hover:text-[#25D366] group-hover:bg-[#25D366]/10 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                  {card.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Sector Focus Strip */}
        <div className="mt-4 p-3.5 sm:p-4 rounded-xl bg-[#111b21]/60 border border-white/[0.06] flex items-center justify-between flex-wrap gap-2 text-left">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-[#25D366]" />
            <span className="text-xs sm:text-sm font-bold text-white">
              Automotive • Retail • Technology
            </span>
          </div>
          <span className="text-xs text-slate-400">
            Open to Sales, BD & Commercial Roles in Oman
          </span>
        </div>

      </div>
    </section>
  );
};
