import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  isGold: boolean;
}

interface SparkleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

// Deterministic pseudo-random generator so stars/sparkles never jump on re-renders
function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const MagicalAtmosphere: React.FC<{ dimmed?: boolean }> = ({ dimmed = false }) => {
  const shouldReduceMotion = useReducedMotion();

  const stars = useMemo<StarSpec[]>(() => {
    return Array.from({ length: 58 }, (_, i) => {
      const r1 = seededValue(i + 1);
      const r2 = seededValue(i + 101);
      const r3 = seededValue(i + 201);
      const r4 = seededValue(i + 301);
      return {
        id: i,
        left: `${(r1 * 98 + 1).toFixed(2)}%`,
        top: `${(r2 * 98 + 1).toFixed(2)}%`,
        size: r3 > 0.8 ? 3 : r3 > 0.45 ? 2 : 1.4,
        duration: `${(2.6 + r4 * 3.8).toFixed(2)}s`,
        delay: `${(r1 * 3.5).toFixed(2)}s`,
        isGold: r3 > 0.65,
      };
    });
  }, []);

  const sparkles = useMemo<SparkleSpec[]>(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const r1 = seededValue(i + 501);
      const r2 = seededValue(i + 601);
      const r3 = seededValue(i + 701);
      return {
        id: i,
        left: `${(r1 * 94 + 3).toFixed(2)}%`,
        top: `${(r2 * 90 + 5).toFixed(2)}%`,
        size: 3 + Math.round(r3 * 4),
        duration: 6 + r1 * 5,
        delay: r2 * 4,
        driftX: (r3 - 0.5) * 32,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-1000 ${
        dimmed ? 'opacity-100' : 'opacity-90'
      }`}
    >
      {/* Subtle midnight radial depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 15%, rgba(26, 71, 42, 0.14) 0%, transparent 42%), radial-gradient(circle at 82% 20%, rgba(116, 0, 1, 0.14) 0%, transparent 40%), radial-gradient(circle at 50% 65%, rgba(212, 175, 55, 0.06) 0%, transparent 55%)',
        }}
      />

      {/* Twinkling stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.isGold ? '#d4af37' : '#f4e8c1',
              boxShadow: star.isGold
                ? '0 0 8px rgba(212, 175, 55, 0.65)'
                : '0 0 5px rgba(244, 232, 193, 0.5)',
              '--twinkle-duration': star.duration,
              '--twinkle-delay': star.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Floating golden sparkles */}
      {!shouldReduceMotion &&
        sparkles.map((sparkle) => (
          <motion.span
            key={sparkle.id}
            className="absolute rounded-full bg-[#f2d572]"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              boxShadow: '0 0 10px rgba(212, 175, 55, 0.85)',
            }}
            animate={{
              y: [0, -34, -68],
              x: [0, sparkle.driftX * 0.5, sparkle.driftX],
              opacity: [0, 0.75, 0],
              scale: [0.6, 1.15, 0.5],
            }}
            transition={{
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
    </div>
  );
};

interface FloatingCandleProps {
  className?: string;
  height?: number;
  delay?: number;
  duration?: number;
}

export const FloatingCandle: React.FC<FloatingCandleProps> = ({
  className = '',
  height = 76,
  delay = 0,
  duration = 5.5,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`animate-float-gentle pointer-events-none relative flex flex-col items-center select-none ${className}`}
      style={
        {
          '--float-delay': `${delay}s`,
          '--float-duration': `${duration}s`,
        } as React.CSSProperties
      }
    >
      {/* Warm Halo */}
      <div
        className="absolute -top-6 h-16 w-16 rounded-full blur-xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 214, 112, 0.55) 0%, rgba(212, 175, 55, 0.14) 55%, transparent 75%)',
        }}
      />
      {/* Flame */}
      <svg
        width="18"
        height="26"
        viewBox="0 0 18 26"
        className="animate-flame relative z-10 -mb-1"
      >
        <path
          d="M9 1C9 1 16 10 16 16C16 20.5 12.9 24 9 24C5.1 24 2 20.5 2 16C2 10 9 1 9 1Z"
          fill="#ffba3b"
        />
        <path
          d="M9 7C9 7 13 13 13 17C13 19.8 11.2 22 9 22C6.8 22 5 19.8 5 17C5 13 9 7 9 7Z"
          fill="#fff5cc"
        />
      </svg>
      {/* Wick */}
      <div className="h-2 w-0.5 bg-[#2b1d12]" />
      {/* Wax Body */}
      <div
        className="relative w-4 rounded-t-sm rounded-b-md border border-[#d9be7c]/30 shadow-lg sm:w-5"
        style={{
          height: `${height}px`,
          background:
            'linear-gradient(90deg, #e7d9b4 0%, #fbf5e6 45%, #d6c394 100%)',
        }}
      >
        {/* Dripping wax detail */}
        <div
          className="absolute top-0 left-1 h-4 w-1 rounded-b-full bg-[#fffdf7]/85"
        />
        <div
          className="absolute top-0 right-1 h-2.5 w-1 rounded-b-full bg-[#fffdf7]/70"
        />
      </div>
    </div>
  );
};
