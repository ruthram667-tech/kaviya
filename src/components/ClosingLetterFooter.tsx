import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Wand2, Sparkles, Heart, RotateCcw } from 'lucide-react';
import { CLOSING_LETTER } from '../data/storyContent';
import { CharacterPortraitArt } from './MagicalIllustrations';
import { FloatingCandle } from './MagicalAtmosphere';
import { FireworksCanvas } from './FireworksCanvas';
import { CinematicSectionReveal, MagneticButton } from './ScrollEffects';

interface ClosingLetterFooterProps {
  onMischiefManaged: () => void;
}

export const ClosingLetterFooter: React.FC<ClosingLetterFooterProps> = ({
  onMischiefManaged,
}) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(footerRef, { amount: 0.25 });
  const hasTriggeredType = useInView(footerRef, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  // Flatten lines: [salutation, ...paragraphs, signOff, signature]
  const lines = useMemo(
    () => [
      CLOSING_LETTER.salutation,
      ...CLOSING_LETTER.paragraphs,
      CLOSING_LETTER.signOff,
      CLOSING_LETTER.signature,
    ],
    [],
  );

  const [typedCounts, setTypedCounts] = useState<number[]>(() =>
    lines.map(() => 0),
  );
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedCounts(lines.map((l) => l.length));
      setTypingDone(true);
      return;
    }
    if (!hasTriggeredType || typingDone) return;

    let lineIdx = 0;
    let charIdx = 0;
    let timerId = 0;

    const step = () => {
      const target = lines[lineIdx];
      if (!target) {
        setTypingDone(true);
        return;
      }

      if (charIdx <= target.length) {
        setActiveLineIdx(lineIdx);
        setTypedCounts((prev) => {
          const next = [...prev];
          next[lineIdx] = charIdx;
          return next;
        });
        charIdx += 1;
        timerId = window.setTimeout(step, lineIdx === 0 ? 34 : 24);
      } else {
        lineIdx += 1;
        charIdx = 0;
        if (lineIdx >= lines.length) {
          setTypingDone(true);
        } else {
          timerId = window.setTimeout(step, 260);
        }
      }
    };

    timerId = window.setTimeout(step, 240);
    return () => window.clearTimeout(timerId);
  }, [hasTriggeredType, lines, shouldReduceMotion, typingDone]);

  const salutationCount = typedCounts[0] ?? 0;
  const paragraphCounts = lines
    .slice(1, 1 + CLOSING_LETTER.paragraphs.length)
    .map((_, idx) => typedCounts[1 + idx] ?? 0);
  const signOffIdx = 1 + CLOSING_LETTER.paragraphs.length;
  const signatureIdx = signOffIdx + 1;
  const signOffCount = typedCounts[signOffIdx] ?? 0;
  const signatureCount = typedCounts[signatureIdx] ?? 0;

  return (
    <footer
      ref={footerRef}
      id="closing-letter"
      className="relative z-10 mx-auto max-w-4xl px-4 pt-16 pb-24 sm:px-6"
    >
      {/* Fireworks in the night sky behind the closing letter while in view */}
      <FireworksCanvas active={isInView} />

      <CinematicSectionReveal>
        <div className="parchment-surface relative overflow-hidden rounded-2xl border-2 border-[#d4af37]/80 px-6 py-10 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#740001]/20" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#740001] uppercase">
              <Heart className="h-3.5 w-3.5 fill-[#740001]/25 text-[#740001]" />
              <span>{CLOSING_LETTER.eyebrow}</span>
            </div>

            {/* Zero-layout-shift grid wrapper for line-by-line typing */}
            <h2 className="font-serif-ornate relative grid text-3xl font-bold italic text-[#2b1d12] sm:text-4xl">
              <span aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 opacity-0 select-none">
                {CLOSING_LETTER.salutation}
              </span>
              <span className="col-start-1 row-start-1">
                {CLOSING_LETTER.salutation.slice(0, salutationCount)}
                {!typingDone && activeLineIdx === 0 && (
                  <span className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-[#740001] align-middle" />
                )}
              </span>
            </h2>

            <div className="mt-5 space-y-4">
              {CLOSING_LETTER.paragraphs.map((paragraph, index) => {
                const count = paragraphCounts[index] ?? 0;
                const linePos = 1 + index;
                return (
                  <p
                    key={index}
                    className="font-body relative grid text-lg leading-relaxed text-[#2b1d12]/90 sm:text-xl"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none col-start-1 row-start-1 opacity-0 select-none"
                    >
                      {paragraph}
                    </span>
                    <span className="col-start-1 row-start-1">
                      {paragraph.slice(0, count)}
                      {!typingDone && activeLineIdx === linePos && (
                        <span className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-[#740001] align-middle" />
                      )}
                    </span>
                  </p>
                );
              })}
            </div>

            <div className="mt-8 border-t border-[#573d27]/20 pt-5">
              <p className="font-body relative grid text-base italic text-[#573d27] sm:text-lg">
                <span
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 opacity-0 select-none"
                >
                  {CLOSING_LETTER.signOff}
                </span>
                <span className="col-start-1 row-start-1">
                  {CLOSING_LETTER.signOff.slice(0, signOffCount)}
                  {!typingDone && activeLineIdx === signOffIdx && (
                    <span className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-[#740001] align-middle" />
                  )}
                </span>
              </p>

              <p className="font-hand relative mt-1 grid text-3xl font-bold text-[#740001]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 opacity-0 select-none"
                >
                  {CLOSING_LETTER.signature}
                </span>
                <span className="col-start-1 row-start-1">
                  {CLOSING_LETTER.signature.slice(0, signatureCount)}
                  {!typingDone && activeLineIdx === signatureIdx && (
                    <span className="ml-0.5 inline-block h-[0.8em] w-[2px] animate-pulse bg-[#740001] align-middle" />
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Glowing Magnetic "Mischief Managed" Button */}
        <div className="mt-14 flex flex-col items-center text-center">
          <p className="font-body mb-4 text-sm tracking-wider text-[#f4e8c1]/70 italic">
            Ready to tuck the parchment away into the night sky?
          </p>

          <MagneticButton
            onClick={onMischiefManaged}
            className="animate-gold-glow group inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#131823] via-[#1c2333] to-[#131823] px-9 py-4 font-display text-base font-bold tracking-[0.2em] text-[#f2d572] uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-colors hover:border-[#f2d572] hover:text-[#fff7dc] sm:text-lg"
          >
            <Wand2 className="h-5 w-5 text-[#d4af37] transition-transform duration-300 group-hover:-rotate-12" />
            <span>{CLOSING_LETTER.mischiefButtonText}</span>
            <Sparkles className="h-4 w-4 text-[#f2d572]" />
          </MagneticButton>
        </div>
      </CinematicSectionReveal>
    </footer>
  );
};

interface MischiefDismissedOverlayProps {
  visible: boolean;
  onReopen: () => void;
}

export const MischiefDismissedOverlay: React.FC<MischiefDismissedOverlayProps> = ({
  visible,
  onReopen,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mischief-dismissed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.15, ease: 'easeInOut' }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0b0e14]/55 px-4 py-10 backdrop-blur-[2px]"
        >
          <div className="mb-4 opacity-85">
            <FloatingCandle height={56} delay={0.2} duration={5.5} />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#2d7a4a]/80 bg-gradient-to-b from-[#0f2117]/95 via-[#0d1414]/95 to-[#0b0e14]/95 p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(26,71,42,0.35)]"
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4af37]/25" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#d4af37]/80 shadow-lg">
                <CharacterPortraitArt
                  characterId="snape"
                  portraitUrl="./images/snape.png"
                  name="Severus Snape"
                />
              </div>

              <span className="mt-4 text-[11px] font-bold tracking-[0.2em] text-[#84d9a2] uppercase">
                {CLOSING_LETTER.snapeFinalPopupTitle}
              </span>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#f4e8c1]">
                Mischief Managed.
              </h3>

              <p className="font-body mt-3 text-lg leading-relaxed italic text-[#f4e8c1]/90">
                {CLOSING_LETTER.snapeFinalQuote}
              </p>

              <MagneticButton
                onClick={onReopen}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#1a472a]/55 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572] hover:bg-[#1a472a]/85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#f2d572]" />
                <span>{CLOSING_LETTER.reopenButtonText}</span>
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
