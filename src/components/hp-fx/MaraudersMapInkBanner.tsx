import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Marauder's Map ribbon: inked footprints march across parchment while
 * "I solemnly swear that I am up to no good..." writes itself in animated ink.
 */
const MaraudersMapInkBanner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="parchment-surface relative mx-auto mb-8 max-w-xl overflow-hidden rounded-2xl border border-[#d4af37]/75 px-5 py-4 text-center">
      {/* Marching footprints along the map edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex items-center justify-center gap-4 pb-2"
      >
        {[0, 1, 2, 3, 4, 5, 6].map((step) => (
          <motion.span
            key={step}
            initial={shouldReduceMotion ? { opacity: 0.7 } : { opacity: 0, scale: 0.5 }}
            animate={
              shouldReduceMotion
                ? { opacity: 0.6 }
                : { opacity: [0, 0.82, 0.25], scale: [0.6, 1, 0.9] }
            }
            transition={{
              duration: 2.2,
              delay: step * 0.28,
              repeat: shouldReduceMotion ? 0 : Infinity,
              repeatDelay: 1.4,
            }}
            style={{
              transform: step % 2 === 0 ? 'translateY(-3px) rotate(12deg)' : 'translateY(3px) rotate(-12deg)',
            }}
            className="h-3 w-2 rounded-full bg-[#573d27]/75"
          />
        ))}
      </div>

      {/* Self-writing ink phrase */}
      <motion.p
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : { clipPath: 'inset(0 100% 0 0)', opacity: 0.8 }
        }
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
        }
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        className="font-hand text-xl font-bold text-[#740001] sm:text-2xl"
      >
        &ldquo;I solemnly swear that I am up to no good...&rdquo;
      </motion.p>
    </div>
  );
};

export default MaraudersMapInkBanner;
