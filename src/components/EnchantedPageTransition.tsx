import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface EnchantedPageTransitionProps {
  transitionKey: string;
}

/**
 * Fog curtain + soft gold dust sweep flashed smoothly on chapter changes
 * so pages glide seamlessly with zero white flash.
 */
export const EnchantedPageTransition: React.FC<EnchantedPageTransitionProps> = ({
  transitionKey,
}) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={transitionKey}
        aria-hidden="true"
        initial={{ opacity: 0, x: '-100%' }}
        animate={{ opacity: [0, 0.45, 0], x: ['-100%', '0%', '100%'] }}
        transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-0 z-[55]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(11, 14, 20, 0.68) 38%, rgba(212, 175, 55, 0.22) 50%, rgba(11, 14, 20, 0.68) 62%, transparent 100%)',
        }}
      />
    </AnimatePresence>
  );
};
