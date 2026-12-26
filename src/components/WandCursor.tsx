import React, { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../utils/rafHub';
import { getDeviceTier, getTierDpr, scaleParticles } from '../hooks/useDeviceTier';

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

interface TapRipple {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

const MAX_SPARKS_DESKTOP = 80;

export const WandCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let tier = getDeviceTier();
    let dpr = getTierDpr(tier);
    let maxSparks = scaleParticles(MAX_SPARKS_DESKTOP, tier);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      tier = getDeviceTier();
      dpr = getTierDpr(tier);
      maxSparks = scaleParticles(MAX_SPARKS_DESKTOP, tier);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const sparks: SparkParticle[] = [];
    const ripples: TapRipple[] = [];
    let pointerX = -100;
    let pointerY = -100;
    let lastTouchX = -100;
    let lastTouchY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringRadius = 15;
    let targetRingRadius = 15;
    let pointerActive = false;
    let lastDraw = 0;

    const pushSpark = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      size: number,
      maxLife: number,
    ) => {
      if (sparks.length >= maxSparks) {
        sparks.shift();
      }
      sparks.push({ x, y, vx, vy, size, life: 0, maxLife, gold: Math.random() > 0.25 });
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Touch spark trail following finger (passive listener, never blocks scroll!)
      if (e.pointerType === 'touch') {
        const dist =
          lastTouchX < 0 ? 18 : Math.hypot(e.clientX - lastTouchX, e.clientY - lastTouchY);
        if (dist < (tier === 'low' ? 18 : 10)) return;
        lastTouchX = e.clientX;
        lastTouchY = e.clientY;
        const count = tier === 'low' ? 1 : 2;
        for (let i = 0; i < count; i++) {
          pushSpark(
            e.clientX + (Math.random() - 0.5) * 8,
            e.clientY + (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 26,
            10 + Math.random() * 20,
            1.6 + Math.random() * 1.6,
            tier === 'low' ? 0.28 : 0.38,
          );
        }
        return;
      }

      if (!isFinePointer || e.pointerType !== 'mouse') return;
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
      targetRingRadius = isInteractive ? 24 : 14;

      const dist = Math.hypot(pointerX - prevX, pointerY - prevY);
      const count = Math.min(3, Math.max(1, Math.floor(dist / 12)));
      for (let i = 0; i < count; i++) {
        pushSpark(
          pointerX + (Math.random() - 0.5) * 6,
          pointerY + (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 28,
          12 + Math.random() * 24,
          1.2 + Math.random() * 2.0,
          0.35 + Math.random() * 0.35,
        );
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, [role="button"]') && navigator.vibrate) {
        try {
          navigator.vibrate(8);
        } catch {
          // ignore unsupported vibration API
        }
      }

      if (e.pointerType === 'touch') {
        lastTouchX = e.clientX;
        lastTouchY = e.clientY;
        if (ripples.length >= 3) ripples.shift();
        ripples.push({ x: e.clientX, y: e.clientY, life: 0, maxLife: 0.52 });
        const touchBurst = tier === 'low' ? 5 : 8;
        for (let i = 0; i < touchBurst; i++) {
          const angle = (i / touchBurst) * Math.PI * 2;
          pushSpark(
            e.clientX,
            e.clientY,
            Math.cos(angle) * 58,
            Math.sin(angle) * 58,
            1.7,
            0.38,
          );
        }
        return;
      }

      targetRingRadius = 28;
      const burstCount = 14;
      for (let i = 0; i < burstCount; i++) {
        const angle = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
        const speed = 60 + Math.random() * 105;
        pushSpark(
          e.clientX,
          e.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          1.5 + Math.random() * 2.1,
          0.4 + Math.random() * 0.34,
        );
      }
    };

    const handlePointerUp = () => {
      targetRingRadius = 14;
      lastTouchX = -100;
      lastTouchY = -100;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    const unsubscribe = rafHub.subscribe((now, dt) => {
      if (tier === 'low' && now - lastDraw < 30) return;
      lastDraw = now;
      if (sparks.length === 0 && ripples.length === 0 && !pointerActive) return;

      ctx.clearRect(0, 0, width, height);

      // Mobile tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += dt;
        if (rp.life >= rp.maxLife) {
          ripples.splice(i, 1);
          continue;
        }
        const p = rp.life / rp.maxLife;
        ctx.strokeStyle = `rgba(242, 213, 114, ${(1 - p) * 0.65})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, 8 + p * 42, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Sparks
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

      // Desktop wand glow ring
      if (pointerActive && isFinePointer) {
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
        glow.addColorStop(0, 'rgba(242, 213, 114, 0.24)');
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
    });

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('resize', resize);

    return () => {
      unsubscribe();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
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
