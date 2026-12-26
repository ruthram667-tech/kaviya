import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MovingPortraitCardProps {
  children: React.ReactNode;
  whisper?: string;
}

/**
 * Living Hogwarts moving portrait wrapper:
 * eye-gleam blink, gentle wave/sway, and whispered quote on hover/tap.
 */
const MovingPortraitCard: React.FC<MovingPortraitCardProps> = ({
  children,
  whisper = '"Psst... happy 19th birthday, Kaviya!"',
}) => {
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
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
          className="font-body pointer-events-none absolute -top-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d4af37]/70 bg-[#0b0e14]/92 px-3 py-0.5 text-xs italic text-[#f2d572] shadow-lg"
        >
          {whisper}
        </motion.span>
      )}
    </motion.div>
  );
};

export default MovingPortraitCard;
