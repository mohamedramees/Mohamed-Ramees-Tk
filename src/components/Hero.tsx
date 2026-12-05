import React from 'react';
import { 
  Download, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';
import profilePhoto from '../assets/images/profile.jpg';

interface HeroProps {
  onOpenCVModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCVModal }) => {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const navOffset = 70;
      const elementPosition = contactEl.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementPosition - navOffset),
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden bg-[#0b141a] pt-8 pb-16 sm:py-20 border-b border-white/[0.08]">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#25D366]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#00A884]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Large Background Photo Integration for Desktop Atmosphere */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-3/5 pointer-events-none overflow-hidden opacity-25 lg:opacity-35 mix-blend-luminosity">
        <img
          src={profilePhoto || candidateData.photoUrl || '/profile.jpg'}
          alt={candidateData.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top scale-105 filter contrast-110 brightness-90"
        />
        {/* Soft edge blending gradients into dark background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b141a] via-[#0b141a]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b141a] via-transparent to-[#0b141a]/60" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            
            {/* Oman Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111b21] border border-[#25D366]/30 text-[#25D366] text-xs sm:text-sm font-medium shadow-[0_0_15px_rgba(37,211,102,0.12)]">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>{candidateData.availabilityStatus}</span>
            </div>

            {/* Candidate Name & Title */}
            <div className="space-y-2">
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                {candidateData.name}
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#25D366] tracking-tight">
                {candidateData.title}
              </p>
            </div>

            {/* Short supporting text from CV */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl font-normal">
              {candidateData.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={onOpenCVModal}
                id="hero-download-cv-btn"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-[#0b141a] bg-[#25D366] hover:bg-[#20ba59] active:scale-95 rounded-xl shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all cursor-pointer"
              >
                <Download className="w-5 h-5 stroke-[2.5]" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                onClick={handleScrollToContact}
                id="hero-contact-btn"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] hover:border-[#25D366]/50 active:scale-95 rounded-xl transition-all cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4 text-[#25D366]" />
              </a>
            </div>

            {/* Fast scan recruiter micro-details */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-y-2 gap-x-5 text-xs sm:text-sm text-slate-400">
              <a 
                href={`tel:${candidateData.phoneClean}`}
                className="inline-flex items-center gap-1.5 hover:text-[#25D366] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                <span>{candidateData.phone}</span>
              </a>
              <span className="text-white/20 hidden sm:inline">•</span>
              <a 
                href={`mailto:${candidateData.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#25D366] transition-colors truncate max-w-[240px] sm:max-w-none"
              >
                <Mail className="w-3.5 h-3.5 text-[#25D366]" />
                <span>{candidateData.email}</span>
              </a>
              <span className="text-white/20 hidden sm:inline">•</span>
              <a
                href={candidateData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#25D366] transition-colors"
              >
                <span>LinkedIn</span>
              </a>
              <span className="text-white/20 hidden sm:inline">•</span>
              <span className="text-slate-300">Valid Indian Driving License</span>
            </div>

          </div>

          {/* Right Column: Prominent Visual Card with Candidate Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md group">
              {/* Subtle green glow behind photo frame */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-[#25D366]/30 via-transparent to-[#00A884]/20 blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />

              {/* Photo Container */}
              <div className="relative rounded-2xl overflow-hidden bg-[#111b21] border border-white/[0.12] shadow-2xl">
                <div className="aspect-4/5 w-full relative overflow-hidden bg-[#0e171c]">
                  <img
                    src={profilePhoto || candidateData.photoUrl || '/profile.jpg'}
                    alt={candidateData.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle dark bottom gradient for text contrast & polish */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111b21] via-[#111b21]/60 to-transparent" />

                  {/* Name badge floating over bottom edge of photo */}
                  <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-[#0b141a]/90 backdrop-blur-md border border-white/[0.1] flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-white leading-tight">
                        {candidateData.name}
                      </h2>
                      <p className="text-[11px] text-slate-300">
                        Available for immediate relocation to Oman
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#25D366]/20 text-[#25D366] text-[11px] font-semibold">
                      <CheckCircle2 className="w-3 h-3 text-[#25D366]" />
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
