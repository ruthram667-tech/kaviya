import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../../utils/rafHub';
import { getDeviceTier, getTierDpr, scaleParticles } from '../../hooks/useDeviceTier';

interface MagicSwirlCanvasProps {
  active: boolean;
}

interface SwirlMote {
  t: number;
  speed: number;
  offset: number;
  size: number;
  alpha: number;
  phase: number;
  warm: boolean;
}

/**
 * Shared rafHub HTML5 canvas streaming golden magic dust particles along a
 * silky curved flow-field ribbon sweeping across the sky behind the castle title.
 */
export const MagicSwirlCanvas: React.FC<MagicSwirlCanvasProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let tier = getDeviceTier();
    let dpr = getTierDpr(tier);
    let motes: SwirlMote[] = [];
    let lastDraw = 0;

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

      const count = scaleParticles(120, tier);
      motes = Array.from({ length: count }, () => ({
        t: Math.random(),
        speed: 0.08 + Math.random() * 0.14,
        offset: (Math.random() - 0.5) * (width < 640 ? 48 : 88),
        size: 1.0 + Math.random() * 2.2,
        alpha: 0.25 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.35,
      }));
    };

    const sampleFlow = (u: number, time: number): { x: number; y: number } => {
      const x = -0.08 * width + u * width * 1.16;
      const arcY = height * (0.72 - u * 0.44) + Math.sin(u * Math.PI * 2.2 + time * 0.45) * (height * 0.11);
      return { x, y: arcY };
    };

    const drawRibbon = (time: number) => {
      ctx.save();
      ctx.beginPath();
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const pt = sampleFlow(i / steps, time);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      const grad = ctx.createLinearGradient(0, height * 0.72, width, height * 0.24);
      grad.addColorStop(0, 'rgba(212, 175, 55, 0)');
      grad.addColorStop(0.28, 'rgba(242, 213, 114, 0.18)');
      grad.addColorStop(0.55, 'rgba(255, 242, 190, 0.24)');
      grad.addColorStop(0.82, 'rgba(212, 175, 55, 0.14)');
      grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = width < 640 ? 18 : 30;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.lineWidth = 2;
      ctx.strokeStyle = grad;
      ctx.stroke();
      ctx.restore();
    };

    init();

    if (shouldReduceMotion) {
      ctx.clearRect(0, 0, width, height);
      drawRibbon(0);
      return;
    }

    const unsubscribe = rafHub.subscribe((now, dt) => {
      if (tier === 'low' && now - lastDraw < 30) return;
      lastDraw = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);
      drawRibbon(t);

      for (const m of motes) {
        m.t += m.speed * dt;
        if (m.t > 1) m.t -= 1;

        const pt = sampleFlow(m.t, t);
        const spread = Math.sin(t * 1.8 + m.phase) * 14;
        const px = pt.x;
        const py = pt.y + m.offset * Math.sin(m.t * Math.PI) + spread;
        const fadeEdges = Math.sin(m.t * Math.PI);
        const twinkle = 0.65 + 0.35 * Math.sin(t * 4.5 + m.phase);
        const alpha = m.alpha * fadeEdges * twinkle;

        ctx.fillStyle = m.warm
          ? `rgba(255, 232, 148, ${alpha})`
          : `rgba(244, 248, 255, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(px, py, m.size, 0, Math.PI * 2);
        ctx.fill();

        if (tier === 'high' && m.size > 2.2) {
          ctx.fillStyle = `rgba(242, 213, 114, ${alpha * 0.2})`;
          ctx.beginPath();
          ctx.arc(px, py, m.size * 2.8, 0, Math.PI * 2);
          ctx.fill();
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
      className="pointer-events-none fixed inset-0 z-[9]"
    />
  );
};
