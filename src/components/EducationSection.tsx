import React from 'react';
import { GraduationCap, Code2, Globe } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-12 sm:py-16 bg-[#0b141a] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          
          {/* Education Column (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111b21] border border-white/[0.08] text-[#25D366] text-xs font-semibold mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
              <span>Academic Background</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Education
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {/* BBA */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#111b21] border border-white/[0.08] hover:border-[#25D366]/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mb-3">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="text-base sm:text-lg font-bold text-white block">
                    BBA
                  </span>
                  <p className="text-xs text-slate-300 mt-1">
                    Bachelor of Business Administration
                  </p>
                  <p className="text-xs text-[#25D366] mt-2 font-medium">
                    Bharathiar University, Coimbatore
                  </p>
                </div>
              </div>

              {/* Mobile App Development (Flutter) */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#111b21] border border-white/[0.08] hover:border-[#25D366]/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mb-3">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <span className="text-base sm:text-lg font-bold text-white block">
                    Mobile App Development (Flutter)
                  </span>
                  <p className="text-xs text-slate-300 mt-1">
                    Cross-Platform Software Training
                  </p>
                  <p className="text-xs text-[#25D366] mt-2 font-medium">
                    Brototype, Calicut
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Languages Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111b21] border border-white/[0.08] text-[#25D366] text-xs font-semibold mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
              <span>Communication</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Languages
            </h2>

            <div className="p-4 sm:p-5 rounded-xl bg-[#111b21] border border-white/[0.08] hover:border-[#25D366]/40 transition-all space-y-3 pt-2">
              <div className="w-8 h-8 rounded-lg bg-[#25D366]/15 text-[#25D366] flex items-center justify-center">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <span className="text-base font-bold text-white block">
                  English • Malayalam • Tamil
                </span>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Fluent in professional English for business negotiation, plus regional languages for team and client engagement.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
