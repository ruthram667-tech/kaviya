import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Flame, Sparkles, Cake, Wind, Mic, ChevronLeft, ChevronRight } from 'lucide-react';
import { BIRTHDAY_CAKE_CONTENT } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import {
  CinematicSectionReveal,
  AnimatedLetterHeading,
  MagneticButton,
} from './ScrollEffects';

const WingardiumLeviosa = lazy(() => import('./hp-fx/WingardiumLeviosa'));
const BirthdayFeastBanner = lazy(() => import('./hp-fx-extra/BirthdayFeastBanner'));

interface BirthdayCakeSectionProps {
  onLightCandles?: () => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
}

type CandlePhase = 'idle' | 'casting' | 'lit' | 'blown';

// 5 candles arched naturally along the upper rim of the round pink Hagrid cake (lights one by one)
const CAKE_CANDLES = [
  { id: 1, left: '34%', top: '17%', height: 'h-9', delay: 0 },
  { id: 2, left: '42%', top: '13%', height: 'h-10', delay: 0.14 },
  { id: 3, left: '50%', top: '11%', height: 'h-11', delay: 0.28 },
  { id: 4, left: '58%', top: '13%', height: 'h-10', delay: 0.42 },
  { id: 5, left: '66%', top: '17%', height: 'h-9', delay: 0.56 },
];

const FLOATING_HB_LETTERS = 'HAPPY BIRTHDAY'.split('');

// 5 glowing sky lanterns released when Kaviya blows out the candles
const WISH_LANTERNS = [
  { id: 0, left: '16%', driftX: -24, delay: 0.1, duration: 6.2 },
  { id: 1, left: '34%', driftX: 18, delay: 0.45, duration: 7.0 },
  { id: 2, left: '52%', driftX: -12, delay: 0.25, duration: 6.6 },
  { id: 3, left: '68%', driftX: 22, delay: 0.65, duration: 7.3 },
  { id: 4, left: '84%', driftX: -18, delay: 0.35, duration: 6.8 },
];

export const BirthdayCakeSection: React.FC<BirthdayCakeSectionProps> = ({
  onLightCandles,
  onPrevPage,
  onNextPage,
}) => {
  const [phase, setPhase] = useState<CandlePhase>('idle');
  const [burstCount, setBurstCount] = useState(0);
  const [micStatus, setMicStatus] = useState<'idle' | 'listening' | 'unavailable'>('idle');
  const spellAudioRef = useRef<HTMLAudioElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micCtxRef = useRef<AudioContext | null>(null);
  const micRafRef = useRef<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const stopMicListening = () => {
    if (micRafRef.current) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = 0;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (micCtxRef.current) {
      void micCtxRef.current.close().catch(() => {});
      micCtxRef.current = null;
    }
    setMicStatus((s) => (s === 'listening' ? 'idle' : s));
  };

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && spellAudioRef.current && !spellAudioRef.current.paused) {
        spellAudioRef.current.pause();
        magicalAudio.resumeAfterVoiceWish();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      stopMicListening();
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerSpellAudioAndFire = () => {
    const audio = spellAudioRef.current;
    const finishCast = () => {
      magicalAudio.resumeAfterVoiceWish();
      setPhase('lit');
      setBurstCount((c) => c + 1);
      onLightCandles?.();
    };

    if (audio && !magicalAudio.getUserMuted()) {
      let handled = false;
      const cleanup = () => {
        audio.removeEventListener('ended', onAudioEnd);
        audio.removeEventListener('error', onFallback);
      };
      const onAudioEnd = () => {
        if (handled) return;
        handled = true;
        cleanup();
        // Shoot wand fire right as the voice clip finishes, then ignite candles
        const fireDelay = window.setTimeout(finishCast, shouldReduceMotion ? 120 : 520);
        timersRef.current.push(fireDelay);
      };
      const onFallback = () => {
        if (handled) return;
        handled = true;
        cleanup();
        magicalAudio.resumeAfterVoiceWish();
        magicalAudio.playIncendioSpell();
        const igniteTimer = window.setTimeout(finishCast, shouldReduceMotion ? 150 : 950);
        timersRef.current.push(igniteTimer);
      };

      audio.addEventListener('ended', onAudioEnd);
      audio.addEventListener('error', onFallback);
      audio.currentTime = 0;
      magicalAudio.pauseForVoiceWish();

      void audio.play().catch(() => {
        onFallback();
      });
    } else {
      magicalAudio.playIncendioSpell();
      const igniteTimer = window.setTimeout(finishCast, shouldReduceMotion ? 150 : 950);
      timersRef.current.push(igniteTimer);
    }
  };

  const handleCastWandFire = () => {
    clearTimers();
    setPhase('casting');
    triggerSpellAudioAndFire();
  };

  const handleBlowCandles = () => {
    clearTimers();
    stopMicListening();
    setPhase('blown');
    setBurstCount((c) => c + 1);
    magicalAudio.playCardFlip();
  };

  const handleEnableMicBlow = async () => {
    if (micStatus === 'listening') {
      stopMicListening();
      return;
    }
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicStatus('unavailable');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        stream.getTracks().forEach((t) => t.stop());
        setMicStatus('unavailable');
        return;
      }
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      micStreamRef.current = stream;
      micCtxRef.current = ctx;
      setMicStatus('listening');

      const data = new Uint8Array(analyser.frequencyBinCount);
      let loudFrames = 0;

      const checkVolume = () => {
        if (!micStreamRef.current) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        if (avg > 48) {
          loudFrames += 1;
          if (loudFrames >= 4) {
            handleBlowCandles();
            return;
          }
        } else {
          loudFrames = Math.max(0, loudFrames - 1);
        }
        micRafRef.current = requestAnimationFrame(checkVolume);
      };

      micRafRef.current = requestAnimationFrame(checkVolume);
    } catch {
      setMicStatus('unavailable');
    }
  };

  const isLit = phase === 'lit';
  const isCasting = phase === 'casting';
  const isBlown = phase === 'blown';

  return (
    <section
      id="birthday-cake"
      className="min-h-screen-safe compact-vh-pad relative z-10 mx-auto flex max-w-4xl flex-col justify-center px-3 pt-20 pb-24 sm:px-6"
      style={{
        paddingTop: 'max(5rem, calc(env(safe-area-inset-top, 0px) + 4.25rem))',
        paddingBottom: 'max(5.5rem, calc(env(safe-area-inset-bottom, 0px) + 4.75rem))',
      }}
    >
      <CinematicSectionReveal>
        <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/85 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
              <Cake className="h-3.5 w-3.5" />
              {BIRTHDAY_CAKE_CONTENT.eyebrow} • Chapter 19
            </span>
          <AnimatedLetterHeading
            text={BIRTHDAY_CAKE_CONTENT.title}
            as="h2"
            trigger="mount"
            className="font-display mt-3 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
          <p className="font-body mt-2.5 text-base text-[#f4e8c1]/80 sm:text-xl">
            {BIRTHDAY_CAKE_CONTENT.subtitle}
          </p>
        </div>

        <div className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl border-2 border-[#d4af37]/60 bg-gradient-to-b from-[#161d2c]/95 via-[#101521]/95 to-[#0b0e14]/95 px-5 py-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.75)] sm:px-10 sm:py-11">
          {/* Hidden Expecto Patronum custom spell voice clip */}
          <audio
            ref={spellAudioRef}
            src={BIRTHDAY_CAKE_CONTENT.spellAudioSrc}
            preload="metadata"
            playsInline
          />

          {/* Pre-feathered radial golden glow (zero CSS blur filter for mobile speed) */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isLit ? 0.95 : isCasting ? 0.55 : 0,
              scale: isLit ? 1.05 : 0.85,
            }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(255, 206, 94, 0.28) 0%, rgba(212, 175, 55, 0.1) 44%, transparent 72%)',
            }}
          />

          {burstCount > 0 && (
            <SparkleConfettiBurst
              key={burstCount}
              active
              count={18}
              spread={175}
              originY="36%"
            />
          )}

          {/* Floating Wish Lanterns released into the night sky when candles are blown out */}
          <AnimatePresence>
            {isBlown && !shouldReduceMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
              >
                {WISH_LANTERNS.map((lantern) => (
                  <motion.div
                    key={lantern.id}
                    initial={{ y: '86vh', x: 0, opacity: 0, scale: 0.72 }}
                    animate={{
                      y: '-18vh',
                      x: [0, lantern.driftX, -lantern.driftX * 0.6, lantern.driftX * 0.4],
                      opacity: [0, 0.96, 0.92, 0],
                      scale: [0.72, 1.05, 0.94, 0.68],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: lantern.duration,
                      delay: lantern.delay,
                      ease: 'easeOut',
                    }}
                    style={{ left: lantern.left }}
                    className="absolute flex flex-col items-center"
                  >
                    <span
                      className="h-10 w-8 rounded-t-lg rounded-b-sm border border-[#ffd875]/75"
                      style={{
                        background:
                          'linear-gradient(180deg, #ffae42 0%, #ffe38f 58%, #fff6d1 100%)',
                        boxShadow: '0 0 22px rgba(255, 198, 78, 0.65)',
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#d4af37]/25" />

          {/* =============================================================== */}
          {/* CAKE STAGE: HAGRID PINK CAKE + 5 CANDLES + ANIMATED HARRY WAND */}
          {/* =============================================================== */}
          <div className="relative z-10 mx-auto mt-2 flex w-full max-w-[340px] items-center justify-center sm:max-w-[380px]">
            {/* Warm Golden Table Glow beneath Cake */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-1/2 h-14 w-4/5 -translate-x-1/2 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.32) 0%, rgba(212, 175, 55, 0.08) 52%, transparent 75%)',
              }}
            />

            {/* Extracted HAPPEE BIRTHDAE KAVIYA Cake + 5 Candles (tap to cast Wingardium Leviosa together!) */}
            <Suspense
              fallback={
                <div className="relative w-full">
                  <picture className="contents">
                    <source
                      srcSet={BIRTHDAY_CAKE_CONTENT.cakeImageSrc.replace(/\.png$/i, '.webp')}
                      type="image/webp"
                    />
                    <img
                      src={BIRTHDAY_CAKE_CONTENT.cakeImageSrc}
                      width="460"
                      height="460"
                      alt="Happee Birthdae Kaviya pink buttercream cake"
                      className="mx-auto h-auto w-[250px] select-none sm:w-[330px]"
                      decoding="async"
                      draggable={false}
                    />
                  </picture>
                </div>
              }
            >
              <WingardiumLeviosa label="Wingardium Leviosa!" className="relative w-full">
                <picture className="contents">
                  <source
                    srcSet={BIRTHDAY_CAKE_CONTENT.cakeImageSrc.replace(/\.png$/i, '.webp')}
                    type="image/webp"
                  />
                  <img
                    src={BIRTHDAY_CAKE_CONTENT.cakeImageSrc}
                    width="460"
                    height="460"
                    alt="Happee Birthdae Kaviya pink buttercream cake"
                    className="mx-auto h-auto w-[250px] select-none sm:w-[330px]"
                    decoding="async"
                    draggable={false}
                  />
                </picture>

              {/* 5 Candles Mounted Along the Cake's Upper Rim */}
              {CAKE_CANDLES.map((candle, idx) => (
                <div
                  key={candle.id}
                  style={{ left: candle.left, top: candle.top }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
                >
                  <div className="relative flex flex-col items-center">
                    {/* Rising Smoke Wisps after Blowing Out */}
                    {isBlown && !shouldReduceMotion && (
                      <motion.span
                        initial={{ opacity: 0.7, y: 0, scale: 0.6 }}
                        animate={{ opacity: 0, y: -34, scale: 1.5 }}
                        transition={{ duration: 1.4, delay: idx * 0.08 }}
                        className="absolute -top-6 h-5 w-2.5 rounded-full bg-[#e5dcc8]/45"
                      />
                    )}

                    {/* Lit Candle Flame */}
                    {isLit && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.2 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: candle.delay }}
                        className="relative -mb-0.5 flex flex-col items-center"
                      >
                        {/* Halo */}
                        <span
                          className="absolute -top-3 h-9 w-9 rounded-full"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(255, 206, 94, 0.52) 0%, transparent 70%)',
                          }}
                        />
                        <svg width="14" height="20" viewBox="0 0 18 26" className="animate-flame relative z-10">
                          <path
                            d="M9 1C9 1 16 10 16 16C16 20.5 12.9 24 9 24C5.1 24 2 20.5 2 16C2 10 9 1 9 1Z"
                            fill="#ff9e1b"
                          />
                          <path
                            d="M9 7C9 7 13 13 13 17C13 19.8 11.2 22 9 22C6.8 22 5 19.8 5 17C5 13 9 7 9 7Z"
                            fill="#fff6cc"
                          />
                        </svg>
                      </motion.div>
                    )}

                    {/* Wick */}
                    <div className="h-1.5 w-0.5 bg-[#2b1d12]" />
                    {/* Wax Body */}
                    <div
                      className={`w-2.5 ${candle.height} rounded-t-xs rounded-b-sm border border-[#d4af37]/60 shadow-sm`}
                      style={{
                        background:
                          idx % 2 === 0
                            ? 'linear-gradient(90deg, #fff5d9 0%, #f2d572 100%)'
                            : 'linear-gradient(90deg, #fce7f3 0%, #f9a8d4 100%)',
                      }}
                    />
                  </div>
                </div>
              ))}
              </WingardiumLeviosa>
            </Suspense>

            {/* ============================================================= */}
            {/* ANIMATED HARRY POTTER WAND + FIRE STREAM SHOOTING TO CANDLES  */}
            {/* ============================================================= */}
            <AnimatePresence>
              {isCasting && (
                <motion.div
                  key="wand-casting"
                  initial={{ opacity: 0, x: -75, y: 45, rotate: -18 }}
                  animate={{ opacity: 1, x: -16, y: 12, rotate: -4 }}
                  exit={{ opacity: 0, x: -50, y: 30 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute top-4 -left-4 z-30 w-36 sm:-left-6 sm:w-44"
                >
                  <div className="relative">
                    <picture className="contents">
                      <source
                        srcSet={BIRTHDAY_CAKE_CONTENT.wandImageSrc.replace(/\.png$/i, '.webp')}
                        type="image/webp"
                      />
                      <img
                        src={BIRTHDAY_CAKE_CONTENT.wandImageSrc}
                        width="420"
                        height="350"
                        alt="Harry Potter's wand"
                        className="h-auto w-full select-none"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    </picture>

                    {/* Wand Tip Fire Burst + Glowing Beam arching toward Cake Candles */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.3 }}
                      animate={{ opacity: [0, 1, 1], scale: [0.3, 1.15, 0.95] }}
                      transition={{ duration: 0.55, delay: 0.25 }}
                      className="absolute -top-3 -right-2 h-8 w-8 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, #fff8d6 0%, #ff981a 45%, rgba(220, 38, 38, 0.4) 75%, transparent 100%)',
                      }}
                    />

                    {/* Animated Fire Stream Particles Shooting Right Into the Candles (GPU transform+opacity only) */}
                    {!shouldReduceMotion &&
                      [0, 1, 2, 3, 4].map((ember) => (
                        <motion.span
                          key={ember}
                          initial={{ x: 0, y: 0, scale: 0.5, opacity: 0 }}
                          animate={{
                            x: [0, 72 + ember * 20, 128 + ember * 24],
                            y: [0, -16 + (ember % 3) * 10, 6 + (ember % 2) * 10],
                            scale: [0.6, 1.45, 0.3],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 0.5,
                            delay: 0.25 + ember * 0.065,
                            ease: 'easeOut',
                          }}
                          style={{
                            right: '2px',
                            top: '6px',
                            willChange: 'transform, opacity',
                            background:
                              ember % 2 === 0
                                ? 'radial-gradient(circle, #fff3c4 0%, #ffbe3b 65%, transparent 100%)'
                                : 'radial-gradient(circle, #ffd56b 0%, #ff6b2b 65%, transparent 100%)',
                          }}
                          className="absolute h-4 w-4 rounded-full"
                        />
                      ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Toast / Status Message */}
          <div className="relative z-10 mt-5 min-h-[54px]">
            <AnimatePresence mode="wait">
              {isCasting ? (
                <motion.p
                  key="casting"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-display text-base font-bold tracking-wider text-[#ffbe55] uppercase sm:text-lg"
                >
                  {BIRTHDAY_CAKE_CONTENT.castingLabel}
                </motion.p>
              ) : isLit ? (
                <motion.p
                  key="birthday-toast"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="font-serif-ornate mx-auto max-w-xl text-xl font-semibold italic text-[#f2d572] sm:text-2xl"
                >
                  {BIRTHDAY_CAKE_CONTENT.toastMessage}
                </motion.p>
              ) : isBlown ? (
                <motion.p
                  key="blown"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-body text-base italic text-[#f4e8c1]/85 sm:text-lg"
                >
                  {BIRTHDAY_CAKE_CONTENT.blownMessage}
                </motion.p>
              ) : (
                <motion.p
                  key="unlit"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  className="font-body text-base italic text-[#f4e8c1]/75 sm:text-lg"
                >
                  Tap below to cast Expecto Patronum &amp; light Kaviya&apos;s 19th birthday candles!
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Floating "HAPPY BIRTHDAY" letters + Wish Lanterns on Blow */}
          <AnimatePresence>
            {isBlown && !shouldReduceMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-x-0 top-1/4 z-30 flex justify-center gap-1 px-2 sm:gap-2"
              >
                {FLOATING_HB_LETTERS.map((ch, idx) => (
                  <motion.span
                    key={`${ch}-${idx}`}
                    initial={{ y: 50, opacity: 0, scale: 0.7 }}
                    animate={{ y: -90, opacity: [0, 1, 1, 0], scale: [0.75, 1.15, 1] }}
                    transition={{
                      duration: 3.4,
                      delay: idx * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-display text-xl font-bold text-[#f2d572] sm:text-3xl"
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Great Hall Birthday Feast Dishes Popping In One-by-One */}
          <Suspense fallback={null}>
            <BirthdayFeastBanner />
          </Suspense>

          {/* Action Buttons: Light with Wand Fire OR Blow Out Candles (Click or Mic!) */}
          <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-3">
            {isLit ? (
              <>
                <MagneticButton
                  onClick={handleBlowCandles}
                  className="animate-gold-glow inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#1a472a] to-[#235e38] px-7 py-3.5 font-display text-sm font-bold tracking-[0.16em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572]"
                >
                  <Wind className="h-4 w-4 text-[#f2d572]" />
                  <span>{BIRTHDAY_CAKE_CONTENT.buttonBlow}</span>
                </MagneticButton>
                <button
                  type="button"
                  onClick={handleEnableMicBlow}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-3 font-display text-xs font-semibold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-[#f2d572] ${
                    micStatus === 'listening'
                      ? 'border-[#84d9a2] bg-[#1a472a]/70 text-[#d8ffe4]'
                      : 'border-[#d4af37]/50 bg-[#131823]/92 text-[#f2d572] md:hover:border-[#f2d572]'
                  }`}
                >
                  <Mic className="h-3.5 w-3.5" />
                  <span>
                    {micStatus === 'listening' ? 'Blow Now!' : 'Use Mic to Blow'}
                  </span>
                </button>
                <MagneticButton
                  onClick={handleCastWandFire}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#131823]/90 px-5 py-3 font-display text-xs font-semibold tracking-[0.14em] text-[#f2d572] uppercase transition-colors hover:border-[#f2d572]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{BIRTHDAY_CAKE_CONTENT.buttonRelight}</span>
                </MagneticButton>
                {micStatus === 'unavailable' && (
                  <p className="w-full text-xs italic text-[#f4e8c1]/70">
                    Microphone permission unavailable — tap &ldquo;{BIRTHDAY_CAKE_CONTENT.buttonBlow}&rdquo; above instead!
                  </p>
                )}
              </>
            ) : (
              <MagneticButton
                onClick={handleCastWandFire}
                className="animate-gold-glow group inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-8 py-3.5 font-display text-sm font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572] sm:text-base"
              >
                <Flame className="h-4 w-4 text-[#f2d572] transition-transform duration-300 group-hover:scale-125" />
                <span>{BIRTHDAY_CAKE_CONTENT.buttonLight}</span>
                <Sparkles className="h-4 w-4 text-[#f2d572]" />
              </MagneticButton>
            )}
          </div>
        </div>

        {/* Multi-page navigation buttons */}
        {(onPrevPage || onNextPage) && (
          <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-4">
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
                <span>Next: Unlock Last Wish</span>
                <ChevronRight className="h-4 w-4 text-[#f2d572]" />
              </MagneticButton>
            )}
          </div>
        )}
      </CinematicSectionReveal>
    </section>
  );
};
