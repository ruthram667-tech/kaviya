import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface FawkesPhoenixFxProps {
  active: boolean;
}

/**
 * Fawkes the Phoenix soaring into view on the Final Wish finale,
 * bursting gently into flames (burning day) and rising reborn in golden light.
 */
const FawkesPhoenixFx: React.FC<FawkesPhoenixFxProps> = ({ active }) => {
  const [phase, setPhase] = useState<'hidden' | 'soar' | 'burst' | 'rebirth'>('hidden');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active || shouldReduceMotion) return;
    setPhase('soar');
    const t1 = window.setTimeout(() => setPhase('burst'), 2200);
    const t2 = window.setTimeout(() => setPhase('rebirth'), 3100);
    const t3 = window.setTimeout(() => setPhase('hidden'), 6100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [active, shouldReduceMotion]);

  if (shouldReduceMotion || phase === 'hidden') return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {phase === 'soar' && (
          <motion.div
            key="fawkes-soar"
            initial={{ x: '-35vw', y: '-12vh', opacity: 0, scale: 0.7 }}
            animate={{ x: '0vw', y: '-22vh', opacity: 0.92, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 2.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              className="pointer-events-none absolute -inset-8 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 168, 46, 0.55) 0%, rgba(196, 48, 28, 0.25) 48%, transparent 74%)',
              }}
            />
            <svg width="110" height="72" viewBox="0 0 110 72" className="relative z-10">
              <motion.path
                d="M55 34 C38 8, 12 6, 4 18 C18 22, 34 32, 48 40 Z"
                fill="#e04724"
                animate={{ rotate: [-6, 12, -6] }}
                transition={{ duration: 0.48, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '52px 36px' }}
              />
              <motion.path
                d="M55 34 C72 8, 98 6, 106 18 C92 22, 76 32, 62 40 Z"
                fill="#f59e0b"
                animate={{ rotate: [6, -12, 6] }}
                transition={{ duration: 0.48, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '58px 36px' }}
              />
              <path d="M55 18 C62 28, 60 44, 55 64 C50 44, 48 28, 55 18 Z" fill="#ffd966" />
            </svg>
          </motion.div>
        )}

        {phase === 'burst' && (
          <motion.div
            key="fawkes-burst"
            initial={{ y: '-22vh', scale: 0.4, opacity: 1 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="h-32 w-32 rounded-full"
            style={{
              background:
                'radial-gradient(circle, #fff8d6 0%, #ff981a 38%, rgba(196, 36, 22, 0.5) 64%, transparent 100%)',
            }}
          />
        )}

        {phase === 'rebirth' && (
          <motion.div
            key="fawkes-rebirth"
            initial={{ y: '-12vh', scale: 0.5, opacity: 0 }}
            animate={{ y: '-36vh', scale: 1.05, opacity: [0, 0.95, 0] }}
            transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div
              className="h-14 w-14 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, #fffde8 0%, #f2d572 45%, rgba(255, 138, 42, 0.35) 75%, transparent 100%)',
              }}
            />
            <span className="font-display mt-2 text-[10px] font-bold tracking-[0.22em] text-[#f2d572] uppercase">
              Phoenix Rising • Chapter 19
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FawkesPhoenixFx;
