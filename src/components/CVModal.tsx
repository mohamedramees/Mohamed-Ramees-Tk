import React, { useRef } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  FileText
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
    const cvContent = `MOHAMED RAMEES TK
${candidateData.title}
Phone: ${candidateData.phone}
Email: ${candidateData.email}
LinkedIn: ${candidateData.linkedinUrl}
Availability: ${candidateData.availabilityStatus}

==================================================
PROFESSIONAL SUMMARY
==================================================
${candidateData.summary}

==================================================
KEY SKILLS
==================================================
${candidateData.skillGroups.map(g => `${g.groupTitle}: ${g.items.join(' • ')}`).join('\n')}

==================================================
PROFESSIONAL EXPERIENCE
==================================================
${candidateData.experiences.map(exp => `
${exp.role.toUpperCase()} — ${exp.company}, ${exp.location} (${exp.period})
${exp.responsibilities.map(r => `  • ${r}`).join('\n')}
`).join('\n')}

==================================================
EDUCATION
==================================================
${candidateData.education.map(edu => `• ${edu.degree} — ${edu.institution}, ${edu.location}`).join('\n')}

==================================================
ADDITIONAL INFORMATION
==================================================
${candidateData.additionalInformation.map(info => `• ${info}`).join('\n')}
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
                Curriculum Vitae — {candidateData.name}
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
                <p>
                  <strong>LinkedIn:</strong>{' '}
                  <a
                    href={candidateData.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-700 underline"
                  >
                    Profile Link
                  </a>
                </p>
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

          {/* Key Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-3">
              Key Skills
            </h2>
            <div className="space-y-2 text-xs text-slate-700">
              {candidateData.skillGroups.map((group, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="text-sky-700 font-bold">•</span>
                  <span>
                    <strong>{group.groupTitle}:</strong> {group.items.join(' • ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-4">
              Professional Experience (12+ Years)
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

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1 mb-3">
              Education
            </h2>
            <div className="space-y-2 text-xs text-slate-700">
              {candidateData.education.map((edu, idx) => (
                <div key={idx}>
                  <p className="font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-slate-600">{edu.institution}, {edu.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
              Additional Information
            </h2>
            <ul className="text-xs text-slate-700 space-y-1">
              {candidateData.additionalInformation.map((info, idx) => (
                <li key={idx}>• {info}</li>
              ))}
            </ul>
          </div>

          {/* Document Footer */}
          <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Portfolio & Curriculum Vitae — {candidateData.name}</span>
            <span>Verified single source of truth from CV</span>
          </div>
        </div>

        {/* Modal Bottom Close Bar */}
        <div className="no-print p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">
            For direct inquiries: {candidateData.phone}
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
