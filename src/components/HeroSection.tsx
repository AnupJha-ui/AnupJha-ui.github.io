import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import BoyFace3D from './BoyFace3D';
import ContactButton from './ContactButton';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

interface HeroSectionProps {
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Interests', href: '#interests' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const prefersReducedMotion = useReducedMotion();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === '#contact') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[640px] w-full flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Subtle architectural ambient horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_58%,rgba(100,155,195,0.09)_0%,rgba(12,12,12,0)_72%)]"
      />

      {/* Top Navigation */}
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 w-full px-6 md:px-10 pt-6 md:pt-8"
      >
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between w-full"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#BBCCD7]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </motion.header>

      {/* Introduction + Massive Hero Title */}
      <div className="relative z-20 w-full px-4 sm:px-6 md:px-10 pt-3 sm:pt-2 overflow-hidden select-none text-center">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm md:text-base font-medium uppercase tracking-[0.26em] text-[#BBCCD7]/80 mb-1.5 sm:mb-2"
        >
          {PORTFOLIO_CONFIG.hero.intro}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="hero-heading font-black uppercase tracking-tight leading-[0.94] whitespace-normal sm:whitespace-nowrap w-full text-[8.2vw] sm:text-[5.25vw] md:text-[5.3vw] lg:text-[5.2vw] text-center"
          >
            {PORTFOLIO_CONFIG.hero.title}
          </motion.h1>
        </div>
      </div>

      {/* Central Interactive 3D Stylized Boy Head */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center px-6 py-2"
      >
        <BoyFace3D />
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full flex justify-between items-end gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10"
      >
        <div className="space-y-2 max-w-[230px] sm:max-w-[330px] md:max-w-[420px]">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug"
            style={{ fontSize: 'clamp(0.72rem, 1.1vw, 1.05rem)' }}
          >
            {PORTFOLIO_CONFIG.hero.description}
          </p>
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#7C8794]">
            {PORTFOLIO_CONFIG.hero.tagline}
          </p>
        </div>

        <ContactButton onClick={onOpenContact} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
