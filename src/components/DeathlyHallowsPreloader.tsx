import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface DeathlyHallowsPreloaderProps {
  onComplete: () => void;
}

const PRELOAD_IMAGES = [
  './images/hogwarts.webp',
  './images/sorting-hat.webp',
  './images/owl-frame-1.webp',
  './images/owl-frame-2.webp',
];

export const DeathlyHallowsPreloader: React.FC<DeathlyHallowsPreloaderProps> = ({
  onComplete,
}) => {
  const [flash, setFlash] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Warm up key initial images silently
    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    if (shouldReduceMotion) {
      const id = window.setTimeout(onComplete, 350);
      return () => window.clearTimeout(id);
    }

    const flashId = window.setTimeout(() => setFlash(true), 1750);
    const doneId = window.setTimeout(onComplete, 2250);
    return () => {
      window.clearTimeout(flashId);
      window.clearTimeout(doneId);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#060912]"
      aria-label="Loading magical birthday celebration"
    >
      {/* Golden flash dissolving into the Entrance */}
      {flash && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.3, 2.8, 3.8] }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 flex items-center justify-center"
        >
          <div
            className="h-[65vmax] w-[65vmax] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 248, 220, 0.95) 0%, rgba(212, 175, 55, 0.55) 36%, transparent 72%)',
            }}
          />
        </motion.div>
      )}

      {/* Self-drawing Deathly Hallows SVG */}
      <svg
        width="136"
        height="126"
        viewBox="0 0 140 126"
        className="relative z-10 overflow-visible"
        aria-hidden="true"
      >
        {/* Outer Triangle — Cloak of Invisibility */}
        <motion.path
          d="M70 10 L128 112 L12 112 Z"
          fill="none"
          stroke="#f2d572"
          strokeWidth="3.2"
          strokeLinejoin="round"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Inner Circle — Resurrection Stone */}
        <motion.circle
          cx="70"
          cy="78"
          r="33.5"
          fill="none"
          stroke="#d4af37"
          strokeWidth="3"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.72, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Center Vertical Line — Elder Wand */}
        <motion.line
          x1="70"
          y1="10"
          x2="70"
          y2="112"
          stroke="#fff6d6"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.98, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="font-display mt-6 text-xs font-semibold tracking-[0.26em] text-[#f2d572] uppercase"
      >
        Preparing Owl Post...
      </motion.p>
    </motion.div>
  );
};
