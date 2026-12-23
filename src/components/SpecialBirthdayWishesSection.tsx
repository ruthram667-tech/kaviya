import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  RotateCcw,
  Wand2,
  Trophy,
  Star,
  ChevronLeft,
  ChevronRight,
  Feather,
} from 'lucide-react';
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

const RONALDO_FRAMES: [string, string, string, string] = [
  './images/ronaldo-walk-1.png',
  './images/ronaldo-walk-2.png',
  './images/ronaldo-walk-3.png',
  './images/ronaldo-walk-4.png',
];

const AJITH_FRAMES: [string, string, string, string] = [
  './images/ajith-walk-1.png',
  './images/ajith-walk-2.png',
  './images/ajith-walk-3.png',
  './images/ajith-walk-4.png',
];

/**
 * Zero-re-render DOM typewriter: updates textContent via timer/ref
 * so mobile phones stay silky 60fps with zero React churn.
 */
const FastTypewriter: React.FC<{
  text: string;
  active: boolean;
  speedMs: number;
  runKey: number;
  cursorColorClass: string;
}> = ({ text, active, speedMs, runKey, cursorColorClass }) => {
  const shouldReduceMotion = useReducedMotion();
  const textRef = useRef<HTMLSpanElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = textRef.current;
    const cursor = cursorRef.current;
    if (!el) return;

    if (!active) {
      el.textContent = '';
      if (cursor) cursor.style.display = 'none';
      return;
    }

    if (shouldReduceMotion) {
      el.textContent = text;
      if (cursor) cursor.style.display = 'none';
      return;
    }

    el.textContent = '';
    if (cursor) cursor.style.display = 'inline-block';

    let current = 0;
    let timerId = 0;
    const step = 2; // 2 chars per tick halves DOM writes while feeling snappy & smooth

    const tick = () => {
      current = Math.min(text.length, current + step);
      el.textContent = text.slice(0, current);
      if (current < text.length) {
        const ch = text[current - 1];
        const delay = ch === '.' || ch === '!' || ch === '?' ? speedMs * 3 : speedMs;
        timerId = window.setTimeout(tick, delay);
      } else if (cursor) {
        cursor.style.display = 'none';
      }
    };

    timerId = window.setTimeout(tick, 120);
    return () => window.clearTimeout(timerId);
  }, [active, text, speedMs, runKey, shouldReduceMotion]);

  return (
    <span className="relative grid">
      <span
        aria-hidden="true"
        className="pointer-events-none col-start-1 row-start-1 opacity-0 select-none"
      >
        {text}
      </span>
      <span className="col-start-1 row-start-1">
        <span ref={textRef} />
        <span
          ref={cursorRef}
          aria-hidden="true"
          style={{ display: 'none' }}
          className={`ml-0.5 inline-block h-[0.95em] w-[2px] animate-pulse align-middle ${cursorColorClass}`}
        />
      </span>
    </span>
  );
};

interface GuestStageState {
  active: boolean;
  walking: boolean;
  stopped: boolean;
  bubble: boolean;
}

const IDLE_STATE: GuestStageState = {
  active: false,
  walking: false,
  stopped: false,
  bubble: false,
};

const SHOWN_STATE: GuestStageState = {
  active: true,
  walking: false,
  stopped: true,
  bubble: true,
};

export const SpecialBirthdayWishesSection: React.FC<SpecialBirthdayWishesSectionProps> = ({
  onPrevPage,
  onNextPage,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.12 });
  const shouldReduceMotion = useReducedMotion();

  const [runKey, setRunKey] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const [harry, setHarry] = useState<GuestStageState>(IDLE_STATE);
  const [snape, setSnape] = useState<GuestStageState>(IDLE_STATE);
  const [ronaldo, setRonaldo] = useState<GuestStageState>(IDLE_STATE);
  const [tamilShown, setTamilShown] = useState(false);
  const [ajith, setAjith] = useState<GuestStageState>(IDLE_STATE);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const startSequence = (playSounds: boolean) => {
    clearTimers();
    setHasStarted(true);
    setRunKey((k) => k + 1);

    if (shouldReduceMotion) {
      setHarry(SHOWN_STATE);
      setSnape(SHOWN_STATE);
      setRonaldo(SHOWN_STATE);
      setTamilShown(true);
      setAjith(SHOWN_STATE);
      return;
    }

    setHarry(IDLE_STATE);
    setSnape(IDLE_STATE);
    setRonaldo(IDLE_STATE);
    setTamilShown(false);
    setAjith(IDLE_STATE);

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
    };

    // 1. Harry Potter walks in from left
    schedule(() => {
      setHarry({ active: true, walking: true, stopped: false, bubble: false });
      if (playSounds) magicalAudio.playCardFlip();
    }, 80);
    schedule(() => {
      setHarry(SHOWN_STATE);
      if (playSounds) magicalAudio.playAlohomora();
    }, 1520);

    // 2. Severus Snape walks in from right
    schedule(() => {
      setSnape({ active: true, walking: true, stopped: false, bubble: false });
    }, 1680);
    schedule(() => {
      setSnape(SHOWN_STATE);
      if (playSounds) magicalAudio.playSnapeNote();
    }, 3250);

    // 3. Cristiano Ronaldo walks in from left
    schedule(() => {
      setRonaldo({ active: true, walking: true, stopped: false, bubble: false });
    }, 3450);
    schedule(() => {
      setRonaldo(SHOWN_STATE);
      if (playSounds) magicalAudio.playCardFlip();
    }, 4980);

    // 4. Tamil Birthday Note reveals warmly between Ronaldo & Ajith
    schedule(() => {
      setTamilShown(true);
    }, 5280);

    // 5. Ajith Kumar walks in from right
    schedule(() => {
      setAjith({ active: true, walking: true, stopped: false, bubble: false });
    }, 5600);
    schedule(() => {
      setAjith(SHOWN_STATE);
      if (playSounds) magicalAudio.playAlohomora();
    }, 7150);
  };

  useEffect(() => {
    if (inView && !hasStarted) {
      startSequence(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hasStarted]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="special-wishes"
      aria-labelledby="special-wishes-heading"
      className="relative z-10 mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-center overflow-x-clip px-4 pt-22 pb-16 sm:px-6"
    >
      {/* Keep the crisp atmospheric graphic gradient (zero heavy CSS blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-1/2 -z-10 h-[560px] -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse at 24% 48%, rgba(212, 175, 55, 0.14) 0%, transparent 48%), radial-gradient(ellipse at 76% 52%, rgba(26, 71, 42, 0.28) 0%, transparent 50%)',
        }}
      />

      {/* Section Header */}
      <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center text-center sm:mb-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/92 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#f2d572]" />
          {SPECIAL_WISHES_CONTENT.eyebrow}
        </span>

        <h2
          id="special-wishes-heading"
          className="font-display mt-4 bg-gradient-to-b from-[#fff5d6] via-[#f2d572] to-[#d4af37] bg-clip-text text-3xl font-bold tracking-wide text-transparent sm:text-5xl"
        >
          {SPECIAL_WISHES_CONTENT.heading}
        </h2>

        <p className="font-body mt-2.5 text-base text-[#f4e8c1]/80 sm:text-lg">
          Harry, Snape, Ronaldo &amp; Ajith Kumar — walking in live to wish Kaviya!
        </p>

        <div
          aria-hidden="true"
          className="mt-4 flex w-56 items-center justify-center gap-2 sm:w-72"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/75 to-[#f2d572]" />
          <span className="h-2 w-2 rotate-45 bg-[#f2d572]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/75 to-[#f2d572]" />
        </div>

        <MagneticButton
          onClick={() => startSequence(true)}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/65 bg-[#131823]/92 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f2d572] uppercase transition-colors hover:border-[#f2d572] hover:bg-[#1c2333]"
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

      {/* ================================================================= */}
      {/* PAIR 1: HARRY POTTER (LEFT) & SEVERUS SNAPE (RIGHT)               */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* 1. HARRY POTTER */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-60 w-60 items-end justify-center sm:h-68 sm:w-68">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 h-8 w-44 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.34) 0%, transparent 72%)',
              }}
            />
            <motion.div
              key={`harry-walk-${runKey}`}
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -135 }}
              animate={harry.active ? { opacity: 1, x: 0 } : { opacity: 0, x: -135 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <WalkingCharacterSprite
                frames={HARRY_FRAMES}
                isWalking={harry.walking}
                alt="Harry Potter walking in and raising his wand"
                className="h-52 w-52 sm:h-60 sm:w-60"
              />
              {harry.stopped && (
                <div
                  aria-hidden="true"
                  style={{ left: '26.5%', top: '23%' }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="relative flex h-10 w-10 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255, 250, 214, 0.92) 0%, rgba(242, 213, 114, 0.5) 42%, transparent 74%)',
                      }}
                    />
                    <Sparkles className="relative z-10 h-4 w-4 text-[#fff9db]" />
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#740001]/85 px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase">
            <Wand2 className="h-3 w-3 text-[#f2d572]" />
            {SPECIAL_WISHES_CONTENT.harry.name}
          </span>

          <motion.div
            key={`harry-bubble-${runKey}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={harry.bubble ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            className="parchment-surface relative mt-4 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/80 px-5 py-4 text-left sm:px-6 sm:py-5"
          >
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/80 bg-[#f4e8c1]"
            />
            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#740001] uppercase">
              {SPECIAL_WISHES_CONTENT.harry.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed font-medium text-[#2b1d12]">
              <FastTypewriter
                text={SPECIAL_WISHES_CONTENT.harry.message}
                active={harry.bubble}
                speedMs={28}
                runKey={runKey}
                cursorColorClass="bg-[#740001]"
              />
            </p>
          </motion.div>
        </div>

        {/* 2. SEVERUS SNAPE */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-60 w-60 items-end justify-center sm:h-68 sm:w-68">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 h-9 w-48 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(45, 122, 74, 0.45) 0%, transparent 72%)',
              }}
            />
            <motion.div
              key={`snape-walk-${runKey}`}
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 135 }}
              animate={snape.active ? { opacity: 1, x: 0 } : { opacity: 0, x: 135 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <WalkingCharacterSprite
                frames={SNAPE_FRAMES}
                isWalking={snape.walking}
                alt="Severus Snape walking in and crossing his arms"
                className="h-52 w-52 sm:h-60 sm:w-60"
              />
            </motion.div>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#1a472a]/90 px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase">
            <Sparkles className="h-3 w-3 text-[#84d9a2]" />
            {SPECIAL_WISHES_CONTENT.snape.name}
          </span>

          <motion.div
            key={`snape-bubble-${runKey}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={snape.bubble ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.38 }}
            className="relative mt-4 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/75 bg-gradient-to-br from-[#12301e] via-[#0d1f16] to-[#0b0e14] px-5 py-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.55)] sm:px-6 sm:py-5"
          >
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/75 bg-[#12301e]"
            />
            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#84d9a2] uppercase">
              {SPECIAL_WISHES_CONTENT.snape.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed italic text-[#f4e8c1]">
              <FastTypewriter
                text={SPECIAL_WISHES_CONTENT.snape.message}
                active={snape.bubble}
                speedMs={32}
                runKey={runKey}
                cursorColorClass="bg-[#d4af37]"
              />
            </p>
          </motion.div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* PAIR 2: RONALDO (LEFT) & AJITH KUMAR (RIGHT) + TAMIL NOTE BETWEEN */}
      {/* ================================================================= */}
      <div className="mt-14 grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* 3. CRISTIANO RONALDO */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-60 w-60 items-end justify-center sm:h-68 sm:w-68">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 h-8 w-44 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(158, 27, 29, 0.42) 0%, rgba(212, 175, 55, 0.2) 48%, transparent 74%)',
              }}
            />
            <motion.div
              key={`ronaldo-walk-${runKey}`}
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -135 }}
              animate={ronaldo.active ? { opacity: 1, x: 0 } : { opacity: 0, x: -135 }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <WalkingCharacterSprite
                frames={RONALDO_FRAMES}
                isWalking={ronaldo.walking}
                alt="Cristiano Ronaldo walking in and celebrating"
                className="h-52 w-52 sm:h-60 sm:w-60"
              />
            </motion.div>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/55 bg-gradient-to-r from-[#740001] to-[#1a472a] px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase">
            <Trophy className="h-3 w-3 text-[#f2d572]" />
            {SPECIAL_WISHES_CONTENT.ronaldo.name}
          </span>

          <motion.div
            key={`ronaldo-bubble-${runKey}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={ronaldo.bubble ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            className="relative mt-4 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/75 bg-gradient-to-br from-[#3c070a] via-[#1c0c10] to-[#0b0e14] px-5 py-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.55)] sm:px-6 sm:py-5"
          >
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/75 bg-[#3c070a]"
            />
            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#f2d572] uppercase">
              {SPECIAL_WISHES_CONTENT.ronaldo.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed text-[#f4e8c1]">
              <FastTypewriter
                text={SPECIAL_WISHES_CONTENT.ronaldo.message}
                active={ronaldo.bubble}
                speedMs={26}
                runKey={runKey}
                cursorColorClass="bg-[#f2d572]"
              />
            </p>
          </motion.div>
        </div>

        {/* 5. AJITH KUMAR */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-60 w-60 items-end justify-center sm:h-68 sm:w-68">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 h-8 w-44 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(164, 184, 214, 0.32) 0%, rgba(212, 175, 55, 0.16) 46%, transparent 74%)',
              }}
            />
            <motion.div
              key={`ajith-walk-${runKey}`}
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 135 }}
              animate={ajith.active ? { opacity: 1, x: 0 } : { opacity: 0, x: 135 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <WalkingCharacterSprite
                frames={AJITH_FRAMES}
                isWalking={ajith.walking}
                alt="Ajith Kumar walking in and greeting warmly"
                className="h-52 w-52 sm:h-60 sm:w-60"
              />
            </motion.div>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#172033] px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase">
            <Star className="h-3 w-3 text-[#f2d572]" />
            {SPECIAL_WISHES_CONTENT.ajith.name}
          </span>

          <motion.div
            key={`ajith-bubble-${runKey}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={ajith.bubble ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            className="relative mt-4 w-full max-w-md rounded-2xl border-2 border-[#d4af37]/75 bg-gradient-to-br from-[#162033] via-[#101624] to-[#0b0e14] px-5 py-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.55)] sm:px-6 sm:py-5"
          >
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 border-[#d4af37]/75 bg-[#162033]"
            />
            <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#f2d572] uppercase">
              {SPECIAL_WISHES_CONTENT.ajith.label}
            </p>
            <p className="font-body mt-2 text-lg leading-relaxed text-[#f4e8c1]">
              <FastTypewriter
                text={SPECIAL_WISHES_CONTENT.ajith.message}
                active={ajith.bubble}
                speedMs={28}
                runKey={runKey}
                cursorColorClass="bg-[#f2d572]"
              />
            </p>
          </motion.div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 4. SPECIAL TAMIL BIRTHDAY NOTE                                    */}
      {/* ================================================================= */}
      <motion.div
        key={`tamil-note-${runKey}`}
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        animate={tamilShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="parchment-surface mx-auto mt-12 w-full max-w-3xl rounded-3xl border-2 border-[#d4af37]/85 px-6 py-7 text-center sm:px-10 sm:py-9"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#740001]/35 bg-[#740001]/10 px-4 py-1 text-xs font-bold tracking-[0.14em] text-[#740001] uppercase">
          <Feather className="h-3.5 w-3.5" />
          {SPECIAL_WISHES_CONTENT.tamilNote.badge}
        </span>

        <h3 className="mt-4 text-2xl font-bold leading-snug text-[#740001] sm:text-3xl">
          {SPECIAL_WISHES_CONTENT.tamilNote.headline}
        </h3>

        <div className="mt-3 space-y-2.5 text-base font-medium leading-relaxed text-[#2b1d12] sm:text-lg">
          {SPECIAL_WISHES_CONTENT.tamilNote.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <p className="font-body mt-4 border-t border-[#573d27]/20 pt-3 text-sm italic text-[#573d27] sm:text-base">
          {SPECIAL_WISHES_CONTENT.tamilNote.transliteration}
        </p>
      </motion.div>

      {/* Navigation: Back to Spellbook / Next to Friendly Quiz */}
      {(onPrevPage || onNextPage) && (
        <div className="mx-auto mt-10 flex w-full max-w-3xl flex-wrap items-center justify-between gap-4">
          {onPrevPage ? (
            <MagneticButton
              onClick={onPrevPage}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/92 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572]"
            >
              <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
              <span>Back to Spellbook</span>
            </MagneticButton>
          ) : (
            <div />
          )}

          {onNextPage && (
            <MagneticButton
              onClick={onNextPage}
              className="animate-gold-glow inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-7 py-3 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572] sm:text-sm"
            >
              <span>Next: Friendly Quiz</span>
              <ChevronRight className="h-4 w-4 text-[#f2d572]" />
            </MagneticButton>
          )}
        </div>
      )}
    </section>
  );
};
