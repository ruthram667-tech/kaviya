import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  RotateCcw,
  Wand2,
  Trophy,
  Star,
  Feather,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { SPECIAL_WISHES_CONTENT } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { MagneticButton } from './ScrollEffects';
import { WalkingCharacterSprite } from './WalkingCharacterSprite';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import MovingPortraitCard from './hp-fx-extra/MovingPortraitCard';

const DobbyPopIn = lazy(() => import('./hp-fx/DobbyPopIn'));
const ReparoCard = lazy(() => import('./hp-fx-extra/ReparoCard'));

interface SpecialBirthdayWishesSectionProps {
  onPrevPage?: () => void;
  onNextPage?: () => void;
}

interface GuestConfig {
  id: 'harry' | 'snape' | 'ronaldo' | 'ajith';
  name: string;
  label: string;
  message: string;
  enterFrom: 'left' | 'right';
  frames?: [string, string, string, string];
  realPhotoSrc?: string;
  badgeClass: string;
  glowGradient: string;
  bubbleClass: string;
  labelClass: string;
  textClass: string;
  cursorClass: string;
  tailBgClass: string;
  wandSpark?: boolean;
}

const GUESTS: GuestConfig[] = [
  {
    id: 'harry',
    name: SPECIAL_WISHES_CONTENT.harry.name,
    label: SPECIAL_WISHES_CONTENT.harry.label,
    message: SPECIAL_WISHES_CONTENT.harry.message,
    enterFrom: 'left',
    frames: [
      './images/harry-walk-1.png',
      './images/harry-walk-2.png',
      './images/harry-walk-3.png',
      './images/harry-walk-4.png',
    ],
    badgeClass: 'border-[#d4af37]/50 bg-[#740001]/88 text-[#f4e8c1]',
    glowGradient:
      'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.36) 0%, transparent 72%)',
    bubbleClass: 'parchment-surface border-[#d4af37]/85',
    labelClass: 'text-[#740001]',
    textClass: 'font-medium text-[#2b1d12]',
    cursorClass: 'bg-[#740001]',
    tailBgClass: 'bg-[#f4e8c1] border-[#d4af37]/85',
    wandSpark: true,
  },
  {
    id: 'snape',
    name: SPECIAL_WISHES_CONTENT.snape.name,
    label: SPECIAL_WISHES_CONTENT.snape.label,
    message: SPECIAL_WISHES_CONTENT.snape.message,
    enterFrom: 'right',
    frames: [
      './images/snape-walk-1.png',
      './images/snape-walk-2.png',
      './images/snape-walk-3.png',
      './images/snape-walk-4.png',
    ],
    badgeClass: 'border-[#d4af37]/45 bg-[#1a472a]/92 text-[#f4e8c1]',
    glowGradient:
      'radial-gradient(ellipse at center, rgba(45, 122, 74, 0.48) 0%, transparent 72%)',
    bubbleClass:
      'border-[#d4af37]/75 bg-gradient-to-br from-[#12301e] via-[#0d1f16] to-[#0b0e14] shadow-[0_14px_34px_rgba(0,0,0,0.55)]',
    labelClass: 'text-[#84d9a2]',
    textClass: 'italic text-[#f4e8c1]',
    cursorClass: 'bg-[#d4af37]',
    tailBgClass: 'bg-[#12301e] border-[#d4af37]/75',
  },
  {
    id: 'ronaldo',
    name: SPECIAL_WISHES_CONTENT.ronaldo.name,
    label: SPECIAL_WISHES_CONTENT.ronaldo.label,
    message: SPECIAL_WISHES_CONTENT.ronaldo.message,
    enterFrom: 'left',
    frames: [
      './images/ronaldo-walk-1.png',
      './images/ronaldo-walk-2.png',
      './images/ronaldo-walk-3.png',
      './images/ronaldo-walk-4.png',
    ],
    badgeClass: 'border-[#d4af37]/55 bg-gradient-to-r from-[#740001] to-[#1a472a] text-[#f4e8c1]',
    glowGradient:
      'radial-gradient(ellipse at center, rgba(158, 27, 29, 0.45) 0%, rgba(212, 175, 55, 0.2) 50%, transparent 74%)',
    bubbleClass:
      'border-[#d4af37]/75 bg-gradient-to-br from-[#3c070a] via-[#1c0c10] to-[#0b0e14] shadow-[0_14px_34px_rgba(0,0,0,0.55)]',
    labelClass: 'text-[#f2d572]',
    textClass: 'text-[#f4e8c1]',
    cursorClass: 'bg-[#f2d572]',
    tailBgClass: 'bg-[#3c070a] border-[#d4af37]/75',
  },
  {
    id: 'ajith',
    name: SPECIAL_WISHES_CONTENT.ajith.name,
    label: SPECIAL_WISHES_CONTENT.ajith.label,
    message: SPECIAL_WISHES_CONTENT.ajith.message,
    enterFrom: 'right',
    frames: [
      './images/ajith-walk-1.png',
      './images/ajith-walk-2.png',
      './images/ajith-walk-3.png',
      './images/ajith-walk-4.png',
    ],
    badgeClass: 'border-[#d4af37]/50 bg-[#172033] text-[#f4e8c1]',
    glowGradient:
      'radial-gradient(ellipse at center, rgba(164, 184, 214, 0.34) 0%, rgba(212, 175, 55, 0.16) 46%, transparent 74%)',
    bubbleClass:
      'border-[#d4af37]/75 bg-gradient-to-br from-[#162033] via-[#101624] to-[#0b0e14] shadow-[0_14px_34px_rgba(0,0,0,0.55)]',
    labelClass: 'text-[#f2d572]',
    textClass: 'text-[#f4e8c1]',
    cursorClass: 'bg-[#f2d572]',
    tailBgClass: 'bg-[#162033] border-[#d4af37]/75',
  },
];

const GuestIcon: React.FC<{ id: GuestConfig['id'] }> = ({ id }) => {
  if (id === 'harry') return <Wand2 className="h-3.5 w-3.5 text-[#f2d572]" />;
  if (id === 'snape') return <Sparkles className="h-3.5 w-3.5 text-[#84d9a2]" />;
  if (id === 'ronaldo') return <Trophy className="h-3.5 w-3.5 text-[#f2d572]" />;
  return <Star className="h-3.5 w-3.5 text-[#f2d572]" />;
};

const FastTypewriter: React.FC<{
  text: string;
  active: boolean;
  runKey: number;
  cursorColorClass: string;
}> = ({ text, active, runKey, cursorColorClass }) => {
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
    const tick = () => {
      current = Math.min(text.length, current + 2);
      el.textContent = text.slice(0, current);
      if (current < text.length) {
        const ch = text[current - 1];
        timerId = window.setTimeout(tick, ch === '.' || ch === '!' || ch === '?' ? 78 : 26);
      } else if (cursor) {
        cursor.style.display = 'none';
      }
    };
    timerId = window.setTimeout(tick, 110);
    return () => window.clearTimeout(timerId);
  }, [active, text, runKey, shouldReduceMotion]);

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

const computeGuestHoldMs = (message: string): number => {
  const punctuationCount = (message.match(/[.!?]/g) ?? []).length;
  const typingTimeMs =
    Math.ceil(message.length / 2) * 30 + punctuationCount * 52 + 110;
  return typingTimeMs + 3000;
};

const computeTamilHoldMs = (): number => {
  const { headline, lines } = SPECIAL_WISHES_CONTENT.tamilNote;
  const totalChars =
    headline.length + lines.reduce((sum, line) => sum + line.length, 0);
  return Math.max(7000, 2000 + 55 * totalChars);
};

const WALK_IN_MS = 1400;

interface GuestStageItemProps {
  guest: GuestConfig;
  replayCount: number;
  shouldReduceMotion: boolean;
  onWishReady: () => void;
  onReplay: () => void;
}

/**
 * Self-contained guest entrance stage mounted inside `AnimatePresence mode="wait"`.
 * Starting the walk timer inside this component guarantees the full walk-in animation
 * begins ONLY after the previous guest finishes exiting — never cut short or frozen.
 */
const GuestStageItem: React.FC<GuestStageItemProps> = ({
  guest,
  replayCount,
  shouldReduceMotion,
  onWishReady,
  onReplay,
}) => {
  const [isWalking, setIsWalking] = useState(!shouldReduceMotion);
  const [showWish, setShowWish] = useState(shouldReduceMotion);
  const onWishReadyRef = useRef(onWishReady);

  useEffect(() => {
    onWishReadyRef.current = onWishReady;
  }, [onWishReady]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setIsWalking(false);
      setShowWish(true);
      onWishReadyRef.current();
      return;
    }

    setIsWalking(true);
    setShowWish(false);

    const stopTimer = window.setTimeout(() => {
      setIsWalking(false);
      setShowWish(true);
      if (guest.id === 'snape') {
        magicalAudio.playSnapeNote();
      } else {
        magicalAudio.playAlohomora();
      }
      onWishReadyRef.current();
    }, WALK_IN_MS);

    return () => {
      window.clearTimeout(stopTimer);
    };
  }, [guest.id, replayCount, shouldReduceMotion]);

  const startX = guest.enterFrom === 'left' ? -170 : 170;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: guest.enterFrom === 'left' ? 75 : -75 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex w-full max-w-lg flex-col items-center"
    >
      {/* SIGNATURE ENTRANCE: Ajith Cool Cinematic Camera Flash */}
      {guest.id === 'ajith' && showWish && !shouldReduceMotion && (
        <motion.div
          key={`ajith-flash-${replayCount}`}
          aria-hidden="true"
          initial={{ opacity: 0.85, scale: 0.78 }}
          animate={{ opacity: 0, scale: 1.55 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-30"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(255, 250, 224, 0.82) 0%, rgba(212, 175, 55, 0.26) 38%, transparent 72%)',
          }}
        />
      )}

      {/* Animated Character Sprite */}
      <div className="relative flex h-64 w-64 items-end justify-center sm:h-72 sm:w-72">
        {/* Soft Rim Spotlight so dark robes/suits (Snape, Ajith) stand out clearly against navy */}
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? { opacity: 0.8 } : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-2 top-3 bottom-4 rounded-full"
          style={{
            background:
              guest.id === 'snape'
                ? 'radial-gradient(ellipse at 50% 56%, rgba(62, 180, 108, 0.42) 0%, rgba(26, 71, 42, 0.28) 46%, transparent 74%)'
                : guest.id === 'ajith'
                  ? 'radial-gradient(ellipse at 50% 52%, rgba(196, 214, 240, 0.34) 0%, rgba(212, 175, 55, 0.16) 44%, transparent 74%)'
                  : guest.id === 'ronaldo'
                    ? 'radial-gradient(ellipse at 50% 54%, rgba(214, 40, 40, 0.34) 0%, rgba(242, 213, 114, 0.2) 48%, transparent 74%)'
                    : 'radial-gradient(ellipse at 50% 54%, rgba(242, 213, 114, 0.28) 0%, rgba(116, 0, 1, 0.12) 48%, transparent 74%)',
          }}
        />

        {/* SIGNATURE ENTRANCE: Ronaldo Stadium Floodlight Sweep + Confetti */}
        {guest.id === 'ronaldo' && showWish && !shouldReduceMotion && (
          <>
            <div className="pointer-events-none absolute -inset-24">
              <SparkleConfettiBurst
                key={`siuuu-burst-${replayCount}`}
                active
                count={26}
                spread={175}
                originY="48%"
              />
            </div>
            <motion.div
              key={`stadium-sweep-${replayCount}`}
              aria-hidden="true"
              initial={{ opacity: 0, x: '-85%' }}
              animate={{ opacity: [0, 0.78, 0], x: ['-85%', '8%', '95%'] }}
              transition={{ duration: 1.15, ease: 'easeOut' }}
              className="pointer-events-none absolute -inset-x-12 inset-y-0 -skew-x-18"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(242, 213, 114, 0.62) 50%, transparent 100%)',
              }}
            />
          </>
        )}

        {/* SIGNATURE ENTRANCE: Snape Drifting Emerald Potions Mist + Rising Sparks */}
        {guest.id === 'snape' && !shouldReduceMotion && (
          <>
            <motion.div
              key={`snape-mist-sig-${replayCount}`}
              aria-hidden="true"
              initial={{ opacity: 0, x: 58, scale: 0.78 }}
              animate={{ opacity: [0, 0.92, 0.68], x: [58, -8, 0], scale: [0.78, 1.16, 1.06] }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              className="pointer-events-none absolute -inset-6 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 62%, rgba(72, 186, 116, 0.5) 0%, rgba(26, 71, 42, 0.34) 46%, transparent 74%)',
              }}
            />
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <motion.span
                key={`snape-ember-${idx}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 12, x: (idx - 2.5) * 28, scale: 0.4 }}
                animate={{
                  opacity: [0, 0.95, 0],
                  y: [-8, -90 - idx * 12],
                  x: (idx - 2.5) * 32,
                  scale: [0.5, 1.1, 0.3],
                }}
                transition={{
                  duration: 1.65,
                  delay: 0.15 + idx * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-none absolute bottom-10 left-1/2 h-2 w-2 rounded-full bg-[#84d9a2]"
              />
            ))}
          </>
        )}

        {/* SIGNATURE ENTRANCE: Ajith Cool Silver Spotlight Sweep & Embers */}
        {guest.id === 'ajith' && !shouldReduceMotion && (
          <motion.div
            key={`ajith-sweep-${replayCount}`}
            aria-hidden="true"
            initial={{ opacity: 0, x: '80%' }}
            animate={{ opacity: [0, 0.62, 0], x: ['80%', '0%', '-85%'] }}
            transition={{ duration: 1.35, ease: 'easeOut' }}
            className="pointer-events-none absolute -inset-x-10 inset-y-0 skew-x-12"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(226, 236, 255, 0.48) 50%, transparent 100%)',
            }}
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 h-9 w-48 rounded-full"
          style={{ background: guest.glowGradient }}
        />

        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1, x: 0 }
              : { opacity: 0.15, x: startX, scale: guest.realPhotoSrc ? 0.92 : 1 }
          }
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.34, ease: [0.22, 1, 0.36, 1] }}
          className="perspective-1200 relative z-10"
        >
          <MovingPortraitCard whisper={`"Happy 19th, Kaviya!" — ${guest.name}`}>
            {guest.realPhotoSrc ? (
              <motion.img
                src={guest.realPhotoSrc}
                alt={`${guest.name} stepping in to deliver a birthday wish`}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -6, 0], rotateY: [-6, 6, -6] }
                }
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformStyle: 'preserve-3d' }}
                className="h-60 w-auto select-none object-contain object-bottom sm:h-68"
                decoding="async"
                draggable={false}
              />
            ) : (
              guest.frames && (
                <WalkingCharacterSprite
                  frames={guest.frames}
                  isWalking={isWalking}
                  enterFrom={guest.enterFrom}
                  alt={`${guest.name} walking in to deliver a birthday wish`}
                  className="h-60 w-60 sm:h-68 sm:w-68"
                />
              )
            )}
          </MovingPortraitCard>

          {/* SIGNATURE ENTRANCE: Harry Red-Gold Spark Aura + Wand Shockwave Ring */}
          {guest.wandSpark && showWish && (
            <div
              aria-hidden="true"
              style={{ left: '26.5%', top: '23%' }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            >
              {!shouldReduceMotion && (
                <>
                  <motion.span
                    key={`harry-ring-${replayCount}`}
                    initial={{ scale: 0.3, opacity: 0.95 }}
                    animate={{ scale: 3.1, opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 m-auto h-8 w-8 rounded-full border-2 border-[#fff0aa]"
                  />
                  {[0, 1, 2, 3, 4, 5].map((sp) => {
                    const a = (sp / 6) * Math.PI * 2;
                    return (
                      <motion.span
                        key={`hr-spark-${sp}`}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                        animate={{
                          x: Math.cos(a) * 44,
                          y: Math.sin(a) * 44,
                          opacity: 0,
                          scale: 0.2,
                        }}
                        transition={{ duration: 0.72, delay: 0.05 + sp * 0.03, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 m-auto h-2 w-2 rounded-full"
                        style={{ backgroundColor: sp % 2 === 0 ? '#f2d572' : '#d62828' }}
                      />
                    );
                  })}
                </>
              )}
              <div className="relative flex h-11 w-11 items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 250, 214, 0.94) 0%, rgba(242, 213, 114, 0.5) 42%, transparent 74%)',
                  }}
                />
                <Sparkles className="relative z-10 h-4 w-4 text-[#fff9db]" />
              </div>
            </div>
          )}

          {/* SIGNATURE POP: Ronaldo "SIUUU!" Banner */}
          {guest.id === 'ronaldo' && showWish && (
            <motion.span
              key={`siuuu-tag-${replayCount}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.55, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="font-display absolute -top-2 left-1/2 -translate-x-1/2 rounded-full border border-[#f2d572] bg-gradient-to-r from-[#740001] via-[#a31215] to-[#740001] px-4 py-0.5 text-sm font-bold tracking-[0.2em] text-[#fff6cf] uppercase shadow-lg"
            >
              SIUUU!
            </motion.span>
          )}
        </motion.div>
      </div>

      {/* Character Nameplate + Signature Badge */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1 font-display text-xs font-bold tracking-[0.16em] uppercase ${guest.badgeClass}`}
        >
          <GuestIcon id={guest.id} />
          {guest.name}
        </span>

        {guest.id === 'snape' && showWish && (
          <motion.span
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: -4 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 280, damping: 18 }}
            className="rounded-md border border-[#84d9a2]/80 bg-[#0d2416] px-2.5 py-0.5 font-display text-[10px] font-bold tracking-[0.14em] text-[#84d9a2] uppercase"
          >
            +100 Points to Kaviya
          </motion.span>
        )}

        {guest.id === 'ajith' && showWish && (
          <motion.span
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.38 }}
            className="rounded-full border border-[#d4af37]/65 bg-[#0f172a] px-3 py-0.5 font-display text-[10px] font-bold tracking-[0.18em] text-[#f2d572] uppercase"
          >
            Live &amp; Let Live
          </motion.span>
        )}
      </div>

      {/* Wish Speech Bubble (page-turn 3D lift + subtle curled-corner glow) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, rotateY: -12 }}
        animate={showWish ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0, y: 12, rotateY: -12 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative mt-4 w-full rounded-2xl border-2 px-5 py-4 text-left sm:px-7 sm:py-5 ${guest.bubbleClass}`}
      >
        <div
          aria-hidden="true"
          className={`absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t-2 border-l-2 ${guest.tailBgClass}`}
        />
        <p className={`font-display text-[11px] font-bold tracking-[0.18em] uppercase ${guest.labelClass}`}>
          {guest.label}
        </p>
        <p className={`font-body mt-2 text-lg leading-relaxed sm:text-xl ${guest.textClass}`}>
          <FastTypewriter
            text={guest.message}
            active={showWish}
            runKey={replayCount}
            cursorColorClass={guest.cursorClass}
          />
        </p>
      </motion.div>

      {/* Replay This Guest Button */}
      <button
        type="button"
        onClick={onReplay}
        className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#131823]/88 px-5 py-2 font-display text-[11px] font-bold tracking-[0.14em] text-[#f2d572] uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572]"
      >
        <RotateCcw className="h-3 w-3" />
        <span>Replay Entry</span>
      </button>
    </motion.div>
  );
};

export const SpecialBirthdayWishesSection: React.FC<SpecialBirthdayWishesSectionProps> = ({
  onPrevPage,
  onNextPage,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [guestIdx, setGuestIdx] = useState(0);
  const [wishReady, setWishReady] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const onNextPageRef = useRef(onNextPage);

  useEffect(() => {
    onNextPageRef.current = onNextPage;
  }, [onNextPage]);

  // Preload & decode all 16 walk frames (~70 KB WebP total) so Snape, Ronaldo, and Ajith never stall
  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    GUESTS.forEach((g) => {
      g.frames?.forEach((src) => {
        const img = new Image();
        img.src = src.replace(/\.png$/i, '.webp');
        if (typeof img.decode === 'function') {
          void img.decode().catch(() => {});
        }
        preloaded.push(img);
      });
    });
    return () => {
      preloaded.length = 0;
    };
  }, []);

  const guest = GUESTS[Math.min(guestIdx, GUESTS.length - 1)];
  const isTamilStep = guestIdx === GUESTS.length;
  const totalSteps = GUESTS.length + 1;
  const isLastStep = guestIdx === totalSteps - 1;
  const holdDurationMs = isTamilStep
    ? computeTamilHoldMs()
    : computeGuestHoldMs(guest.message);

  useEffect(() => {
    if (isTamilStep) {
      setWishReady(true);
      magicalAudio.playAlohomora();
    } else if (shouldReduceMotion) {
      setWishReady(true);
    } else {
      setWishReady(false);
    }
  }, [guestIdx, isTamilStep, shouldReduceMotion]);

  useEffect(() => {
    if (!autoPlay || !wishReady) return;

    const advanceTimer = window.setTimeout(() => {
      if (!isLastStep) {
        const nextIdx = guestIdx + 1;
        setWishReady(nextIdx === GUESTS.length || shouldReduceMotion);
        setGuestIdx(nextIdx);
      } else {
        onNextPageRef.current?.();
      }
    }, holdDurationMs);

    return () => window.clearTimeout(advanceTimer);
  }, [autoPlay, wishReady, guestIdx, replayCount, holdDurationMs, isLastStep, shouldReduceMotion]);

  const handleSelectGuest = (idx: number) => {
    if (idx < 0 || idx >= totalSteps || idx === guestIdx) return;
    setWishReady(idx === GUESTS.length || shouldReduceMotion);
    setGuestIdx(idx);
    magicalAudio.playCardFlip();
  };

  const handleNextGuest = () => {
    if (!isLastStep) {
      const nextIdx = guestIdx + 1;
      setWishReady(nextIdx === GUESTS.length || shouldReduceMotion);
      setGuestIdx(nextIdx);
      magicalAudio.playCardFlip();
    } else {
      onNextPageRef.current?.();
    }
  };

  const handleReplay = () => {
    setReplayCount((c) => c + 1);
    if (isTamilStep || shouldReduceMotion) {
      setWishReady(true);
      return;
    }
    setWishReady(false);
  };

  return (
    <section
      id="special-wishes"
      aria-labelledby="special-wishes-heading"
      className="min-h-screen-safe compact-vh-pad relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center overflow-x-clip px-3 pt-20 pb-24 sm:px-6"
      style={{
        paddingTop: 'max(5rem, calc(env(safe-area-inset-top, 0px) + 4.25rem))',
        paddingBottom: 'max(5.5rem, calc(env(safe-area-inset-bottom, 0px) + 4.75rem))',
      }}
    >
      {/* Clean Atmospheric Stage Graphic Gradient (zero lag) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-1/2 -z-10 h-[560px] -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse at 28% 50%, rgba(212, 175, 55, 0.14) 0%, transparent 48%), radial-gradient(ellipse at 72% 52%, rgba(26, 71, 42, 0.28) 0%, transparent 50%)',
        }}
      />

      {/* Section Header */}
      <div className="mx-auto mb-6 flex w-full max-w-xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/38 bg-[#131823]/92 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#f2d572]" />
          {isTamilStep
            ? `Wish ${totalSteps} of ${totalSteps}`
            : `Surprise ${guestIdx + 1} of ${totalSteps}`}
        </span>

        <h2
          id="special-wishes-heading"
          className="font-display fluid-section-title mt-3 bg-gradient-to-b from-[#fff5d6] via-[#f2d572] to-[#d4af37] bg-clip-text font-bold tracking-wide text-transparent"
        >
          Special Birthday Wishes
        </h2>

        {/* Mystery Step Orbs (no guest names shown — keeps every arrival a surprise!) */}
        <div
          role="group"
          aria-label="Surprise wishes progress"
          className="mt-4 flex items-center justify-center gap-2.5"
        >
          {Array.from({ length: totalSteps }, (_, idx) => {
            const isCurrent = idx === guestIdx;
            const isRevealed = idx <= guestIdx;
            return (
              <button
                key={`surprise-step-${idx}`}
                type="button"
                onClick={() => handleSelectGuest(idx)}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Open surprise wish ${idx + 1} of ${totalSteps}`}
                className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border font-display text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] ${
                  isCurrent
                    ? 'border-[#f2d572] bg-[#740001] text-[#f4e8c1] shadow-[0_0_16px_rgba(242,213,114,0.45)]'
                    : isRevealed
                      ? 'border-[#d4af37]/60 bg-[#1a2232] text-[#f2d572] md:hover:border-[#f2d572]'
                      : 'border-[#d4af37]/35 bg-[#131823]/88 text-[#f4e8c1]/75 md:hover:border-[#d4af37]/70 md:hover:text-[#f2d572]'
                }`}
              >
                {isRevealed ? idx + 1 : '?'}
              </button>
            );
          })}
        </div>

        {/* Auto-Advance Progress Bar & Pause / Auto Toggle */}
        <div className="mt-4 flex w-full max-w-lg items-center gap-3">
          <div
            aria-hidden="true"
            className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#f4e8c1]/16"
          >
            {autoPlay && wishReady ? (
              <motion.div
                key={`progress-${guestIdx}-${replayCount}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: holdDurationMs / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#d4af37] via-[#f2d572] to-[#fff0aa]"
              />
            ) : (
              <div
                style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
                className="h-full w-full rounded-full bg-[#d4af37]/45"
              />
            )}
          </div>

          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            aria-pressed={autoPlay}
            aria-label={
              autoPlay ? 'Pause automatic advance' : 'Resume automatic advance'
            }
            className={`inline-flex min-h-[44px] min-w-[82px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 font-display text-[11px] font-bold tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] ${
              autoPlay
                ? 'border-[#d4af37]/65 bg-[#131823]/90 text-[#f2d572] md:hover:border-[#f2d572]'
                : 'border-[#d4af37]/35 bg-[#131823]/80 text-[#f4e8c1]/80 md:hover:border-[#d4af37]/70 md:hover:text-[#f2d572]'
            }`}
          >
            {autoPlay ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Auto</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* SINGLE-STAGE: ONE CHARACTER AT A TIME, THEN WARM TAMIL NOTE CARD  */}
      {/* ================================================================= */}
      <AnimatePresence mode="wait">
        {isTamilStep ? (
          <Suspense key="tamil-birthday-note" fallback={null}>
            <ReparoCard>
          <motion.div
            key="tamil-birthday-note-inner"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, rotateY: -22, y: 18, scale: 0.95 }
            }
            animate={{ opacity: 1, rotateY: 0, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotateY: 18, y: -14 }}
            transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="parchment-surface relative mx-auto my-6 w-full max-w-xl rounded-3xl border-2 border-[#d4af37]/85 px-6 py-8 text-center shadow-[0_22px_55px_rgba(0,0,0,0.65)] sm:px-10 sm:py-10"
          >
            {/* Subtle curled-corner highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-10 w-10 rounded-tr-3xl"
              style={{
                background:
                  'linear-gradient(225deg, rgba(176, 134, 67, 0.28) 0%, transparent 58%)',
              }}
            />

            {/* Animated crimson wax-stamp seal slamming in softly on the Tamil Decree card */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 1 } : { scale: 1.85, rotate: -18, opacity: 0 }}
              animate={{ scale: 1, rotate: -6, opacity: 0.92 }}
              transition={{ delay: 0.55, type: 'spring', stiffness: 180, damping: 14 }}
              className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/75 bg-gradient-to-br from-[#a81c1e] to-[#520001] font-display text-sm font-bold text-[#f4e8c1] shadow-md sm:right-6 sm:bottom-6 sm:h-12 sm:w-12"
            >
              K
            </motion.div>
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#740001]/20" />

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#740001]/35 bg-[#740001]/10 px-4 py-1 text-xs font-bold tracking-[0.14em] text-[#740001] uppercase">
              <Feather className="h-3.5 w-3.5" />
              {SPECIAL_WISHES_CONTENT.tamilNote.badge}
            </span>

            <h3 className="fluid-tamil-headline mt-5 font-bold text-[#740001]">
              {SPECIAL_WISHES_CONTENT.tamilNote.headline}
            </h3>

            <div className="fluid-tamil-body mt-4 space-y-3 font-medium text-[#2b1d12]">
              {SPECIAL_WISHES_CONTENT.tamilNote.lines.map((line, i) => (
                <motion.p
                  key={line}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16 + i * 0.22 }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <p className="font-body mt-5 border-t border-[#573d27]/20 pt-4 text-sm italic text-[#573d27] sm:text-base">
              {SPECIAL_WISHES_CONTENT.tamilNote.transliteration}
            </p>
          </motion.div>
            </ReparoCard>
          </Suspense>
        ) : (
          <GuestStageItem
            key={`${guest.id}-${replayCount}`}
            guest={guest}
            replayCount={replayCount}
            shouldReduceMotion={shouldReduceMotion}
            onWishReady={() => setWishReady(true)}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>

      {/* Step Navigation */}
      <div className="mx-auto mt-9 flex w-full max-w-lg flex-wrap items-center justify-between gap-4">
        {guestIdx > 0 ? (
          <MagneticButton
            onClick={() => handleSelectGuest(guestIdx - 1)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/92 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase hover:border-[#f2d572]"
          >
            <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
            <span>Previous</span>
          </MagneticButton>
        ) : onPrevPage ? (
          <MagneticButton
            onClick={onPrevPage}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#131823]/92 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase hover:border-[#f2d572]"
          >
            <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
            <span>Back to Welcome</span>
          </MagneticButton>
        ) : (
          <div />
        )}

        <MagneticButton
          onClick={handleNextGuest}
          className="animate-gold-glow inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-6 py-3 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase hover:border-[#f2d572] sm:text-sm"
        >
          <span>
            {isLastStep ? 'Next: Cake Spell' : 'Next Surprise'}
          </span>
          <ChevronRight className="h-4 w-4 text-[#f2d572]" />
        </MagneticButton>
      </div>

      {/* Surprise Dobby Pop-In Easter Egg (Snap Sound + Funny Birthday Line) */}
      <Suspense fallback={null}>
        <DobbyPopIn />
      </Suspense>
    </section>
  );
};
