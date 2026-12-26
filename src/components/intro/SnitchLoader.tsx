import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { rafHub } from '../../utils/rafHub';
import { useDeviceTier, scaleParticles } from '../../hooks/useDeviceTier';

interface SnitchLoaderProps {
  /** Fired right after progress reaches 100% (before exit finishes) */
  onExitStart: () => void;
  /** Fired once the Snitch finishes spinning, flashing, and zipping away */
  onComplete: () => void;
  /** Only starts the real asset load & minimum 2.5s timer when active */
  active: boolean;
}

const MIN_LOAD_MS = 2600;
const EXIT_MS = 1000;

const PRELOAD_IMAGE_URLS = [
  './images/hogwarts.webp',
  './images/sorting-hat.webp',
  './images/owl-frame-1.webp',
  './images/owl-frame-2.webp',
];

const TRAIL_DOTS = [0, 1, 2, 3, 4, 5, 6, 7];

function formatSpacedPercent(n: number): string {
  const clamped = Math.max(0, Math.min(100, Math.round(n)));
  return clamped.toString().padStart(3, '0').split('').join(' ');
}

/**
 * Full-screen deep-navy loader with an engraved SVG Golden Snitch hovering and
 * flapping silver wings above a real, monotonically eased percentage counter
 * tied to fonts, images, and audio readiness (min 2.6s).
 */
export const SnitchLoader: React.FC<SnitchLoaderProps> = ({
  onExitStart,
  onComplete,
  active,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const tier = useDeviceTier();
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);

  const onExitStartRef = useRef(onExitStart);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onExitStartRef.current = onExitStart;
    onCompleteRef.current = onComplete;
  }, [onExitStart, onComplete]);

  // Subtle drifting ambient dust specks scaled by device tier
  const dustSpecks = useMemo(() => {
    const count = scaleParticles(26, tier);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${((i * 37.3 + 11) % 94) + 3}%`,
      top: `${((i * 53.7 + 7) % 92) + 4}%`,
      size: 1.2 + (i % 3) * 0.7,
      duration: 5.2 + (i % 5) * 1.1,
      delay: (i % 7) * 0.45,
    }));
  }, [tier]);

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    let maxShown = 0;
    let loadedUnits = 0;
    const totalUnits = PRELOAD_IMAGE_URLS.length + 2; // images + fonts + audio metadata probe
    const startTime = performance.now();
    let exitStarted = false;
    let exitTimer = 0;

    const markUnit = () => {
      loadedUnits = Math.min(totalUnits, loadedUnits + 1);
    };

    // 1. Preload critical entrance/next-stage images
    PRELOAD_IMAGE_URLS.forEach((src) => {
      const img = new Image();
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        markUnit();
      };
      img.onload = done;
      img.onerror = done;
      img.src = src;
      window.setTimeout(done, 2400);
    });

    // 2. Track web font readiness
    if (document.fonts && document.fonts.ready) {
      let fontDone = false;
      const finishFont = () => {
        if (fontDone) return;
        fontDone = true;
        markUnit();
      };
      void document.fonts.ready.then(finishFont).catch(finishFont);
      window.setTimeout(finishFont, 2200);
    } else {
      markUnit();
    }

    // 3. Lightweight audio readiness probe (never stalls if offline/blocked)
    const audioProbe = document.createElement('audio');
    audioProbe.preload = 'metadata';
    let audioDone = false;
    const finishAudio = () => {
      if (audioDone) return;
      audioDone = true;
      audioProbe.removeAttribute('src');
      markUnit();
    };
    audioProbe.addEventListener('loadedmetadata', finishAudio, { once: true });
    audioProbe.addEventListener('canplay', finishAudio, { once: true });
    audioProbe.addEventListener('error', finishAudio, { once: true });
    audioProbe.src = './audio/theme.mp3';
    window.setTimeout(finishAudio, 2200);

    // Smooth monotonic progress loop routed through shared rafHub
    const minDuration = shouldReduceMotion ? 900 : MIN_LOAD_MS;

    const unsubscribe = rafHub.subscribe((now) => {
      if (cancelled || exitStarted) return;

      const elapsed = now - startTime;
      const timeProgress = Math.min(1, elapsed / minDuration);
      const easedTime = 1 - Math.pow(1 - timeProgress, 2.1);
      const assetProgress = loadedUnits / totalUnits;

      // Blend real loading with smooth floor, strictly never jumping backwards
      const rawTarget = Math.min(1, Math.min(easedTime, 0.25 + assetProgress * 0.75));
      const smoothNext = maxShown + (rawTarget - maxShown) * 0.14;
      const nextVal = Math.max(maxShown, timeProgress >= 1 && assetProgress >= 1 ? 1 : smoothNext);

      maxShown = nextVal;
      setPercent(Math.min(100, Math.round(nextVal * 100)));

      if (timeProgress >= 1 && (assetProgress >= 1 || elapsed >= minDuration + 1400)) {
        exitStarted = true;
        setPercent(100);
        setExiting(true);
        onExitStartRef.current();
        unsubscribe();
        exitTimer = window.setTimeout(() => {
          if (!cancelled) onCompleteRef.current();
        }, shouldReduceMotion ? 260 : EXIT_MS);
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
      if (exitTimer) window.clearTimeout(exitTimer);
      audioProbe.removeEventListener('loadedmetadata', finishAudio);
      audioProbe.removeEventListener('canplay', finishAudio);
      audioProbe.removeEventListener('error', finishAudio);
    };
  }, [active, shouldReduceMotion]);

  return (
    <div
      className="fixed inset-0 z-20 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 48%, #0c1730 0%, #050b1a 48%, #02040a 100%)',
      }}
      aria-label="Loading magical birthday experience"
    >
      {/* Subtle drifting golden dust specks */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {dustSpecks.map((d) => (
            <motion.span
              key={d.id}
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
              }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.08, 0.34, 0.08],
              }}
              transition={{
                duration: d.duration,
                delay: d.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#f2d572]"
            />
          ))}
        </div>
      )}

      {/* Golden flash burst on Snitch exit */}
      {exiting && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.25, opacity: 0.85 }}
          animate={{ scale: 3.1, opacity: 0 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-44 w-44 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 246, 204, 0.92) 0%, rgba(212, 175, 55, 0.48) 42%, transparent 74%)',
          }}
        />
      )}

      {/* Curved golden sparkle trail left behind on Snitch exit */}
      {exiting && !shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {TRAIL_DOTS.map((i) => (
            <motion.span
              key={i}
              initial={{ x: '0vw', y: '0vh', opacity: 0, scale: 0.4 }}
              animate={{
                x: `${(i + 1) * 6.5}vw`,
                y: `${-Math.pow(i + 1, 1.35) * 3.1}vh`,
                opacity: [0, 0.95, 0],
                scale: [0.5, 1.15, 0.2],
              }}
              transition={{
                duration: 0.7,
                delay: i * 0.045,
                ease: 'easeOut',
              }}
              style={{ left: '50%', top: '48%' }}
              className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff1b8]"
            />
          ))}
        </div>
      )}

      {/* Center Golden Snitch */}
      <motion.div
        animate={
          exiting
            ? shouldReduceMotion
              ? { opacity: 0 }
              : {
                  x: ['0vw', '14vw', '56vw'],
                  y: ['0vh', '-14vh', '-54vh'],
                  rotate: [0, 360, 720],
                  scale: [1, 1.25, 0.35],
                  opacity: [1, 1, 0],
                }
            : shouldReduceMotion
              ? { opacity: 1 }
              : {
                  y: [0, -10, 0],
                  rotate: [-3, 3, -3],
                  opacity: 1,
                }
        }
        transition={
          exiting
            ? { duration: shouldReduceMotion ? 0.25 : 0.92, ease: [0.36, 0, 0.66, 1] }
            : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative flex items-center justify-center"
      >
        {/* Soft opacity-only gold pulsing glow behind Snitch */}
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? { opacity: 0.4 } : { opacity: [0.28, 0.65, 0.28] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute h-32 w-32 rounded-full sm:h-36 sm:w-36"
          style={{
            background:
              'radial-gradient(circle, rgba(242, 213, 114, 0.52) 0%, rgba(212, 175, 55, 0.14) 50%, transparent 74%)',
          }}
        />

        {/* Delicate flapping silver-gold Snitch wings (~7 flaps/sec) */}
        <div className="relative flex items-center justify-center">
          <motion.svg
            width="64"
            height="30"
            viewBox="0 0 64 30"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: [-26, 22, -26] }}
            transition={{ duration: 0.14, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'right center' }}
            className="-mr-2.5 h-auto w-14 sm:w-16"
          >
            <path
              d="M62 18 C48 4, 24 0, 2 7 C14 14, 34 22, 62 18 Z"
              fill="#e9f2ff"
              fillOpacity="0.86"
              stroke="#c9d8ee"
              strokeWidth="0.9"
            />
            <path d="M58 17 L18 10 M52 18 L24 16 M46 19 L34 20" stroke="#9db2cf" strokeWidth="0.6" opacity="0.65" />
          </motion.svg>

          {/* Engraved Metallic Gold Sphere */}
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            aria-hidden="true"
            className="relative z-10 h-9 w-9 sm:h-10 sm:w-10"
          >
            <defs>
              <radialGradient id="loaderSnitchGold" cx="32%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#fff8d6" />
                <stop offset="38%" stopColor="#f2d572" />
                <stop offset="72%" stopColor="#c49424" />
                <stop offset="100%" stopColor="#6e4f0e" />
              </radialGradient>
            </defs>
            <circle cx="20" cy="20" r="18" fill="url(#loaderSnitchGold)" />
            {/* Engraved interlocking seams */}
            <path d="M5 17 Q20 11 35 17" fill="none" stroke="#6d4c0d" strokeWidth="1" opacity="0.7" />
            <path d="M5 23 Q20 29 35 23" fill="none" stroke="#6d4c0d" strokeWidth="1" opacity="0.7" />
            <path d="M12 6 Q20 20 12 34" fill="none" stroke="#fff3c4" strokeWidth="0.8" opacity="0.45" />
            <path d="M28 6 Q20 20 28 34" fill="none" stroke="#6d4c0d" strokeWidth="0.9" opacity="0.5" />
          </svg>

          <motion.svg
            width="64"
            height="30"
            viewBox="0 0 64 30"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: [26, -22, 26] }}
            transition={{ duration: 0.14, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'left center' }}
            className="-ml-2.5 h-auto w-14 sm:w-16"
          >
            <path
              d="M2 18 C16 4, 40 0, 62 7 C50 14, 30 22, 2 18 Z"
              fill="#e9f2ff"
              fillOpacity="0.86"
              stroke="#c9d8ee"
              strokeWidth="0.9"
            />
            <path d="M6 17 L46 10 M12 18 L40 16 M18 19 L30 20" stroke="#9db2cf" strokeWidth="0.6" opacity="0.65" />
          </motion.svg>
        </div>
      </motion.div>

      {/* Spaced Minimal Cinzel Percentage Counter (e.g. "0 4 7") */}
      <motion.p
        role="progressbar"
        aria-label="Loading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        animate={{ opacity: exiting ? 0 : 0.94, y: exiting ? 12 : 0 }}
        transition={{ duration: 0.35 }}
        className="font-display mt-10 text-base font-medium tracking-[0.42em] text-[#f4e8c1] sm:text-lg"
      >
        {formatSpacedPercent(percent)}
      </motion.p>
    </div>
  );
};
