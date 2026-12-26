import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface LumosMaskOverlayProps {
  /** When true (Nox mode), darkness covers the page except a cursor/finger wand light beam revealing hidden notes */
  noxActive: boolean;
}

const HIDDEN_MESSAGES = [
  { text: 'Happy 19th, Kaviya!', top: '20%', left: '16%' },
  { text: 'Zero Mondays Allowed', top: '34%', left: '72%' },
  { text: 'You Are Irreplaceable', top: '64%', left: '22%' },
  { text: 'After all this time? Always.', top: '76%', left: '66%' },
];

/**
 * Interactive Lumos/Nox flashlight darkness mode:
 * only a moving cursor/finger "wand light" reveals the page & hidden golden messages etched into the dark.
 */
const LumosMaskOverlay: React.FC<LumosMaskOverlayProps> = ({ noxActive }) => {
  const maskRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!noxActive) return;

    const updateSpot = (x: number, y: number) => {
      const pctX = `${x}px`;
      const pctY = `${y}px`;
      if (maskRef.current) {
        maskRef.current.style.background = `radial-gradient(circle 145px at ${pctX} ${pctY}, rgba(255, 248, 220, 0.04) 0%, rgba(4, 7, 15, 0.55) 62%, rgba(3, 5, 10, 0.94) 100%)`;
      }
      if (textLayerRef.current) {
        const mask = `radial-gradient(circle 145px at ${pctX} ${pctY}, #000 0%, transparent 100%)`;
        textLayerRef.current.style.maskImage = mask;
        textLayerRef.current.style.webkitMaskImage = mask;
      }
    };

    updateSpot(window.innerWidth / 2, window.innerHeight / 2);

    const onMove = (e: PointerEvent) => {
      updateSpot(e.clientX, e.clientY);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
    };
  }, [noxActive]);

  return (
    <AnimatePresence>
      {noxActive && (
        <motion.div
          key="nox-flashlight"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.45 }}
          className="pointer-events-none fixed inset-0 z-[35]"
        >
          {/* Darkness mask with glowing wand spotlight cutout */}
          <div
            ref={maskRef}
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle 145px at 50% 50%, rgba(255, 248, 220, 0.04) 0%, rgba(4, 7, 15, 0.55) 62%, rgba(3, 5, 10, 0.94) 100%)',
            }}
          />

          {/* Secret messages revealed only inside the wand light cone */}
          <div
            ref={textLayerRef}
            className="absolute inset-0"
            style={{
              maskImage: 'radial-gradient(circle 145px at 50% 50%, #000 0%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(circle 145px at 50% 50%, #000 0%, transparent 100%)',
            }}
          >
            {HIDDEN_MESSAGES.map((m) => (
              <span
                key={m.text}
                style={{ top: m.top, left: m.left }}
                className="font-hand absolute -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-[#f2d572] sm:text-3xl"
              >
                {m.text}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LumosMaskOverlay;
