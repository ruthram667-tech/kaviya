import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DISHES = [
  '🎂 Cake',
  '🍺 Butterbeer',
  '🥧 Pumpkin Pasty',
  '🍯 Treacle Tart',
  '🧁 Cupcakes',
];

/**
 * Great Hall Birthday Feast strip: dishes pop in one by one with subtle gold sparkle.
 */
const BirthdayFeastBanner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-2">
      {DISHES.map((dish, i) => (
        <motion.span
          key={dish}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.85 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-full border border-[#d4af37]/45 bg-[#131823]/90 px-3 py-1 text-xs font-medium text-[#f4e8c1]"
        >
          {dish}
        </motion.span>
      ))}
    </div>
  );
};

export default BirthdayFeastBanner;
