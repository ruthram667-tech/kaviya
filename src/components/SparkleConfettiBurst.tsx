import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useDeviceTier, scaleParticles } from '../hooks/useDeviceTier';

interface BurstParticle {
  id: number;
  angleRad: number;
  distance: number;
  size: number;
  color: string;
  rotation: number;
  delay: number;
  isStar: boolean;
}

const COLORS = ['#d4af37', '#f2d572', '#f4e8c1', '#9e1b1d', '#2d7a4a'];

function deterministic(seed: number): number {
  const x = Math.sin(seed * 91.345 + 17.13) * 29431.71;
  return x - Math.floor(x);
}

interface SparkleConfettiBurstProps {
  active: boolean;
  count?: number;
  spread?: number;
  originY?: string;
}

export const SparkleConfettiBurst: React.FC<SparkleConfettiBurstProps> = ({
  active,
  count = 34,
  spread = 210,
  originY = '50%',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const tier = useDeviceTier();

  const effectiveCount = scaleParticles(Math.min(count, 28), tier);

  const particles = useMemo<BurstParticle[]>(() => {
    return Array.from({ length: effectiveCount }, (_, i) => {
      const r1 = deterministic(i + 11);
      const r2 = deterministic(i + 47);
      const r3 = deterministic(i + 83);
      return {
        id: i,
        angleRad: (i / effectiveCount) * Math.PI * 2 + (r1 - 0.5) * 0.45,
        distance: spread * (0.45 + r2 * 0.75),
        size: 5 + Math.round(r3 * 6),
        color: COLORS[i % COLORS.length],
        rotation: (r1 - 0.5) * 320,
        delay: r2 * 0.14,
        isStar: i % 3 === 0,
      };
    });
  }, [effectiveCount, spread]);

  if (!active || shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
    >
      {particles.map((p) => {
        const targetX = Math.cos(p.angleRad) * p.distance;
        const targetY = Math.sin(p.angleRad) * p.distance + 36;
        return (
          <motion.span
            key={p.id}
            initial={{
              x: 0,
              y: 0,
              scale: 0.2,
              opacity: 1,
              rotate: 0,
            }}
            animate={{
              x: targetX,
              y: targetY,
              scale: [0.3, 1.25, 0.75],
              opacity: [1, 0.95, 0],
              rotate: p.rotation,
            }}
            transition={{
              duration: 1.45,
              delay: p.delay,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              position: 'absolute',
              left: '50%',
              top: originY,
              width: p.isStar ? `${p.size + 2}px` : `${p.size}px`,
              height: p.isStar ? `${p.size + 2}px` : `${Math.max(4, p.size - 2)}px`,
              backgroundColor: p.color,
              borderRadius: p.isStar ? '9999px' : '2px',
              willChange: 'transform, opacity',
            }}
          />
        );
      })}
    </div>
  );
};
