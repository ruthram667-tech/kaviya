import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Forbidden Forest subtle lower edge ambience: distant blinking amber/emerald eyes & drifting fireflies.
 */
const ForbiddenForestAmbience: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[2] h-28 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(10, 26, 18, 0.36) 100%)',
        }}
      />

      {/* Rare blinking glowing eyes in the dark edge */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            animate={{ opacity: [0, 0, 0.72, 0.72, 0, 0] }}
            transition={{ duration: 9, times: [0, 0.4, 0.45, 0.56, 0.6, 1], repeat: Infinity }}
            className="absolute bottom-6 left-[12%] flex gap-2"
          >
            <span className="h-1.5 w-2 rounded-full bg-[#84d9a2]" />
            <span className="h-1.5 w-2 rounded-full bg-[#84d9a2]" />
          </motion.div>

          {/* Gentle forest fireflies */}
          {[18, 42, 68, 84].map((leftPct, i) => (
            <motion.span
              key={leftPct}
              style={{ left: `${leftPct}%`, bottom: `${16 + (i % 2) * 14}px` }}
              animate={{
                y: [0, -18, 0],
                x: [0, i % 2 === 0 ? 10 : -10, 0],
                opacity: [0.2, 0.85, 0.2],
              }}
              transition={{ duration: 4.5 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#e6f58c]"
            />
          ))}
        </>
      )}
    </div>
  );
};

export default ForbiddenForestAmbience;
