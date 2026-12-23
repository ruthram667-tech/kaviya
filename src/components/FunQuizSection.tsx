import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  CheckCircle2,
  ChevronRight,
  SmilePlus,
  RotateCcw,
} from 'lucide-react';
import { FUN_QUIZ_CONTENT, HER_NAME } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { MagneticButton } from './ScrollEffects';

interface FunQuizSectionProps {
  /** Called right after the 3-question vibe check analysis completes, passing her chosen tags */
  onComplete: (tags: string[]) => void;
}

export const FunQuizSection: React.FC<FunQuizSectionProps> = ({ onComplete }) => {
  const questions = FUN_QUIZ_CONTENT.questions;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedByQ, setSelectedByQ] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<'questions' | 'analyzing' | 'result'>('questions');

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
    magicalAudio.playCardFlip();
  };

  const handleNext = () => {
    if (chosenIdx === undefined) return;
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      magicalAudio.playCardFlip();
    } else {
      setPhase('analyzing');
      magicalAudio.playCardFlip();
      window.setTimeout(() => {
        setPhase('result');
        magicalAudio.playAlohomora();
      }, 1350);
    }
  };

  const handleRestart = () => {
    setSelectedByQ({});
    setCurrentIdx(0);
    setPhase('questions');
    magicalAudio.playCardFlip();
  };

  return (
    <section
      id="fun-quiz"
      aria-labelledby="fun-quiz-heading"
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-4 pt-14 pb-14 sm:px-6"
    >
      {/* Header */}
      <div className="mx-auto mb-7 max-w-xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/92 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
          <SmilePlus className="h-3.5 w-3.5 text-[#f2d572]" />
          {FUN_QUIZ_CONTENT.eyebrow}
        </span>
        <h1
          id="fun-quiz-heading"
          className="font-display mt-3 bg-gradient-to-b from-[#fff5d6] via-[#f2d572] to-[#d4af37] bg-clip-text text-3xl font-bold text-transparent sm:text-5xl"
        >
          {FUN_QUIZ_CONTENT.title}
        </h1>
        <p className="font-body mt-2.5 text-base text-[#f4e8c1]/84 sm:text-lg">
          {FUN_QUIZ_CONTENT.subtitle}
        </p>
      </div>

      {/* Main Card */}
      <div className="parchment-surface relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border-2 border-[#d4af37]/85 px-5 py-7 sm:px-8 sm:py-9">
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
                {currentQ.question}
              </h2>

              <div className="mt-5 space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = chosenIdx === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-body text-base font-medium transition-colors sm:text-lg ${
                        isPicked
                          ? 'border-[#740001] bg-[#740001]/12 text-[#2b1d12]'
                          : 'border-[#8f6b18]/35 bg-[#fffaf0]/70 text-[#2b1d12]/90 hover:border-[#740001]/55 hover:bg-[#fffaf0]'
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

              {/* Instant witty reaction */}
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
                    <p className="font-body text-base italic text-[#1a472a]">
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
                  className="cursor-pointer rounded-full border border-[#573d27]/35 px-4 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#573d27] uppercase disabled:cursor-not-allowed disabled:opacity-40"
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
                    {currentIdx < questions.length - 1 ? 'Next Question' : 'Analyze My Vibe'}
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
              className="flex flex-col items-center py-10 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
                className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#d4af37]/30 border-t-[#740001]"
              />
              <h2 className="font-display mt-5 text-xl font-bold text-[#2b1d12] sm:text-2xl">
                Scanning {HER_NAME}&apos;s Vibes...
              </h2>
              <p className="font-body mt-2 text-base italic text-[#573d27]">
                Checking honesty levels, snack reserves &amp; cake readiness...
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
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#740001] shadow-md">
                <Sparkles className="h-7 w-7 text-[#f2d572]" />
              </div>

              <span className="mt-4 font-display text-xs font-bold tracking-[0.2em] text-[#740001] uppercase">
                {FUN_QUIZ_CONTENT.resultBadgeTitle}
              </span>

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
                {getCustomVerdict()}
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
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#573d27]/40 px-4 py-2 font-display text-[11px] font-bold tracking-[0.14em] text-[#573d27] uppercase hover:border-[#740001] hover:text-[#740001]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retake</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
