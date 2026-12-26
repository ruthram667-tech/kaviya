import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../../utils/rafHub';
import { getDeviceTier, getTierDpr, scaleParticles } from '../../hooks/useDeviceTier';

interface FloatingCandlesProps {
  /** Whether the candles are visible and rising */
  active: boolean;
  /** Accelerates candles sharply upward when transitioning into the letter */
  rushOut?: boolean;
}

interface Candle {
  x: number;
  y: number;
  depth: 0 | 1 | 2;
  scale: number;
  w: number;
  h: number;
  vy: number;
  swayPhase: number;
  swaySpeed: number;
  flickerPhase: number;
  alpha: number;
}

/**
 * Shared rafHub HTML5 canvas rendering 3 depth layers of tall white floating
 * taper candles with flickering flames and opacity-only warm halos.
 * Zero runtime CSS/canvas blur filters so mobile stays smoothly near 60fps.
 */
export const FloatingCandles: React.FC<FloatingCandlesProps> = ({
  active,
  rushOut = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rushRef = useRef(rushOut);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    rushRef.current = rushOut;
  }, [rushOut]);

  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!ctxAvailable(canvas)) return;
    const ctx = canvas.getContext('2d')!;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let tier = getDeviceTier();
    let dpr = getTierDpr(tier);
    let candles: Candle[] = [];
    let lastDraw = 0;

    const createCandle = (startY: number): Candle => {
      const r = Math.random();
      const depth: 0 | 1 | 2 = r < 0.45 ? 0 : r < 0.8 ? 1 : 2;
      const scale =
        depth === 0
          ? 0.42 + Math.random() * 0.18
          : depth === 1
            ? 0.68 + Math.random() * 0.24
            : 0.98 + Math.random() * 0.34;
      const w = 9 * scale;
      const h = (38 + Math.random() * 24) * scale;
      const vy =
        depth === 0
          ? 24 + Math.random() * 14
          : depth === 1
            ? 38 + Math.random() * 18
            : 54 + Math.random() * 26;
      const alpha = depth === 0 ? 0.42 : depth === 1 ? 0.72 : 0.94;
      return {
        x: Math.random() * width,
        y: startY,
        depth,
        scale,
        w,
        h,
        vy,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.7 + Math.random() * 0.9,
        flickerPhase: Math.random() * Math.PI * 2,
        alpha,
      };
    };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      tier = getDeviceTier();
      dpr = getTierDpr(tier);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = scaleParticles(110, tier);
      candles = Array.from({ length: count }, (_, i) => {
        // Stagger initial spawn cleanly beneath the viewport bottom for a lush rising wave
        const y = height + (i / count) * height * 1.15 - Math.random() * height * 0.25;
        return createCandle(y);
      }).sort((a, b) => a.depth - b.depth);
    };

    const drawCandle = (c: Candle, t: number) => {
      const sway = Math.sin(c.swayPhase) * (4 * c.scale);
      const cx = c.x + sway;
      const cy = c.y;
      const flicker = 0.86 + 0.14 * Math.sin(t * 7.5 + c.flickerPhase);
      const flameH = 13 * c.scale * flicker;
      const flameW = 5 * c.scale * (0.94 + 0.08 * Math.cos(t * 9.2 + c.flickerPhase));

      // Warm radial halo around flame (wider/softer for far candles — zero blur filter!)
      const haloR = (c.depth === 0 ? 34 : 26) * c.scale;
      const haloAlpha = (c.depth === 0 ? 0.18 : c.depth === 1 ? 0.28 : 0.36) * flicker;
      const halo = ctx.createRadialGradient(cx, cy - flameH * 0.45, 1, cx, cy - flameH * 0.45, haloR);
      halo.addColorStop(0, `rgba(255, 224, 130, ${haloAlpha})`);
      halo.addColorStop(0.5, `rgba(212, 160, 52, ${haloAlpha * 0.38})`);
      halo.addColorStop(1, 'rgba(11, 14, 20, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy - flameH * 0.45, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Candle wax body (tall white-cream taper)
      ctx.globalAlpha = c.alpha;
      const bodyGrad = ctx.createLinearGradient(cx - c.w / 2, cy, cx + c.w / 2, cy);
      bodyGrad.addColorStop(0, '#cfc4aa');
      bodyGrad.addColorStop(0.45, '#fffdf5');
      bodyGrad.addColorStop(1, '#c3b593');
      ctx.fillStyle = bodyGrad;
      ctx.fillRect(cx - c.w / 2, cy, c.w, c.h);

      // Tiny dark wick
      ctx.fillStyle = '#2b1d12';
      ctx.fillRect(cx - 0.6, cy - 3 * c.scale, 1.2, 3 * c.scale);

      // Teardrop flame gradient
      const flameGrad = ctx.createLinearGradient(cx, cy - flameH - 2 * c.scale, cx, cy);
      flameGrad.addColorStop(0, 'rgba(255, 152, 24, 0.92)');
      flameGrad.addColorStop(0.55, 'rgba(255, 220, 102, 0.98)');
      flameGrad.addColorStop(1, 'rgba(255, 252, 232, 1)');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(cx, cy - flameH - 2 * c.scale);
      ctx.quadraticCurveTo(cx + flameW, cy - flameH * 0.35, cx, cy - 1.5 * c.scale);
      ctx.quadraticCurveTo(cx - flameW, cy - flameH * 0.35, cx, cy - flameH - 2 * c.scale);
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    init();

    if (shouldReduceMotion) {
      ctx.clearRect(0, 0, width, height);
      const calm = candles.slice(0, 22);
      calm.forEach((c, i) => {
        c.y = height * (0.2 + (i % 5) * 0.16);
        drawCandle(c, 0);
      });
      return;
    }

    const unsubscribe = rafHub.subscribe((now, dt) => {
      if (tier === 'low' && now - lastDraw < 30) return;
      lastDraw = now;
      const t = now / 1000;
      const boost = rushRef.current ? 7.2 : 1;

      ctx.clearRect(0, 0, width, height);

      for (const c of candles) {
        c.y -= c.vy * boost * dt;
        c.swayPhase += c.swaySpeed * dt;

        if (c.y + c.h < -36 && !rushRef.current) {
          c.y = height + 24 + Math.random() * 80;
          c.x = Math.random() * width;
        }
        if (c.y < height + 100 && c.y + c.h > -50) {
          drawCandle(c, t);
        }
      }
    });

    window.addEventListener('resize', init, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('resize', init);
    };
  }, [active, shouldReduceMotion]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
};

function ctxAvailable(canvas: HTMLCanvasElement | null): canvas is HTMLCanvasElement {
  return Boolean(canvas && canvas.getContext('2d'));
}
