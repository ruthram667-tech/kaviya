import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SHOPS = [
  { name: 'Honeydukes', color: '#740001', delay: 0 },
  { name: "Weasleys'", color: '#9a3412', delay: 0.35 },
  { name: 'Ollivanders', color: '#1a472a', delay: 0.7 },
  { name: 'Leaky Cauldron', color: '#3b260b', delay: 1.05 },
];

/**
 * Swinging Diagon Alley wooden-and-gold shop signs that illuminate on scroll.
 */
const DiagonAlleySigns: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-start justify-center gap-3 px-2 sm:gap-5">
      {SHOPS.map((shop) => (
        <motion.div
          key={shop.name}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.4, rotate: -10 }}
          whileInView={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, rotate: [-5, 4, -2, 0] }
          }
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.4, delay: shop.delay * 0.2, ease: 'easeOut' }}
          style={{ transformOrigin: 'top center', backgroundColor: shop.color }}
          className="relative rounded-b-lg border-2 border-[#d4af37]/75 px-3 py-1.5 shadow-lg"
        >
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-2 h-2.5 w-0.5 bg-[#d4af37]"
          />
          <span
            aria-hidden="true"
            className="absolute -top-2.5 right-2 h-2.5 w-0.5 bg-[#d4af37]"
          />
          <span className="font-serif-ornate text-xs font-bold tracking-wide text-[#f2d572] sm:text-sm">
            {shop.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default DiagonAlleySigns;
