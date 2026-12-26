import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { magicalAudio } from '../../utils/magicalAudio';

/**
 * Interactive Remembrall glass sphere that swirls with crimson smoke on tap.
 */
const RemembrallOrb: React.FC = () => {
  const [redSmoke, setRedSmoke] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleTap = () => {
    setRedSmoke((v) => !v);
    magicalAudio.playSnapeNote();
  };

  return (
    <div className="flex flex-col items-center text-center">
      <button
        type="button"
        onClick={handleTap}
        aria-label="Tap the Remembrall glass orb"
        className="relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border-2 border-[#d4af37]/75 shadow-[0_8px_24px_rgba(0,0,0,0.5)] focus:outline-none"
        style={{
          background: redSmoke
            ? 'radial-gradient(circle at 32% 30%, #ffd0d0 0%, #c82325 46%, #450507 100%)'
            : 'radial-gradient(circle at 32% 30%, #ffffff 0%, #d8e6f5 42%, #728ca8 100%)',
        }}
      >
        {redSmoke && !shouldReduceMotion && (
          <motion.span
            animate={{ rotate: 360, scale: [0.9, 1.12, 0.9] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-1 rounded-full border border-[#ff9b9d]/55"
          />
        )}
        <span className="h-3 w-6 -translate-y-4 -rotate-12 rounded-full bg-white/55" />
      </button>
      <p className="font-body mt-2 max-w-[200px] text-xs italic text-[#f4e8c1]/85">
        {redSmoke
          ? 'Red smoke! You forgot to eat your second slice of cake!'
          : 'Tap the Remembrall'}
      </p>
    </div>
  );
};

export default RemembrallOrb;
