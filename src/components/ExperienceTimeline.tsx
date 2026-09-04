import React, { useState } from 'react';
import { Building2, MapPin, Calendar, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { candidateData } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="py-12 sm:py-16 bg-[#0b141a] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111b21] border border-white/[0.08] text-[#25D366] text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
            <span>Complete Work History</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            11+ years of progressive commercial career history across India and Muscat, Oman.
          </p>
        </div>

        {/* Compact Vertical Timeline */}
        <div className="relative border-l border-white/[0.12] ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-6 sm:space-y-7 text-left">
          {candidateData.experiences.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative group">
                {/* Timeline Dot */}
                <div 
                  className={`absolute -left-[31px] sm:-left-[39px] top-2 w-4 h-4 rounded-full border-2 border-[#0b141a] transition-all ${
                    exp.isCurrent || exp.location.includes('Oman')
                      ? 'bg-[#25D366] shadow-[0_0_10px_#25D366]'
                      : 'bg-slate-500 group-hover:bg-[#25D366]'
                  }`}
                />

                {/* Compact Experience Card */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#111b21] border border-white/[0.08] hover:border-[#25D366]/40 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      {exp.isCurrent && (
                        <span className="px-2 py-0.5 rounded-md bg-[#25D366]/15 text-[#25D366] text-[11px] font-semibold">
                          Current
                        </span>
                      )}
                      {exp.location.includes('Oman') && (
                        <span className="px-2 py-0.5 rounded-md bg-[#00A884]/20 text-[#00A884] text-[11px] font-semibold">
                          Muscat / GCC
                        </span>
                      )}
                    </div>

                    <div className="inline-flex items-center gap-1 text-xs text-slate-400 font-medium whitespace-nowrap">
                      <Calendar className="w-3 h-3 text-[#25D366]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-400 mb-2.5">
                    <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Summary line */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {exp.responsibilities[0]}
                  </p>

                  {/* View details toggle */}
                  <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
                    <button
                      onClick={() => toggleExpand(exp.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#25D366] hover:text-emerald-400 transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                    <span className="text-[11px] text-slate-400">
                      {exp.responsibilities.length} key responsibilities
                    </span>
                  </div>

                  {/* Collapsible bullet list */}
                  {isExpanded && (
                    <ul className="mt-3 pt-3 border-t border-white/[0.06] space-y-2 text-xs text-slate-300">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
