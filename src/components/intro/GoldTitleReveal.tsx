import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useIsTouch } from '../../hooks/useIsTouch';

interface GoldTitleRevealProps {
  visible: boolean;
  tagline?: string;
  lines?: [string, string];
}

/**
 * Reveals the metallic gold Cinzel title letter by letter with 3D spring rise,
 * desktop-only un-blur, a high-contrast Cormorant Garamond tagline above,
 * and a repeating diagonal light sweep across the lettering every ~6 seconds.
 */
export const GoldTitleReveal: React.FC<GoldTitleRevealProps> = ({
  visible,
  tagline = 'A MAGICAL BIRTHDAY, WRITTEN IN THE STARS',
  lines = ['HAPPY BIRTHDAY', 'KAVIYA'],
}) => {
  const shouldReduceMotion = useReducedMotion();
  const tier = useDeviceTier();
  const isTouch = useIsTouch();
  const useLightFx = isTouch || tier !== 'high';

  if (!visible) return null;

  const fullText = lines.join(' ');
  let charIndex = 0;

  return (
    <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-3 text-center sm:px-6">
      {/* Wide-tracked Cormorant Garamond tagline */}
      <motion.p
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 0.94, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.45 : 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif-ornate mb-3 max-w-xl text-xs font-semibold tracking-[0.26em] text-[#f4e8c1] uppercase sm:mb-4 sm:text-sm sm:tracking-[0.34em]"
      >
        {tagline}
      </motion.p>

      {/* Main Metallic Gold Two/Three-Line Title with Diagonal Shimmer Sweep */}
      <div className="relative overflow-hidden py-1">
        <h1
          aria-label={fullText}
          className="font-display flex flex-col items-center gap-1 font-bold tracking-[0.06em] uppercase sm:gap-2 sm:tracking-[0.09em]"
          style={{
            fontSize: 'clamp(1.75rem, 8.2vw, 5.1rem)',
            lineHeight: 1.08,
            perspective: '800px',
          }}
        >
          {lines.map((line, lineIdx) => (
            <span
              key={line}
              aria-hidden="true"
              className="flex flex-wrap justify-center gap-x-[0.28em]"
            >
              {line.split(' ').map((word, wIdx) => (
                <span key={`${lineIdx}-${wIdx}`} className="inline-flex whitespace-nowrap">
                  {Array.from(word).map((ch, cIdx) => {
                    const idx = charIndex++;
                    const delay = 0.16 + idx * 0.042;
                    return (
                      <motion.span
                        key={`${lineIdx}-${wIdx}-${cIdx}`}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : useLightFx
                              ? { opacity: 0, y: 22, rotateX: 42 }
                              : { opacity: 0, y: 28, rotateX: 56, filter: 'blur(6px)' }
                        }
                        animate={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : useLightFx
                              ? { opacity: 1, y: 0, rotateX: 0 }
                              : { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 145,
                          damping: 16,
                          delay: shouldReduceMotion ? 0.1 : delay,
                        }}
                        style={{
                          transformOrigin: 'bottom center',
                          backgroundImage:
                            'linear-gradient(178deg, #fff6cf 0%, #f2d572 28%, #d4af37 58%, #8a6a1f 100%)',
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                        }}
                        className="inline-block"
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Diagonal metallic light sweep across title once, then every ~6 seconds */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-130%' }}
            animate={{ x: ['-130%', '140%'] }}
            transition={{
              duration: 1.5,
              delay: 1.45,
              repeat: Infinity,
              repeatDelay: 4.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-24"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 248, 214, 0.38) 50%, transparent 100%)',
              mixBlendMode: 'screen',
            }}
          />
        )}
      </div>

      {/* Subtle hairline ornamental gold divider beneath title */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0.7 } : { scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.8 }}
        transition={{ duration: 0.9, delay: shouldReduceMotion ? 0.2 : 1.15, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'center' }}
        className="mt-5 h-px w-40 bg-gradient-to-r from-transparent via-[#f2d572] to-transparent sm:w-56"
      />
    </div>
  );
};
