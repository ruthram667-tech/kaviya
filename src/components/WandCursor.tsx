import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  gold: boolean;
}

const MAX_SPARKS = 85;

export const WandCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const sparks: SparkParticle[] = [];
    let pointerX = -100;
    let pointerY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringRadius = 15;
    let targetRingRadius = 15;
    let pointerActive = false;

    const pushSpark = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      size: number,
      maxLife: number,
    ) => {
      if (sparks.length >= MAX_SPARKS) {
        sparks.shift();
      }
      sparks.push({
        x,
        y,
        vx,
        vy,
        size,
        life: 0,
        maxLife,
        gold: Math.random() > 0.25,
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const prevX = pointerX;
      const prevY = pointerY;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!pointerActive) {
        ringX = pointerX;
        ringY = pointerY;
        pointerActive = true;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('button, a, [role="button"], input, textarea, select'),
      );
      targetRingRadius = isInteractive ? 22 : 14;

      const dist = Math.hypot(pointerX - prevX, pointerY - prevY);
      const count = Math.min(3, Math.max(1, Math.floor(dist / 12)));
      for (let i = 0; i < count; i++) {
        pushSpark(
          pointerX + (Math.random() - 0.5) * 6,
          pointerY + (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 28,
          12 + Math.random() * 24,
          1.2 + Math.random() * 2.1,
          0.35 + Math.random() * 0.35,
        );
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetRingRadius = 28;
      const burstCount = 16;
      for (let i = 0; i < burstCount; i++) {
        const angle = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
        const speed = 60 + Math.random() * 110;
        pushSpark(
          e.clientX,
          e.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          1.6 + Math.random() * 2.2,
          0.42 + Math.random() * 0.35,
        );
      }
    };

    const handlePointerUp = () => {
      targetRingRadius = 15;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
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
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.96;
        s.vy *= 0.96;

        const alpha = 1 - s.life / s.maxLife;
        const r = s.size * (0.4 + alpha * 0.7);
        ctx.fillStyle = s.gold
          ? `rgba(242, 213, 114, ${alpha * 0.9})`
          : `rgba(255, 248, 224, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw soft wand glow ring & core star
      if (pointerActive) {
        ringX += (pointerX - ringX) * Math.min(1, dt * 16);
        ringY += (pointerY - ringY) * Math.min(1, dt * 16);
        ringRadius += (targetRingRadius - ringRadius) * Math.min(1, dt * 12);

        const glow = ctx.createRadialGradient(
          ringX,
          ringY,
          2,
          ringX,
          ringY,
          ringRadius * 1.9,
        );
        glow.addColorStop(0, 'rgba(242, 213, 114, 0.25)');
        glow.addColorStop(0.55, 'rgba(212, 175, 55, 0.08)');
        glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(ringX, ringY, ringRadius * 1.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(ringX, ringY, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 247, 218, 0.95)';
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    if (!isPaused) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70]"
    />
  );
};
