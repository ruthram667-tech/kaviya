import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Platform934TransitionProps {
  onComplete: () => void;
}

/**
 * Platform 9¾ run-through transition:
 * Rushes into a Victorian brick wall arch, splits open with a burst of steam,
 * revealing the glowing Express departure beam before fading seamlessly to the next scene.
 */
const Platform934Transition: React.FC<Platform934TransitionProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const id = window.setTimeout(onComplete, shouldReduceMotion ? 350 : 1950);
    return () => window.clearTimeout(id);
  }, [onComplete, shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      aria-label="Running through Platform 9 3/4 barrier"
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[#0a0c12]"
    >
      {/* Left & Right Brick Barrier Halves Zooming & Parting */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            initial={{ x: '0%', scale: 1 }}
            animate={{ x: '-58%', scale: 1.45 }}
            transition={{ duration: 1.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#d4af37]/50"
            style={{
              backgroundColor: '#3f1c18',
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(16,8,6,0.45) 0px, rgba(16,8,6,0.45) 2px, transparent 2px, transparent 28px), repeating-linear-gradient(90deg, rgba(16,8,6,0.45) 0px, rgba(16,8,6,0.45) 2px, transparent 2px, transparent 58px)',
            }}
          />
          <motion.div
            initial={{ x: '0%', scale: 1 }}
            animate={{ x: '58%', scale: 1.45 }}
            transition={{ duration: 1.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#d4af37]/50"
            style={{
              backgroundColor: '#3f1c18',
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(16,8,6,0.45) 0px, rgba(16,8,6,0.45) 2px, transparent 2px, transparent 28px), repeating-linear-gradient(90deg, rgba(16,8,6,0.45) 0px, rgba(16,8,6,0.45) 2px, transparent 2px, transparent 58px)',
            }}
          />
        </>
      )}

      {/* Swirling Steam Cloud Emerging Through the Barrier */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0.92, 0.3], scale: [0.5, 1.8, 2.5] }}
        transition={{ duration: 1.75, ease: 'easeOut' }}
        className="pointer-events-none absolute h-[75vmax] w-[75vmax] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(226, 245, 255, 0.85) 0%, rgba(160, 210, 240, 0.35) 38%, transparent 72%)',
        }}
      />

      {/* Platform 9¾ Gold Emblem Zooming Past */}
      <motion.div
        initial={{ scale: 0.85, opacity: 1 }}
        animate={{ scale: shouldReduceMotion ? 1 : 2.1, opacity: [1, 1, 0] }}
        transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center rounded-full border-4 border-[#d4af37] bg-[#740001] px-8 py-6 text-center shadow-[0_0_50px_rgba(212,175,55,0.45)]"
      >
        <span className="font-display text-xs font-bold tracking-[0.26em] text-[#f2d572] uppercase">
          Platform
        </span>
        <span className="font-display text-5xl font-bold text-[#fff7dc]">9¾</span>
        <span className="mt-1 font-body text-xs italic text-[#f4e8c1]/90">
          All Aboard for Hogwarts!
        </span>
      </motion.div>
    </motion.div>
  );
};

export default Platform934Transition;
