import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BANNERS = [
  { label: 'G', bg: '#740001', trim: '#d4af37' },
  { label: 'R', bg: '#0e1a40', trim: '#c0c0c0' },
  { label: 'H', bg: '#ecb939', trim: '#1f1608' },
  { label: 'S', bg: '#1a472a', trim: '#c0c0c0' },
];

/**
 * House banners unfurling cleanly from the Great Hall ceiling.
 */
const HouseBannerUnfurl: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 mx-auto hidden max-w-5xl justify-between px-4 sm:flex"
    >
      {BANNERS.map((b, i) => (
        <motion.div
          key={b.label}
          initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          style={{
            transformOrigin: 'top center',
            backgroundColor: b.bg,
            borderColor: b.trim,
          }}
          className="flex h-28 w-8 items-end justify-center rounded-b-full border-x border-b-2 pb-2 opacity-65 shadow-lg"
        >
          <span style={{ color: b.trim }} className="font-display text-xs font-bold">
            {b.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default HouseBannerUnfurl;
