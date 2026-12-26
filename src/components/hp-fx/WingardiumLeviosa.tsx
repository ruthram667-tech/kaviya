import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { magicalAudio } from '../../utils/magicalAudio';

interface WingardiumLeviosaProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

/**
 * Reusable Wingardium Leviosa charm wrapper:
 * tapping the child lifts it gently with a soft cyan-gold glow aura, then floats it back down.
 */
const WingardiumLeviosa: React.FC<WingardiumLeviosaProps> = ({
  children,
  className = '',
  label = 'Wingardium Leviosa!',
}) => {
  const [levitating, setLevitating] = useState(false);
  const timerRef = useRef<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const handleCast = () => {
    if (shouldReduceMotion) return;
    setLevitating(true);
    magicalAudio.playCardFlip();
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setLevitating(false), 2600);
  };

  return (
    <motion.div
      onClick={handleCast}
      animate={
        levitating
          ? { y: -18, rotate: [-1.5, 1.5, -1], scale: 1.03 }
          : { y: 0, rotate: 0, scale: 1 }
      }
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={`relative cursor-pointer ${className}`}
    >
      {/* Soft levitation glow underneath */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: levitating ? 0.85 : 0, scale: levitating ? 1.08 : 0.9 }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(164, 226, 255, 0.36) 0%, rgba(212, 175, 55, 0.2) 48%, transparent 74%)',
        }}
      />

      {levitating && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: -10 }}
          exit={{ opacity: 0 }}
          className="font-display pointer-events-none absolute -top-5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d4af37]/70 bg-[#0b0e14]/90 px-3 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#f2d572] uppercase"
        >
          {label}
        </motion.span>
      )}

      {children}
    </motion.div>
  );
};

export default WingardiumLeviosa;
