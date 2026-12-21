import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Flame, Sparkles, Cake, ChevronLeft, ChevronRight } from 'lucide-react';
import { BIRTHDAY_CAKE_CONTENT } from '../data/storyContent';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import {
  CinematicSectionReveal,
  AnimatedLetterHeading,
  MagneticButton,
} from './ScrollEffects';

interface BirthdayCakeSectionProps {
  onLightCandles?: () => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
}

const CANDLE_X = [88, 114, 140, 166, 192];

export const BirthdayCakeSection: React.FC<BirthdayCakeSectionProps> = ({
  onLightCandles,
  onPrevPage,
  onNextPage,
}) => {
  const [lit, setLit] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const handleCastLight = () => {
    setLit(true);
    setBurstCount((c) => c + 1);
    onLightCandles?.();
  };

  return (
    <section
      id="birthday-cake"
      className="relative z-10 mx-auto flex min-h-[82vh] max-w-4xl flex-col justify-center px-4 pt-22 pb-16 sm:px-6"
    >
      <CinematicSectionReveal>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/80 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
            <Cake className="h-3.5 w-3.5" />
            {BIRTHDAY_CAKE_CONTENT.eyebrow}
          </span>
          <AnimatedLetterHeading
            text={BIRTHDAY_CAKE_CONTENT.title}
            as="h2"
            className="font-display mt-4 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
          <p className="font-body mt-3 text-lg text-[#f4e8c1]/80 sm:text-xl">
            {BIRTHDAY_CAKE_CONTENT.subtitle}
          </p>
        </div>

        <div className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border-2 border-[#d4af37]/60 bg-gradient-to-b from-[#161d2c]/90 via-[#101521]/95 to-[#0b0e14]/95 px-6 py-10 text-center shadow-[0_24px_70px_rgba(0,0,0,0.7)] sm:px-10 sm:py-12">
          {/* Warm Golden Glow Wave when Candles Light */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: lit ? 0.9 : 0,
              scale: lit ? 1.08 : 0.7,
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 38%, rgba(255, 206, 94, 0.28) 0%, rgba(212, 175, 55, 0.1) 42%, transparent 72%)',
            }}
          />

          {/* Sparkle Burst keyed so clicking again triggers a fresh celebration */}
          {burstCount > 0 && (
            <SparkleConfettiBurst
              key={burstCount}
              active
              count={36}
              spread={220}
              originY="36%"
            />
          )}

          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#d4af37]/25" />

          {/* Enchanted Hogwarts Birthday Cake SVG */}
          <div className="relative z-10 mx-auto max-w-[280px]">
            <svg
              viewBox="0 0 280 230"
              className="mx-auto h-auto w-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
              aria-label="Hogwarts Birthday Cake with five candles"
            >
              {/* Gold Cake Stand */}
              <ellipse cx="140" cy="206" rx="108" ry="13" fill="#b89027" />
              <ellipse cx="140" cy="202" rx="108" ry="11" fill="#d4af37" />
              <rect x="128" y="208" width="24" height="14" rx="4" fill="#9c7718" />
              <ellipse cx="140" cy="222" rx="52" ry="6" fill="#d4af37" />

              {/* Bottom Tier (Deep Crimson Velvet + Gold Stars) */}
              <rect x="52" y="142" width="176" height="58" rx="12" fill="#740001" stroke="#d4af37" strokeWidth="2" />
              <path
                d="M52,150 Q74,166 96,150 T140,150 T184,150 T228,150 L228,144 Q228,138 220,138 L60,138 Q52,138 52,144 Z"
                fill="#f4e8c1"
              />
              <circle cx="88" cy="176" r="3" fill="#f2d572" />
              <circle cx="140" cy="178" r="3.5" fill="#f2d572" />
              <circle cx="192" cy="176" r="3" fill="#f2d572" />

              {/* Top Tier (Midnight & Parchment Frosting) */}
              <rect x="76" y="92" width="128" height="48" rx="10" fill="#1b2336" stroke="#d4af37" strokeWidth="2" />
              <path
                d="M76,100 Q92,114 108,100 T140,100 T172,100 T204,100 L204,95 Q204,90 196,90 L84,90 Q76,90 76,95 Z"
                fill="#fff6dc"
              />
              <text x="140" y="126" textAnchor="middle" fill="#f2d572" fontSize="11" fontWeight="bold" letterSpacing="2">
                LUMOS CAKE
              </text>

              {/* 5 Interactive Birthday Candles */}
              {CANDLE_X.map((cx, idx) => (
                <g key={cx}>
                  {/* Candle Body */}
                  <rect
                    x={cx - 4}
                    y="56"
                    width="8"
                    height="35"
                    rx="2"
                    fill={idx % 2 === 0 ? '#f4e8c1' : '#d4af37'}
                    stroke="#8f6b18"
                    strokeWidth="0.8"
                  />
                  {/* Wick */}
                  <line x1={cx} y1="50" x2={cx} y2="56" stroke="#2b1d12" strokeWidth="1.6" />

                  {/* Animated Flame & Warm Halo when Lit */}
                  {lit && (
                    <motion.g
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.2 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      style={{ transformOrigin: `${cx}px 50px` }}
                    >
                      <circle cx={cx} cy="40" r="14" fill="#ffcf6e" opacity="0.28" />
                      <path
                        d={`M${cx},26 C${cx},26 ${cx + 6.5},35 ${cx + 6.5},41.5 C${cx + 6.5},46 ${cx + 3.6},49 ${cx},49 C${cx - 3.6},49 ${cx - 6.5},46 ${cx - 6.5},41.5 C${cx - 6.5},35 ${cx},26 ${cx},26 Z`}
                        fill="#ffba3b"
                        className="animate-flame"
                      />
                      <path
                        d={`M${cx},32 C${cx},32 ${cx + 3.5},38 ${cx + 3.5},42 C${cx + 3.5},45 ${cx + 2},47 ${cx},47 C${cx - 2},47 ${cx - 3.5},45 ${cx - 3.5},42 C${cx - 3.5},38 ${cx},32 ${cx},32 Z`}
                        fill="#fff7d6"
                      />
                    </motion.g>
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* Interactive Toast Message */}
          <div className="relative z-10 mt-6 min-h-[58px]">
            <AnimatePresence mode="wait">
              {lit ? (
                <motion.p
                  key="birthday-toast"
                  initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="font-serif-ornate mx-auto max-w-xl text-xl font-semibold italic text-[#f2d572] sm:text-2xl"
                >
                  {BIRTHDAY_CAKE_CONTENT.toastMessage}
                </motion.p>
              ) : (
                <motion.p
                  key="unlit-prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  exit={{ opacity: 0 }}
                  className="font-body text-base italic text-[#f4e8c1]/75 sm:text-lg"
                >
                  The candles are waiting for your wand wave...
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Magnetic Cast Spell Button */}
          <div className="relative z-10 mt-6">
            <MagneticButton
              onClick={handleCastLight}
              className="animate-gold-glow group inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-8 py-3.5 font-display text-sm font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572] sm:text-base"
            >
              <Flame className="h-4 w-4 text-[#f2d572] transition-transform duration-300 group-hover:scale-125" />
              <span>
                {lit
                  ? BIRTHDAY_CAKE_CONTENT.buttonRelight
                  : BIRTHDAY_CAKE_CONTENT.buttonLight}
              </span>
              <Sparkles className="h-4 w-4 text-[#f2d572]" />
            </MagneticButton>
          </div>
        </div>

        {/* Multi-page navigation buttons */}
        {(onPrevPage || onNextPage) && (
          <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-4">
            {onPrevPage ? (
              <MagneticButton
                onClick={onPrevPage}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/80 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572]"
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
                className="animate-gold-glow inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#740001] to-[#8f0c0e] px-6 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase shadow-lg transition-colors hover:border-[#f2d572]"
              >
                <span>Next: Final Voice Wish</span>
                <ChevronRight className="h-4 w-4 text-[#f2d572]" />
              </MagneticButton>
            )}
          </div>
        )}
      </CinematicSectionReveal>
    </section>
  );
};
