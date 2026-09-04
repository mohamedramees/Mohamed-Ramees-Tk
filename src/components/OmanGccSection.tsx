import React from 'react';
import { 
  CheckCircle2, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Car, 
  Globe2, 
  Briefcase 
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';

export const OmanGccSection: React.FC = () => {
  const points = [
    {
      title: 'Available for immediate relocation to Oman',
      desc: 'Ready for quick deployment and on-ground commercial engagement across the Sultanate.'
    },
    {
      title: 'Valid Indian Light Vehicle Driving License',
      desc: 'Active driver ready for mobile sales, client visits, and field commercial coverage.'
    },
    {
      title: 'Willing to obtain Omani light and heavy vehicle license upon arrival',
      desc: 'Committed to acquiring local driver credentials for expanded operational mobility.'
    },
    {
      title: 'Broad Commercial & Business Development Positioning',
      desc: 'Open to Sales, Sales Executive, BD, Relationship Management, Field Sales, Retail Sales & Customer-Facing roles.'
    }
  ];

  return (
    <section id="oman-opportunities" className="py-12 sm:py-16 bg-[#0b141a] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Distinctive Dark Card with Green Glow & Border */}
        <div className="relative rounded-2xl bg-gradient-to-b from-[#111b21] to-[#0c151b] border-2 border-[#25D366]/40 p-6 sm:p-8 md:p-10 shadow-[0_0_40px_rgba(37,211,102,0.12)] text-left overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#25D366]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
              <span>Sultanate of Oman & GCC</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
              Open to Opportunities in Oman
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mb-6">
              Open to suitable Sales, Marketing and Business Development opportunities across Oman.
            </p>

            {/* 4 Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-8">
              {points.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start gap-3.5 hover:border-[#25D366]/30 transition-colors"
                >
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Connect Action Bar */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-slate-300">
                Recruiters and hiring managers in Oman: connect directly for immediate interview scheduling.
              </span>

              <div className="flex items-center gap-3">
                <a
                  href={candidateData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-[#0b141a] font-bold text-xs sm:text-sm shadow-[0_0_15px_rgba(37,211,102,0.3)] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={`tel:${candidateData.phoneClean}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.15] text-white font-semibold text-xs sm:text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-[#25D366]" />
                  <span>Call Direct</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
