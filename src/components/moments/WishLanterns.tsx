import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Flame, Send, Sparkles, X } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';
import { SparkleConfettiBurst } from '../SparkleConfettiBurst';
import { useDeviceTier } from '../../hooks/useDeviceTier';

/** Editable Wish Lantern constants */
const MAX_LANTERNS = 5;
const MAX_WISH_LENGTH = 80;
const BLOCKED_WORDS: readonly string[] = [
  'fuck',
  'shit',
  'bitch',
  'asshole',
  'bastard',
  'damn',
  'dick',
  'cunt',
  'idiot',
  'stupid',
  'hate',
  'kill',
];

interface ReleasedLantern {
  id: number;
  text: string;
  leftPct: number;
  driftX: number;
  duration: number;
}

function sanitizeWish(raw: string): string {
  return raw.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_WISH_LENGTH);
}

function hasBlockedWord(text: string): boolean {
  const lower = text.toLowerCase();
  return BLOCKED_WORDS.some((word) => {
    const pattern = new RegExp(`\\b${word}\\b`, 'i');
    return pattern.test(lower);
  });
}

/**
 * Interactive Wish Lanterns section:
 *  - Lets the user type up to 80 chars and release up to 5 glowing paper lanterns.
 *  - Strict client-side sanitization (HTML stripped, profanity blocked).
 *  - Stored purely in React state (never transmitted, never localStorage).
 */
export const WishLanterns: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const tier = useDeviceTier();
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [lanterns, setLanterns] = useState<ReleasedLantern[]>([]);
  const [burstKey, setBurstKey] = useState(0);
  const [closed, setClosed] = useState(false);

  if (closed) {
    return (
      <div className="mx-auto mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => setClosed(false)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/90 px-5 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#f2d572] uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572]"
        >
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open Wish Lanterns</span>
        </button>
      </div>
    );
  }

  const remaining = MAX_LANTERNS - lanterns.length;
  const emberDots = tier === 'low' ? 1 : 2;

  const handleRelease = (e: React.FormEvent) => {
    e.preventDefault();
    if (remaining <= 0) return;

    const clean = sanitizeWish(input);
    if (!clean) {
      setError('Please write a short birthday wish first.');
      return;
    }
    if (hasBlockedWord(clean)) {
      setError('Let’s keep the night sky kind — try a sweeter wish!');
      return;
    }

    setError('');
    const idx = lanterns.length;
    const newLantern: ReleasedLantern = {
      id: Date.now() + idx,
      text: clean,
      leftPct: [18, 52, 76, 34, 64][idx % 5],
      driftX: idx % 2 === 0 ? 18 : -18,
      duration: 11 + (idx % 3) * 2.2,
    };

    setLanterns((prev) => [...prev, newLantern]);
    setInput('');
    setBurstKey((k) => k + 1);
    magicalAudio.playSnitchChime();
  };

  return (
    <div className="relative mx-auto mt-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#d4af37]/50 bg-gradient-to-b from-[#070d1c]/95 via-[#0b1020]/95 to-[#060912]/96 px-4 py-7 text-center shadow-[0_20px_54px_rgba(0,0,0,0.65)] sm:px-7">
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="Hide wish lanterns"
        className="absolute top-2 right-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#f4e8c1]/65 focus-visible:outline-2 focus-visible:outline-[#f2d572] md:hover:text-[#f2d572]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      {burstKey > 0 && (
        <SparkleConfettiBurst key={burstKey} active count={18} spread={150} originY="62%" />
      )}

      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/38 bg-[#d4af37]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#f2d572] uppercase">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Wish Lanterns • {lanterns.length} / {MAX_LANTERNS}
      </span>

      <h3 className="font-display mt-3 text-xl font-bold text-[#fff3c4] sm:text-2xl">
        Send Your Wishes to the Stars
      </h3>
      <p className="font-body mt-1 text-sm text-[#f4e8c1]/82 sm:text-base">
        Write up to {MAX_LANTERNS} birthday wishes — they stay privately on your screen and drift into the sky.
      </p>

      {/* Growing Starry Lantern Sky */}
      <div
        aria-live="polite"
        className="relative mt-5 h-52 w-full overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-gradient-to-b from-[#040711] via-[#070f22] to-[#0f172a] sm:h-60"
      >
        {/* Tiny deterministic background stars */}
        {Array.from({ length: tier === 'low' ? 10 : 18 }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{
              left: `${((i * 41 + 9) % 92) + 4}%`,
              top: `${((i * 29 + 11) % 74) + 6}%`,
            }}
            className="absolute h-1 w-1 rounded-full bg-[#f4e8c1]/65"
          />
        ))}

        {lanterns.length === 0 && (
          <p className="font-body absolute inset-0 flex items-center justify-center px-4 text-sm italic text-[#f4e8c1]/65">
            Your released lanterns will glow and float across this night sky…
          </p>
        )}

        <AnimatePresence>
          {lanterns.map((l) => (
            <motion.div
              key={l.id}
              style={{ left: `${l.leftPct}%`, bottom: '-8px' }}
              initial={
                shouldReduceMotion
                  ? { opacity: 0, y: -110 }
                  : { opacity: 0, y: 20, x: 0, scale: 0.72 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 0.95, y: -110 }
                  : {
                      opacity: [0, 1, 0.95, 0.45],
                      y: [20, -90, -165, -210],
                      x: [0, l.driftX, -l.driftX * 0.5, l.driftX * 0.3],
                      scale: [0.76, 1, 0.92, 0.8],
                    }
              }
              transition={{ duration: shouldReduceMotion ? 0.6 : l.duration, ease: 'easeOut' }}
              className="absolute flex -translate-x-1/2 flex-col items-center"
            >
              {/* Glowing paper lantern carrying her written wish */}
              <div
                className="relative flex w-28 flex-col items-center rounded-t-xl rounded-b-md border border-[#ffd875]/80 px-2 py-2.5 text-center sm:w-32"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255, 168, 66, 0.92) 0%, rgba(255, 224, 130, 0.96) 58%, rgba(255, 248, 214, 0.98) 100%)',
                  boxShadow: '0 0 18px rgba(255, 198, 78, 0.48)',
                }}
              >
                <p className="font-body line-clamp-3 text-[10px] leading-tight font-semibold text-[#3b2109] sm:text-[11px]">
                  {l.text}
                </p>
                <Flame
                  className="mt-1 h-3 w-3 text-[#b54708]"
                  aria-hidden="true"
                />
              </div>

              {/* Tiny rising ember trail below lantern */}
              {!shouldReduceMotion &&
                Array.from({ length: emberDots }, (_, eIdx) => (
                  <motion.span
                    key={eIdx}
                    animate={{ y: [0, 14 + eIdx * 6], opacity: [0.85, 0] }}
                    transition={{
                      duration: 1.1,
                      delay: eIdx * 0.35,
                      repeat: Infinity,
                    }}
                    className="mt-1 h-1 w-1 rounded-full bg-[#ffdf80]"
                  />
                ))}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Form */}
      <form onSubmit={handleRelease} className="mt-5 flex flex-col items-center gap-3">
        <div className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={input}
            maxLength={MAX_WISH_LENGTH}
            disabled={remaining <= 0}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError('');
            }}
            placeholder={
              remaining > 0 ? 'Type a wish (max 80 chars)…' : 'All 5 lanterns released!'
            }
            aria-label="Type a birthday wish to release on a lantern"
            className="min-h-[46px] flex-1 rounded-xl border border-[#d4af37]/50 bg-[#0b0e14]/92 px-4 py-2.5 text-base text-[#f4e8c1] placeholder-[#f4e8c1]/55 focus:border-[#f2d572] focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={remaining <= 0}
            className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-5 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-[#f4e8c1] uppercase shadow-md focus-visible:outline-2 focus-visible:outline-[#f2d572] disabled:cursor-not-allowed disabled:opacity-45 md:hover:border-[#f2d572]"
          >
            <Send className="h-3.5 w-3.5 text-[#f2d572]" aria-hidden="true" />
            <span>Release lantern</span>
          </button>
        </div>

        <div className="flex w-full max-w-md items-center justify-between text-[11px] text-[#f4e8c1]/70">
          <span>{error ? <span className="text-[#f4a8a8]">{error}</span> : `${remaining} remaining`}</span>
          <span>
            {input.length} / {MAX_WISH_LENGTH}
          </span>
        </div>
      </form>
    </div>
  );
};
