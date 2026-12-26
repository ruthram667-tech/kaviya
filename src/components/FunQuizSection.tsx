import React, { useRef, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { FUN_QUIZ_CONTENT, HER_NAME } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { MagneticButton } from './ScrollEffects';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import { useIsTouch } from '../hooks/useIsTouch';

const SortingHatCeremony = lazy(() => import('./hp-fx/SortingHatCeremony'));

interface FunQuizSectionProps {
  /** Called right after the 3-question vibe check analysis completes, passing her chosen tags */
  onComplete: (tags: string[]) => void;
}

export const FunQuizSection: React.FC<FunQuizSectionProps> = ({ onComplete }) => {
  const questions = FUN_QUIZ_CONTENT.questions;
  const shouldReduceMotion = useReducedMotion();
  const isTouch = useIsTouch();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedByQ, setSelectedByQ] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<'questions' | 'analyzing' | 'result'>('questions');
  const [nodKey, setNodKey] = useState(0);
  const [sparkKey, setSparkKey] = useState(0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 14 });
  const sy = useSpring(my, { stiffness: 120, damping: 14 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const spotBg = useTransform([sx, sy], ([px, py]) => {
    const xPct = (Number(px) + 0.5) * 100;
    const yPct = (Number(py) + 0.5) * 100;
    return `radial-gradient(circle at ${xPct.toFixed(1)}% ${yPct.toFixed(1)}%, rgba(242, 213, 114, 0.24) 0%, transparent 56%)`;
  });

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTouch || shouldReduceMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const currentQ = questions[currentIdx];
  const chosenIdx = selectedByQ[currentQ.id];
  const chosenOpt = chosenIdx !== undefined ? currentQ.options[chosenIdx] : undefined;

  const pickedTags = questions
    .map((q) => {
      const idx = selectedByQ[q.id];
      return idx !== undefined ? q.options[idx].shortTag : null;
    })
    .filter((t): t is string => Boolean(t));

  const getCustomVerdict = (): string => {
    const q1 = selectedByQ['q1'] ?? 0;
    const q2 = selectedByQ['q2'] ?? 0;
    const q3 = selectedByQ['q3'] ?? 0;

    if (q2 === 2) {
      return `Verdict for ${HER_NAME}: Suspiciously mysterious, 100% funny, and officially cleared for unlimited birthday cake. No further questions, Your Honor!`;
    }
    if (q1 === 0 && q2 === 0) {
      return `Verdict for ${HER_NAME}: Rare level of calm & happy detected! Let's upgrade today with extra laughs, loud smiles, and zero stress.`;
    }
    if (q3 === 0 || q1 === 1) {
      return `Verdict for ${HER_NAME}: Snack-driven, cake-first legend. Basically operating at peak human efficiency today!`;
    }
    return `Verdict for ${HER_NAME}: Pretending-level expert with elite birthday vibes. Good news — tonight is strictly for smiling for real!`;
  };

  const handleSelect = (optIdx: number) => {
    setSelectedByQ((prev) => ({ ...prev, [currentQ.id]: optIdx }));
    setNodKey((k) => k + 1);
    setSparkKey((k) => k + 1);
    magicalAudio.playCardFlip();
  };

  const handleNext = () => {
    if (chosenIdx === undefined) return;
    setNodKey((k) => k + 1);
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      magicalAudio.playCardFlip();
    } else {
      setPhase('analyzing');
      magicalAudio.playSnapeNote();
      window.setTimeout(() => {
        setPhase('result');
        magicalAudio.playAlohomora();
      }, 1500);
    }
  };

  const handleRestart = () => {
    setSelectedByQ({});
    setCurrentIdx(0);
    setPhase('questions');
    setNodKey((k) => k + 1);
    magicalAudio.playCardFlip();
  };

  return (
    <section
      id="fun-quiz"
      aria-labelledby="fun-quiz-heading"
      className="min-h-screen-safe compact-vh-pad relative z-10 flex w-full flex-col items-center justify-center px-4 pt-10 pb-20 sm:px-6"
      style={{
        paddingTop: 'max(2.5rem, calc(env(safe-area-inset-top, 0px) + 1rem))',
        paddingBottom: 'max(5rem, calc(env(safe-area-inset-bottom, 0px) + 4rem))',
      }}
    >
      {/* Compact Eyebrow */}
      <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/92 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
        <Sparkles className="h-3.5 w-3.5 text-[#f2d572]" />
        {phase === 'result' ? 'The Sorting Hat Has Spoken' : 'The Sorting Hat Asks • 3 Quick Qs'}
      </span>

      {/* Floating Real Sorting Hat hovering above the Question Speech Bubble */}
      <div className="relative mt-4 mb-1 flex h-36 w-52 items-center justify-center sm:h-44 sm:w-60">
        {/* Soft Warm Golden Glow Halo (pure radial gradient, zero CSS blur lag) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              phase === 'result'
                ? 'radial-gradient(ellipse at center, rgba(242, 213, 114, 0.36) 0%, rgba(212, 175, 55, 0.14) 45%, transparent 72%)'
                : 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.26) 0%, transparent 70%)',
          }}
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : phase === 'analyzing'
                ? { y: [0, -10, 0], rotate: [-7, 7, -6, 6, -4], scale: [1, 1.05, 1] }
                : { y: [0, -10, 0], rotate: [-2.2, 2.2, -2.2] }
          }
          transition={{
            duration: phase === 'analyzing' ? 0.9 : 3.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative z-10 flex items-center justify-center"
        >
            <picture className="contents">
              <source srcSet="./images/sorting-hat.webp" type="image/webp" />
              <motion.img
                key={nodKey}
                src="./images/sorting-hat.png"
                width="450"
                height="413"
                alt="Floating Hogwarts Sorting Hat asking birthday quiz questions"
                initial={
                  nodKey > 0 && !shouldReduceMotion
                    ? { scale: 1.09, rotate: -5 }
                    : { scale: 1, rotate: 0 }
                }
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="h-28 w-auto select-none object-contain sm:h-40"
                decoding="async"
                draggable={false}
              />
            </picture>
        </motion.div>
      </div>

      {/* Main Speech-Bubble Parchment Card Directly Beneath the Floating Hat (3D tilt + spotlight) */}
      <div className="perspective-1200 relative mx-auto w-full max-w-xl">
        <motion.div
          ref={cardRef}
          onPointerMove={handleCardPointerMove}
          onPointerLeave={handleCardPointerLeave}
          style={
            shouldReduceMotion || isTouch
              ? undefined
              : { rotateX, rotateY, transformStyle: 'preserve-3d' }
          }
          className="parchment-surface relative w-full rounded-3xl border-2 border-[#d4af37]/85 px-4 py-5 sm:px-8 sm:py-8"
        >
          {/* Cursor-following subtle gold spotlight (desktop fine pointer) */}
          {!shouldReduceMotion && !isTouch && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotBg }}
              className="pointer-events-none absolute inset-0 rounded-3xl"
            />
          )}

          {/* Answer Pick Sparkle Burst */}
          {sparkKey > 0 && (
            <SparkleConfettiBurst key={sparkKey} active count={12} spread={135} originY="52%" />
          )}

          {/* Upward Speech Bubble Pointer Connecting Card to Floating Sorting Hat */}
          <div
            aria-hidden="true"
            className="absolute -top-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/85 bg-[#f4e8c1]"
          />

          <h1 id="fun-quiz-heading" className="sr-only">
            {FUN_QUIZ_CONTENT.title}
          </h1>

          {/* Burning Progress Candle (melts down as questions advance 1 -> 3) */}
          {phase === 'questions' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 hidden flex-col items-center sm:flex"
            >
              <svg width="10" height="14" viewBox="0 0 18 26" className="animate-flame -mb-0.5">
                <path
                  d="M9 1C9 1 16 10 16 16C16 20.5 12.9 24 9 24C5.1 24 2 20.5 2 16C2 10 9 1 9 1Z"
                  fill="#ff9e1b"
                />
                <path
                  d="M9 7C9 7 13 13 13 17C13 19.8 11.2 22 9 22C6.8 22 5 19.8 5 17C5 13 9 7 9 7Z"
                  fill="#fff6cc"
                />
              </svg>
              <div className="flex h-10 w-2.5 items-end overflow-hidden rounded-t-xs rounded-b-xs bg-[#573d27]/15">
                <motion.div
                  animate={{ scaleY: 1 - currentIdx * 0.28 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'bottom' }}
                  className="h-full w-full bg-gradient-to-t from-[#d4af37] to-[#fff5cf]"
                />
              </div>
            </div>
          )}

        <AnimatePresence mode="wait">
          {phase === 'questions' && (
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-[#573d27]/20 pb-3">
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#573d27] uppercase">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span className="rounded-full border border-[#740001]/35 bg-[#740001]/12 px-3 py-0.5 text-[11px] font-bold tracking-[0.14em] text-[#740001] uppercase">
                  {currentQ.vibeTag}
                </span>
              </div>

              {/* Thin progress rail */}
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#573d27]/18">
                <motion.div
                  animate={{ scaleX: (currentIdx + 1) / questions.length }}
                  transition={{ duration: 0.32 }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-[#740001] via-[#b5891d] to-[#d4af37]"
                />
              </div>

              <h2 className="font-display mt-5 text-xl leading-snug font-bold text-[#2b1d12] sm:text-2xl">
                &ldquo;{currentQ.question}&rdquo;
              </h2>

              <div className="mt-5 space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = chosenIdx === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left font-body text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#740001] active:scale-[0.99] sm:text-lg ${
                        isPicked
                          ? 'border-[#740001] bg-[#740001]/14 text-[#2b1d12]'
                          : 'border-[#8f6b18]/35 bg-[#fffaf0]/80 text-[#2b1d12]/95 md:hover:border-[#740001]/55 md:hover:bg-[#fffaf0]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {isPicked && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#740001]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant witty reaction from the Sorting Hat */}
              <AnimatePresence mode="wait">
                {chosenOpt && (
                  <motion.div
                    key={`${currentQ.id}-${chosenIdx}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 rounded-2xl border border-[#1a472a]/35 bg-[#1a472a]/10 px-4 py-3"
                  >
                    <p className="font-display text-[10px] font-bold tracking-[0.16em] text-[#1a472a] uppercase">
                      Sorting Hat chuckles
                    </p>
                    <p className="font-body mt-0.5 text-base italic text-[#1a472a]">
                      &ldquo;{chosenOpt.reaction}&rdquo;
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  disabled={currentIdx === 0}
                  className="min-h-[44px] min-w-[72px] cursor-pointer rounded-full border border-[#573d27]/45 px-4 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#573d27] uppercase focus-visible:outline-2 focus-visible:outline-[#740001] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Back
                </button>

                <MagneticButton
                  onClick={handleNext}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-[#740001] px-6 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase shadow-md transition-opacity ${
                    chosenOpt ? 'opacity-100 hover:bg-[#8f0c0e]' : 'cursor-not-allowed opacity-45'
                  }`}
                >
                  <span>
                    {currentIdx < questions.length - 1 ? 'Next Question' : 'Hear Hat Verdict'}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#f2d572]" />
                </MagneticButton>
              </div>
            </motion.div>
          )}

          {phase === 'analyzing' && (
            <motion.div
              key="quiz-analyzing"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center py-9 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
                className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#d4af37]/30 border-t-[#740001]"
              />
              <h2 className="font-display mt-4 text-xl font-bold text-[#2b1d12] sm:text-2xl">
                Hmm... Reading {HER_NAME}&apos;s Mind...
              </h2>
              <p className="font-body mt-2 text-base italic text-[#573d27]">
                Checking honesty levels, snack reserves &amp; Chapter 19 readiness...
              </p>
            </motion.div>
          )}

          {phase === 'result' && (
            <motion.div
              key="quiz-result"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.38 }}
              className="flex flex-col items-center py-3 text-center"
            >
              <span className="font-display text-xs font-bold tracking-[0.2em] text-[#740001] uppercase">
                {FUN_QUIZ_CONTENT.resultBadgeTitle}
              </span>

              <Suspense fallback={null}>
                <SortingHatCeremony active={phase === 'result'} />
              </Suspense>

              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {pickedTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#8f6b18]/40 bg-[#d4af37]/20 px-3 py-1 text-xs font-semibold text-[#573d27]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="font-body mt-5 max-w-md text-lg leading-relaxed font-medium text-[#2b1d12] sm:text-xl">
                &ldquo;{getCustomVerdict()}&rdquo;
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <MagneticButton
                  onClick={() => {
                    magicalAudio.playAlohomora();
                    onComplete(pickedTags);
                  }}
                  className="animate-gold-glow inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-7 py-3 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase sm:text-sm"
                >
                  <span>{FUN_QUIZ_CONTENT.enterButtonLabel}</span>
                  <ChevronRight className="h-4 w-4 text-[#f2d572]" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#573d27]/45 px-4 py-2 font-display text-[11px] font-bold tracking-[0.14em] text-[#573d27] uppercase focus-visible:outline-2 focus-visible:outline-[#740001] md:hover:border-[#740001] md:hover:text-[#740001]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retake</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
