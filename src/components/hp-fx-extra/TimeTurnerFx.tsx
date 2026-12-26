import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface TimeTurnerFxProps {
  active: boolean;
  onComplete: () => void;
}

/**
 * Spinning Time-Turner hourglass overlay with a short "rewind" glitch transition.
 */
const TimeTurnerFx: React.FC<TimeTurnerFxProps> = ({ active, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(onComplete, shouldReduceMotion ? 300 : 1450);
    return () => window.clearTimeout(id);
  }, [active, onComplete, shouldReduceMotion]);

  if (!active) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={
        shouldReduceMotion
          ? { opacity: [0, 0.9, 0] }
          : { opacity: [0, 0.96, 0.92, 0], skewX: [0, -6, 6, -3, 0] }
      }
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[82] flex flex-col items-center justify-center bg-[#060912]/90"
      aria-label="Rewinding time with the Time-Turner"
    >
      <motion.svg
        width="108"
        height="108"
        viewBox="0 0 110 110"
        animate={shouldReduceMotion ? undefined : { rotate: -720 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Outer Spinning Rings */}
        <circle cx="55" cy="55" r="46" fill="none" stroke="#d4af37" strokeWidth="3" />
        <ellipse cx="55" cy="55" rx="34" ry="46" fill="none" stroke="#f2d572" strokeWidth="2" />
        <ellipse cx="55" cy="55" rx="46" ry="28" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeOpacity="0.7" />
        {/* Inner Hourglass */}
        <polygon points="41,30 69,30 55,55" fill="#f2d572" fillOpacity="0.82" />
        <polygon points="55,55 41,80 69,80" fill="#d4af37" fillOpacity="0.55" />
      </motion.svg>

      <p className="font-display mt-5 text-sm font-bold tracking-[0.26em] text-[#f2d572] uppercase">
        Rewinding Time... 2026 → 2007
      </p>
    </motion.div>
  );
};

export default TimeTurnerFx;
