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
  Compass,
  Search,
  Handshake
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const skills = [
    { name: 'Sales & Business Development', icon: TrendingUp },
    { name: 'Field Sales & Client Visits', icon: MapPin },
    { name: 'Marketing & Lead Generation', icon: Megaphone },
    { name: 'Customer Relationship Management', icon: Users },
    { name: 'Retail & Store Operations', icon: Store },
    { name: 'Team Coordination', icon: UserCheck },
    { name: 'After-Sales Service', icon: ShieldCheck },
    { name: 'Inventory & Cash Handling', icon: Receipt },
    { name: 'Sales Strategy', icon: Compass },
    { name: 'Market Research', icon: Search },
    { name: 'Partnership Development', icon: Handshake },
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 bg-[#0b141a] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111b21] border border-white/[0.08] text-[#25D366] text-xs font-semibold mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Core Skills
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Proven commercial, managerial, and field capabilities developed over 11+ years.
          </p>
        </div>

        {/* Compact Skill Chips Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[#111b21] border border-white/[0.08] hover:border-[#25D366]/40 hover:bg-[#142028] transition-all flex items-center gap-3 text-left group cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-white/[0.04] text-[#25D366] group-hover:bg-[#25D366]/15 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
