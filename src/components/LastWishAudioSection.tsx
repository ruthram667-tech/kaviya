import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Headphones,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  KeyRound,
  Sparkles,
  Eye,
  EyeOff,
  Feather,
} from 'lucide-react';
import { LAST_WISH_AUDIO } from '../data/storyContent';
import { magicalAudio } from '../utils/magicalAudio';
import { rafHub } from '../utils/rafHub';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import { KeepsakeCard } from './KeepsakeCard';
import {
  CinematicSectionReveal,
  AnimatedLetterHeading,
  MagneticButton,
} from './ScrollEffects';

const MaraudersMapInkBanner = lazy(() => import('./hp-fx/MaraudersMapInkBanner'));

interface LastWishAudioSectionProps {
  onVoiceStart?: () => void;
  onVoiceStop?: () => void;
  quizTags?: string[];
}

interface TapBurst {
  id: number;
  x: number;
  y: number;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const WAVE_BARS = [14, 24, 18, 32, 22, 36, 20, 28, 16, 30, 24, 18, 28, 14];
const connectedAudioNodes = new WeakMap<HTMLAudioElement, { ctx: AudioContext; analyser: AnalyserNode }>();

export const LastWishAudioSection: React.FC<LastWishAudioSectionProps> = ({
  onVoiceStart,
  onVoiceStop,
  quizTags = [],
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const barRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const onVoiceStartRef = useRef(onVoiceStart);
  const onVoiceStopRef = useRef(onVoiceStop);
  const burstSeqRef = useRef(0);

  const [unlocked, setUnlocked] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [showCode, setShowCode] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [tapBursts, setTapBursts] = useState<TapBurst[]>([]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    onVoiceStartRef.current = onVoiceStart;
    onVoiceStopRef.current = onVoiceStop;
  }, [onVoiceStart, onVoiceStop]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTime = () => setCurrentTime(audio.currentTime);
    const handleLoaded = () => setDuration(audio.duration || 0);
    const handleEnded = () => {
      setIsPlaying(false);
      setHasFinished(true);
      onVoiceStopRef.current?.();
    };
    const handlePause = () => {
      setIsPlaying(false);
      onVoiceStopRef.current?.();
    };
    const handleVisibility = () => {
      if (document.hidden && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
        onVoiceStopRef.current?.();
      }
    };

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (!audio.paused) {
        audio.pause();
        onVoiceStopRef.current?.();
      }
    };
  }, [unlocked]);

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedDigits = passcode.replace(/\D/g, '');
    if (cleanedDigits === LAST_WISH_AUDIO.passwordDigits) {
      setErrorMsg('');
      setUnlocked(true);
      magicalAudio.playAlohomora();
    } else {
      setErrorMsg(LAST_WISH_AUDIO.wrongPasswordText);
      setShakeKey((k) => k + 1);
      magicalAudio.playSnapeNote();
    }
  };

  // Safe Web Audio AnalyserNode pulse driving waveform bars while voice plays (fallback-safe)
  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const audio = audioRef.current;
    if (!audio) return;

    let analyser: AnalyserNode | null = null;
    try {
      const existing = connectedAudioNodes.get(audio);
      if (existing) {
        analyser = existing.analyser;
        if (existing.ctx.state === 'suspended') {
          void existing.ctx.resume().catch(() => {});
        }
      } else {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const src = ctx.createMediaElementSource(audio);
          const node = ctx.createAnalyser();
          node.fftSize = 64;
          src.connect(node);
          node.connect(ctx.destination);
          connectedAudioNodes.set(audio, { ctx, analyser: node });
          analyser = node;
        }
      }
    } catch {
      analyser = null;
    }

    const bins = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;

    const unsubscribe = rafHub.subscribe((now) => {
      if (analyser && bins) {
        analyser.getByteFrequencyData(bins);
      }
      barRefs.current.forEach((bar, i) => {
        if (!bar) return;
        const val = bins
          ? bins[i % bins.length] / 255
          : 0.35 + 0.55 * Math.abs(Math.sin(now * 0.006 + i * 0.55));
        const scale = 0.32 + val * 0.95;
        bar.style.transform = `scaleY(${scale.toFixed(2)})`;
        bar.style.opacity = (0.5 + val * 0.5).toFixed(2);
      });
    });

    return () => {
      unsubscribe();
    };
  }, [isPlaying, shouldReduceMotion]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      onVoiceStopRef.current?.();
      return;
    }

    if (hasFinished) {
      audio.currentTime = 0;
      setHasFinished(false);
    }

    onVoiceStartRef.current?.();
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      onVoiceStopRef.current?.();
    }
  };

  const handleSkyTap = (e: React.MouseEvent<HTMLElement>) => {
    if (!unlocked || shouldReduceMotion) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, input, a')) return;
    const id = ++burstSeqRef.current;
    setTapBursts((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
    window.setTimeout(() => {
      setTapBursts((prev) => prev.filter((b) => b.id !== id));
    }, 950);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="last-wish"
      onClick={handleSkyTap}
      className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16"
    >
      {/* Warm Candlelight Mood Shift when vault unlocks & voice audio plays */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: unlocked ? (isPlaying ? 0.92 : 0.62) : 0 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(212, 148, 48, 0.28) 0%, rgba(116, 48, 18, 0.22) 48%, rgba(12, 8, 6, 0.6) 100%)',
        }}
      />

      {/* Tap-Anywhere Golden Sky Fireworks inside Final Wish */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {tapBursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7].map((ray) => {
              const angle = (ray / 8) * Math.PI * 2;
              return (
                <motion.span
                  key={ray}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * 58,
                    y: Math.sin(angle) * 58,
                    scale: [0.5, 1.2, 0.2],
                    opacity: [1, 0.95, 0],
                  }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-2 w-2 rounded-full bg-[#f2d572]"
                />
              );
            })}
          </div>
        ))}
      </div>
      <CinematicSectionReveal>
        {/* Marauder's Map Footprints & Self-Writing Ink Banner */}
        <Suspense fallback={null}>
          <MaraudersMapInkBanner />
        </Suspense>

        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/90 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
            <Headphones className="h-3.5 w-3.5 text-[#f2d572]" />
            {LAST_WISH_AUDIO.eyebrow}
          </span>
          <AnimatedLetterHeading
            text={LAST_WISH_AUDIO.title}
            as="h2"
            trigger="mount"
            className="font-display mt-4 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
          <p className="font-body mt-3 text-lg text-[#f4e8c1]/80 sm:text-xl">
            {LAST_WISH_AUDIO.subtitle}
          </p>
        </div>

        <div
          className={`relative mx-auto overflow-hidden rounded-3xl border-2 border-[#d4af37]/70 bg-gradient-to-b from-[#171d2d]/95 via-[#111521]/95 to-[#0b0e14]/95 p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.75)] transition-all duration-500 sm:p-9 ${
            unlocked ? 'max-w-2xl' : 'max-w-xl'
          }`}
        >
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#d4af37]/25" />

          {unlocked && (
            <SparkleConfettiBurst active count={24} spread={180} originY="35%" />
          )}

          <AnimatePresence mode="wait">
            {!unlocked ? (
              /* PASSWORD GATE ("12 27 2007") */
              <motion.form
                key="vault-locked"
                onSubmit={handleUnlockSubmit}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 flex flex-col items-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d4af37]/65 bg-[#740001]/35 shadow-[0_0_24px_rgba(212,175,55,0.22)]">
                  <Lock className="h-7 w-7 text-[#f2d572]" />
                </div>

                <h3 className="font-display text-xl font-bold text-[#f4e8c1] sm:text-2xl">
                  {LAST_WISH_AUDIO.lockedTitle}
                </h3>

                <p className="font-body mt-2 max-w-md text-base text-[#f4e8c1]/80 sm:text-lg">
                  {LAST_WISH_AUDIO.lockedSubtitle}
                </p>

                <motion.div
                  key={shakeKey}
                  animate={
                    shakeKey > 0 && !shouldReduceMotion
                      ? { x: [0, -8, 8, -6, 6, 0] }
                      : undefined
                  }
                  transition={{ duration: 0.38 }}
                  className="mt-6 w-full max-w-xs"
                >
                  <div className="relative flex items-center">
                    <input
                      type={showCode ? 'text' : 'password'}
                      inputMode="numeric"
                      value={passcode}
                      onChange={(e) => {
                        setPasscode(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder={LAST_WISH_AUDIO.passwordPlaceholder}
                      aria-label="Enter secret date password to unlock final birthday wish"
                      className="min-h-[48px] w-full rounded-xl border-2 border-[#d4af37]/50 bg-[#0b0e14]/92 py-3 pr-12 pl-4 text-center font-display text-base font-bold tracking-[0.2em] text-[#f2d572] placeholder-[#f4e8c1]/55 focus:border-[#f2d572] focus:outline-none sm:text-lg"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCode((s) => !s)}
                      aria-label={showCode ? 'Hide password' : 'Show password'}
                      className="absolute right-1 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-[#d4af37]/85 focus-visible:outline-2 focus-visible:outline-[#f2d572] md:hover:text-[#f2d572]"
                    >
                      {showCode ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <p className="font-body mt-2 text-xs italic text-[#d4af37]/80">
                    {LAST_WISH_AUDIO.passwordHint}
                  </p>
                </motion.div>

                {errorMsg && (
                  <p className="font-body mt-3 max-w-sm rounded-lg border border-[#9e1b1d]/50 bg-[#740001]/25 px-3 py-2 text-sm text-[#f4a8a8]">
                    {errorMsg}
                  </p>
                )}

                <MagneticButton
                  type="submit"
                  className="animate-gold-glow mt-6 inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-8 py-3 font-display text-sm font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572]"
                >
                  <KeyRound className="h-4 w-4 text-[#f2d572]" />
                  <span>{LAST_WISH_AUDIO.unlockButtonLabel}</span>
                  <Sparkles className="h-4 w-4 text-[#f2d572]" />
                </MagneticButton>
              </motion.form>
            ) : (
              /* UNLOCKED PERSONAL VOICE WISH PLAYER */
              <motion.div
                key="vault-unlocked"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="relative z-10 flex flex-col items-center"
              >
                <audio
                  ref={audioRef}
                  src={LAST_WISH_AUDIO.audioSrc}
                  preload="none"
                  playsInline
                />

                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#1a472a]/70 bg-[#1a472a]/35 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#84d9a2] uppercase">
                  <Sparkles className="h-3 w-3 text-[#f2d572]" />
                  <span>Unlocked • {LAST_WISH_AUDIO.privateReminder}</span>
                </div>

                {/* Personal Heartfelt Note: "Unakkaga Mattum" (Private inside 12 27 2007 vault) */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="parchment-surface relative mt-6 w-full rounded-2xl border-2 border-[#d4af37]/85 px-5 py-6 text-left sm:px-8 sm:py-7"
                >
                  <div className="flex items-center justify-center gap-2 border-b border-[#573d27]/20 pb-3 text-center">
                    <Feather className="h-4 w-4 text-[#740001]" />
                    <h3 className="font-serif-ornate text-2xl font-bold tracking-wide text-[#740001] sm:text-3xl">
                      {LAST_WISH_AUDIO.personalLetter.title}
                    </h3>
                    <Feather className="h-4 w-4 -scale-x-100 text-[#740001]" />
                  </div>

                  <div className="mt-4 space-y-4">
                    {LAST_WISH_AUDIO.personalLetter.paragraphs.map((para, idx) => (
                      <motion.p
                        key={idx}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.3 + idx * 0.28,
                          ease: 'easeOut',
                        }}
                        className="font-body text-base leading-relaxed font-medium text-[#2b1d12] sm:text-lg"
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  <motion.p
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.9, ease: 'easeOut' }}
                    className="font-serif-ornate mt-5 border-t border-[#573d27]/20 pt-4 text-center text-xl font-bold italic text-[#740001] sm:text-2xl"
                  >
                    {LAST_WISH_AUDIO.personalLetter.closingLine}
                  </motion.p>
                </motion.div>

                <p className="font-body mt-6 text-sm italic text-[#f2d572]/90 sm:text-base">
                  {LAST_WISH_AUDIO.personalLetter.voiceLeadIn}
                </p>

                {/* Audio-Reactive Golden Waveform Visualizer (AnalyserNode with safe fallback) */}
                <div
                  aria-hidden="true"
                  className="mt-4 flex h-12 items-center justify-center gap-1.5"
                >
                  {WAVE_BARS.map((baseH, idx) => (
                    <span
                      key={idx}
                      ref={(el) => {
                        barRefs.current[idx] = el;
                      }}
                      style={{
                        height: `${baseH}px`,
                        transformOrigin: 'center',
                        transform: 'scaleY(0.42)',
                        opacity: 0.45,
                      }}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[#d4af37] to-[#fff2ba] transition-[transform,opacity] duration-100"
                    />
                  ))}
                </div>

                <MagneticButton
                  onClick={handleTogglePlay}
                  className="animate-gold-glow mt-6 inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-8 py-3.5 font-display text-sm font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572] sm:text-base"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4 text-[#f2d572]" />
                      <span>{LAST_WISH_AUDIO.pauseLabel}</span>
                    </>
                  ) : hasFinished ? (
                    <>
                      <RotateCcw className="h-4 w-4 text-[#f2d572]" />
                      <span>{LAST_WISH_AUDIO.replayLabel}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-[#f2d572] text-[#f2d572]" />
                      <span>{LAST_WISH_AUDIO.playLabel}</span>
                    </>
                  )}
                </MagneticButton>

                <div className="mt-6 w-full max-w-sm">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#242c40]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#740001] via-[#d4af37] to-[#f2d572] transition-all duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs font-medium tracking-wider text-[#f4e8c1]/70">
                    <span>{formatTime(currentTime)}</span>
                    <span className="inline-flex items-center gap-1 text-[#d4af37]">
                      <Volume2 className="h-3 w-3" />
                      Headphones On
                    </span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                <p className="font-body mt-4 text-xs italic text-[#f4e8c1]/65 sm:text-sm">
                  {LAST_WISH_AUDIO.duckingHint} • Tap anywhere in the sky for sparkles!
                </p>

                {/* Personal Screenshot-Worthy Keepsake Card Using Her Quiz Vibe Tags */}
                <KeepsakeCard quizTags={quizTags} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CinematicSectionReveal>
    </section>
  );
};
