import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useIsTouch } from '../../hooks/useIsTouch';

interface MovingPortraitCardProps {
  children: React.ReactNode;
  whisper?: string;
}

/**
 * Living Hogwarts moving portrait wrapper:
 * eye-gleam blink, gentle wave/sway, and whispered quote on hover (desktop) or tap (mobile).
 */
const MovingPortraitCard: React.FC<MovingPortraitCardProps> = ({
  children,
  whisper = '"Psst... happy 19th birthday, Kaviya!"',
}) => {
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isTouch = useIsTouch();

  return (
    <motion.div
      onMouseEnter={isTouch ? undefined : () => setHovered(true)}
      onMouseLeave={isTouch ? undefined : () => setHovered(false)}
      onClick={() => setHovered((h) => !h)}
      animate={
        shouldReduceMotion
          ? undefined
          : hovered
            ? { y: -4, rotate: [0, -1.8, 1.8, 0] }
            : { y: 0, rotate: 0 }
      }
      transition={{ duration: 0.55 }}
      className="relative"
    >
      {children}

      {hovered && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: -4 }}
          className="font-body pointer-events-none absolute -top-7 left-1/2 z-30 max-w-[85vw] -translate-x-1/2 truncate rounded-full border border-[#d4af37]/70 bg-[#0b0e14]/94 px-3 py-0.5 text-xs italic text-[#f2d572] shadow-lg"
        >
          {whisper}
        </motion.span>
      )}
    </motion.div>
  );
};

export default MovingPortraitCard;
