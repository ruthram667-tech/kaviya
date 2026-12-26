import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { HER_NAME } from '../../data/storyContent';
import { magicalAudio } from '../../utils/magicalAudio';

/**
 * Dobby pop-in Easter egg: tap the tiny sock badge -> crisp finger snap + Dobby pops in with a funny birthday wish!
 */
const DobbyPopIn: React.FC = () => {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSummon = () => {
    magicalAudio.playSnap();
    setOpen(true);
  };

  return (
    <div className="mt-5 flex justify-center">
      <button
        type="button"
        onClick={handleSummon}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#131823]/88 px-3.5 py-1.5 font-display text-[10px] font-bold tracking-[0.15em] text-[#f2d572] uppercase transition-colors hover:border-[#f2d572] hover:bg-[#1c2333]"
      >
        <Sparkles className="h-3 w-3" />
        <span>Give a Sock (Summon Dobby)</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="dobby-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060912]/72 p-4"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { scale: 0.55, y: 40, opacity: 0, rotate: -6 }
              }
              animate={{ scale: 1, y: 0, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.65, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="parchment-surface relative w-full max-w-sm rounded-3xl border-2 border-[#d4af37] p-6 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Dismiss Dobby"
                className="absolute top-3 right-3 cursor-pointer rounded-full p-1 text-[#573d27] hover:text-[#740001]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Cute Stylized Dobby SVG */}
              <svg width="96" height="82" viewBox="0 0 110 92" className="mx-auto">
                {/* Big Bat-like Ears */}
                <path d="M36 38 L4 24 L26 52 Z" fill="#dfc4a8" stroke="#8a6c4f" strokeWidth="1.2" />
                <path d="M74 38 L106 24 L84 52 Z" fill="#dfc4a8" stroke="#8a6c4f" strokeWidth="1.2" />
                {/* Head */}
                <ellipse cx="55" cy="40" rx="22" ry="20" fill="#ead2b8" stroke="#8a6c4f" strokeWidth="1.2" />
                {/* Big Green Tennis-Ball Eyes */}
                <circle cx="47" cy="36" r="5" fill="#4f9d5a" />
                <circle cx="47" cy="36" r="2.2" fill="#0e1a12" />
                <circle cx="63" cy="36" r="5" fill="#4f9d5a" />
                <circle cx="63" cy="36" r="2.2" fill="#0e1a12" />
                {/* Nose & Smile */}
                <path d="M55 40 L52 46 L57 46" fill="none" stroke="#8a6c4f" strokeWidth="1.2" />
                <path d="M47 51 Q55 56 63 51" fill="none" stroke="#5c422c" strokeWidth="1.6" strokeLinecap="round" />
                {/* Pillowcase Tunic */}
                <path d="M36 60 L74 60 L82 90 L28 90 Z" fill="#f0e4cd" stroke="#8a6c4f" strokeWidth="1.2" />
                {/* Raised Little Sock */}
                <path d="M84 58 L92 50 L98 55 L92 64 L96 68 L88 73 L82 65 Z" fill="#9e1b1d" stroke="#d4af37" strokeWidth="1" />
              </svg>

              <span className="mt-2 inline-block rounded-full border border-[#1a472a]/35 bg-[#1a472a]/12 px-3 py-0.5 font-display text-[10px] font-bold tracking-[0.16em] text-[#1a472a] uppercase">
                *SNAP!* Free Elf Delivery
              </span>

              <p className="font-body mt-3 text-lg leading-relaxed font-medium text-[#2b1d12]">
                &ldquo;Dobby brought Miss {HER_NAME} a mismatched sock — and banned all bad days and
                Mondays for Chapter 19! Dobby is so happy!&rdquo;
              </p>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-5 cursor-pointer rounded-full border border-[#d4af37] bg-[#740001] px-6 py-2 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase hover:bg-[#8f0c0e]"
              >
                Thank You, Dobby!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DobbyPopIn;
