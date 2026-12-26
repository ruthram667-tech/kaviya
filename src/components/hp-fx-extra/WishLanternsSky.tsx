import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';

const WISH_LABELS = ['Joy', 'Cake', 'Zero Mondays', 'Peace', 'Big Dreams'];

/**
 * Release glowing Wish Lanterns into the night sky — one lantern per wish.
 */
const WishLanternsSky: React.FC = () => {
  const [released, setReleased] = useState<Array<{ id: number; text: string; left: string }>>([]);
  const shouldReduceMotion = useReducedMotion();

  const handleRelease = (text: string) => {
    magicalAudio.playCardFlip();
    const id = Date.now() + Math.random();
    const left = `${18 + Math.floor(Math.random() * 64)}%`;
    setReleased((prev) => [...prev.slice(-4), { id, text, left }]);
    window.setTimeout(() => {
      setReleased((prev) => prev.filter((item) => item.id !== id));
    }, 5200);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex flex-wrap justify-center gap-1.5">
        {WISH_LABELS.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => handleRelease(w)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#d4af37]/50 bg-[#131823]/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#f2d572] uppercase hover:border-[#f2d572]"
          >
            <Sparkles className="h-2.5 w-2.5" />
            {w}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {!shouldReduceMotion &&
          released.map((item) => (
            <motion.div
              key={item.id}
              aria-hidden="true"
              initial={{ y: '82vh', opacity: 0, scale: 0.7 }}
              animate={{ y: '-16vh', opacity: [0, 0.96, 0.85, 0], scale: [0.7, 1.05, 0.75] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 4.8, ease: 'easeOut' }}
              style={{ left: item.left }}
              className="pointer-events-none fixed bottom-0 z-40 flex flex-col items-center"
            >
              <span
                className="flex h-10 w-8 items-center justify-center rounded-t-lg rounded-b-sm border border-[#ffd875]/75 text-[8px] font-bold text-[#4a2608]"
                style={{
                  background: 'linear-gradient(180deg, #ffae42 0%, #ffe38f 58%, #fff6d1 100%)',
                }}
              >
                ✦
              </span>
              <span className="mt-1 rounded-full bg-[#0b0e14]/80 px-2 py-0.5 text-[9px] font-semibold text-[#f2d572]">
                {item.text}
              </span>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
};

export default WishLanternsSky;
