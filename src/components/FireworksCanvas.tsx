import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FireworksCanvasProps {
  active: boolean;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  hueColor: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

const PALETTE = ['#f2d572', '#d4af37', '#f4e8c1', '#c73a3b', '#52b788'];
const MAX_SPARKS = 160;

export const FireworksCanvas: React.FC<FireworksCanvasProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(active);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];
    let nextLaunchIn = 0.25;

    const launchRocket = () => {
      if (rockets.length >= (isMobile ? 1 : 3)) return;
      const x = width * (0.12 + Math.random() * 0.76);
      rockets.push({
        x,
        y: height * 0.85,
        vx: (Math.random() - 0.5) * 45,
        vy: -(330 + Math.random() * 140),
        targetY: height * (0.15 + Math.random() * 0.3),
        hueColor: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    };

    const burstRocket = (r: FireworkRocket) => {
      const count = isMobile ? 16 : 34;
      const cap = isMobile ? 55 : MAX_SPARKS;
      for (let i = 0; i < count; i++) {
        if (sparks.length >= cap) {
          sparks.shift();
        }
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
        const speed = 55 + Math.random() * 145;
        sparks.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.2 ? r.hueColor : '#fff7dc',
          size: 1.5 + Math.random() * 1.9,
          life: 0,
          maxLife: 1.0 + Math.random() * 0.55,
        });
      }
    };

    let rafId = 0;
    let lastTime = performance.now();
    let isPaused = document.hidden;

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
      if (isMobile && now - lastTime < 30) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;

      if (!activeRef.current && rockets.length === 0 && sparks.length === 0) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (activeRef.current) {
        nextLaunchIn -= dt;
        if (nextLaunchIn <= 0) {
          launchRocket();
          nextLaunchIn = (isMobile ? 1.55 : 0.95) + Math.random() * 0.95;
        }
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 120 * dt;

        ctx.fillStyle = r.hueColor;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -40) {
          burstRocket(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }

        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 85 * dt; // soft gravity droop
        s.vx *= 0.975;
        s.vy *= 0.975;

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    if (!isPaused) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
};
