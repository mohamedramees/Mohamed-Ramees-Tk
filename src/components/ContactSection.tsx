import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  Download, 
  Copy, 
  Check, 
  Linkedin,
  MapPin
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenCVModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenCVModal }) => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(candidateData.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(candidateData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-14 sm:py-16 bg-[#0b141a] border-b border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111b21] border border-white/[0.08] text-[#25D366] text-xs font-semibold mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
          <span>Direct Contact</span>
        </div>
        
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
          Get in Touch
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
          {candidateData.availabilityStatus}. Open to Sales Executive, Digital Marketing and Business Development roles across Oman.
        </p>

        {/* Direct Action Buttons Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-2xl mx-auto text-left">
          
          {/* 1. WhatsApp Button */}
          <a
            href={candidateData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-whatsapp-btn"
            className="p-4 sm:p-5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-[#0b141a] shadow-[0_0_20px_rgba(37,211,102,0.25)] transition-all flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#0b141a]/10 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 fill-current" />
              </div>
              <div>
                <span className="block text-xs font-semibold text-[#0b141a]/80">
                  Instant Message
                </span>
                <span className="block text-base font-extrabold text-[#0b141a]">
                  WhatsApp
                </span>
              </div>
            </div>
            <span className="text-xs font-bold text-[#0b141a] bg-[#0b141a]/10 px-2.5 py-1 rounded-md">
              Chat Now
            </span>
          </a>

          {/* 2. Call Button */}
          <a
            href={`tel:${candidateData.phoneClean}`}
            id="contact-call-btn"
            className="p-4 sm:p-5 rounded-xl bg-[#111b21] hover:bg-[#16232b] border border-white/[0.12] hover:border-[#25D366]/40 text-white transition-all flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white/[0.05] text-[#25D366] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-400">
                  Call Direct
                </span>
                <span className="block text-sm sm:text-base font-bold text-white group-hover:text-[#25D366] transition-colors">
                  {candidateData.phone}
                </span>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                handleCopyPhone();
              }}
              className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors"
              title="Copy phone"
            >
              {copiedPhone ? <Check className="w-4 h-4 text-[#25D366]" /> : <Copy className="w-4 h-4" />}
            </button>
          </a>

          {/* 3. Email Button */}
          <a
            href={`mailto:${candidateData.email}`}
            id="contact-email-btn"
            className="p-4 sm:p-5 rounded-xl bg-[#111b21] hover:bg-[#16232b] border border-white/[0.12] hover:border-[#25D366]/40 text-white transition-all flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-white/[0.05] text-[#25D366] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-400">
                  Email
                </span>
                <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-[#25D366] transition-colors truncate max-w-[180px] sm:max-w-[210px]">
                  {candidateData.email}
                </span>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                handleCopyEmail();
              }}
              className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors shrink-0"
              title="Copy email"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-[#25D366]" /> : <Copy className="w-4 h-4" />}
            </button>
          </a>

          {/* 4. LinkedIn Button */}
          <a
            href={candidateData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-linkedin-btn"
            className="p-4 sm:p-5 rounded-xl bg-[#111b21] hover:bg-[#16232b] border border-white/[0.12] hover:border-[#25D366]/40 text-white transition-all flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-white/[0.05] text-[#25D366] flex items-center justify-center shrink-0">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-400">
                  LinkedIn Profile
                </span>
                <span className="block text-sm sm:text-base font-bold text-white group-hover:text-[#25D366] transition-colors truncate">
                  {candidateData.name}
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#25D366] bg-[#25D366]/10 px-2.5 py-1 rounded-md shrink-0">
              View
            </span>
          </a>

          {/* 5. Download CV Button */}
          <button
            onClick={onOpenCVModal}
            id="contact-download-cv-btn"
            className="p-4 sm:p-5 rounded-xl bg-[#111b21] hover:bg-[#16232b] border border-white/[0.12] hover:border-[#25D366]/40 text-white transition-all flex items-center justify-between group active:scale-98 cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white/[0.05] text-[#25D366] flex items-center justify-center shrink-0">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-400">
                  Curriculum Vitae
                </span>
                <span className="block text-base font-bold text-white group-hover:text-[#25D366] transition-colors">
                  Download CV
                </span>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#25D366] bg-[#25D366]/10 px-2.5 py-1 rounded-md">
              PDF
            </span>
          </button>

          {/* 6. Availability & Location Card */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#111b21] border border-white/[0.12] text-white flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/[0.05] text-[#25D366] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400">
                Availability & Location
              </span>
              <span className="block text-xs sm:text-sm font-bold text-white leading-snug">
                {candidateData.availabilityStatus}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
