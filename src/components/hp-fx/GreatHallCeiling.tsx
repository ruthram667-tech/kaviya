import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Great Hall Enchanted Starry Ceiling overlay:
 * Gothic vaulted arch ribs + subtle twinkling starlight canopy for the top of the Welcome page.
 */
const GreatHallCeiling: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-52 overflow-hidden"
    >
      {/* Celestial Starlight Wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(72, 134, 212, 0.24) 0%, rgba(11, 14, 20, 0.0) 72%)',
        }}
      />

      {/* Gothic Great Hall Vaulted Arch Ribs */}
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-36 w-full opacity-35"
      >
        <path
          d="M0,180 Q150,20 300,180 M300,180 Q450,20 600,180 M600,180 Q750,20 900,180 M900,180 Q1050,20 1200,180"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.4"
          strokeOpacity="0.4"
        />
        <path
          d="M0,0 L1200,0"
          stroke="#d4af37"
          strokeWidth="2"
          strokeOpacity="0.3"
        />
      </svg>

      {/* Ceiling Shimmer Dots */}
      {!shouldReduceMotion &&
        [12, 24, 38, 50, 63, 76, 88].map((leftPct, i) => (
          <motion.span
            key={leftPct}
            style={{ left: `${leftPct}%`, top: `${14 + (i % 3) * 18}px` }}
            animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.7, 1.2, 0.7] }}
            transition={{
              duration: 2.8 + (i % 3) * 0.7,
              delay: i * 0.35,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute h-1.5 w-1.5 rounded-full bg-[#fff5cf]"
          />
        ))}
    </div>
  );
};

export default GreatHallCeiling;
