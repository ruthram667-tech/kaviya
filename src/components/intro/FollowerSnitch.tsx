import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { rafHub } from '../../utils/rafHub';
import { magicalAudio } from '../../utils/magicalAudio';
import { getDeviceTier } from '../../hooks/useDeviceTier';

interface FollowerSnitchProps {
  active: boolean;
}

interface BurstDot {
  id: number;
  x: number;
  y: number;
}

/**
 * Interactive Golden Snitch that smoothly follows the mouse cursor or finger
 * via lerp (and orbits gracefully when idle). Tapping triggers a golden spark
 * burst, chime sound, and subtle haptic pulse. Runs strictly on shared rafHub.
 */
export const FollowerSnitch: React.FC<FollowerSnitchProps> = ({ active }) => {
  const shouldReduceMotion = useReducedMotion();
  const snitchRef = useRef<HTMLButtonElement | null>(null);
  const trailRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [bursts, setBursts] = useState<BurstDot[]>([]);
  const burstIdRef = useRef(0);

  useEffect(() => {
    if (!active || shouldReduceMotion || typeof window === 'undefined') return;

    const tier = getDeviceTier();
    let targetX = window.innerWidth * 0.72;
    let targetY = window.innerHeight * 0.34;
    let x = targetX;
    let y = targetY;
    let lastPointerTime = 0;

    const history: Array<{ x: number; y: number }> = Array.from(
      { length: tier === 'low' ? 4 : 6 },
      () => ({ x, y }),
    );
    let lastHistPush = 0;

    const updateTarget = (clientX: number, clientY: number) => {
      // Keep inside safe visual margins
      targetX = Math.max(36, Math.min(window.innerWidth - 36, clientX + 26));
      targetY = Math.max(48, Math.min(window.innerHeight - 80, clientY - 22));
      lastPointerTime = performance.now();
    };

    const onPointerMove = (e: PointerEvent) => {
      updateTarget(e.clientX, e.clientY);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        updateTarget(e.clientX, e.clientY);
      }
    };

    const unsubscribe = rafHub.subscribe((now, dt) => {
      const idleSec = (now - lastPointerTime) / 1000;
      if (lastPointerTime === 0 || idleSec > 3.2) {
        const t = now / 1000;
        targetX = window.innerWidth * (0.5 + Math.sin(t * 0.55) * 0.28);
        targetY = window.innerHeight * (0.34 + Math.sin(t * 1.1) * 0.12);
      }

      const prevX = x;
      const lerp = Math.min(1, dt * 4.4);
      x += (targetX - x) * lerp;
      y += (targetY - y) * lerp;
      const tilt = Math.max(-18, Math.min(18, (x - prevX) * 1.4));

      if (snitchRef.current) {
        snitchRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;
      }

      if (now - lastHistPush > 45) {
        lastHistPush = now;
        history.pop();
        history.unshift({ x, y });
        trailRefs.current.forEach((dot, idx) => {
          const pt = history[idx];
          if (dot && pt) {
            const fade = Math.max(0.08, 0.72 - idx * 0.12);
            const scale = Math.max(0.28, 1 - idx * 0.14);
            dot.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
            dot.style.opacity = fade.toFixed(2);
          }
        });
      }
    });

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [active, shouldReduceMotion]);

  if (!active) return null;

  const handleTapSnitch = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    magicalAudio.playSnitchChime();
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(12);
      } catch {
        // ignore unsupported vibration API
      }
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const id = ++burstIdRef.current;
    setBursts((prev) => [
      ...prev.slice(-2),
      { id, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
    ]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 850);
  };

  return (
    <>
      {/* Trailing golden sparkles */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[29]">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span
              key={idx}
              ref={(el) => {
                trailRefs.current[idx] = el;
              }}
              style={{ opacity: 0 }}
              className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#fff1b8]"
            />
          ))}
        </div>
      )}

      {/* Golden burst rings when Snitch is tapped */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[31]">
        {bursts.map((b) => (
          <div
            key={b.id}
            style={{ left: b.x, top: b.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7].map((ray) => {
              const a = (ray / 8) * Math.PI * 2;
              return (
                <motion.span
                  key={ray}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{
                    x: Math.cos(a) * 48,
                    y: Math.sin(a) * 48,
                    opacity: 0,
                    scale: 0.2,
                  }}
                  transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-2 w-2 rounded-full bg-[#f2d572]"
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Interactive Golden Snitch (>=48x48px tap target) */}
      <motion.button
        ref={snitchRef}
        type="button"
        onClick={handleTapSnitch}
        aria-label="Tap the Golden Snitch for a magical chime"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        style={
          shouldReduceMotion
            ? { right: '14%', top: '28%' }
            : { left: 0, top: 0, transform: 'translate3d(72vw, 34vh, 0) translate(-50%, -50%)' }
        }
        className="fixed z-30 flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d572]"
      >
        <span className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-14 w-14 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(242, 213, 114, 0.45) 0%, transparent 72%)',
            }}
          />
          <motion.svg
            width="28"
            height="14"
            viewBox="0 0 28 14"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: [-24, 22, -24] }}
            transition={{ duration: 0.14, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'right center' }}
            className="-mr-1.5"
          >
            <path
              d="M27 8 C20 1, 9 0, 1 5 C7 9, 17 12, 27 8 Z"
              fill="#e9f2ff"
              fillOpacity="0.88"
              stroke="#c9d8ee"
              strokeWidth="0.7"
            />
          </motion.svg>
          <span
            className="relative z-10 h-5 w-5 rounded-full border border-[#fff6d1]"
            style={{
              background:
                'radial-gradient(circle at 32% 30%, #fff9db 0%, #f2d572 44%, #8a6a1f 100%)',
            }}
          />
          <motion.svg
            width="28"
            height="14"
            viewBox="0 0 28 14"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: [24, -22, 24] }}
            transition={{ duration: 0.14, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'left center' }}
            className="-ml-1.5"
          >
            <path
              d="M1 8 C8 1, 19 0, 27 5 C21 9, 11 12, 1 8 Z"
              fill="#e9f2ff"
              fillOpacity="0.88"
              stroke="#c9d8ee"
              strokeWidth="0.7"
            />
          </motion.svg>
        </span>
      </motion.button>
    </>
  );
};
