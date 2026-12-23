import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Sparkles, RotateCcw, Wand2 } from 'lucide-react';
import { SPECIAL_WISHES_CONTENT } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { MagneticButton } from './ScrollEffects';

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
  { id: 10, x: -94, y: -22, size: 4, delay: 0.07, gold: false },
  { id: 11, x: 96, y: -24, size: 4, delay: 0.1, gold: true },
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
        // Slight dramatic pause on sentence punctuation
        const pause = char === '.' || char === '!' || char === '?' ? speedMs * 4.5 : speedMs;
        timerId = window.setTimeout(tick, pause);
      }
    };

    timerId = window.setTimeout(tick, 140);
    return () => window.clearTimeout(timerId);
  }, [active, text, speedMs, runKey, shouldReduceMotion]);

  const isTyping = active && count < text.length && !shouldReduceMotion;

  return (
    <span className="relative grid">
      {/* Invisible full-length copy reserves space to eliminate layout shift */}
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

export const SpecialBirthdayWishesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const [runKey, setRunKey] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const [harryEntered, setHarryEntered] = useState(false);
  const [harrySparkVisible, setHarrySparkVisible] = useState(false);
  const [harryBubbleOpen, setHarryBubbleOpen] = useState(false);

  const [snapeEntered, setSnapeEntered] = useState(false);
  const [snapeBubbleOpen, setSnapeBubbleOpen] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearSequenceTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const startSequence = (playSounds: boolean) => {
    clearSequenceTimers();
    setHasStarted(true);
    setRunKey((k) => k + 1);

    // Reset both guests so replay plays cleanly from frame 0
    setHarryEntered(false);
    setHarrySparkVisible(false);
    setHarryBubbleOpen(false);
    setSnapeEntered(false);
    setSnapeBubbleOpen(false);

    if (shouldReduceMotion) {
      setHarryEntered(true);
      setHarrySparkVisible(true);
      setHarryBubbleOpen(true);
      setSnapeEntered(true);
      setSnapeBubbleOpen(true);
      return;
    }

    // Step 1: Harry enters immediately on the left
    const tHarry = window.setTimeout(() => {
      setHarryEntered(true);
      if (playSounds) magicalAudio.playCardFlip();
    }, 60);

    // Golden spark glows at Harry's wand tip
    const tSpark = window.setTimeout(() => {
      setHarrySparkVisible(true);
    }, 480);

    // Harry's parchment speech bubble pops up with typewriter text
    const tHarryBubble = window.setTimeout(() => {
      setHarryBubbleOpen(true);
    }, 760);

    // Step 2: Severus Snape glides in dramatically on the right 1.5s after Harry
    const tSnape = window.setTimeout(() => {
      setSnapeEntered(true);
      if (playSounds) magicalAudio.playSnapeNote();
    }, 1560);

    // Snape's deadpan emerald speech bubble pops up
    const tSnapeBubble = window.setTimeout(() => {
      setSnapeBubbleOpen(true);
    }, 2250);

    timersRef.current.push(tHarry, tSpark, tHarryBubble, tSnape, tSnapeBubble);
  };

  // Auto-trigger once when scrolled into view
  useEffect(() => {
    if (inView && !hasStarted) {
      startSequence(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hasStarted]);

  useEffect(() => {
    return () => {
      clearSequenceTimers();
    };
  }, []);

  const handleReplayClick = () => {
    startSequence(true);
  };

  return (
    <section
      ref={sectionRef}
      id="special-wishes"
      aria-labelledby="special-wishes-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24"
    >
      {/* Subtle top atmosphere backdrop (pure radial gradients, zero heavy CSS blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[520px] -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse at 24% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 45%), radial-gradient(ellipse at 76% 52%, rgba(26, 71, 42, 0.2) 0%, transparent 46%)',
        }}
      />

      {/* Section Header */}
      <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center sm:mb-14">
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

        {/* Subtle glowing divider */}
        <div
          aria-hidden="true"
          className="mt-4 flex w-56 items-center justify-center gap-2 sm:w-72"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/75 to-[#f2d572]" />
          <span className="h-2 w-2 rotate-45 bg-[#f2d572] shadow-[0_0_12px_rgba(242,213,114,0.9)]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/75 to-[#f2d572]" />
        </div>

        <MagneticButton
          onClick={handleReplayClick}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/65 bg-[#131823]/90 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f2d572] uppercase shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-colors hover:border-[#f2d572] hover:bg-[#1c2333]"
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

      {/* Stage: Side-by-side on desktop, stacked vertically on mobile */}
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* ================================================================= */}
        {/* STEP 1: HARRY POTTER (Left Side)                                  */}
        {/* ================================================================= */}
        <div className="relative flex flex-col items-center">
          {/* Portrait Stage Container */}
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
            {/* Golden Sparkle Burst on Entry */}
            {harryEntered && !shouldReduceMotion && (
              <div
                key={`harry-burst-${runKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
              >
                {HARRY_SPARKS.map((sp) => (
                  <motion.span
                    key={sp.id}
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 0 }}
                    animate={{
                      x: sp.x,
                      y: sp.y,
                      scale: [0.3, 1.35, 0.2],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 0.95,
                      delay: sp.delay,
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

            {/* Soft Warm Gold Aura Behind Harry */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: harryEntered ? 0.9 : 0,
                scale: harryEntered ? 1 : 0.65,
              }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-2 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(242, 213, 114, 0.32) 0%, rgba(116, 0, 1, 0.24) 48%, transparent 74%)',
              }}
            />

            {/* Harry Entrance: Slide & Bounce in from Left + Subtle Floating Idle */}
            <motion.div
              key={`harry-figure-${runKey}`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -72, scale: 0.88 }
              }
              animate={
                harryEntered
                  ? { opacity: 1, x: 0, scale: 1 }
                  : { opacity: 0, x: -72, scale: 0.88 }
              }
              transition={{
                type: 'spring',
                stiffness: 170,
                damping: 14,
                mass: 0.9,
              }}
              className="relative z-10"
            >
              <motion.div
                animate={
                  harryEntered && !shouldReduceMotion
                    ? { y: [0, -7, 0] }
                    : undefined
                }
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                {/* Soft-blended Harry Portrait Frame */}
                <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-[#d4af37]/75 bg-[#0b0e14] shadow-[0_0_32px_rgba(212,175,55,0.32),0_18px_36px_rgba(0,0,0,0.75)] sm:h-52 sm:w-52">
                  <img
                    src="./images/harry.png"
                    alt="Harry Potter"
                    className="h-full w-full object-cover object-top"
                    draggable={false}
                  />
                  {/* Soft dark edge vignette so image blends organically into midnight background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, transparent 58%, rgba(11, 14, 20, 0.58) 100%)',
                    }}
                  />
                </div>

                {/* Bright Golden Spark Glowing at Harry's Wand Tip */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={
                    harrySparkVisible
                      ? {
                          opacity: [0.85, 1, 0.85],
                          scale: [0.92, 1.18, 0.92],
                        }
                      : { opacity: 0, scale: 0.2 }
                  }
                  transition={{
                    duration: 1.9,
                    repeat: harrySparkVisible && !shouldReduceMotion ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute right-1 bottom-4 flex h-12 w-12 items-center justify-center"
                >
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255, 250, 214, 0.95) 0%, rgba(242, 213, 114, 0.55) 36%, transparent 72%)',
                    }}
                  />
                  <Sparkles className="relative z-10 h-5 w-5 text-[#fff9db]" />
                </motion.div>

                {/* Name Pill */}
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#740001]/80 px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase shadow-md">
                    <Wand2 className="h-3 w-3 text-[#f2d572]" />
                    {SPECIAL_WISHES_CONTENT.harry.name}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Antique-Parchment Speech Bubble (Typewriter Effect) */}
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
            className="parchment-surface relative mt-3 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/80 px-5 py-4 text-left sm:px-6 sm:py-5"
          >
            {/* Top pointer arrow linking bubble up to Harry */}
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/80 bg-[#f4e8c1]"
            />

            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#740001] uppercase">
              {SPECIAL_WISHES_CONTENT.harry.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed font-medium text-[#2b1d12] sm:text-[1.16rem]">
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
        {/* STEP 2: SEVERUS SNAPE (Right Side, 1.5s after Harry)              */}
        {/* ================================================================= */}
        <div className="relative flex flex-col items-center">
          {/* Portrait Stage Container */}
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
            {/* Swirling Dark Emerald-Green Mist drifting in on the right */}
            <motion.div
              key={`snape-mist-a-${runKey}`}
              aria-hidden="true"
              initial={{ opacity: 0, x: 48, scale: 0.7 }}
              animate={
                snapeEntered
                  ? shouldReduceMotion
                    ? { opacity: 0.7, x: 0, scale: 1 }
                    : {
                        opacity: [0, 0.85, 0.65, 0.82],
                        x: [48, -8, 10, -4],
                        scale: [0.7, 1.12, 1.0, 1.08],
                      }
                  : { opacity: 0, x: 48, scale: 0.7 }
              }
              transition={{
                duration: 2.2,
                ease: 'easeOut',
              }}
              className="pointer-events-none absolute -inset-4 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at 52% 58%, rgba(45, 122, 74, 0.42) 0%, rgba(26, 71, 42, 0.34) 44%, transparent 74%)',
              }}
            />
            {snapeEntered && !shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                animate={{
                  x: [-10, 12, -10],
                  y: [6, -12, 6],
                  opacity: [0.28, 0.56, 0.28],
                }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-4 bottom-2 left-0 h-28 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(66, 168, 102, 0.26) 0%, rgba(26, 71, 42, 0.22) 50%, transparent 75%)',
                }}
              />
            )}

            {/* Snape Entrance: Slow Dramatic Glide & Fade-In + Gentle Idle */}
            <motion.div
              key={`snape-figure-${runKey}`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 58, scale: 0.94 }
              }
              animate={
                snapeEntered
                  ? { opacity: 1, x: 0, scale: 1 }
                  : { opacity: 0, x: 58, scale: 0.94 }
              }
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <motion.div
                animate={
                  snapeEntered && !shouldReduceMotion
                    ? { y: [0, -5, 0] }
                    : undefined
                }
                transition={{
                  duration: 5.2,
                  delay: 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                {/* Soft-blended Snape Portrait Frame */}
                <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-[#2d7a4a]/90 bg-[#0b0e14] shadow-[0_0_34px_rgba(26,71,42,0.65),0_18px_36px_rgba(0,0,0,0.8)] sm:h-52 sm:w-52">
                  <img
                    src="./images/snape.png"
                    alt="Severus Snape"
                    className="h-full w-full object-cover object-top"
                    draggable={false}
                  />
                  {/* Soft dark emerald edge vignette for seamless dark background blending */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, transparent 54%, rgba(10, 26, 17, 0.66) 100%)',
                    }}
                  />
                </div>

                {/* Name Pill */}
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#1a472a]/90 px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase shadow-md">
                    <Sparkles className="h-3 w-3 text-[#84d9a2]" />
                    {SPECIAL_WISHES_CONTENT.snape.name}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Dark-Emerald & Gold-Bordered Speech Bubble (Deadpan Typewriter) */}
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
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-3 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/75 bg-gradient-to-br from-[#12301e] via-[#0d1f16] to-[#0b0e14] px-5 py-4 text-left shadow-[0_18px_42px_rgba(0,0,0,0.65),0_0_26px_rgba(26,71,42,0.35)] sm:px-6 sm:py-5"
          >
            {/* Top pointer arrow linking bubble up to Snape */}
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/75 bg-[#12301e]"
            />

            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#84d9a2] uppercase">
              {SPECIAL_WISHES_CONTENT.snape.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed italic text-[#f4e8c1] sm:text-[1.16rem]">
              <TypewriterText
                text={SPECIAL_WISHES_CONTENT.snape.message}
                active={snapeBubbleOpen}
                speedMs={34}
                runKey={runKey}
                cursorColorClass="bg-[#d4af37]"
              />
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
