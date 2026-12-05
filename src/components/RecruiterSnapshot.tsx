import React from 'react';
import { 
  Briefcase, 
  MapPin, 
  Car, 
  Clock, 
  Phone, 
  CheckCircle, 
  Languages, 
  FileDown 
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';

interface RecruiterSnapshotProps {
  onOpenCVModal: () => void;
}

export const RecruiterSnapshot: React.FC<RecruiterSnapshotProps> = ({ onOpenCVModal }) => {
  const metrics = [
    {
      icon: Clock,
      label: 'Total Experience',
      value: '12+ Years',
      subtext: 'Sales, BD & Retail Operations since 2014',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      icon: MapPin,
      label: 'Oman / GCC Readiness',
      value: 'Immediate Relocation',
      subtext: 'Prior on-ground Muscat exposure',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      icon: Briefcase,
      label: 'Recent Position',
      value: 'Relationship Manager',
      subtext: 'Maruti Suzuki (Automotive)',
      badgeColor: 'bg-slate-50 text-slate-700 border-slate-200',
    },
    {
      icon: Car,
      label: 'Driving Credential',
      value: 'Valid Indian License',
      subtext: 'Willing to obtain Omani license on arrival',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    },
  ];

  return (
    <section className="bg-white border-b border-slate-200 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
              <span className="w-2 h-2 rounded-full bg-sky-600" />
              Recruiter Quick Assessment
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Executive Profile at a Glance
            </h2>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCVModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-sky-600" />
              <span>Instant CV Summary</span>
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Direct Connect</span>
            </a>
          </div>
        </div>

        {/* 4 Core Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-xs transition-all text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {item.label}
                  </span>
                  <div className={`p-1.5 rounded-lg border ${item.badgeColor}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-lg font-bold text-slate-900 tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {item.subtext}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
