import React, { useRef } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  FileText, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  Calendar,
  Car
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTextCV = () => {
    // Generates a clean text / markdown representation of the verified CV for instant download
    const cvContent = `MOHAMED RAMEES TK
Sales, Marketing & Business Development Professional
Phone: ${candidateData.phone}
Email: ${candidateData.email}
Availability: ${candidateData.availabilityStatus}
Driving License: ${candidateData.drivingLicense}
Languages: English, Malayalam, Tamil

==================================================
PROFESSIONAL SUMMARY
==================================================
${candidateData.summary}

==================================================
CORE SKILLS & COMPETENCIES
==================================================
${candidateData.skills.map(s => `• ${s.title}: ${s.description}`).join('\n')}

==================================================
PROFESSIONAL EXPERIENCE
==================================================
${candidateData.experiences.map(exp => `
${exp.role.toUpperCase()}
Company: ${exp.company} | Location: ${exp.location}
Period: ${exp.period}
Responsibilities:
${exp.responsibilities.map(r => `  - ${r}`).join('\n')}
`).join('\n')}

==================================================
EDUCATION & CREDENTIALS
==================================================
• BBA (Bachelor of Business Administration) — Bharathiar University, Coimbatore
• Mobile App Development (Flutter) — Brototype, Calicut

==================================================
OMAN / GCC READINESS
==================================================
• ${candidateData.omanDetails.availability}
• ${candidateData.omanDetails.drivingLicense}
• ${candidateData.omanDetails.futureLicense}
• ${candidateData.omanDetails.openRoles}
`;

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mohamed_Ramees_TK_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-4 text-left flex flex-col max-h-[92vh]">
        
        {/* Top Action Header (hidden in print) */}
        <div className="no-print p-4 sm:px-6 bg-slate-900 text-white flex items-center justify-between gap-3 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-sm">
              CV
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white leading-tight">
                Curriculum Vitae — Mohamed Ramees TK
              </h2>
              <span className="text-xs text-slate-400">
                Official Recruiter Document Preview
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
              title="Print document or Save as PDF via browser"
            >
              <Printer className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>

            <a
              href={candidateData.cvPdfUrl}
              download="Mohamed_Ramees_TK_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
              title="Download PDF File"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={handleDownloadTextCV}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
              title="Download Plain Text Format"
            >
              <FileText className="w-3 h-3 text-slate-400" />
              <span>Text</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1 cursor-pointer"
              aria-label="Close CV preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document View */}
        <div 
          ref={printRef}
          className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-white text-slate-900 text-left font-sans"
        >
          {/* Document Header */}
          <div className="border-b-2 border-slate-900 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {candidateData.name}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-sky-800 mt-0.5">
                  {candidateData.title}
                </p>
                <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                  <span>{candidateData.availabilityStatus}</span>
                </div>
              </div>

              {/* Contact Snapshot in CV */}
              <div className="text-xs space-y-1 text-slate-600 sm:text-right">
                <p><strong>Phone:</strong> {candidateData.phone}</p>
                <p><strong>Email:</strong> {candidateData.email}</p>
                <p><strong>Driving:</strong> {candidateData.drivingLicense}</p>
                <p><strong>Languages:</strong> English, Malayalam, Tamil</p>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {candidateData.summary}
            </p>
          </div>

          {/* Oman / GCC Availability & Mobility */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
              Oman & GCC Readiness
            </h2>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• <strong>Availability:</strong> {candidateData.omanDetails.availability}</li>
              <li>• <strong>Driving License:</strong> {candidateData.omanDetails.drivingLicense} ({candidateData.omanDetails.futureLicense})</li>
              <li>• <strong>Target Roles:</strong> {candidateData.omanDetails.openRoles}</li>
              <li>• <strong>Prior GCC Experience:</strong> Business Development Head at DTBS Oman (Muscat)</li>
            </ul>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-4">
              Professional Experience (11+ Years)
            </h2>

            <div className="space-y-6">
              {candidateData.experiences.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600">
                        {exp.company} — {exp.location}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-3">
              Core Skills & Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {candidateData.skills.map((s, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="text-sky-700 font-bold">•</span>
                  <span><strong>{s.title}:</strong> {s.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-3">
              Education & Technical Training
            </h2>
            <div className="space-y-2 text-xs text-slate-700">
              <div>
                <p className="font-bold text-slate-900">BBA (Bachelor of Business Administration)</p>
                <p className="text-slate-600">Bharathiar University, Coimbatore, India</p>
              </div>
              <div>
                <p className="font-bold text-slate-900">Mobile App Development (Flutter)</p>
                <p className="text-slate-600">Brototype, Calicut, India</p>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-2">
              Languages
            </h2>
            <p className="text-xs text-slate-700">
              English, Malayalam, Tamil
            </p>
          </div>

          {/* Document Footer */}
          <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Portfolio & Curriculum Vitae — Mohamed Ramees TK</span>
            <span>Verified single source of truth from CV</span>
          </div>
        </div>

        {/* Modal Bottom Close Bar */}
        <div className="no-print p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">
            For direct inquiries: +91 7736690830
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
};
