import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface RealisticSnowyOwlProps {
  className?: string;
  /** Optional subtle 3D banking angle (deg) */
  bankRotateY?: number;
}

const FRAME_URLS = [
  './images/owl-frame-1.png', // 0: Upstroke peak
  './images/owl-frame-2.png', // 1: Mid-downstroke
  './images/owl-frame-3.png', // 2: Deep downstroke
  './images/owl-frame-4.png', // 3: Arched soaring recovery
];

/**
 * Natural Snowy Owl cadence:
 * 3 crisp wingbeats (~0.45s each) followed by a serene soaring glide (~1.2s).
 * [frameIndex, durationMs, verticalLiftPx]
 */
const FLIGHT_SEQUENCE: Array<[number, number, number]> = [
  [0, 115, 2],
  [1, 100, 0],
  [2, 120, -6],
  [3, 110, -4],

  [0, 115, 2],
  [1, 100, 0],
  [2, 120, -6],
  [3, 110, -4],

  [0, 115, 2],
  [1, 100, 0],
  [2, 120, -6],
  [3, 520, -5], // Soaring glide phase 1
  [1, 560, -2], // Soaring glide phase 2
];

/**
 * Multi-frame photorealistic Snowy Owl flying animation.
 * All 4 pre-aligned transparent frames stay mounted and preloaded; a lightweight
 * requestAnimationFrame loop swaps frame opacity directly on DOM refs (0 React re-renders,
 * 0 translucent ghosting, pauses automatically when tab is hidden).
 */
export const RealisticSnowyOwl: React.FC<RealisticSnowyOwlProps> = ({
  className = 'w-56 h-auto',
  bankRotateY = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const frameRefs = useRef<Array<HTMLImageElement | null>>([]);
  const liftRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      frameRefs.current.forEach((img, idx) => {
        if (img) img.style.opacity = idx === 1 ? '1' : '0';
      });
      return;
    }

    let stepIdx = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let isPaused = document.hidden;

    const applyFrame = (idx: number) => {
      const [frameIdx, , liftY] = FLIGHT_SEQUENCE[idx];
      frameRefs.current.forEach((img, i) => {
        if (img) img.style.opacity = i === frameIdx ? '1' : '0';
      });
      if (liftRef.current) {
        liftRef.current.style.transform = `translate3d(0, ${liftY}px, 0)`;
      }
    };

    applyFrame(0);

    const handleVisibility = () => {
      if (document.hidden) {
        isPaused = true;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        isPaused = false;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      if (isPaused) return;
      const dt = Math.min(now - lastTime, 100);
      lastTime = now;
      elapsed += dt;

      const currentDuration = FLIGHT_SEQUENCE[stepIdx][1];
      if (elapsed >= currentDuration) {
        elapsed -= currentDuration;
        stepIdx = (stepIdx + 1) % FLIGHT_SEQUENCE.length;
        applyFrame(stepIdx);
      }

      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    if (!isPaused) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      className={`relative aspect-[13/12] select-none ${className}`}
      style={{ perspective: '800px' }}
      aria-hidden="true"
    >
      <div
        className="relative h-full w-full"
        style={
          bankRotateY !== 0
            ? { transformStyle: 'preserve-3d', transform: `rotateY(${bankRotateY}deg)` }
            : undefined
        }
      >
        <div
          ref={liftRef}
          className="relative h-full w-full transition-transform duration-150 ease-out"
        >
          {FRAME_URLS.map((src, idx) => (
            <img
              key={src}
              ref={(el) => {
                frameRefs.current[idx] = el;
              }}
              src={src}
              alt=""
              loading="eager"
              decoding="sync"
              draggable={false}
              style={{ opacity: idx === (shouldReduceMotion ? 1 : 0) ? 1 : 0 }}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.72)]"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
