import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface WeasleyDragonFxProps {
  active: boolean;
}

/**
 * Weasleys' Wildfire Whiz-Bangs dragon firework roaring across the upper sky
 * right before the "KAVIYA" particle text fireworks form.
 */
const WeasleyDragonFx: React.FC<WeasleyDragonFxProps> = ({ active }) => {
  const shouldReduceMotion = useReducedMotion();
  if (!active || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: '-30vw', y: '20vh', opacity: 0 }}
      animate={{
        x: ['-30vw', '36vw', '118vw'],
        y: ['24vh', '14vh', '22vh'],
        opacity: [0, 0.96, 0],
      }}
      transition={{ duration: 3.4, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-20 flex items-center"
    >
      {/* Flame Exhaust Trail */}
      <div
        className="mr-[-28px] h-10 w-44 rounded-full"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255, 86, 26, 0.45) 55%, rgba(255, 224, 102, 0.92) 100%)',
        }}
      />
      {/* Fiery Golden-Crimson Dragon Head & Wings Silhouette */}
      <svg width="110" height="58" viewBox="0 0 110 58" className="relative z-10">
        <g fill="#ffae33">
          <path d="M22 30 C40 6, 56 8, 66 26 L46 34 Z" fill="#ff5e1a" opacity="0.92" />
          <path d="M18 32 Q42 18 76 26 L94 18 L86 28 L106 32 L82 40 Q48 44 18 32 Z" />
          <circle cx="80" cy="28" r="2.5" fill="#fffce0" />
        </g>
      </svg>
    </motion.div>
  );
};

export default WeasleyDragonFx;
