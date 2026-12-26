import React, { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';

const FireworksCanvas = lazy(() =>
  import('../FireworksCanvas').then((m) => ({ default: m.FireworksCanvas })),
);

/** Editable target birthday constants (0-indexed month: 11 = December) */
const BIRTHDAY_MONTH = 11;
const BIRTHDAY_DAY = 27;
const COUNTDOWN_LABEL = 'Time until the magic begins';
const BIRTHDAY_BADGE_TEXT = "It's your day, Kaviya!";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthday: boolean;
}

function getPreviewBirthday(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('preview') === 'birthday';
}

function computeTimeLeft(): TimeLeft {
  if (getPreviewBirthday()) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true };
  }

  const nowMs = Date.now();
  const now = new Date(nowMs);
  if (now.getMonth() === BIRTHDAY_MONTH && now.getDate() === BIRTHDAY_DAY) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true };
  }

  let targetYear = now.getFullYear();
  let target = new Date(targetYear, BIRTHDAY_MONTH, BIRTHDAY_DAY, 0, 0, 0, 0);
  if (target.getTime() <= nowMs) {
    targetYear += 1;
    target = new Date(targetYear, BIRTHDAY_MONTH, BIRTHDAY_DAY, 0, 0, 0, 0);
  }

  const diffSec = Math.max(0, Math.floor((target.getTime() - nowMs) / 1000));
  return {
    days: Math.floor(diffSec / 86400),
    hours: Math.floor((diffSec % 86400) / 3600),
    minutes: Math.floor((diffSec % 3600) / 60),
    seconds: diffSec % 60,
    isBirthday: diffSec === 0,
  };
}

function pad2(n: number): string {
  return n.toString().padStart(2, '0');
}

/**
 * Time-Turner midnight countdown to 27 December in visitor's local time.
 * Supports ?preview=birthday, drift-free Date.now() ticks, soft tick chimes,
 * and a golden celebratory burst when reaching zero while open.
 */
export const TimeTurnerCountdown: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const [celebrating, setCelebrating] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (timeLeft.isBirthday) return;

    const timer = window.setInterval(() => {
      const next = computeTimeLeft();
      setTimeLeft((prev) => {
        if (!prev.isBirthday && next.isBirthday) {
          setCelebrating(true);
          magicalAudio.playAlohomora();
          window.setTimeout(() => setCelebrating(false), 5500);
        } else if (prev.seconds !== next.seconds && !shouldReduceMotion) {
          magicalAudio.playTick();
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timeLeft.isBirthday, shouldReduceMotion]);

  if (dismissed) return null;

  return (
    <div className="relative z-10 mx-auto mt-6 w-full max-w-md px-2">
      {/* Golden flash + fireworks when countdown hits zero live */}
      <AnimatePresence>
        {celebrating && !shouldReduceMotion && (
          <>
            <motion.div
              key="tt-flash"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.85, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              className="pointer-events-none fixed inset-0 z-50"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 243, 196, 0.92) 0%, rgba(212, 175, 55, 0.42) 45%, transparent 75%)',
              }}
            />
            <Suspense fallback={null}>
              <FireworksCanvas active />
            </Suspense>
          </>
        )}
      </AnimatePresence>

      {timeLeft.isBirthday ? (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="animate-gold-glow inline-flex items-center gap-2 rounded-full border-2 border-[#f2d572] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-5 py-2 font-display text-xs font-bold tracking-[0.18em] text-[#fff3c4] uppercase shadow-lg sm:text-sm"
        >
          <Sparkles className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
          <span>{BIRTHDAY_BADGE_TEXT}</span>
          <Sparkles className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
        </motion.div>
      ) : (
        <div className="relative flex flex-col items-center gap-3 rounded-2xl border border-[#d4af37]/45 bg-[#0b0e14]/88 px-4 py-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.55)] sm:flex-row sm:justify-center sm:gap-4 sm:px-5">
          {/* Close button (>=44px tap area) */}
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide birthday countdown"
            className="absolute top-0.5 right-0.5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#f4e8c1]/65 focus-visible:outline-2 focus-visible:outline-[#f2d572] md:hover:text-[#f2d572]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* Animated SVG Time-Turner Hourglass */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <motion.svg
              viewBox="0 0 80 80"
              width="64"
              height="64"
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{
                duration: celebrating ? 1.2 : 18,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 h-full w-full"
            >
              <circle cx="40" cy="40" r="35" fill="none" stroke="#d4af37" strokeWidth="2.2" />
              <circle cx="40" cy="40" r="31" fill="none" stroke="#f2d572" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.65" />
            </motion.svg>

            <motion.svg
              viewBox="0 0 80 80"
              width="64"
              height="64"
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{
                duration: celebrating ? 0.9 : 13,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 h-full w-full"
            >
              <ellipse cx="40" cy="40" rx="26" ry="18" fill="none" stroke="#f2d572" strokeWidth="1.5" opacity="0.82" />
            </motion.svg>

            {/* Center Hourglass + falling sand */}
            <svg viewBox="0 0 40 52" width="24" height="31" aria-hidden="true" className="relative z-10">
              <path d="M9 6 H31 L22 25 L31 46 H9 L18 25 Z" fill="#1b1812" stroke="#f2d572" strokeWidth="2" />
              <path d="M13 11 H27 L20 22 Z" fill="#f2d572" opacity="0.72" />
              <path d="M13 43 Q20 35 27 43 Z" fill="#d4af37" opacity="0.9" />
              {!shouldReduceMotion && (
                <line x1="20" y1="22" x2="20" y2="41" stroke="#fff3c4" strokeWidth="1.3" strokeDasharray="2 3">
                  <animate attributeName="stroke-dashoffset" from="10" to="0" dur="1.1s" repeatCount="indefinite" />
                </line>
              )}
            </svg>
          </div>

          <div className="pr-4 text-center sm:text-left">
            <p className="font-serif-ornate text-[11px] font-semibold tracking-[0.18em] text-[#f2d572] uppercase">
              {COUNTDOWN_LABEL}
            </p>
            <div
              role="timer"
              aria-live="off"
              className="font-display mt-1.5 flex items-baseline justify-center gap-2 text-lg font-bold tracking-wider text-[#fff3c4] sm:justify-start sm:text-xl"
            >
              <span>
                {pad2(timeLeft.days)}
                <small className="ml-0.5 text-[10px] font-normal text-[#f4e8c1]/70">D</small>
              </span>
              <span className="text-[#d4af37]">:</span>
              <span>
                {pad2(timeLeft.hours)}
                <small className="ml-0.5 text-[10px] font-normal text-[#f4e8c1]/70">H</small>
              </span>
              <span className="text-[#d4af37]">:</span>
              <span>
                {pad2(timeLeft.minutes)}
                <small className="ml-0.5 text-[10px] font-normal text-[#f4e8c1]/70">M</small>
              </span>
              <span className="text-[#d4af37]">:</span>
              <span>
                {pad2(timeLeft.seconds)}
                <small className="ml-0.5 text-[10px] font-normal text-[#f4e8c1]/70">S</small>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
