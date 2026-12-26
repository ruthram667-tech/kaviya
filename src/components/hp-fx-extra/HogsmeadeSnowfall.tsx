import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../../utils/rafHub';
import { getDeviceTier, getTierDpr, scaleParticles } from '../../hooks/useDeviceTier';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
}

/**
 * Hogsmeade gentle snowfall on shared rafHub + tiny warm glowing village window dots along the horizon.
 */
const HogsmeadeSnowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let tier = getDeviceTier();
    let dpr = getTierDpr(tier);
    let flakes: Flake[] = [];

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

      const count = scaleParticles(46, tier);
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 1.8,
        vy: 14 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    init();

    let lastMobile = 0;
    const unsubscribe = rafHub.subscribe((now, dt) => {
      if (tier === 'low' && now - lastMobile < 32) return;
      lastMobile = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(235, 245, 255, 0.65)';
      for (const f of flakes) {
        f.phase += dt * 0.9;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * 10 * dt;
        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    window.addEventListener('resize', init);
    return () => {
      unsubscribe();
      window.removeEventListener('resize', init);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
      />
      {/* Warm Hogsmeade Village Window Lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-[2] flex justify-around px-8 opacity-55"
      >
        {[0, 1, 2, 3, 4].map((w) => (
          <span
            key={w}
            className="h-2 w-1.5 rounded-[1px] bg-[#ffd978] shadow-[0_0_8px_rgba(255,217,120,0.85)]"
          />
        ))}
      </div>
    </>
  );
};

export default HogsmeadeSnowfall;
