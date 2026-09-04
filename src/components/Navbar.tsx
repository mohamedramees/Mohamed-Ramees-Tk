import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Menu, 
  X, 
  FileText
} from 'lucide-react';
import { candidateData } from '../data/portfolioData';

interface NavbarProps {
  onOpenCVModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCVModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const navLinks = [
    { name: 'Snapshot', href: '#snapshot', id: 'snapshot' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Oman', href: '#oman-opportunities', id: 'oman-opportunities' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = ['home', 'snapshot', 'experience', 'skills', 'oman-opportunities', 'education', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler with offset for sticky header
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const targetPosition = Math.max(0, elementPosition - navOffset);
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      setActiveSection(targetId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0b141a]/92 backdrop-blur-md border-b border-white/[0.08] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand Name */}
          <a 
            href="#home" 
            onClick={(e) => handleSmoothScroll(e, '#home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366] animate-pulse" />
            <div className="flex flex-col text-left">
              <span className="font-bold text-white text-base tracking-tight group-hover:text-[#25D366] transition-colors">
                {candidateData.name}
              </span>
              <span className="text-[11px] text-slate-400 -mt-0.5 hidden xs:inline">
                Sales • Marketing • Business Development
              </span>
            </div>
          </a>

          {/* Desktop Navigation with Smooth Scroll */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all cursor-pointer ${
                    isActive 
                      ? 'text-[#25D366] bg-white/[0.04]' 
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-2 h-0.5 bg-[#25D366] rounded-full shadow-[0_0_6px_#25D366]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCVModal}
              id="nav-download-cv-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-[#0b141a] bg-[#25D366] hover:bg-[#20ba59] active:scale-95 rounded-lg transition-all shadow-[0_0_15px_rgba(37,211,102,0.25)] cursor-pointer"
              title="Download CV"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              <span>Download CV</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#25D366]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0f1b22] px-5 py-4 space-y-3 shadow-2xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center justify-between ${
                    isActive 
                      ? 'text-[#25D366] bg-white/[0.06] font-semibold' 
                      : 'text-slate-200 hover:text-[#25D366] hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />}
                </a>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-3 text-xs">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCVModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#0b141a] bg-[#25D366] hover:bg-[#20ba59] rounded-lg transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>View & Download CV</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
