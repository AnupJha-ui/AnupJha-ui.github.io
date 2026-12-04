import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

export const CurrentlyExploringSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const learningAreas = PORTFOLIO_CONFIG.currentlyExploring;

  return (
    <section
      id="learning"
      className="relative w-full border-t border-white/10 bg-[#0E0F11]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-medium text-[#7C8794] tracking-wider uppercase">
              <span className="tabular-nums">04</span>
              <span aria-hidden="true">—</span>
              <span>CURRENTLY EXPLORING</span>
            </div>
            <h2 className="section-heading-gradient text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance">
              Active learning roadmap &amp; curiosity.
            </h2>
          </div>

          <p className="text-sm md:text-base font-light text-[#D7E2EA]/70 max-w-md leading-relaxed">
            Topics I am actively studying through coursework, documentation,
            and hands-on experimentation as I prepare for an automation engineering career.
          </p>
        </motion.div>

        {/* Compact Architectural Learning Grid (No artificial percentages or progress bars) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {learningAreas.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-r border-b border-white/10 bg-[#111316]/70 p-6 sm:p-7 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#646973] tabular-nums tracking-wider">
                    {area.index}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#7C8794]">
                    <BookOpen className="w-3.5 h-3.5 text-[#BBCCD7]/70" aria-hidden="true" />
                    <span>Studying</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#D7E2EA]">
                    {area.topic}
                  </h3>
                  <div className="text-xs uppercase tracking-wider text-[#BBCCD7]/80 mt-0.5">
                    {area.focus}
                  </div>
                </div>
              </div>

              <p className="text-sm font-light text-[#D7E2EA]/70 leading-relaxed">
                {area.note}
              </p>
            </motion.div>
          ))}

          {/* Honest Perspective Tile to balance 3x2 grid on desktop */}
          <div className="border-r border-b border-white/10 bg-[#0C0C0C] p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="text-xs uppercase tracking-widest text-[#7C8794]">
              Engineering Approach
            </div>
            <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed">
              Focusing on strong fundamentals first — understanding hardware physics,
              control logic, and clean code before scaling complexity.
            </p>
            <div className="text-xs uppercase tracking-[0.2em] text-[#BBCCD7]/75">
              Building. Experimenting. Learning.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentlyExploringSection;
