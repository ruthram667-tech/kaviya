import React, { useRef } from 'react';
import { LivingSkyCanvas } from './LivingSkyCanvas';
import { useInView } from '../hooks/useInView';

export const MagicalAtmosphere: React.FC<{ dimmed?: boolean; lumosBoost?: boolean }> = ({
  dimmed = false,
  lumosBoost = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle midnight depth wash */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: dimmed ? 0.65 : 0.95,
          background:
            'radial-gradient(circle at 20% 15%, rgba(26, 71, 42, 0.14) 0%, transparent 42%), radial-gradient(circle at 82% 20%, rgba(116, 0, 1, 0.14) 0%, transparent 40%), radial-gradient(circle at 50% 65%, rgba(212, 175, 55, 0.06) 0%, transparent 55%)',
        }}
      />

      {/* 60fps Canvas Living Sky: parallax stars, shooting stars, fog, embers & lightning */}
      <LivingSkyCanvas brightenStars={dimmed} lumosBoost={lumosBoost} />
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
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref);
  const pauseClass = inView ? '' : 'pause-anim';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`animate-float-gentle pointer-events-none relative flex flex-col items-center select-none ${pauseClass} ${className}`}
      style={
        {
          '--float-delay': `${delay}s`,
          '--float-duration': `${duration}s`,
        } as React.CSSProperties
      }
    >
      {/* Warm Halo (radial gradient, zero CSS blur filter) */}
      <div
        className="absolute -top-6 h-16 w-16 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 214, 112, 0.48) 0%, rgba(212, 175, 55, 0.14) 45%, transparent 72%)',
        }}
      />
      {/* Flame */}
      <svg
        width="18"
        height="26"
        viewBox="0 0 18 26"
        className={`animate-flame relative z-10 -mb-1 ${pauseClass}`}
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
        <div className="absolute top-0 left-1 h-4 w-1 rounded-b-full bg-[#fffdf7]/85" />
        <div className="absolute top-0 right-1 h-2.5 w-1 rounded-b-full bg-[#fffdf7]/70" />
      </div>
    </div>
  );
};
