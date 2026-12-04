import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import Magnet from './Magnet';

interface ContactButtonProps {
  onClick: () => void;
  label?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  label = 'Get in touch',
}) => {
  return (
    <Magnet magnetStrength={5} padding={48}>
      <motion.button
        type="button"
        onClick={onClick}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="group relative inline-flex items-center gap-3 md:gap-4 px-5 py-3 md:px-7 md:py-4 border border-[#D7E2EA]/30 bg-[#141619]/80 hover:bg-[#D7E2EA] text-[#D7E2EA] hover:text-[#0C0C0C] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
      >
        <span className="text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest">
          {label}
        </span>
        <span className="relative flex items-center justify-center w-6 h-6 md:w-7 md:h-7 border border-[#D7E2EA]/25 group-hover:border-[#0C0C0C]/30 transition-colors duration-200 overflow-hidden">
          <ArrowUpRight
            className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
      </motion.button>
    </Magnet>
  );
};

export default ContactButton;
