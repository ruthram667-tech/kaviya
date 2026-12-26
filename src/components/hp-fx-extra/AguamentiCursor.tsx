import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../../utils/rafHub';
import { getDeviceTier, getTierDpr, scaleParticles } from '../../hooks/useDeviceTier';

interface WaterDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

interface Ripple {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

interface AguamentiCursorProps {
  active: boolean;
}

/**
 * Aguamenti water-stream cursor mode: glowing aqua droplets + expanding water ripples on shared rafHub.
 */
const AguamentiCursor: React.FC<AguamentiCursorProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active || shouldReduceMotion || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let tier = getDeviceTier();
    let dpr = getTierDpr(tier);
    let maxDrops = scaleParticles(70, tier);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      tier = getDeviceTier();
      dpr = getTierDpr(tier);
      maxDrops = scaleParticles(70, tier);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drops: WaterDrop[] = [];
    const ripples: Ripple[] = [];

    const addStream = (x: number, y: number, ripple = false) => {
      const dropBatch = tier === 'low' ? 1 : tier === 'mid' ? 2 : 3;
      for (let i = 0; i < dropBatch; i++) {
        if (drops.length >= maxDrops) drops.shift();
        drops.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 42,
          vy: 28 + Math.random() * 58,
          r: 2 + Math.random() * 2.5,
          life: 0,
          maxLife: tier === 'low' ? 0.34 : 0.48 + Math.random() * 0.32,
        });
      }
      if (ripple || Math.random() > 0.72) {
        if (ripples.length >= 6) ripples.shift();
        ripples.push({ x, y, life: 0, maxLife: 0.65 });
      }
    };

    const onMove = (e: PointerEvent) => addStream(e.clientX, e.clientY, false);
    const onDown = (e: PointerEvent) => addStream(e.clientX, e.clientY, true);

    const unsubscribe = rafHub.subscribe((_now, dt) => {
      if (drops.length === 0 && ripples.length === 0) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += dt;
        if (rp.life >= rp.maxLife) {
          ripples.splice(i, 1);
          continue;
        }
        const p = rp.life / rp.maxLife;
        ctx.strokeStyle = `rgba(110, 214, 255, ${(1 - p) * 0.72})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, 6 + p * 38, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.life += dt;
        if (d.life >= d.maxLife) {
          drops.splice(i, 1);
          continue;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += 110 * dt;
        const a = 1 - d.life / d.maxLife;
        ctx.fillStyle = `rgba(148, 232, 255, ${a * 0.85})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * a, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('resize', resize);

    return () => {
      unsubscribe();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, shouldReduceMotion]);

  if (!active || shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[72]"
    />
  );
};

export default AguamentiCursor;
