import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ScrollText } from 'lucide-react';
import { BIRTHDAY_DECREE } from '../data/storyContent';
import { CinematicSectionReveal, AnimatedLetterHeading } from './ScrollEffects';

export const BirthdayDecreeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasEntered = useInView(sectionRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const lines = useMemo(
    () => [
      BIRTHDAY_DECREE.salutation,
      ...BIRTHDAY_DECREE.lines,
      BIRTHDAY_DECREE.signOff,
      BIRTHDAY_DECREE.signature,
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
    if (!hasEntered || typingDone) return;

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
        timerId = window.setTimeout(step, lineIdx === 0 ? 32 : 16);
      } else {
        lineIdx += 1;
        charIdx = 0;
        if (lineIdx >= lines.length) {
          setTypingDone(true);
        } else {
          timerId = window.setTimeout(step, 200);
        }
      }
    };

    timerId = window.setTimeout(step, 220);
    return () => window.clearTimeout(timerId);
  }, [hasEntered, lines, shouldReduceMotion, typingDone]);

  const salutationCount = typedCounts[0] ?? 0;
  const lineCounts = lines
    .slice(1, 1 + BIRTHDAY_DECREE.lines.length)
    .map((_, idx) => typedCounts[1 + idx] ?? 0);
  const signOffIdx = 1 + BIRTHDAY_DECREE.lines.length;
  const signatureIdx = signOffIdx + 1;
  const signOffCount = typedCounts[signOffIdx] ?? 0;
  const signatureCount = typedCounts[signatureIdx] ?? 0;

  return (
    <section
      ref={sectionRef}
      id="decree"
      className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <CinematicSectionReveal>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/80 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
            <ScrollText className="h-3.5 w-3.5" />
            {BIRTHDAY_DECREE.eyebrow}
          </span>
          <AnimatedLetterHeading
            text={BIRTHDAY_DECREE.title}
            as="h2"
            className="font-display mt-4 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
        </div>

        <div className="parchment-surface relative overflow-hidden rounded-2xl border-2 border-[#d4af37]/80 px-6 py-10 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#740001]/20" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h3 className="font-serif-ornate relative grid text-3xl font-bold italic text-[#2b1d12] sm:text-4xl">
              <span
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 opacity-0 select-none"
              >
                {BIRTHDAY_DECREE.salutation}
              </span>
              <span className="col-start-1 row-start-1">
                {BIRTHDAY_DECREE.salutation.slice(0, salutationCount)}
                {!typingDone && activeLineIdx === 0 && (
                  <span className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-[#740001] align-middle" />
                )}
              </span>
            </h3>

            <div className="mt-5 space-y-4">
              {BIRTHDAY_DECREE.lines.map((line, index) => {
                const count = lineCounts[index] ?? 0;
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
                      {line}
                    </span>
                    <span className="col-start-1 row-start-1">
                      {line.slice(0, count)}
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
                  {BIRTHDAY_DECREE.signOff}
                </span>
                <span className="col-start-1 row-start-1">
                  {BIRTHDAY_DECREE.signOff.slice(0, signOffCount)}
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
                  {BIRTHDAY_DECREE.signature}
                </span>
                <span className="col-start-1 row-start-1">
                  {BIRTHDAY_DECREE.signature.slice(0, signatureCount)}
                  {!typingDone && activeLineIdx === signatureIdx && (
                    <span className="ml-0.5 inline-block h-[0.8em] w-[2px] animate-pulse bg-[#740001] align-middle" />
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>
      </CinematicSectionReveal>
    </section>
  );
};
