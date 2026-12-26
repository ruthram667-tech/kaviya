import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, KeyRound, Feather, Headphones, Lock } from 'lucide-react';
import { ENTRANCE_CONTENT, EXPERIENCE_DISCLAIMERS } from '../data/storyContent';
import { FloatingCandle } from './MagicalAtmosphere';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import { CinematicHogwartsFlight } from './CinematicHogwartsFlight';
import { MagneticButton } from './ScrollEffects';

interface EnchantedEntranceProps {
  onUnlock: () => void;
  onSealClick?: () => void;
}

const SWIRLING_LETTERS = [
  { id: 0, left: '8%', delay: 0, dur: 9.5, rot: -18, scale: 0.8 },
  { id: 1, left: '22%', delay: 1.8, dur: 11.2, rot: 14, scale: 0.68 },
  { id: 2, left: '74%', delay: 0.8, dur: 10.4, rot: -12, scale: 0.76 },
  { id: 3, left: '86%', delay: 2.6, dur: 11.8, rot: 20, scale: 0.64 },
  { id: 4, left: '46%', delay: 3.4, dur: 12.4, rot: -8, scale: 0.56 },
];

const WAX_SHARDS = [
  { id: 0, x: -78, y: -48, rot: -140, w: 14, h: 10 },
  { id: 1, x: 84, y: -42, rot: 165, w: 12, h: 12 },
  { id: 2, x: -64, y: 58, rot: -190, w: 11, h: 8 },
  { id: 3, x: 70, y: 64, rot: 145, w: 15, h: 9 },
  { id: 4, x: -16, y: -88, rot: 210, w: 10, h: 10 },
  { id: 5, x: 24, y: 78, rot: -125, w: 13, h: 9 },
];

export const EnchantedEntrance: React.FC<EnchantedEntranceProps> = ({
  onUnlock,
  onSealClick,
}) => {
  const [sealBroken, setSealBroken] = useState(false);
  const [showShockwave, setShowShockwave] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isWarping, setIsWarping] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleBreakSeal = () => {
    if (sealBroken) return;
    onSealClick?.();
    setShowShockwave(true);
    setSealBroken(true);
    if (!shouldReduceMotion) {
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 170);
    }
  };

  const handleAlohomora = () => {
    if (isWarping) return;
    setIsWarping(true);
    window.setTimeout(() => {
      onUnlock();
    }, shouldReduceMotion ? 220 : 760);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={
        isWarping
          ? shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 1.26, filter: 'blur(6px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={`relative z-10 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-12 ${
        isShaking ? 'animate-camera-shake' : ''
      }`}
    >
      {/* Living Hogwarts Express -> Forest -> Castle Owl Flight Backdrop */}
      <CinematicHogwartsFlight mode="backdrop" />

      {/* Swirling Hogwarts Acceptance Letters drifting through the night sky */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
          {SWIRLING_LETTERS.map((letter) => (
            <motion.div
              key={letter.id}
              style={{ left: letter.left, scale: letter.scale }}
              initial={{ y: '108vh', rotate: letter.rot, opacity: 0 }}
              animate={{
                y: ['108vh', '52vh', '-16vh'],
                x: [0, letter.id % 2 === 0 ? 28 : -28, letter.id % 2 === 0 ? -16 : 16],
                rotate: [letter.rot, -letter.rot * 0.7, letter.rot * 1.4],
                opacity: [0, 0.42, 0],
              }}
              transition={{
                duration: letter.dur,
                delay: letter.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute"
            >
              <svg width="46" height="30" viewBox="0 0 46 30">
                <rect width="46" height="30" rx="2" fill="#f4e8c1" stroke="#b58b1f" strokeWidth="1" />
                <path d="M1 1 L23 17 L45 1" fill="none" stroke="#8f6b18" strokeWidth="1" />
                <circle cx="23" cy="17" r="3.4" fill="#740001" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* Shockwave Ring & Light Burst on Wax Seal Crack */}
      <AnimatePresence>
        {showShockwave && !shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
          >
            {/* Radial Golden Light Burst */}
            <motion.div
              initial={{ scale: 0.25, opacity: 0.9 }}
              animate={{ scale: 3.2, opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="absolute h-48 w-48 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 245, 200, 0.9) 0%, rgba(212, 175, 55, 0.45) 45%, transparent 72%)',
              }}
            />
            {/* Expanding Shockwave Ring */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0.95 }}
              animate={{ scale: 3.8, opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="h-36 w-36 rounded-full border-2 border-[#f2d572] shadow-[0_0_32px_rgba(242,213,114,0.85)]"
            />
          </div>
        )}
      </AnimatePresence>

      {/* Radial Golden Flash Overlay on "Alohomora" Camera-Zoom Warp */}
      <AnimatePresence>
        {isWarping && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: [0, 0.95, 0.65], scale: [0.2, 2.6, 4] }}
            transition={{ duration: 0.78, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
          >
            <div
              className="h-[70vmax] w-[70vmax] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 248, 224, 0.95) 0%, rgba(242, 213, 114, 0.7) 28%, rgba(212, 175, 55, 0.25) 55%, transparent 75%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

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
        className="relative z-10 w-full max-w-xl"
      >
        {/* Top Headphone + Private Viewing Notice */}
        <div className="mb-5 flex flex-col items-center gap-2 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#0b0e14]/85 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#f2d572] uppercase shadow-md backdrop-blur-md">
            <Headphones className="h-3.5 w-3.5 text-[#d4af37]" />
            <span>{EXPERIENCE_DISCLAIMERS.headphoneBanner}</span>
          </div>
          <div className="inline-flex max-w-md items-center gap-2 rounded-xl border border-[#740001]/45 bg-[#131823]/85 px-4 py-2 text-xs leading-relaxed text-[#f4e8c1]/90 backdrop-blur-md sm:text-sm">
            <Lock className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
            <span>{EXPERIENCE_DISCLAIMERS.privateEntranceNote}</span>
          </div>
        </div>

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
                animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="parchment-surface relative w-full overflow-hidden rounded-xl border-2 border-[#d4af37]/50 p-6 sm:p-10"
              >
                <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#740001]/25" />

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
                    {EXPERIENCE_DISCLAIMERS.privateEntranceBadge}
                  </div>

                  <p className="font-serif-ornate mt-2 text-lg font-semibold italic text-[#573d27] sm:text-xl">
                    {ENTRANCE_CONTENT.addressedTo}
                  </p>

                  {/* Interactive Crimson Wax Seal */}
                  <div className="relative my-8 flex flex-col items-center">
                    <motion.button
                      type="button"
                      onClick={handleBreakSeal}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: -3 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.93 }}
                      aria-label="Break the crimson wax seal to open the letter"
                      className="group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#d4af37]"
                    >
                      <span className="absolute -inset-3 rounded-full bg-[#740001]/25 blur-lg transition-all duration-300 group-hover:bg-[#d4af37]/40" />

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
            /* STATE 2: Seal Cracks & Parchment Unfolds with Golden Particles + Alohomora */
            <motion.div
              key="envelope-unfolded"
              initial={{ opacity: 0, rotateX: -25, scaleY: 0.72, y: 20 }}
              animate={{ opacity: 1, rotateX: 0, scaleY: 1, y: 0 }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="parchment-surface relative w-full overflow-hidden rounded-xl border-2 border-[#d4af37] p-7 text-center sm:p-11"
            >
              {/* Golden sparkle particles on wax seal crack */}
              <SparkleConfettiBurst active={sealBroken} count={32} spread={205} originY="28%" />

              {/* Physics-Flying Broken Wax Seal Shards */}
              {!shouldReduceMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2"
                >
                  {WAX_SHARDS.map((shard) => (
                    <motion.span
                      key={shard.id}
                      initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
                      animate={{
                        x: shard.x,
                        y: [0, shard.y, shard.y + 42],
                        rotate: shard.rot,
                        opacity: [1, 0.95, 0],
                        scale: [1, 0.85, 0.45],
                      }}
                      transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
                      style={{ width: shard.w, height: shard.h }}
                      className="absolute rounded-sm bg-gradient-to-br from-[#a81c1e] to-[#520001]"
                    />
                  ))}
                </div>
              )}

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

                <MagneticButton
                  onClick={handleAlohomora}
                  className="animate-gold-glow group mt-8 inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8c0c0e] to-[#740001] px-8 py-3.5 font-display text-base font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572]"
                >
                  <KeyRound className="h-4 w-4 text-[#f2d572] transition-transform duration-300 group-hover:rotate-45" />
                  <span>{ENTRANCE_CONTENT.unlockButtonText}</span>
                  <Sparkles className="h-4 w-4 text-[#f2d572]" />
                </MagneticButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
};
