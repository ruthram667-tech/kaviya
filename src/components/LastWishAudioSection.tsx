import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Headphones, Lock, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { LAST_WISH_AUDIO } from '../data/storyContent';
import {
  CinematicSectionReveal,
  AnimatedLetterHeading,
  MagneticButton,
} from './ScrollEffects';

interface LastWishAudioSectionProps {
  onVoiceStart?: () => void;
  onVoiceStop?: () => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const WAVE_BARS = [14, 24, 18, 32, 22, 36, 20, 28, 16, 30, 24, 18, 28, 14];

export const LastWishAudioSection: React.FC<LastWishAudioSectionProps> = ({
  onVoiceStart,
  onVoiceStop,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const onVoiceStartRef = useRef(onVoiceStart);
  const onVoiceStopRef = useRef(onVoiceStop);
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

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      if (!audio.paused) {
        audio.pause();
        onVoiceStopRef.current?.();
      }
    };
  }, []);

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

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="last-wish"
      className="relative z-10 mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16"
    >
      <CinematicSectionReveal>
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/85 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
            <Headphones className="h-3.5 w-3.5 text-[#f2d572]" />
            {LAST_WISH_AUDIO.eyebrow}
          </span>
          <AnimatedLetterHeading
            text={LAST_WISH_AUDIO.title}
            as="h2"
            className="font-display mt-4 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
          <p className="font-body mt-3 text-lg text-[#f4e8c1]/80 sm:text-xl">
            {LAST_WISH_AUDIO.subtitle}
          </p>
        </div>

        <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border-2 border-[#d4af37]/70 bg-gradient-to-b from-[#171d2d]/95 via-[#111521]/95 to-[#0b0e14]/95 p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.75),0_0_42px_rgba(212,175,55,0.16)] sm:p-9">
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#d4af37]/25" />

          {/* Hidden native audio element playing the uploaded MP4 voice wish */}
          <audio
            ref={audioRef}
            src={LAST_WISH_AUDIO.audioSrc}
            preload="metadata"
            playsInline
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#740001]/50 bg-[#740001]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#f4e8c1]/90 uppercase">
              <Lock className="h-3 w-3 text-[#f2d572]" />
              <span>{LAST_WISH_AUDIO.privateReminder}</span>
            </div>

            {/* Animated Golden Waveform Visualizer */}
            <div
              aria-hidden="true"
              className="mt-7 flex h-12 items-center justify-center gap-1.5"
            >
              {WAVE_BARS.map((baseH, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    isPlaying && !shouldReduceMotion
                      ? {
                          scaleY: [0.35, 1.15, 0.5, 1, 0.4],
                          opacity: [0.65, 1, 0.75, 1, 0.65],
                        }
                      : { scaleY: 0.42, opacity: 0.45 }
                  }
                  transition={{
                    duration: 0.9 + (idx % 4) * 0.16,
                    delay: idx * 0.05,
                    repeat: isPlaying ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                  style={{ height: `${baseH}px`, transformOrigin: 'center' }}
                  className="w-1.5 rounded-full bg-gradient-to-t from-[#d4af37] to-[#fff2ba]"
                />
              ))}
            </div>

            {/* Play / Pause / Replay Magnetic Button */}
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

            {/* Progress Bar & Time */}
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
              {LAST_WISH_AUDIO.duckingHint}
            </p>
          </div>
        </div>
      </CinematicSectionReveal>
    </section>
  );
};
