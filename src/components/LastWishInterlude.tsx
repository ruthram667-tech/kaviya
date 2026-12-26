import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { magicalAudio } from '../utils/magicalAudio';

/** Editable lines displayed across the interlude scenes */
const INTERLUDE_LINES: readonly string[] = [
  'Every story has one last page…',
  '…and this one is written only for you.',
  'Close your eyes, Kaviya. Make a wish.',
];

/** Duration (ms) each line stays on screen (sum = 8400ms before the 800ms flash) */
const LINE_DURATIONS_MS: readonly number[] = [2800, 2800, 2800];

const FLASH_DURATION_MS = 800;
const SKIP_FADE_MS = 300;
const REDUCED_DURATION_MS = 1400;

interface LastWishInterludeProps {
  onDone: () => void;
}

/** Deterministic pseudo-random generator (0..1) so stars and candles never jump */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

interface StarItem {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  gold: boolean;
}

interface CandleItem {
  id: number;
  left: string;
  height: number;
  width: number;
  duration: number;
  delay: number;
  sway: number;
}

export const LastWishInterlude: React.FC<LastWishInterludeProps> = ({ onDone }) => {
  const shouldReduceMotion = useReducedMotion();
  const [lineIdx, setLineIdx] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isVerySmall, setIsVerySmall] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 420 : false,
  );

  const onDoneRef = useRef(onDone);
  const finishedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 419px)');
    const sync = () => setIsVerySmall(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleSkip = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAllTimers();
    setIsFlashing(false);
    setIsClosing(true);
    const id = window.setTimeout(() => onDoneRef.current(), SKIP_FADE_MS);
    timersRef.current = [id];
  };

  // Deterministic twinkling stars (36 stars)
  const stars = useMemo<StarItem[]>(() => {
    return Array.from({ length: 36 }, (_, i) => ({
      id: i,
      left: `${(seededRandom(i + 1) * 94 + 3).toFixed(2)}%`,
      top: `${(seededRandom(i + 41) * 88 + 4).toFixed(2)}%`,
      size: 1.5 + seededRandom(i + 83) * 2.2,
      duration: 2.6 + seededRandom(i + 131) * 3.2,
      delay: seededRandom(i + 179) * 2.4,
      gold: i % 3 === 0,
    }));
  }, []);

  // Deterministic floating candles (12 on standard screens, 7 on very small <420px screens)
  const candles = useMemo<CandleItem[]>(() => {
    const count = isVerySmall ? 7 : 12;
    return Array.from({ length: count }, (_, i) => {
      const r1 = seededRandom(i * 3 + 7);
      const r2 = seededRandom(i * 5 + 19);
      const r3 = seededRandom(i * 7 + 31);
      return {
        id: i,
        left: `${(r1 * 88 + 6).toFixed(2)}%`,
        width: Math.round(7 + r2 * 4),
        height: Math.round(28 + r3 * 30),
        duration: 6.2 + r2 * 3.6,
        delay: r1 * 2.1,
        sway: (r3 - 0.5) * 18,
      };
    });
  }, [isVerySmall]);

  // Sequence orchestrator
  useEffect(() => {
    clearAllTimers();
    finishedRef.current = false;

    if (shouldReduceMotion) {
      const doneTimer = window.setTimeout(() => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        setIsClosing(true);
        const outTimer = window.setTimeout(() => onDoneRef.current(), 260);
        timersRef.current.push(outTimer);
      }, REDUCED_DURATION_MS);
      timersRef.current.push(doneTimer);
      return () => clearAllTimers();
    }

    // Play soft card-flip chime for Line 1
    magicalAudio.playCardFlip();

    let elapsed = 0;
    for (let i = 1; i < INTERLUDE_LINES.length; i++) {
      elapsed += LINE_DURATIONS_MS[i - 1] ?? 2800;
      const t = window.setTimeout(() => {
        if (finishedRef.current) return;
        setLineIdx(i);
        magicalAudio.playCardFlip();
      }, elapsed);
      timersRef.current.push(t);
    }

    const totalLinesMs =
      elapsed + (LINE_DURATIONS_MS[INTERLUDE_LINES.length - 1] ?? 2800);

    const flashTimer = window.setTimeout(() => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setIsFlashing(true);
      magicalAudio.playAlohomora();

      const doneTimer = window.setTimeout(() => {
        setIsClosing(true);
        const unmountTimer = window.setTimeout(() => onDoneRef.current(), 240);
        timersRef.current.push(unmountTimer);
      }, FLASH_DURATION_MS - 140);
      timersRef.current.push(doneTimer);
    }, totalLinesMs);

    timersRef.current.push(flashTimer);

    return () => clearAllTimers();
  }, [shouldReduceMotion]);

  // Esc and Enter skip cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        const target = e.target as HTMLElement | null;
        if (e.key === 'Enter' && target?.closest('button, a')) return;
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const currentLine = INTERLUDE_LINES[lineIdx] ?? INTERLUDE_LINES[0];
  const words = currentLine.split(' ');
  const orbScale = isFlashing ? 2.85 : lineIdx === 0 ? 0.62 : lineIdx === 1 ? 0.92 : 1.28;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Preparing your final birthday wish"
      initial={{ opacity: 0 }}
      animate={{ opacity: isClosing ? 0 : 1 }}
      transition={{ duration: isClosing ? SKIP_FADE_MS / 1000 : 0.6, ease: 'easeInOut' }}
      className="min-h-screen-dyn fixed inset-0 z-[66] flex flex-col items-center justify-center overflow-hidden bg-[#03060f] px-5 text-center select-none"
      style={{
        paddingTop: 'max(2rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(4.5rem, calc(env(safe-area-inset-bottom, 0px) + 3rem))',
      }}
    >
      {/* Deep midnight backdrop with soft radial gold glow & vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(212, 175, 55, 0.14) 0%, rgba(11, 14, 20, 0.94) 52%, #03060f 100%)',
        }}
      />

      {/* Twinkling deterministic stars */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {stars.map((s) => (
            <motion.span
              key={s.id}
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
              }}
              animate={{ opacity: [0.18, 0.92, 0.18], scale: [0.8, 1.25, 0.8] }}
              transition={{
                duration: s.duration,
                delay: s.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute rounded-full ${s.gold ? 'bg-[#f2d572]' : 'bg-[#f4e8c1]'}`}
            />
          ))}
        </div>
      )}

      {/* Floating cream wax candles rising from bottom */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {candles.map((c) => (
            <motion.div
              key={c.id}
              style={{ left: c.left, bottom: '-80px' }}
              initial={{ y: 0, x: 0, opacity: 0 }}
              animate={{
                y: ['0vh', '-118vh'],
                x: [0, c.sway, -c.sway * 0.6, c.sway * 0.4],
                opacity: [0, 0.88, 0.88, 0],
              }}
              transition={{
                duration: c.duration,
                delay: c.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute flex flex-col items-center"
            >
              {/* Soft flame halo */}
              <span
                className="relative -mb-1 flex items-center justify-center"
                style={{ width: c.width * 3, height: c.width * 3 }}
              >
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 224, 128, 0.55) 0%, rgba(212, 165, 55, 0.18) 48%, transparent 74%)',
                  }}
                />
                <motion.span
                  animate={{ scaleY: [0.92, 1.18, 0.95], opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 0.9 + (c.id % 4) * 0.2, repeat: Infinity }}
                  style={{ width: Math.max(5, c.width * 0.72), height: Math.max(9, c.width * 1.25) }}
                  className="relative rounded-full bg-gradient-to-t from-[#fff8d6] via-[#ffcc4d] to-[#ff8c1a]"
                />
              </span>
              {/* Wick */}
              <span className="h-1.5 w-[1.5px] bg-[#2b1d12]" />
              {/* Cream wax body */}
              <span
                style={{
                  width: c.width,
                  height: c.height,
                  background:
                    'linear-gradient(90deg, #d7c7a2 0%, #fffdf5 46%, #c8b68d 100%)',
                }}
                className="rounded-t-xs rounded-b-sm shadow-sm"
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Golden Lumos orb behind text (grows with each scene) + rotating dashed sparkle ring */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{
            scale: orbScale,
            opacity: lineIdx === 2 ? 0.95 : lineIdx === 1 ? 0.68 : 0.42,
          }}
          transition={{ duration: isFlashing ? 0.72 : 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute top-1/2 left-1/2 flex h-[48vmin] w-[48vmin] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          {/* Pulsing radial Lumos orb */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7], scale: [0.96, 1.05, 0.96] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 243, 196, 0.44) 0%, rgba(242, 213, 114, 0.22) 34%, rgba(212, 175, 55, 0.08) 58%, transparent 74%)',
            }}
          />

          {/* Slowly rotating dashed sparkle ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            className={`absolute inset-[-10%] rounded-full border border-dashed transition-opacity duration-700 ${
              lineIdx === 2 || isFlashing
                ? 'border-[#f2d572]/60 opacity-100'
                : 'border-[#d4af37]/30 opacity-45'
            }`}
          />
        </motion.div>
      )}

      {/* Golden Snitch flying left-to-right across a curved path during Scene 2 */}
      {!shouldReduceMotion && lineIdx === 1 && (
        <motion.div
          key="interlude-snitch"
          aria-hidden="true"
          initial={{ x: '-58vw', y: '10vh', opacity: 0, rotate: -10 }}
          animate={{
            x: ['-58vw', '-12vw', '22vw', '58vw'],
            y: ['10vh', '-12vh', '-2vh', '-16vh'],
            opacity: [0, 1, 1, 0],
            rotate: [-10, 6, -4, -12],
          }}
          transition={{ duration: 2.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed top-1/2 left-1/2 z-20 flex items-center justify-center"
        >
          {/* Soft trailing glow */}
          <span
            className="absolute h-14 w-14 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 243, 196, 0.56) 0%, rgba(212, 175, 55, 0.2) 48%, transparent 74%)',
            }}
          />
          <motion.svg
            width="28"
            height="14"
            viewBox="0 0 28 14"
            animate={{ rotate: [-28, 26, -28] }}
            transition={{ duration: 0.1, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: 'right center' }}
            className="-mr-1.5"
          >
            <path
              d="M27 8 C20 1, 9 0, 1 5 C7 9, 17 12, 27 8 Z"
              fill="#eef6ff"
              fillOpacity="0.9"
              stroke="#c9d8ee"
              strokeWidth="0.6"
            />
          </motion.svg>
          <span
            className="relative z-10 h-4 w-4 rounded-full border border-[#fff6d6]"
            style={{
              background:
                'radial-gradient(circle at 32% 30%, #fff9db 0%, #f2d572 45%, #8a6a1f 100%)',
            }}
          />
          <motion.svg
            width="28"
            height="14"
            viewBox="0 0 28 14"
            animate={{ rotate: [28, -26, 28] }}
            transition={{ duration: 0.1, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: 'left center' }}
            className="-ml-1.5"
          >
            <path
              d="M1 8 C8 1, 19 0, 27 5 C21 9, 11 12, 1 8 Z"
              fill="#eef6ff"
              fillOpacity="0.9"
              stroke="#c9d8ee"
              strokeWidth="0.6"
            />
          </motion.svg>
        </motion.div>
      )}

      {/* Center Story Text (word-by-word rise, un-blur & fade) */}
      <div
        aria-live="polite"
        className="relative z-20 mx-auto flex min-h-[120px] max-w-3xl items-center justify-center px-2"
      >
        {shouldReduceMotion ? (
          <p className="font-serif-ornate text-2xl leading-snug font-semibold text-[#f4e8c1] sm:text-4xl md:text-5xl">
            {INTERLUDE_LINES[INTERLUDE_LINES.length - 1]}
          </p>
        ) : (
          <AnimatePresence mode="wait">
            <motion.p
              key={`line-${lineIdx}`}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, filter: 'blur(6px)', y: -10 }}
              transition={{ duration: 0.42, ease: 'easeInOut' }}
              className="font-serif-ornate flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-1 text-2xl leading-snug font-semibold tracking-wide text-[#fff3c4] sm:text-4xl md:text-5xl"
            >
              {words.map((word, wIdx) => (
                <motion.span
                  key={`${lineIdx}-${wIdx}`}
                  initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.56,
                    delay: wIdx * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>
          </AnimatePresence>
        )}
      </div>

      {/* Progress step dots (current dot is wider and gold) */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="relative z-20 mt-8 flex items-center justify-center gap-2.5"
        >
          {INTERLUDE_LINES.map((_, idx) => {
            const isCurrent = idx === lineIdx;
            return (
              <motion.span
                key={idx}
                animate={{
                  width: isCurrent ? 28 : 8,
                  opacity: isCurrent ? 1 : idx < lineIdx ? 0.72 : 0.35,
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`h-2 rounded-full ${
                  isCurrent ? 'bg-[#f2d572]' : 'bg-[#f4e8c1]/65'
                }`}
              />
            );
          })}
        </div>
      )}

      {/* Radial golden flash peaking right before opening the Final Wish */}
      <AnimatePresence>
        {isFlashing && !shouldReduceMotion && (
          <motion.div
            key="interlude-golden-flash"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.25 }}
            animate={{ opacity: [0, 0.98, 0.45], scale: [0.25, 2.5, 3.8] }}
            exit={{ opacity: 0 }}
            transition={{ duration: FLASH_DURATION_MS / 1000, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center"
          >
            <div
              className="h-[80vmax] w-[80vmax] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 248, 224, 0.98) 0%, rgba(242, 213, 114, 0.78) 28%, rgba(212, 175, 55, 0.22) 56%, transparent 74%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-right Skip button (>=44px tall, respects env(safe-area-inset-bottom)) */}
      <button
        type="button"
        onClick={handleSkip}
        aria-label="Skip final wish intro"
        style={{
          bottom: 'max(0.875rem, calc(env(safe-area-inset-bottom, 0px) + 0.75rem))',
          right: 'max(0.875rem, calc(env(safe-area-inset-right, 0px) + 0.75rem))',
        }}
        className="fixed z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#0b0e14]/90 px-4 py-2 font-display text-[11px] font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572] md:hover:text-[#f2d572]"
      >
        <span>Skip</span>
        <SkipForward className="h-3.5 w-3.5 text-[#f2d572]" aria-hidden="true" />
      </button>
    </motion.div>
  );
};
