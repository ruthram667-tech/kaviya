import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface IncendioBurnTransitionProps {
  transitionKey: string;
}

/**
 * Incendio fire-edge page-burn sweep revealing the next chapter with zero white flash.
 */
const IncendioBurnTransition: React.FC<IncendioBurnTransitionProps> = ({ transitionKey }) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={`burn-${transitionKey}`}
        aria-hidden="true"
        initial={{ x: '-110%', opacity: 0 }}
        animate={{ x: ['-110%', '0%', '115%'], opacity: [0, 0.72, 0] }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-0 z-[56]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(116, 0, 1, 0.36) 28%, rgba(255, 118, 28, 0.56) 46%, rgba(255, 224, 112, 0.85) 50%, rgba(255, 102, 24, 0.42) 55%, transparent 72%)',
        }}
      />
    </AnimatePresence>
  );
};

export default IncendioBurnTransition;
