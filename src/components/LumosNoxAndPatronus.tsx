import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, SunMedium, MoonStar } from 'lucide-react';
import { magicalAudio } from '../utils/magicalAudio';

interface LumosNoxAndPatronusProps {
  lumosOn: boolean;
  onToggleLumos: () => void;
}

/**
 * Global subtle Easter Eggs:
 * 1. Lumos / Nox pill (toggles warm-silver orb wash — does NOT touch background music!)
 * 2. Long-press (650ms) anywhere on empty space unleashes a leaping silver Patronus stag.
 */
export const LumosNoxAndPatronus: React.FC<LumosNoxAndPatronusProps> = ({
  lumosOn,
  onToggleLumos,
}) => {
  const [stagKey, setStagKey] = useState(0);
  const [stagRunning, setStagRunning] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    let pressTimer = 0;

    const clearPress = () => {
      if (pressTimer) {
        window.clearTimeout(pressTimer);
        pressTimer = 0;
      }
    };

    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, input, a, textarea, select')) return;
      clearPress();
      pressTimer = window.setTimeout(() => {
        setStagKey((k) => k + 1);
        setStagRunning(true);
        magicalAudio.playAlohomora();
        if (navigator.vibrate) {
          try {
            navigator.vibrate([12, 30, 12]);
          } catch {
            // ignore
          }
        }
        window.setTimeout(() => setStagRunning(false), 3200);
      }, 650);
    };

    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', clearPress, { passive: true });
    window.addEventListener('pointercancel', clearPress, { passive: true });
    window.addEventListener('pointermove', clearPress, { passive: true });

    return () => {
      clearPress();
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', clearPress);
      window.removeEventListener('pointercancel', clearPress);
      window.removeEventListener('pointermove', clearPress);
    };
  }, [shouldReduceMotion]);

  return (
    <>
      {/* Lumos Soft Ambient Light Wash Overlay */}
      <AnimatePresence>
        {lumosOn && (
          <motion.div
            key="lumos-wash"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-[15]"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(235, 246, 255, 0.22) 0%, rgba(168, 212, 255, 0.08) 44%, transparent 74%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Subtle Bottom-Right Lumos / Nox Wand Light Toggle */}
      <button
        type="button"
        onClick={() => {
          onToggleLumos();
          magicalAudio.playCardFlip();
        }}
        aria-label={lumosOn ? 'Cast Nox to dim wand light' : 'Cast Lumos to brighten wand light'}
        title="Lumos / Nox (also try long-pressing anywhere!)"
        className={`fixed right-3 bottom-3 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.16em] uppercase shadow-lg transition-colors sm:right-5 sm:bottom-5 sm:px-3.5 sm:text-[11px] ${
          lumosOn
            ? 'border-[#dff4ff] bg-[#162a42]/92 text-[#eef9ff] shadow-[0_0_20px_rgba(160,225,255,0.45)]'
            : 'border-[#d4af37]/45 bg-[#0b0e14]/88 text-[#f2d572] hover:border-[#f2d572]'
        }`}
      >
        {lumosOn ? (
          <>
            <MoonStar className="h-3.5 w-3.5 text-[#c8ecff]" />
            <span>Nox</span>
          </>
        ) : (
          <>
            <SunMedium className="h-3.5 w-3.5 text-[#f2d572]" />
            <span>Lumos</span>
          </>
        )}
      </button>

      {/* Secret Patronus Stag Running Across Screen on Long-Press */}
      <AnimatePresence>
        {stagRunning && (
          <motion.div
            key={`patronus-${stagKey}`}
            aria-hidden="true"
            initial={{ x: '-26vw', y: '62vh', opacity: 0 }}
            animate={{
              x: ['-26vw', '35vw', '112vw'],
              y: ['64vh', '48vh', '58vh'],
              opacity: [0, 0.95, 0],
            }}
            transition={{ duration: 2.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed top-0 left-0 z-50 flex items-center"
          >
            {/* Silver-Blue Patronus Mist Trail */}
            <div
              className="mr-[-42px] h-16 w-44 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(168, 226, 255, 0.35) 65%, rgba(235, 250, 255, 0.65) 100%)',
              }}
            />
            <div className="relative flex flex-col items-center">
              <div
                className="pointer-events-none absolute -inset-6 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(215, 245, 255, 0.58) 0%, rgba(92, 198, 255, 0.22) 52%, transparent 76%)',
                }}
              />
              {/* Stylized Leaping Silver Stag Silhouette */}
              <svg width="110" height="84" viewBox="0 0 110 84" className="relative z-10">
                <g fill="#e8f7ff" fillOpacity="0.92">
                  {/* Antlers */}
                  <path
                    d="M78 24 L86 8 M83 14 L92 12 M76 22 L72 6 M74 13 L66 10"
                    stroke="#dff4ff"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                  {/* Head & Neck */}
                  <path d="M68 38 C72 28, 76 22, 82 22 L92 26 C94 28, 92 31, 88 31 L81 32 C79 38, 78 44, 72 47 Z" />
                  {/* Torso */}
                  <ellipse cx="52" cy="48" rx="24" ry="10.5" transform="rotate(-12 52 48)" />
                  {/* Leaping Front Legs */}
                  <path d="M68 51 L86 64 L96 60 L92 67 L84 68 L64 55 Z" />
                  <path d="M66 53 L78 72 L86 74 L75 76 L62 56 Z" />
                  {/* Extended Hind Legs */}
                  <path d="M32 50 L14 66 L8 72 L18 70 L36 55 Z" />
                  <path d="M34 46 L16 54 L6 52 L14 58 L36 52 Z" />
                  {/* Tail */}
                  <ellipse cx="27" cy="46" rx="5" ry="3" />
                </g>
              </svg>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#c8ecff]/50 bg-[#0d1f33]/75 px-2.5 py-0.5 font-display text-[9px] font-bold tracking-[0.18em] text-[#e0f5ff] uppercase">
                <Sparkles className="h-2.5 w-2.5" />
                Expecto Patronum
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
