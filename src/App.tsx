/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsSection } from './components/SkillsSection';
import { OmanGccSection } from './components/OmanGccSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CVModal } from './components/CVModal';

export default function App() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b141a] text-slate-100 flex flex-col selection:bg-[#25D366]/30 selection:text-white font-sans antialiased">
      {/* 1. Header / Navigation */}
      <Navbar onOpenCVModal={() => setIsCVModalOpen(true)} />

      <main className="grow">
        {/* 2. Hero Section */}
        <Hero onOpenCVModal={() => setIsCVModalOpen(true)} />

        {/* 3. Professional Snapshot */}
        <About />

        {/* 4. Experience — Compact Timeline (5 items) */}
        <ExperienceTimeline />

        {/* 5. Core Skills (11 chips) */}
        <SkillsSection />

        {/* 6. Oman Opportunities — Distinctive Section */}
        <OmanGccSection />

        {/* 7. Education & Languages */}
        <EducationSection />

        {/* 8. Contact / CTA (Call, WhatsApp, Email, Download CV) */}
        <ContactSection onOpenCVModal={() => setIsCVModalOpen(true)} />
      </main>

      {/* 9. Footer (Minimal) */}
      <Footer />

      {/* Printable / Downloadable Verified CV Modal */}
      <CVModal 
        isOpen={isCVModalOpen} 
        onClose={() => setIsCVModalOpen(false)} 
      />
    </div>
  );
}

