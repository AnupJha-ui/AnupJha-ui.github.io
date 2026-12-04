import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  className?: string;
  innerClassName?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 80,
  disabled = false,
  magnetStrength = 12,
  className = '',
  innerClassName = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 220, mass: 0.6 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || prefersReducedMotion || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;

    const maxDistanceX = rect.width / 2 + padding;
    const maxDistanceY = rect.height / 2 + padding;

    if (Math.abs(distX) < maxDistanceX && Math.abs(distY) < maxDistanceY) {
      setIsHovered(true);
      const strength = Math.max(1, magnetStrength);
      rawX.set(distX / strength);
      rawY.set(distY / strength);
    } else {
      setIsHovered(false);
      rawX.set(0);
      rawY.set(0);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex items-center justify-center ${className}`}
      data-magnetic-active={isHovered ? 'true' : 'false'}
    >
      <motion.div
        style={{ x: prefersReducedMotion ? 0 : x, y: prefersReducedMotion ? 0 : y }}
        className={`will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Magnet;
