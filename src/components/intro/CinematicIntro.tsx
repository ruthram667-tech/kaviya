import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, FastForward, MailOpen } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';
import { SnitchLoader } from './SnitchLoader';
import { FloatingCandles } from './FloatingCandles';
import { GoldTitleReveal } from './GoldTitleReveal';
import { MagicSwirlCanvas } from './MagicSwirlCanvas';
import { FollowerSnitch } from './FollowerSnitch';
import { AudioMuteButton } from '../AudioMuteButton';
import { MagneticButton } from '../ScrollEffects';
import { useIsTouch } from '../../hooks/useIsTouch';

interface CinematicIntroProps {
  onComplete: () => void;
}

type IntroPhase = 'gate' | 'loading' | 'reveal' | 'scene' | 'leaving';

/**
 * Orchestrates the Awwwards-style cinematic intro before EnchantedEntrance:
 *   0.0-3.5s Loader (SnitchLoader + real loading counter)
 *   3.5-4.5s Snitch exit swoosh
 *   4.5-8.0s Floating candles + metallic gold title reveal
 *   8.0-10s+ 3-layer parallax castle scene + golden magic swirl + follower snitch + "Open the Letter"
 */
export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const isTouch = useIsTouch();
  const [phase, setPhase] = useState<IntroPhase>('gate');
  const [checkingAudio, setCheckingAudio] = useState(true);

  const castleLayerRef = useRef<HTMLDivElement | null>(null);
  const treeLayerRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const finishIntro = useCallback(() => {
    clearTimers();
    magicalAudio.stopWingFlutter();
    onComplete();
  }, [onComplete]);

  const handleOpenLetter = useCallback(() => {
    if (phase === 'leaving') return;
    setPhase('leaving');
    magicalAudio.playAlohomora();
    const id = window.setTimeout(
      () => {
        finishIntro();
      },
      shouldReduceMotion ? 260 : 820,
    );
    timersRef.current.push(id);
  }, [phase, finishIntro, shouldReduceMotion]);

  // Probe autoplay silently; show "Tap to Begin" ONLY if audio is blocked
  useEffect(() => {
    let alive = true;
    void magicalAudio.tryAutoplayProbe().then((allowed) => {
      if (!alive) return;
      setCheckingAudio(false);
      if (allowed || shouldReduceMotion) {
        setPhase('loading');
        if (!shouldReduceMotion) magicalAudio.startWingFlutter();
      }
    });
    return () => {
      alive = false;
      clearTimers();
      magicalAudio.stopWingFlutter();
    };
  }, [shouldReduceMotion]);

  const handleTapToBegin = () => {
    magicalAudio.ensurePlaying();
    setPhase('loading');
    if (!shouldReduceMotion) magicalAudio.startWingFlutter();
  };

  // Keyboard: Escape skips anytime; Enter/Space opens the letter when not activating a focused control
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      } else if (phase === 'scene' && (e.key === 'Enter' || e.key === ' ')) {
        const target = e.target as HTMLElement | null;
        if (target?.closest('button, a, input, textarea, select')) return;
        e.preventDefault();
        handleOpenLetter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finishIntro, handleOpenLetter, phase]);

  // Subtle 3-layer pointer parallax on desktop scene (castle + foreground pines)
  useEffect(() => {
    if (phase !== 'scene' || isTouch || shouldReduceMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      if (castleLayerRef.current) {
        castleLayerRef.current.style.transform = `translate3d(${(-nx * 16).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) scale(1.06)`;
      }
      if (treeLayerRef.current) {
        treeLayerRef.current.style.transform = `translate3d(${(nx * 24).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [phase, isTouch, shouldReduceMotion]);

  const handleLoaderComplete = useCallback(() => {
    setPhase('reveal');
    magicalAudio.playTitleSwell();
    const id = window.setTimeout(
      () => {
        setPhase((prev) => (prev === 'reveal' ? 'scene' : prev));
      },
      shouldReduceMotion ? 900 : 3200,
    );
    timersRef.current.push(id);
  }, [shouldReduceMotion]);

  const showWorld = phase === 'reveal' || phase === 'scene' || phase === 'leaving';
  const showSceneLayers = phase === 'scene' || phase === 'leaving';

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen-dyn fixed inset-0 z-[68] overflow-hidden bg-[#050b1a] text-[#f4e8c1]"
      aria-label="Cinematic birthday intro"
    >
      {/* Always-visible Mute/Unmute (bottom-left) clear of Skip (bottom-right) */}
      <AudioMuteButton placement="intro" />

      {/* Always-available Skip button (bottom-right safe area, >=44px target) */}
      <button
        type="button"
        onClick={finishIntro}
        aria-label="Skip intro and open the letter entrance"
        className="safe-bottom-bar safe-right-edge fixed z-[92] inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#0b0e14]/90 px-4 py-2 font-display text-[11px] font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572] md:hover:text-[#f2d572]"
      >
        <span>Skip</span>
        <FastForward className="h-3.5 w-3.5 text-[#f2d572]" aria-hidden="true" />
      </button>

      <AnimatePresence mode="wait">
        {/* Subtle "Tap to begin" ONLY when browser blocks autoplay */}
        {phase === 'gate' && !checkingAudio && (
          <motion.div
            key="intro-audio-gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex h-full w-full flex-col items-center justify-center px-6 text-center"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, #0c1730 0%, #050b1a 52%, #02040a 100%)',
            }}
          >
            <motion.button
              type="button"
              onClick={handleTapToBegin}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              className="animate-gold-glow inline-flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#d4af37] bg-[#0b0e14]/92 px-8 py-3.5 font-display text-sm font-bold tracking-[0.22em] text-[#f2d572] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2d572]"
            >
              <Sparkles className="h-4 w-4 text-[#fff3c4]" aria-hidden="true" />
              <span>Tap to Begin</span>
            </motion.button>
            <p className="font-serif-ornate mt-4 text-sm tracking-[0.18em] text-[#f4e8c1]/85 italic sm:text-base">
              Sound on for the full magical reveal
            </p>
          </motion.div>
        )}

        {/* Phase 0.0-4.5s: Golden Snitch Loader + Exit Swoosh */}
        {phase === 'loading' && (
          <SnitchLoader
            key="intro-loader"
            active
            onExitStart={() => magicalAudio.playWhoosh()}
            onComplete={handleLoaderComplete}
          />
        )}

        {/* Phase 4.5-10s+: Candles, Gold Title, 3-Layer Castle, Swirl, Follower Snitch & Open Button */}
        {showWorld && (
          <motion.div
            key="intro-world"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-4"
            style={{
              background:
                'radial-gradient(ellipse at 50% 38%, #0d1d40 0%, #050b1a 58%, #02040a 100%)',
              paddingTop: 'max(2rem, env(safe-area-inset-top, 0px))',
              paddingBottom: 'max(4.5rem, calc(env(safe-area-inset-bottom, 0px) + 3.5rem))',
            }}
          >
            {/* Layer 1: Moonlit sky halo */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: showSceneLayers ? 0.8 : 0.25 }}
              transition={{ duration: 1.8 }}
              className="pointer-events-none absolute top-[14%] left-1/2 h-64 w-64 -translate-x-1/2 rounded-full sm:h-96 sm:w-96"
              style={{
                background:
                  'radial-gradient(circle, rgba(215, 232, 255, 0.24) 0%, rgba(112, 152, 224, 0.14) 38%, transparent 72%)',
              }}
            />

            {/* Layer 2: Dreamy Hogwarts Castle Backdrop (slow fade & zoom + subtle parallax) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.12 }}
              animate={
                showSceneLayers
                  ? { opacity: shouldReduceMotion ? 0.34 : 0.44, scale: 1.03 }
                  : { opacity: 0, scale: 1.12 }
              }
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-0"
            >
              <div ref={castleLayerRef} className="h-full w-full transition-transform duration-150 ease-out">
                <picture className="contents">
                  <source srcSet="./images/hogwarts.webp" type="image/webp" />
                  <img
                    src="./images/hogwarts.jpg"
                    width="240"
                    height="326"
                    alt=""
                    decoding="async"
                    className="h-full w-full object-cover object-center opacity-75 mix-blend-lighten"
                  />
                </picture>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5, 11, 26, 0.48) 0%, rgba(5, 11, 26, 0.28) 46%, rgba(3, 6, 15, 0.92) 100%)',
                  }}
                />
              </div>
            </motion.div>

            {/* Golden Magic Swirl Ribbon */}
            <MagicSwirlCanvas active={showSceneLayers} />

            {/* Floating Candles across 3 depth layers (rush upward on "Open the Letter") */}
            <FloatingCandles active rushOut={phase === 'leaving'} />

            {/* Layer 3: Foreground pine silhouettes framing bottom corners */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 24 }}
              animate={showSceneLayers ? { opacity: 0.92, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[14]"
            >
              <div ref={treeLayerRef} className="w-full transition-transform duration-150 ease-out">
                <svg
                  viewBox="0 0 1200 180"
                  preserveAspectRatio="none"
                  className="h-24 w-full sm:h-36"
                >
                  <path
                    d="M0,180 L0,90 L38,132 L68,66 L104,124 L138,84 L182,148 L240,126 L320,164 L880,164 L960,122 L1018,144 L1062,82 L1098,126 L1132,68 L1164,132 L1200,88 L1200,180 Z"
                    fill="#030712"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Central Title + CTA Stack */}
            <div className="relative z-20 flex w-full flex-col items-center">
              <GoldTitleReveal visible />

              <AnimatePresence>
                {showSceneLayers && (
                  <motion.div
                    key="intro-open-cta"
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.94 }}
                    animate={
                      phase === 'leaving'
                        ? { opacity: 0, scale: 1.08 }
                        : { opacity: 1, y: 0, scale: 1 }
                    }
                    transition={{
                      duration: phase === 'leaving' ? 0.35 : 0.8,
                      delay: phase === 'leaving' ? 0 : 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mt-9 flex flex-col items-center gap-3 sm:mt-11"
                  >
                    <MagneticButton
                      onClick={handleOpenLetter}
                      className="animate-gold-glow inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-8 py-3.5 font-display text-xs font-bold tracking-[0.2em] text-[#f4e8c1] uppercase shadow-xl sm:text-sm"
                    >
                      <MailOpen className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
                      <span>Open the Letter</span>
                      <Sparkles className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
                    </MagneticButton>
                    <p className="font-serif-ornate text-xs tracking-[0.18em] text-[#f4e8c1]/80 italic sm:text-sm">
                      {isTouch
                        ? 'Tap the golden snitch for a surprise chime'
                        : 'Move your cursor to guide the snitch • Tap it for a chime'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Returning Interactive Follower Golden Snitch */}
            <FollowerSnitch active={phase === 'scene'} />

            {/* Golden flash transition dissolving cleanly into EnchantedEntrance */}
            <AnimatePresence>
              {phase === 'leaving' && (
                <motion.div
                  key="intro-golden-flash"
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.25 }}
                  animate={{ opacity: [0, 0.96, 0.88], scale: [0.25, 2.5, 4] }}
                  transition={{ duration: shouldReduceMotion ? 0.25 : 0.78, ease: 'easeOut' }}
                  className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center"
                >
                  <div
                    className="h-[75vmax] w-[75vmax] rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255, 248, 220, 0.98) 0%, rgba(242, 213, 114, 0.72) 28%, rgba(212, 175, 55, 0.24) 55%, transparent 74%)',
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
