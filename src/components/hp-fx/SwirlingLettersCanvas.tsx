import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../../utils/rafHub';

interface LetterParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swayAmp: number;
  angle: number;
  spin: number;
  scale: number;
  alpha: number;
}

interface SwirlingLettersCanvasProps {
  /** Number of floating acceptance letters on desktop (halved automatically on mobile) */
  count?: number;
}

/**
 * Renders 120+ desktop / 55 mobile floating Hogwarts acceptance letters on a single shared rAF canvas.
 */
const SwirlingLettersCanvas: React.FC<SwirlingLettersCanvasProps> = ({ count = 130 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
    let letters: LetterParticle[] = [];

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const activeCount = isMobile ? Math.floor(count * 0.44) : count;
      letters = Array.from({ length: activeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: 18 + Math.random() * 34,
        vx: (Math.random() - 0.5) * 14,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 12 + Math.random() * 24,
        angle: (Math.random() - 0.5) * 1.1,
        spin: (Math.random() - 0.5) * 0.7,
        scale: 0.34 + Math.random() * 0.58,
        alpha: 0.16 + Math.random() * 0.36,
      }));
    };

    init();

    const drawEnvelope = (l: LetterParticle) => {
      const ew = 26 * l.scale;
      const eh = 17 * l.scale;
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.angle);
      ctx.globalAlpha = l.alpha;

      // Parchment body
      ctx.fillStyle = '#f4e8c1';
      ctx.fillRect(-ew / 2, -eh / 2, ew, eh);
      ctx.strokeStyle = '#9c782a';
      ctx.lineWidth = 0.7;
      ctx.strokeRect(-ew / 2, -eh / 2, ew, eh);

      // Flap line
      ctx.beginPath();
      ctx.moveTo(-ew / 2, -eh / 2);
      ctx.lineTo(0, eh * 0.12);
      ctx.lineTo(ew / 2, -eh / 2);
      ctx.stroke();

      // Tiny crimson wax seal dot
      ctx.fillStyle = '#740001';
      ctx.beginPath();
      ctx.arc(0, eh * 0.12, Math.max(1.2, 2.2 * l.scale), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    if (shouldReduceMotion) {
      ctx.clearRect(0, 0, width, height);
      letters.slice(0, 28).forEach(drawEnvelope);
      return;
    }

    let lastMobile = 0;
    const unsubscribe = rafHub.subscribe((now, dt) => {
      if (isMobile && now - lastMobile < 32) return;
      lastMobile = now;
      ctx.clearRect(0, 0, width, height);

      for (const l of letters) {
        l.swayPhase += dt * 1.15;
        l.y -= l.vy * dt;
        l.x += (l.vx + Math.sin(l.swayPhase) * l.swayAmp) * dt;
        l.angle += l.spin * dt;

        if (l.y < -30) {
          l.y = height + 24;
          l.x = Math.random() * width;
        }
        if (l.x < -36) l.x = width + 24;
        if (l.x > width + 36) l.x = -24;

        drawEnvelope(l);
      }
    });

    window.addEventListener('resize', init);
    return () => {
      unsubscribe();
      window.removeEventListener('resize', init);
    };
  }, [count, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
};

export default SwirlingLettersCanvas;
