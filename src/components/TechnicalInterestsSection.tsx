import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Cpu, Cog, Compass, SlidersHorizontal } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type ProficiencyLevel,
} from '../data/portfolioConfig';

const CATEGORY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  'industrial-automation': Cog,
  'control-systems': SlidersHorizontal,
  'mechatronics-cad': Compass,
  'embedded-systems': Cpu,
};

const PROFICIENCY_STYLES: Record<ProficiencyLevel, string> = {
  'Hands-on': 'border-[#BBCCD7]/40 text-[#BBCCD7] bg-[#BBCCD7]/10',
  'Familiar with': 'border-white/20 text-[#D7E2EA]/85 bg-white/5',
  'Currently Learning': 'border-[#7C8794]/40 text-[#9CA7B4] bg-transparent',
};

export const TechnicalInterestsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const interests = PORTFOLIO_CONFIG.technicalInterests;
  const [expandedId, setExpandedId] = useState<string>(interests[0].id);

  const handleViewProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector('#projects');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="interests"
      className="relative w-full border-t border-white/10 bg-[#0E0F11]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-24 md:py-36">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-medium text-[#7C8794] tracking-wider uppercase">
              <span className="tabular-nums">02</span>
              <span aria-hidden="true">—</span>
              <span>TECHNICAL INTERESTS</span>
            </div>
            <h2 className="section-heading-gradient text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance">
              Core engineering areas &amp; practical foundations.
            </h2>
          </div>
          <p className="text-sm md:text-base font-light text-[#D7E2EA]/70 max-w-md leading-relaxed">
            Select a domain below to see the concepts I am currently studying,
            tools I have familiarity with, and hands-on skills applied in projects.
          </p>
        </motion.div>

        {/* Interactive Architectural Accordion */}
        <div className="border-t border-white/15">
          {interests.map((interest) => {
            const isOpen = expandedId === interest.id;
            const IconComponent = CATEGORY_ICONS[interest.id] || Cpu;

            return (
              <div
                key={interest.id}
                className="border-b border-white/10 transition-colors duration-200"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? '' : interest.id)}
                  className="w-full py-7 md:py-9 flex items-center justify-between gap-4 sm:gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BBCCD7]"
                >
                  <div className="flex items-baseline sm:items-center gap-4 sm:gap-8 min-w-0">
                    <span className="text-sm md:text-base font-medium text-[#646973] tabular-nums shrink-0 group-hover:text-[#BBCCD7] transition-colors duration-200">
                      {interest.index}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3
                          className={`text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight transition-colors duration-200 ${
                            isOpen
                              ? 'text-[#D7E2EA]'
                              : 'text-[#D7E2EA]/80 group-hover:text-[#D7E2EA]'
                          }`}
                        >
                          {interest.title}
                        </h3>
                        <span
                          className={`px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider border ${PROFICIENCY_STYLES[interest.proficiency]}`}
                        >
                          {interest.proficiency}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-light text-[#7C8794] mt-1.5">
                        {interest.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <IconComponent
                      className={`w-5 h-5 transition-colors duration-200 hidden sm:block ${
                        isOpen
                          ? 'text-[#BBCCD7]'
                          : 'text-[#646973] group-hover:text-[#BBCCD7]'
                      }`}
                      strokeWidth={1.75}
                    />
                    <span
                      className={`w-8 h-8 flex items-center justify-center border border-white/15 text-lg font-light text-[#D7E2EA] transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-45 bg-[#D7E2EA] text-[#0C0C0C] border-[#D7E2EA]'
                          : ''
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-9 pt-2 pl-0 sm:pl-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-6 space-y-5">
                          <p className="text-sm md:text-base font-light text-[#D7E2EA]/80 leading-relaxed">
                            {interest.summary}
                          </p>
                          <div className="text-xs md:text-sm text-[#7C8794]">
                            {interest.tools}
                          </div>
                        </div>

                        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {interest.topics.map((topic) => (
                              <li
                                key={topic}
                                className="flex items-start gap-2.5 text-sm text-[#D7E2EA]/90 font-light"
                              >
                                <span
                                  aria-hidden="true"
                                  className="text-[#646973] mt-0.5"
                                >
                                  —
                                </span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>

                          <div>
                            <a
                              href="#projects"
                              onClick={handleViewProjects}
                              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#BBCCD7] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BBCCD7]"
                            >
                              <span>Explore related projects</span>
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechnicalInterestsSection;
