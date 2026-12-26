import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';

/**
 * Long-press anywhere (650ms) on open space to unleash a galloping silver Patronus stag
 * leaving trailing silver mist across the screen.
 */
const PatronusStagFx: React.FC = () => {
  const [stagKey, setStagKey] = useState(0);
  const [running, setRunning] = useState(false);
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
        setRunning(true);
        magicalAudio.playAlohomora();
        if (navigator.vibrate) {
          try {
            navigator.vibrate([12, 28, 12]);
          } catch {
            // ignore
          }
        }
        window.setTimeout(() => setRunning(false), 3200);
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
    <AnimatePresence>
      {running && (
        <motion.div
          key={`patronus-${stagKey}`}
          aria-hidden="true"
          initial={{ x: '-28vw', y: '62vh', opacity: 0 }}
          animate={{
            x: ['-28vw', '34vw', '114vw'],
            y: ['64vh', '47vh', '58vh'],
            opacity: [0, 0.96, 0],
          }}
          transition={{ duration: 3.0, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed top-0 left-0 z-50 flex items-center"
        >
          {/* Trailing Silver Mist Plumes */}
          <div className="relative mr-[-38px] flex items-center">
            {[0, 1, 2].map((p) => (
              <motion.span
                key={p}
                animate={{ opacity: [0.55, 0.15, 0.55], scale: [0.9, 1.25, 0.9] }}
                transition={{ duration: 0.7, delay: p * 0.15, repeat: Infinity }}
                className="-ml-10 h-14 w-24 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(215, 245, 255, 0.45) 0%, transparent 74%)',
                }}
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center">
            <div
              className="pointer-events-none absolute -inset-6 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(220, 248, 255, 0.6) 0%, rgba(92, 198, 255, 0.2) 55%, transparent 76%)',
              }}
            />
            <motion.svg
              width="112"
              height="86"
              viewBox="0 0 110 84"
              animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 0.42, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <g fill="#ecf9ff" fillOpacity="0.94">
                <path
                  d="M78 24 L86 8 M83 14 L92 12 M76 22 L72 6 M74 13 L66 10"
                  stroke="#dff4ff"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
                <path d="M68 38 C72 28, 76 22, 82 22 L92 26 C94 28, 92 31, 88 31 L81 32 C79 38, 78 44, 72 47 Z" />
                <ellipse cx="52" cy="48" rx="24" ry="10.5" transform="rotate(-12 52 48)" />
                <path d="M68 51 L86 64 L96 60 L92 67 L84 68 L64 55 Z" />
                <path d="M66 53 L78 72 L86 74 L75 76 L62 56 Z" />
                <path d="M32 50 L14 66 L8 72 L18 70 L36 55 Z" />
                <path d="M34 46 L16 54 L6 52 L14 58 L36 52 Z" />
                <ellipse cx="27" cy="46" rx="5" ry="3" />
              </g>
            </motion.svg>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#c8ecff]/50 bg-[#0d1f33]/80 px-2.5 py-0.5 font-display text-[9px] font-bold tracking-[0.18em] text-[#e0f5ff] uppercase">
              <Sparkles className="h-2.5 w-2.5" />
              Expecto Patronum
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PatronusStagFx;
