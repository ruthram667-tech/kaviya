import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Sparkles, RotateCcw, Wand2, ChevronLeft, ChevronRight } from 'lucide-react';
import { SPECIAL_WISHES_CONTENT } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { MagneticButton } from './ScrollEffects';
import { WalkingCharacterSprite } from './WalkingCharacterSprite';

interface SpecialBirthdayWishesSectionProps {
  onPrevPage?: () => void;
  onNextPage?: () => void;
}

const HARRY_FRAMES: [string, string, string, string] = [
  './images/harry-walk-1.png',
  './images/harry-walk-2.png',
  './images/harry-walk-3.png',
  './images/harry-walk-4.png',
];

const SNAPE_FRAMES: [string, string, string, string] = [
  './images/snape-walk-1.png',
  './images/snape-walk-2.png',
  './images/snape-walk-3.png',
  './images/snape-walk-4.png',
];

interface GoldenSpark {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  gold: boolean;
}

const HARRY_SPARKS: GoldenSpark[] = [
  { id: 0, x: -72, y: -58, size: 6, delay: 0.0, gold: true },
  { id: 1, x: 64, y: -64, size: 5, delay: 0.05, gold: false },
  { id: 2, x: -86, y: 12, size: 5, delay: 0.08, gold: true },
  { id: 3, x: 82, y: 18, size: 6, delay: 0.04, gold: true },
  { id: 4, x: -48, y: -88, size: 4, delay: 0.1, gold: false },
  { id: 5, x: 38, y: -84, size: 5, delay: 0.06, gold: true },
  { id: 6, x: -64, y: 54, size: 4, delay: 0.12, gold: true },
  { id: 7, x: 58, y: 58, size: 5, delay: 0.09, gold: false },
  { id: 8, x: -12, y: -96, size: 5, delay: 0.03, gold: true },
  { id: 9, x: 14, y: 74, size: 4, delay: 0.11, gold: true },
];

const TypewriterText: React.FC<{
  text: string;
  active: boolean;
  speedMs: number;
  runKey: number;
  cursorColorClass: string;
}> = ({ text, active, speedMs, runKey, cursorColorClass }) => {
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }
    if (shouldReduceMotion) {
      setCount(text.length);
      return;
    }

    setCount(0);
    let current = 0;
    let timerId = 0;

    const tick = () => {
      current += 1;
      setCount(current);
      if (current < text.length) {
        const char = text[current - 1];
        const pause = char === '.' || char === '!' || char === '?' ? speedMs * 4.2 : speedMs;
        timerId = window.setTimeout(tick, pause);
      }
    };

    timerId = window.setTimeout(tick, 140);
    return () => window.clearTimeout(timerId);
  }, [active, text, speedMs, runKey, shouldReduceMotion]);

  const isTyping = active && count < text.length && !shouldReduceMotion;

  return (
    <span className="relative grid">
      <span aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 opacity-0 select-none">
        {text}
      </span>
      <span className="col-start-1 row-start-1">
        {text.slice(0, count)}
        {isTyping && (
          <span
            aria-hidden="true"
            className={`ml-0.5 inline-block h-[0.95em] w-[2px] animate-pulse align-middle ${cursorColorClass}`}
          />
        )}
      </span>
    </span>
  );
};

export const SpecialBirthdayWishesSection: React.FC<SpecialBirthdayWishesSectionProps> = ({
  onPrevPage,
  onNextPage,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const [runKey, setRunKey] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const [harryActive, setHarryActive] = useState(false);
  const [harryWalking, setHarryWalking] = useState(false);
  const [harryStopped, setHarryStopped] = useState(false);
  const [harryBubbleOpen, setHarryBubbleOpen] = useState(false);

  const [snapeActive, setSnapeActive] = useState(false);
  const [snapeWalking, setSnapeWalking] = useState(false);
  const [snapeBubbleOpen, setSnapeBubbleOpen] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const startSequence = (playSounds: boolean) => {
    clearTimers();
    setHasStarted(true);
    setRunKey((k) => k + 1);

    setHarryActive(false);
    setHarryWalking(false);
    setHarryStopped(false);
    setHarryBubbleOpen(false);
    setSnapeActive(false);
    setSnapeWalking(false);
    setSnapeBubbleOpen(false);

    if (shouldReduceMotion) {
      setHarryActive(true);
      setHarryStopped(true);
      setHarryBubbleOpen(true);
      setSnapeActive(true);
      setSnapeBubbleOpen(true);
      return;
    }

    // Step 1: Harry starts walking in from left
    const tHarryWalk = window.setTimeout(() => {
      setHarryActive(true);
      setHarryWalking(true);
      if (playSounds) magicalAudio.playCardFlip();
    }, 80);

    // Harry arrives at center-left mark, stops & raises glowing wand
    const tHarryStop = window.setTimeout(() => {
      setHarryWalking(false);
      setHarryStopped(true);
      setHarryBubbleOpen(true);
      magicalAudio.playAlohomora();
    }, 1680);

    // Step 2: Snape begins dramatic glide-walk from right (1.5s after Harry enters)
    const tSnapeWalk = window.setTimeout(() => {
      setSnapeActive(true);
      setSnapeWalking(true);
      if (playSounds) magicalAudio.playSnapeNote();
    }, 1580);

    // Snape arrives on right, crosses arms & delivers deadpan wish
    const tSnapeStop = window.setTimeout(() => {
      setSnapeWalking(false);
      setSnapeBubbleOpen(true);
      magicalAudio.playSnapeNote();
    }, 3450);

    timersRef.current.push(tHarryWalk, tHarryStop, tSnapeWalk, tSnapeStop);
  };

  useEffect(() => {
    if (inView && !hasStarted) {
      startSequence(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hasStarted]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="special-wishes"
      aria-labelledby="special-wishes-heading"
      className="relative z-10 mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-center overflow-x-clip px-4 pt-22 pb-16 sm:px-6"
    >
      {/* Atmospheric Stage Lighting (radial gradients, zero heavy CSS blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[520px] -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse at 26% 52%, rgba(212, 175, 55, 0.14) 0%, transparent 45%), radial-gradient(ellipse at 74% 52%, rgba(26, 71, 42, 0.24) 0%, transparent 46%)',
        }}
      />

      {/* Section Header */}
      <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center text-center sm:mb-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/90 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#f2d572]" />
          {SPECIAL_WISHES_CONTENT.eyebrow}
        </span>

        <h2
          id="special-wishes-heading"
          className="font-display mt-4 bg-gradient-to-b from-[#fff5d6] via-[#f2d572] to-[#d4af37] bg-clip-text text-3xl font-bold tracking-wide text-transparent sm:text-5xl"
        >
          {SPECIAL_WISHES_CONTENT.heading}
        </h2>

        <div
          aria-hidden="true"
          className="mt-4 flex w-56 items-center justify-center gap-2 sm:w-72"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/75 to-[#f2d572]" />
          <span className="h-2 w-2 rotate-45 bg-[#f2d572] shadow-[0_0_12px_rgba(242,213,114,0.9)]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/75 to-[#f2d572]" />
        </div>

        <MagneticButton
          onClick={() => startSequence(true)}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/65 bg-[#131823]/90 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f2d572] uppercase shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-colors hover:border-[#f2d572] hover:bg-[#1c2333]"
        >
          {hasStarted ? (
            <>
              <RotateCcw className="h-3.5 w-3.5 text-[#f2d572]" />
              <span>{SPECIAL_WISHES_CONTENT.replayButtonLabel}</span>
            </>
          ) : (
            <>
              <Wand2 className="h-3.5 w-3.5 text-[#f2d572]" />
              <span>{SPECIAL_WISHES_CONTENT.summonButtonLabel}</span>
            </>
          )}
        </MagneticButton>
      </div>

      {/* Animated Stage: Side-by-side on desktop, stacked vertically on mobile */}
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* ================================================================= */}
        {/* STEP 1: HARRY POTTER WALKS IN FROM LEFT                           */}
        {/* ================================================================= */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-64 w-64 items-end justify-center sm:h-72 sm:w-72">
            {/* Soft Castle Floor Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 h-8 w-44 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.34) 0%, transparent 72%)',
              }}
            />

            {/* Golden Sparkle Burst when Harry Steps In */}
            {harryActive && !shouldReduceMotion && (
              <div
                key={`harry-burst-${runKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
              >
                {HARRY_SPARKS.map((sp) => (
                  <motion.span
                    key={sp.id}
                    initial={{ x: -30, y: 10, scale: 0.2, opacity: 0 }}
                    animate={{
                      x: sp.x,
                      y: sp.y,
                      scale: [0.3, 1.3, 0.2],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 0.95,
                      delay: 0.1 + sp.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      width: `${sp.size}px`,
                      height: `${sp.size}px`,
                      backgroundColor: sp.gold ? '#f2d572' : '#fff7dc',
                      boxShadow: '0 0 10px #f2d572',
                    }}
                    className="absolute rounded-full"
                  />
                ))}
              </div>
            )}

            {/* Harry Full-Body Walk-In Motion */}
            <motion.div
              key={`harry-walk-${runKey}`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -165 }
              }
              animate={
                harryActive
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -165 }
              }
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <motion.div
                animate={
                  harryStopped && !shouldReduceMotion
                    ? { y: [0, -5, 0] }
                    : undefined
                }
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <WalkingCharacterSprite
                  frames={HARRY_FRAMES}
                  isWalking={harryWalking}
                  alt="Harry Potter walking in and raising his wand"
                  className="h-56 w-56 sm:h-64 sm:w-64"
                />

                {/* Glowing Golden Spark at Harry's Raised Wand Tip */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={
                    harryStopped
                      ? {
                          opacity: [0.85, 1, 0.85],
                          scale: [0.9, 1.25, 0.9],
                        }
                      : { opacity: 0, scale: 0.2 }
                  }
                  transition={{
                    duration: 1.8,
                    repeat: harryStopped && !shouldReduceMotion ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                  style={{ left: '29%', top: '20%' }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="relative flex h-12 w-12 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255, 250, 214, 0.95) 0%, rgba(242, 213, 114, 0.58) 38%, transparent 74%)',
                      }}
                    />
                    <Sparkles className="relative z-10 h-5 w-5 text-[#fff9db]" />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#740001]/80 px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase shadow-md">
            <Wand2 className="h-3 w-3 text-[#f2d572]" />
            {SPECIAL_WISHES_CONTENT.harry.name}
          </span>

          {/* Antique-Parchment Speech Bubble */}
          <motion.div
            key={`harry-bubble-${runKey}`}
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, y: 16, scale: 0.92 }
            }
            animate={
              harryBubbleOpen
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 16, scale: 0.92 }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="parchment-surface relative mt-4 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/80 px-5 py-4 text-left sm:px-6 sm:py-5"
          >
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/80 bg-[#f4e8c1]"
            />
            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#740001] uppercase">
              {SPECIAL_WISHES_CONTENT.harry.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed font-medium text-[#2b1d12] sm:text-[1.15rem]">
              <TypewriterText
                text={SPECIAL_WISHES_CONTENT.harry.message}
                active={harryBubbleOpen}
                speedMs={24}
                runKey={runKey}
                cursorColorClass="bg-[#740001]"
              />
            </p>
          </motion.div>
        </div>

        {/* ================================================================= */}
        {/* STEP 2: SEVERUS SNAPE WALKS IN FROM RIGHT (1.5s AFTER HARRY)      */}
        {/* ================================================================= */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-64 w-64 items-end justify-center sm:h-72 sm:w-72">
            {/* Soft Emerald Stage Floor Mist */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 h-9 w-48 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(45, 122, 74, 0.46) 0%, transparent 72%)',
              }}
            />

            {/* Swirling Dark Emerald Mist drifting in from right */}
            <motion.div
              key={`snape-mist-${runKey}`}
              aria-hidden="true"
              initial={{ opacity: 0, x: 75, scale: 0.72 }}
              animate={
                snapeActive
                  ? shouldReduceMotion
                    ? { opacity: 0.65, x: 0, scale: 1 }
                    : {
                        opacity: [0, 0.85, 0.55, 0.78],
                        x: [75, -10, 12, 0],
                        scale: [0.72, 1.15, 1.02, 1.06],
                      }
                  : { opacity: 0, x: 75, scale: 0.72 }
              }
              transition={{ duration: 2.3, ease: 'easeOut' }}
              className="pointer-events-none absolute -inset-3 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at 52% 62%, rgba(45, 122, 74, 0.4) 0%, rgba(26, 71, 42, 0.3) 44%, transparent 74%)',
              }}
            />

            {/* Snape Full-Body Dramatic Walk-In Motion */}
            <motion.div
              key={`snape-walk-${runKey}`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 170 }
              }
              animate={
                snapeActive
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 170 }
              }
              transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <motion.div
                animate={
                  snapeActive && !snapeWalking && !shouldReduceMotion
                    ? { y: [0, -4, 0] }
                    : undefined
                }
                transition={{
                  duration: 4.9,
                  delay: 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <WalkingCharacterSprite
                  frames={SNAPE_FRAMES}
                  isWalking={snapeWalking}
                  alt="Severus Snape walking in and crossing his arms"
                  className="h-56 w-56 sm:h-64 sm:w-64"
                />
              </motion.div>
            </motion.div>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#1a472a]/90 px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase shadow-md">
            <Sparkles className="h-3 w-3 text-[#84d9a2]" />
            {SPECIAL_WISHES_CONTENT.snape.name}
          </span>

          {/* Dark-Emerald & Gold-Bordered Speech Bubble */}
          <motion.div
            key={`snape-bubble-${runKey}`}
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, y: 16, scale: 0.94 }
            }
            animate={
              snapeBubbleOpen
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 16, scale: 0.94 }
            }
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-4 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/75 bg-gradient-to-br from-[#12301e] via-[#0d1f16] to-[#0b0e14] px-5 py-4 text-left shadow-[0_18px_42px_rgba(0,0,0,0.65),0_0_26px_rgba(26,71,42,0.35)] sm:px-6 sm:py-5"
          >
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/75 bg-[#12301e]"
            />
            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#84d9a2] uppercase">
              {SPECIAL_WISHES_CONTENT.snape.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed italic text-[#f4e8c1] sm:text-[1.15rem]">
              <TypewriterText
                text={SPECIAL_WISHES_CONTENT.snape.message}
                active={snapeBubbleOpen}
                speedMs={32}
                runKey={runKey}
                cursorColorClass="bg-[#d4af37]"
              />
            </p>
          </motion.div>
        </div>
      </div>

      {/* Navigation: Back to Cake Spell / Next to Final Password-Protected Last Wish */}
      {(onPrevPage || onNextPage) && (
        <div className="mx-auto mt-10 flex w-full max-w-3xl flex-wrap items-center justify-between gap-4">
          {onPrevPage ? (
            <MagneticButton
              onClick={onPrevPage}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/90 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572]"
            >
              <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
              <span>Back to Cake Spell</span>
            </MagneticButton>
          ) : (
            <div />
          )}

          {onNextPage && (
            <MagneticButton
              onClick={onNextPage}
              className="animate-gold-glow inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-7 py-3 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572] sm:text-sm"
            >
              <span>Next: Unlock Last Wish</span>
              <ChevronRight className="h-4 w-4 text-[#f2d572]" />
            </MagneticButton>
          )}
        </div>
      )}
    </section>
  );
};
