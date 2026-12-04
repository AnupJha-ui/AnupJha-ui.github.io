import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

export const MarqueeSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const topics = PORTFOLIO_CONFIG.marqueeTopics;

  const renderTrack = (keyPrefix: string) => (
    <div className="flex items-center shrink-0">
      {topics.map((item, idx) => (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          <span className="text-lg sm:text-xl md:text-2xl font-semibold uppercase tracking-wider text-[#BBCCD7]/85 whitespace-nowrap px-6 md:px-10">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="text-[#646973] text-lg md:text-xl font-light select-none"
          >
            /
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Engineering Focus Topics"
      className="relative w-full border-y border-white/10 bg-[#0F1012] py-5 md:py-7 overflow-hidden"
    >
      {prefersReducedMotion ? (
        <div className="flex flex-wrap items-center justify-center gap-y-2 px-6">
          {topics.map((item, idx) => (
            <React.Fragment key={item}>
              <span className="text-sm md:text-base font-medium uppercase tracking-wider text-[#BBCCD7]/85 px-4">
                {item}
              </span>
              {idx < topics.length - 1 && (
                <span aria-hidden="true" className="text-[#646973]">
                  /
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      ) : (
        <div className="flex w-max">
          <motion.div
            className="flex shrink-0 will-change-transform"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 32,
              ease: 'linear',
              repeat: Infinity,
            }}
          >
            {renderTrack('track-a')}
            {renderTrack('track-b')}
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default MarqueeSection;
