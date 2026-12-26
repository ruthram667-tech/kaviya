import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X, Award } from 'lucide-react';
import { magicalAudio } from '../utils/magicalAudio';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';

export const GoldenSnitchEasterEgg: React.FC = () => {
  const [caught, setCaught] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const pressTimerRef = useRef<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const handleCatch = () => {
    if (pressTimerRef.current) {
      window.clearTimeout(pressTimerRef.current);
      pressTimerRef.current = 0;
    }
    setCaught(true);
    setShowNote(true);
    magicalAudio.playAlohomora();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(14);
      } catch {
        // ignore unsupported vibration API
      }
    }
  };

  const handlePointerDown = () => {
    if (pressTimerRef.current) window.clearTimeout(pressTimerRef.current);
    pressTimerRef.current = window.setTimeout(() => {
      handleCatch();
    }, 320);
  };

  const handlePointerCancel = () => {
    if (pressTimerRef.current) {
      window.clearTimeout(pressTimerRef.current);
      pressTimerRef.current = 0;
    }
  };

  return (
    <>
      {/* Fluttering Golden Snitch darting across the Welcome sky */}
      {!caught && (
        <motion.button
          type="button"
          onClick={handleCatch}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerCancel}
          onPointerCancel={handlePointerCancel}
          aria-label="Catch the secret Golden Snitch"
          title="Catch me!"
          initial={{ x: '-12vw', y: '22vh', opacity: 0.9 }}
          animate={
            shouldReduceMotion
              ? { x: '68vw', y: '24vh', opacity: 1 }
              : {
                  x: ['-8vw', '28vw', '64vw', '84vw', '46vw', '14vw', '-8vw'],
                  y: ['24vh', '16vh', '32vh', '20vh', '40vh', '26vh', '24vh'],
                  opacity: [0.85, 1, 1, 1, 1, 1, 0.85],
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.6 }
              : {
                  duration: 18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className="fixed top-0 left-0 z-30 flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d572]"
        >
          <span className="relative flex items-center justify-center">
            {/* Soft radial gold shimmer halo (no CSS blur filter) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-12 w-12 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 232, 128, 0.55) 0%, transparent 72%)',
              }}
            />
            {/* Fluttering Left Wing */}
            <motion.svg
              width="24"
              height="12"
              viewBox="0 0 24 12"
              animate={shouldReduceMotion ? undefined : { rotate: [-22, 24, -22] }}
              transition={{ duration: 0.16, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: 'right center' }}
              className="-mr-1 opacity-90"
            >
              <path
                d="M23 7 C17 1, 7 0, 1 4 C6 8, 16 10, 23 7 Z"
                fill="#fff6d6"
                fillOpacity="0.88"
                stroke="#f2d572"
                strokeWidth="0.6"
              />
            </motion.svg>
            {/* Golden Sphere Body */}
            <span
              className="relative z-10 h-4 w-4 rounded-full border border-[#fff5cf]"
              style={{
                background:
                  'radial-gradient(circle at 32% 30%, #fff9db 0%, #f2d572 45%, #a87b15 100%)',
              }}
            />
            {/* Fluttering Right Wing */}
            <motion.svg
              width="24"
              height="12"
              viewBox="0 0 24 12"
              animate={shouldReduceMotion ? undefined : { rotate: [22, -24, 22] }}
              transition={{ duration: 0.16, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: 'left center' }}
              className="-ml-1 opacity-90"
            >
              <path
                d="M1 7 C7 1, 17 0, 23 4 C18 8, 8 10, 1 7 Z"
                fill="#fff6d6"
                fillOpacity="0.88"
                stroke="#f2d572"
                strokeWidth="0.6"
              />
            </motion.svg>
          </span>
        </motion.button>
      )}

      {/* Secret Bonus Pop-Up Modal When Caught */}
      <AnimatePresence>
        {showNote && (
          <motion.div
            key="snitch-bonus"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050914]/72 p-4"
            onClick={() => setShowNote(false)}
          >
            <SparkleConfettiBurst active count={22} spread={190} originY="50%" />
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="parchment-surface relative w-full max-w-sm rounded-3xl border-2 border-[#d4af37] p-6 text-center shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setShowNote(false)}
                aria-label="Close secret bonus"
                className="absolute top-2.5 right-2.5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#573d27] hover:bg-[#740001]/10 hover:text-[#740001] focus-visible:outline-2 focus-visible:outline-[#740001]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#740001]">
                <Award className="h-7 w-7 text-[#f2d572]" />
              </div>

              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.18em] text-[#740001] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Secret Easter Egg Found
              </span>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#2b1d12]">
                You Caught the Snitch!
              </h3>

              <p className="font-body mt-3 text-lg leading-relaxed text-[#2b1d12]/90">
                150 bonus points to Kaviya! Officially unlocked: unlimited cake refills, zero bad
                days, and bragging rights for spotting the secret.
              </p>

              <button
                type="button"
                onClick={() => setShowNote(false)}
                className="mt-5 min-h-[44px] cursor-pointer rounded-full border border-[#d4af37] bg-[#740001] px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase focus-visible:outline-2 focus-visible:outline-[#740001] md:hover:bg-[#8f0c0e]"
              >
                Claim Bonus
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
