import React from 'react';
import { 
  TrendingUp, 
  MapPin, 
  Megaphone, 
  Users, 
  Store, 
  UserCheck, 
  ShieldCheck,
  Receipt,
  Code2,
  Cpu,
  Globe,
  CheckCircle2,
  Sparkles,
  Car
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const getIconForSkill = (skillName: string) => {
    const lower = skillName.toLowerCase();
    if (lower.includes('sales') && lower.includes('business')) return TrendingUp;
    if (lower.includes('visit') || lower.includes('travel')) return Car;
    if (lower.includes('marketing') || lower.includes('lead')) return Megaphone;
    if (lower.includes('relationship') || lower.includes('communication')) return Users;
    if (lower.includes('retail')) return Store;
    if (lower.includes('inventory') || lower.includes('cash')) return Receipt;
    if (lower.includes('enquiries') || lower.includes('product')) return CheckCircle2;
    if (lower.includes('edtech')) return UserCheck;
    if (lower.includes('flutter') || lower.includes('python') || lower.includes('dart') || lower.includes('vs code') || lower.includes('coding') || lower.includes('website') || lower === 'c') return Code2;
    if (lower.includes('chatgpt') || lower.includes('claude') || lower.includes('gemini') || lower.includes('studio') || lower.includes('ai ')) return Sparkles;
    if (lower.includes('english') || lower.includes('malayalam') || lower.includes('tamil')) return Globe;
    return Cpu;
  };

  return (
    <section id="skills" className="py-12 sm:py-16 bg-[#0b141a] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111b21] border border-white/[0.08] text-[#25D366] text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
            <span>Key Skills</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Core Skills
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Sales, business development, digital marketing, technical, AI tools, retail operations and languages.
          </p>
        </div>

        {/* Grouped Skill Chips */}
        <div className="space-y-6">
          {candidateData.skillGroups.map((group) => (
            <div key={group.groupTitle} className="text-left">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                <span>{group.groupTitle}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
                {group.items.map((skillName, idx) => {
                  const Icon = getIconForSkill(skillName);
                  return (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-4 rounded-xl bg-[#111b21] border border-white/[0.08] hover:border-[#25D366]/40 hover:bg-[#142028] transition-all flex items-center gap-3 text-left group cursor-default"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] text-[#25D366] group-hover:bg-[#25D366]/15 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">
                        {skillName}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
