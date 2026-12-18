import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, KeyRound, Feather } from 'lucide-react';
import { ENTRANCE_CONTENT } from '../data/storyContent';
import { FloatingCandle } from './MagicalAtmosphere';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import { CinematicHogwartsFlight } from './CinematicHogwartsFlight';

interface EnchantedEntranceProps {
  onUnlock: () => void;
  onSealClick?: () => void;
}

export const EnchantedEntrance: React.FC<EnchantedEntranceProps> = ({
  onUnlock,
  onSealClick,
}) => {
  const [sealBroken, setSealBroken] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleBreakSeal = () => {
    if (sealBroken) return;
    onSealClick?.();
    setSealBroken(true);
  };

  const handleAlohomora = () => {
    if (isUnlocking) return;
    setIsUnlocking(true);
    window.setTimeout(() => {
      onUnlock();
    }, 650);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: isUnlocking ? 0 : 1, scale: isUnlocking ? 1.04 : 1 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-12"
    >
      {/* Living Hogwarts Express -> Forest -> Castle Owl Flight Backdrop */}
      <CinematicHogwartsFlight mode="backdrop" />

      {/* Decorative flanking floating candles */}
      <div className="pointer-events-none absolute inset-x-0 top-10 mx-auto flex max-w-4xl justify-between px-6 opacity-80 sm:px-14">
        <FloatingCandle height={62} delay={0.3} duration={5.2} />
        <FloatingCandle height={80} delay={1.2} duration={6.1} className="hidden sm:flex" />
        <FloatingCandle height={66} delay={0.8} duration={5.7} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="w-full max-w-xl"
      >
        <AnimatePresence mode="wait">
          {!sealBroken ? (
            /* STATE 1: Sealed Floating Parchment Envelope */
            <motion.div
              key="envelope-sealed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="parchment-surface relative w-full overflow-hidden rounded-xl border-2 border-[#d4af37]/50 p-6 sm:p-10"
              >
                {/* Gold inner border */}
                <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#740001]/25" />

                {/* Diagonal envelope flap lines */}
                <svg
                  viewBox="0 0 400 120"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-28 w-full opacity-25"
                >
                  <path
                    d="M0 0 L200 112 L400 0"
                    fill="none"
                    stroke="#7a5123"
                    strokeWidth="2"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#740001]/25 bg-[#740001]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#740001] uppercase">
                    <Feather className="h-3.5 w-3.5" />
                    {ENTRANCE_CONTENT.owlPostTag}
                  </div>

                  <p className="font-serif-ornate mt-2 text-lg font-semibold italic text-[#573d27] sm:text-xl">
                    {ENTRANCE_CONTENT.addressedTo}
                  </p>

                  {/* Interactive Crimson Wax Seal */}
                  <div className="relative my-8 flex flex-col items-center">
                    <motion.button
                      type="button"
                      onClick={handleBreakSeal}
                      whileHover={{ scale: 1.07, rotate: -3 }}
                      whileTap={{ scale: 0.94 }}
                      aria-label="Break the crimson wax seal to open the letter"
                      className="group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#d4af37]"
                    >
                      {/* Outer warm aura */}
                      <span className="absolute -inset-3 rounded-full bg-[#740001]/25 blur-lg transition-all duration-300 group-hover:bg-[#d4af37]/35" />

                      {/* Irregular hand-pressed wax seal silhouette */}
                      <svg
                        viewBox="0 0 120 120"
                        className="relative h-full w-full drop-shadow-[0_10px_18px_rgba(68,0,0,0.45)]"
                      >
                        <defs>
                          <radialGradient id="waxGrad" cx="35%" cy="30%" r="70%">
                            <stop offset="0%" stopColor="#a81c1e" />
                            <stop offset="55%" stopColor="#740001" />
                            <stop offset="100%" stopColor="#460001" />
                          </radialGradient>
                        </defs>
                        <path
                          d="M60,6 C73,5 84,12 94,19 C104,26 113,38 113,53 C114,68 109,83 99,94 C88,106 74,114 58,113 C42,113 28,107 18,95 C8,84 6,69 7,54 C8,39 14,25 25,17 C36,9 47,7 60,6 Z"
                          fill="url(#waxGrad)"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="40"
                          fill="none"
                          stroke="#d4af37"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="34"
                          fill="none"
                          stroke="#3b0001"
                          strokeWidth="2.5"
                        />
                      </svg>

                      <span className="font-display relative z-10 text-3xl font-bold text-[#f4e8c1] drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110">
                        {ENTRANCE_CONTENT.sealLetter}
                      </span>
                    </motion.button>

                    <motion.span
                      animate={{ opacity: [0.55, 1, 0.55] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                      className="mt-4 text-xs font-semibold tracking-[0.16em] text-[#740001] uppercase"
                    >
                      {ENTRANCE_CONTENT.sealHint}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            /* STATE 2: Seal Cracks & Parchment Unfolds with Playful Warning + Alohomora */
            <motion.div
              key="envelope-unfolded"
              initial={{ opacity: 0, rotateX: -25, scaleY: 0.72, y: 20 }}
              animate={{ opacity: 1, rotateX: 0, scaleY: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="parchment-surface relative w-full overflow-hidden rounded-xl border-2 border-[#d4af37] p-7 text-center sm:p-11"
            >
              {/* Subtle golden sparkle burst on seal crack */}
              <SparkleConfettiBurst active={sealBroken} count={24} spread={175} originY="28%" />

              {/* Subtle broken seal particles fading away */}
              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 0, scale: 1.8 }}
                transition={{ duration: 0.7 }}
                aria-hidden="true"
                className="pointer-events-none absolute top-6 left-1/2 flex -translate-x-1/2 gap-3"
              >
                <span className="h-4 w-4 rounded-full bg-[#740001]" />
                <span className="h-3 w-5 rounded-full bg-[#9e1b1d]" />
                <span className="h-4 w-3 rounded-full bg-[#740001]" />
              </motion.div>

              <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#740001]/25" />

              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#740001] uppercase">
                  <Sparkles className="h-4 w-4 text-[#b58b1f]" />
                  <span>Seal Broken • Spell Unfolding</span>
                  <Sparkles className="h-4 w-4 text-[#b58b1f]" />
                </div>

                <h1 className="font-display text-2xl font-bold tracking-wide text-[#2b1d12] sm:text-3xl">
                  {ENTRANCE_CONTENT.warningHeadline}
                </h1>

                <div className="my-5 h-px w-36 bg-gradient-to-r from-transparent via-[#740001]/45 to-transparent" />

                <p className="font-body text-xl leading-relaxed font-semibold text-[#740001] sm:text-2xl">
                  &ldquo;{ENTRANCE_CONTENT.warningMessage}&rdquo;
                </p>

                <p className="font-body mt-4 max-w-md text-base italic text-[#573d27] sm:text-lg">
                  {ENTRANCE_CONTENT.warningSubtext}
                </p>

                <motion.button
                  type="button"
                  onClick={handleAlohomora}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="animate-gold-glow group mt-8 inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8c0c0e] to-[#740001] px-8 py-3.5 font-display text-base font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-all hover:border-[#f2d572]"
                >
                  <KeyRound className="h-4 w-4 text-[#f2d572] transition-transform duration-300 group-hover:rotate-45" />
                  <span>{ENTRANCE_CONTENT.unlockButtonText}</span>
                  <Sparkles className="h-4 w-4 text-[#f2d572]" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
};
