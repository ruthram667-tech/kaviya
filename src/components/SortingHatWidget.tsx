import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { HER_NAME } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';

type HatStage = 'idle' | 'thinking' | 'speaking' | 'sorted';

const HAT_LINES = [
  'Hmm... difficult. Very difficult.',
  `Plenty of courage, sharp mind, and way too much birthday cake energy...`,
  `So where shall I put ${HER_NAME} for Chapter 19?`,
];

export const SortingHatWidget: React.FC = () => {
  const [stage, setStage] = useState<HatStage>('idle');
  const [lineIdx, setLineIdx] = useState(0);
  const [burstCount, setBurstCount] = useState(0);
  const timersRef = useRef<number[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const startSorting = () => {
    clearTimers();
    setLineIdx(0);
    setStage('thinking');
    magicalAudio.playCardFlip();

    if (shouldReduceMotion) {
      setStage('sorted');
      setBurstCount((c) => c + 1);
      return;
    }

    const schedule = (fn: () => void, ms: number) => {
      timersRef.current.push(window.setTimeout(fn, ms));
    };

    schedule(() => {
      setStage('speaking');
      setLineIdx(0);
      magicalAudio.playSnapeNote();
    }, 600);

    schedule(() => {
      setLineIdx(1);
    }, 2500);

    schedule(() => {
      setLineIdx(2);
    }, 4800);

    schedule(() => {
      setStage('sorted');
      setBurstCount((c) => c + 1);
      magicalAudio.playAlohomora();
    }, 6900);
  };

  const isTalking = stage === 'speaking' || stage === 'thinking';

  return (
    <div className="relative mx-auto mt-8 w-full max-w-md overflow-hidden rounded-3xl border-2 border-[#d4af37]/55 bg-gradient-to-b from-[#17120e]/92 via-[#111521]/92 to-[#0b0e14]/94 px-5 py-6 text-center shadow-[0_18px_42px_rgba(0,0,0,0.55)]">
      {burstCount > 0 && (
        <SparkleConfettiBurst key={burstCount} active count={18} spread={155} originY="34%" />
      )}

      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/12 px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] text-[#f2d572] uppercase">
        <Sparkles className="h-3 w-3" />
        The Talking Sorting Hat
      </span>

      {/* Animated Expressive Sorting Hat SVG */}
      <motion.button
        type="button"
        onClick={startSorting}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
        aria-label="Tap the Sorting Hat to hear its verdict for Kaviya"
        className="group relative mx-auto mt-3 flex cursor-pointer items-center justify-center focus:outline-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-28 w-28 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 72%)',
          }}
        />

        <motion.svg
          width="156"
          height="122"
          viewBox="0 0 180 140"
          animate={
            isTalking && !shouldReduceMotion
              ? { rotate: [-4, 4, -3, 3, 0], y: [0, -3, 0] }
              : stage === 'idle' && !shouldReduceMotion
                ? { rotate: [-1.5, 1.5, -1.5] }
                : { rotate: 0, y: 0 }
          }
          transition={{
            duration: isTalking ? 0.55 : 4.2,
            repeat: isTalking || stage === 'idle' ? Infinity : 0,
            ease: 'easeInOut',
          }}
          className="relative z-10 overflow-visible"
        >
          <defs>
            <linearGradient id="hatLeather" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#6c4928" />
              <stop offset="55%" stopColor="#492e18" />
              <stop offset="100%" stopColor="#26170b" />
            </linearGradient>
            <linearGradient id="hatBrim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#28180c" />
              <stop offset="50%" stopColor="#5d3b1e" />
              <stop offset="100%" stopColor="#24150a" />
            </linearGradient>
          </defs>

          {/* Bent Pointed Crown */}
          <motion.path
            d="M44 96 C46 68, 56 44, 72 32 C84 22, 102 18, 122 10 C114 26, 108 38, 112 46 C122 60, 132 76, 136 96 Z"
            fill="url(#hatLeather)"
            stroke="#d4af37"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />

          {/* Left Eye Crease (furrowed brows) */}
          <path
            d="M66 64 Q76 58 84 67"
            fill="none"
            stroke="#1b1008"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Right Eye Crease */}
          <path
            d="M96 67 Q104 58 114 64"
            fill="none"
            stroke="#1b1008"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Subtle glowing eye sparkles while speaking */}
          {isTalking && (
            <>
              <circle cx="75" cy="68" r="2.2" fill="#f2d572" opacity="0.85" />
              <circle cx="105" cy="68" r="2.2" fill="#f2d572" opacity="0.85" />
            </>
          )}

          {/* Talking Mouth Fold (opens & closes smoothly when speaking!) */}
          <motion.path
            d="M64 83 Q90 92 116 83"
            fill="#140b05"
            stroke="#2a180c"
            strokeWidth="3"
            strokeLinecap="round"
            animate={
              isTalking && !shouldReduceMotion
                ? {
                    d: [
                      'M64 83 Q90 88 116 83',
                      'M64 82 Q90 100 116 82',
                      'M64 84 Q90 90 116 84',
                      'M64 82 Q90 98 116 82',
                    ],
                  }
                : stage === 'sorted'
                  ? { d: 'M64 82 Q90 95 116 82' }
                  : { d: 'M64 84 Q90 89 116 84' }
            }
            transition={{
              duration: 0.42,
              repeat: isTalking ? Infinity : 0,
              ease: 'easeInOut',
            }}
          />

          {/* Wide Leather Brim */}
          <ellipse
            cx="90"
            cy="98"
            rx="74"
            ry="18"
            fill="url(#hatBrim)"
            stroke="#d4af37"
            strokeOpacity="0.4"
            strokeWidth="1.4"
          />
          {/* Stitch detail band */}
          <path
            d="M46 95 Q90 104 134 95"
            fill="none"
            stroke="#d4af37"
            strokeOpacity="0.4"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
        </motion.svg>
      </motion.button>

      {/* Hat Speech Output */}
      <div className="mt-2 min-h-[72px]">
        <AnimatePresence mode="wait">
          {stage === 'idle' && (
            <motion.div
              key="hat-idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="font-body text-base italic text-[#f4e8c1]/82">
                Curious which house claims you at 19?
              </p>
              <button
                type="button"
                onClick={startSorting}
                className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/65 bg-[#740001]/80 px-5 py-1.5 font-display text-xs font-bold tracking-[0.15em] text-[#f2d572] uppercase hover:bg-[#8f0c0e]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Tap to Get Sorted</span>
              </button>
            </motion.div>
          )}

          {stage === 'thinking' && (
            <motion.p
              key="hat-think"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-serif-ornate text-xl italic text-[#f2d572]"
            >
              *Adjusting brim... clearing throat...*
            </motion.p>
          )}

          {stage === 'speaking' && (
            <motion.p
              key={`hat-line-${lineIdx}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              className="font-serif-ornate text-xl font-medium italic text-[#fff2c2]"
            >
              &ldquo;{HAT_LINES[lineIdx]}&rdquo;
            </motion.p>
          )}

          {stage === 'sorted' && (
            <motion.div
              key="hat-sorted"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.36 }}
              className="flex flex-col items-center"
            >
              <span className="font-display text-lg font-bold tracking-wider text-[#f2d572] uppercase sm:text-xl">
                HOUSE: ROYAL LEGEND (CH. 19)!
              </span>
              <p className="font-body mt-1.5 text-sm leading-relaxed text-[#f4e8c1]/85 sm:text-base">
                Too smart for Slytherin traps, too fun for boring rules, too iconic for one house.
                Officially awarded: Extra Cake Privilege!
              </p>
              <button
                type="button"
                onClick={startSorting}
                className="mt-2.5 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-[#d4af37]/80 uppercase hover:text-[#f2d572]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Ask Hat Again</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
