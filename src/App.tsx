/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import TechnicalInterestsSection from './components/TechnicalInterestsSection';
import ProjectsSection from './components/ProjectsSection';
import CurrentlyExploringSection from './components/CurrentlyExploringSection';
import ContactModal from './components/ContactModal';
import ContactButton from './components/ContactButton';
import { PORTFOLIO_CONFIG } from './data/portfolioConfig';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedScope, setSelectedScope] = useState('');

  const { profile, contact, links } = PORTFOLIO_CONFIG;

  const handleOpenContact = (scope = '') => {
    setSelectedScope(scope);
    setContactOpen(true);
  };

  return (
    <div
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <main>
        <HeroSection onOpenContact={() => handleOpenContact()} />
        <MarqueeSection />
        <AboutSection />
        <TechnicalInterestsSection />
        <ProjectsSection />
        <CurrentlyExploringSection />
      </main>

      <footer
        id="contact"
        className="w-full border-t border-white/10 bg-[#0C0C0C]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 md:py-24 space-y-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
            <div className="space-y-4 max-w-2xl">
              <div className="text-xs uppercase tracking-widest text-[#7C8794]">
                {profile.degree} · {profile.college}
              </div>
              <h2 className="section-heading-gradient text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                {contact.heading}
              </h2>
              <p className="text-base md:text-lg font-light text-[#D7E2EA]/80 leading-relaxed">
                {contact.subtitle}
              </p>

              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-[#BBCCD7]/90">
                {contact.availability.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#7DD3FC]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-5">
              <div className="flex flex-col items-start lg:items-end gap-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-base md:text-lg font-medium text-[#BBCCD7] hover:text-white transition-colors duration-200"
                >
                  {profile.email}
                </a>
                <div className="text-xs sm:text-sm text-[#7C8794]">
                  {profile.phone} · {profile.location}
                </div>
              </div>

              <ContactButton
                onClick={() => handleOpenContact()}
                label="Compose Email"
              />
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#7C8794]">
            <p>
              © {new Date().getFullYear()} {profile.name} — {profile.roleTitle}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              {links.resume && (
                <a
                  href={links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#BBCCD7] hover:text-white uppercase tracking-wider transition-colors duration-200"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#BBCCD7] hover:text-white uppercase tracking-wider transition-colors duration-200"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {links.linkedin && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#BBCCD7] hover:text-white uppercase tracking-wider transition-colors duration-200"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>

      <ContactModal
        isOpen={contactOpen}
        initialScope={selectedScope}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
