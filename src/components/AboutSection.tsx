import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { about, profile, links } = PORTFOLIO_CONFIG;

  return (
    <section
      id="about"
      className="relative w-full max-w-[1440px] mx-auto px-6 md:px-10 py-24 md:py-36"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Authentic Student Introduction */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex items-center gap-3 text-sm font-medium text-[#7C8794] tracking-wider uppercase">
            <span className="tabular-nums">{about.sectionNumber}</span>
            <span aria-hidden="true">—</span>
            <span>{about.sectionLabel}</span>
          </div>

          <h2 className="section-heading-gradient text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
            {about.headline}
          </h2>

          <div className="space-y-4 max-w-2xl">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base md:text-lg font-light text-[#D7E2EA]/80 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {(links.resume || links.github || links.linkedin) && (
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {links.resume && (
                <a
                  href={links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/15 bg-[#141619] text-xs sm:text-sm font-medium uppercase tracking-widest text-[#BBCCD7] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BBCCD7]"
                >
                  <span>View Resume (PDF)</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/80 hover:border-[#BBCCD7]/50 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BBCCD7]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {links.linkedin && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/80 hover:border-[#BBCCD7]/50 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BBCCD7]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </motion.div>

        {/* Right Column: Compact Education & Practical Skill Ledger */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:pl-8 space-y-8"
        >
          {/* Compact Education Highlight */}
          <div className="border border-white/15 bg-[#111316] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-widest text-[#7C8794]">
                <GraduationCap className="w-4 h-4 text-[#BBCCD7]" aria-hidden="true" />
                <span>Education</span>
              </div>
              <span className="text-xs uppercase tracking-wider text-[#BBCCD7] tabular-nums">
                {profile.degreeStatus} · CPI {profile.cpi}
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#D7E2EA]">
                {profile.degree}
              </h3>
              <p className="text-sm sm:text-base font-light text-[#BBCCD7]/85">
                {profile.college}, Mumbai
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {profile.academics.slice(1).map((item) => (
                <div key={item.title} className="space-y-0.5">
                  <div className="text-[#D7E2EA]/90 font-medium">{item.title}</div>
                  <div className="text-[#7C8794]">{item.institution}</div>
                  <div className="text-[#BBCCD7]/80 tabular-nums">{item.meta}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Confirmed Skills & Toolset Ledger */}
          <div className="border-t border-white/15">
            {about.confirmedSkills.map((skillGroup) => (
              <div
                key={skillGroup.group}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 py-5 border-b border-white/10"
              >
                <div className="text-xs uppercase tracking-widest text-[#7C8794] shrink-0 sm:w-44">
                  {skillGroup.group}
                </div>
                <div className="text-sm md:text-base font-light text-[#D7E2EA]/90 sm:text-right">
                  {skillGroup.items.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
