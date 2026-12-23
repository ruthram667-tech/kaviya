import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Trophy,
} from 'lucide-react';
import { FUN_QUIZ_CONTENT } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { MagneticButton } from './ScrollEffects';

interface FunQuizSectionProps {
  onPrevPage?: () => void;
  onNextPage?: () => void;
}

const JUDGE_BADGE_CLASS = {
  Harry: 'border-[#740001]/45 bg-[#740001]/14 text-[#740001]',
  Hermione: 'border-[#8f6b18]/45 bg-[#d4af37]/20 text-[#6e500a]',
  Snape: 'border-[#1a472a]/50 bg-[#1a472a]/16 text-[#1a472a]',
} as const;

export const FunQuizSection: React.FC<FunQuizSectionProps> = ({
  onPrevPage,
  onNextPage,
}) => {
  const questions = FUN_QUIZ_CONTENT.questions;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedByQ, setSelectedByQ] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQ = questions[currentIdx];
  const chosenOptIdx = selectedByQ[currentQ.id];
  const chosenOpt = chosenOptIdx !== undefined ? currentQ.options[chosenOptIdx] : undefined;

  const totalScore = questions.reduce((sum, q) => {
    const picked = selectedByQ[q.id];
    return sum + (picked !== undefined ? q.options[picked].points : 0);
  }, 0);
  const maxScore = questions.length * 2;

  const handleSelect = (optionIndex: number) => {
    setSelectedByQ((prev) => ({ ...prev, [currentQ.id]: optionIndex }));
    if (currentQ.judge === 'Snape') {
      magicalAudio.playSnapeNote();
    } else {
      magicalAudio.playCardFlip();
    }
  };

  const handleAdvance = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((idx) => idx + 1);
      magicalAudio.playCardFlip();
    } else {
      setShowSummary(true);
      magicalAudio.playAlohomora();
    }
  };

  const handleRestart = () => {
    setSelectedByQ({});
    setCurrentIdx(0);
    setShowSummary(false);
    magicalAudio.playCardFlip();
  };

  return (
    <section
      id="fun-quiz"
      aria-labelledby="fun-quiz-heading"
      className="relative z-10 mx-auto flex min-h-[82vh] max-w-4xl flex-col justify-center px-4 pt-22 pb-16 sm:px-6"
    >
      {/* Header */}
      <div className="mx-auto mb-7 max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/90 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
          <HelpCircle className="h-3.5 w-3.5 text-[#f2d572]" />
          {FUN_QUIZ_CONTENT.eyebrow}
        </span>

        <h2
          id="fun-quiz-heading"
          className="font-display mt-3 bg-gradient-to-b from-[#fff5d6] via-[#f2d572] to-[#d4af37] bg-clip-text text-3xl font-bold text-transparent sm:text-5xl"
        >
          {FUN_QUIZ_CONTENT.title}
        </h2>

        <p className="font-body mt-2.5 text-base text-[#f4e8c1]/82 sm:text-lg">
          {FUN_QUIZ_CONTENT.subtitle}
        </p>
      </div>

      {/* Main Quiz Parchment Card (lightweight GPU transitions, zero blur lag) */}
      <div className="parchment-surface relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-[#d4af37]/80 px-5 py-7 sm:px-9 sm:py-9">
        <AnimatePresence mode="wait">
          {!showSummary ? (
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Top Meta + Progress */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#573d27]/20 pb-3">
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#573d27] uppercase">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-[11px] font-bold tracking-[0.14em] uppercase ${JUDGE_BADGE_CLASS[currentQ.judge]}`}
                >
                  <Sparkles className="h-3 w-3" />
                  Judge: {currentQ.judge}
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#573d27]/18">
                <motion.div
                  animate={{ scaleX: (currentIdx + 1) / questions.length }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-[#740001] via-[#b5891d] to-[#d4af37]"
                />
              </div>

              {/* Question Text */}
              <h3 className="font-display mt-5 text-xl leading-snug font-bold text-[#2b1d12] sm:text-2xl">
                {currentQ.question}
              </h3>

              {/* Answer Options */}
              <div className="mt-5 space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = chosenOptIdx === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-body text-base font-medium transition-colors sm:text-lg ${
                        isPicked
                          ? 'border-[#740001] bg-[#740001]/12 text-[#2b1d12]'
                          : 'border-[#8f6b18]/35 bg-[#fffaf0]/65 text-[#2b1d12]/90 hover:border-[#740001]/55 hover:bg-[#fffaf0]'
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

              {/* Instant Friendly-Joke Reaction */}
              <AnimatePresence mode="wait">
                {chosenOpt && (
                  <motion.div
                    key={`${currentQ.id}-${chosenOptIdx}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className="mt-5 rounded-2xl border border-[#1a472a]/35 bg-[#1a472a]/10 px-4 py-3.5"
                  >
                    <p className="font-display text-[11px] font-bold tracking-[0.16em] text-[#1a472a] uppercase">
                      {currentQ.judge}&apos;s Verdict
                    </p>
                    <p className="font-body mt-1 text-base italic text-[#2b1d12] sm:text-lg">
                      {chosenOpt.reaction}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step Buttons Inside Card */}
              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  disabled={currentIdx === 0}
                  className="cursor-pointer rounded-full border border-[#573d27]/35 px-4 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#573d27] uppercase transition-colors hover:border-[#740001] hover:text-[#740001] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Prev
                </button>

                <MagneticButton
                  onClick={handleAdvance}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-[#740001] px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase shadow-md transition-opacity hover:bg-[#8f0c0e] ${
                    chosenOpt ? 'opacity-100' : 'opacity-65'
                  }`}
                >
                  <span>
                    {currentIdx < questions.length - 1 ? 'Next Question' : 'See My Result'}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#f2d572]" />
                </MagneticButton>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="quiz-summary"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
              className="flex flex-col items-center py-4 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#740001] shadow-lg">
                <Trophy className="h-8 w-8 text-[#f2d572]" />
              </div>

              <span className="mt-4 rounded-full border border-[#740001]/35 bg-[#740001]/10 px-4 py-1 font-display text-xs font-bold tracking-[0.18em] text-[#740001] uppercase">
                Score: {totalScore} / {maxScore} Smile Points
              </span>

              <h3 className="font-display mt-3 text-2xl font-bold text-[#2b1d12] sm:text-3xl">
                {FUN_QUIZ_CONTENT.resultBadgeTitle}
              </h3>

              <p className="font-body mt-3 max-w-md text-lg leading-relaxed text-[#2b1d12]/90">
                {FUN_QUIZ_CONTENT.resultNote}
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#573d27]/45 px-5 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#573d27] uppercase transition-colors hover:border-[#740001] hover:text-[#740001]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Play Quiz Again</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Multi-page navigation buttons */}
      {(onPrevPage || onNextPage) && (
        <div className="mx-auto mt-8 flex w-full max-w-2xl flex-wrap items-center justify-between gap-4">
          {onPrevPage ? (
            <MagneticButton
              onClick={onPrevPage}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/90 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572]"
            >
              <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
              <span>Back to Special Wishes</span>
            </MagneticButton>
          ) : (
            <div />
          )}

          {onNextPage && (
            <MagneticButton
              onClick={onNextPage}
              className="animate-gold-glow inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#740001] to-[#8f0c0e] px-6 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase shadow-lg transition-colors hover:border-[#f2d572]"
            >
              <span>Next: Light the Cake</span>
              <ChevronRight className="h-4 w-4 text-[#f2d572]" />
            </MagneticButton>
          )}
        </div>
      )}
    </section>
  );
};
