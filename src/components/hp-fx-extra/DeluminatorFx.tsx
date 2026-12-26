import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface DeluminatorFxProps {
  /** When true, absorbs ambient page light into glowing floating golden orbs */
  lightsAbsorbed: boolean;
}

const ORB_POSITIONS = [
  { x: '18vw', y: '28vh' },
  { x: '48vw', y: '20vh' },
  { x: '78vw', y: '34vh' },
  { x: '30vw', y: '68vh' },
  { x: '68vw', y: '64vh' },
];

/**
 * Dumbledore's Deluminator overlay: absorbs light into glowing golden orbs & returns them smoothly on release.
 */
const DeluminatorFx: React.FC<DeluminatorFxProps> = ({ lightsAbsorbed }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {lightsAbsorbed && (
        <motion.div
          key="deluminator-dark"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65 }}
          className="pointer-events-none fixed inset-0 z-[34] bg-[#04060d]/82"
        >
          {ORB_POSITIONS.map((pos, idx) => (
            <motion.span
              key={idx}
              initial={{ left: pos.x, top: pos.y, scale: 1.2, opacity: 0.9 }}
              animate={
                shouldReduceMotion
                  ? { left: '50vw', top: '50vh', scale: 0.8 }
                  : {
                      left: [pos.x, '50vw'],
                      top: [pos.y, '50vh'],
                      scale: [1.3, 0.75, 1.05],
                      opacity: [0.95, 1, 0.8],
                    }
              }
              exit={{ left: pos.x, top: pos.y, opacity: 0, scale: 0.3 }}
              transition={{ duration: 1.15, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  'radial-gradient(circle, #fff8d6 0%, #f2d572 48%, rgba(212, 175, 55, 0.1) 80%, transparent 100%)',
              }}
              className="fixed h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DeluminatorFx;
