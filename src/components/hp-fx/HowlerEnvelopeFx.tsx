import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MailWarning, Volume2, X } from 'lucide-react';
import { HER_NAME } from '../../data/storyContent';
import { magicalAudio } from '../../utils/magicalAudio';
import { SparkleConfettiBurst } from '../SparkleConfettiBurst';

/**
 * Red Howler envelope: tap it -> shakes furiously -> snaps open into a shouting origami mouth
 * blasting a hilarious birthday shout!
 */
const HowlerEnvelopeFx: React.FC = () => {
  const [state, setState] = useState<'sealed' | 'shaking' | 'shouting'>('sealed');
  const shouldReduceMotion = useReducedMotion();

  const handleOpenHowler = () => {
    if (state !== 'sealed') return;
    setState('shaking');
    magicalAudio.playSnapeNote();
    window.setTimeout(() => {
      setState('shouting');
      magicalAudio.playAlohomora();
      if (navigator.vibrate) {
        try {
          navigator.vibrate([20, 40, 20]);
        } catch {
          // ignore
        }
      }
    }, shouldReduceMotion ? 100 : 750);
  };

  return (
    <div className="mt-6 flex flex-col items-center">
      {state === 'sealed' && (
        <button
          type="button"
          onClick={handleOpenHowler}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c82325]/70 bg-[#740001]/88 px-4 py-2 font-display text-[11px] font-bold tracking-[0.15em] text-[#fff0d6] uppercase shadow-lg transition-transform hover:scale-105"
        >
          <MailWarning className="h-3.5 w-3.5 text-[#f2d572]" />
          <span>Red Howler Arrived — Open Carefully!</span>
        </button>
      )}

      {state === 'shaking' && (
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: [-8, 8, -10, 10, -7, 7, 0], scale: [1, 1.08, 1.04, 1.12] }
          }
          transition={{ duration: 0.72 }}
          className="inline-flex items-center gap-2 rounded-lg border-2 border-[#f2d572] bg-[#9e1b1d] px-5 py-3 font-display text-xs font-bold tracking-[0.18em] text-[#fff6cf] uppercase shadow-xl"
        >
          <MailWarning className="h-4 w-4 animate-pulse" />
          <span>SHAKING... STAND BACK!</span>
        </motion.div>
      )}

      <AnimatePresence>
        {state === 'shouting' && (
          <motion.div
            key="howler-open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setState('sealed')}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060912]/72 p-4"
          >
            <SparkleConfettiBurst active count={22} spread={180} originY="46%" />
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { scale: 0.65, rotateX: -30, opacity: 0 }
              }
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.75, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border-2 border-[#f2d572] bg-gradient-to-b from-[#9e1b1d] via-[#740001] to-[#470001] p-7 text-center shadow-[0_24px_65px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setState('sealed')}
                aria-label="Close Howler"
                className="absolute top-3.5 right-3.5 cursor-pointer rounded-full p-1 text-[#f4e8c1]/80 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <motion.div
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.15, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#f2d572] bg-[#520001]"
              >
                <Volume2 className="h-6 w-6 text-[#f2d572]" />
              </motion.div>

              <p className="font-display mt-3 text-[11px] font-bold tracking-[0.22em] text-[#f2d572] uppercase">
                Screaming Red Howler
              </p>

              <h3 className="font-display mt-2 text-2xl leading-snug font-bold tracking-wide text-[#fff7dc] uppercase sm:text-3xl">
                &ldquo;HAPPY 19TH BIRTHDAY, {HER_NAME}! EAT THE CAKE RIGHT NOW!&rdquo;
              </h3>

              <p className="font-body mt-3 text-sm italic text-[#f4e8c1]/85">
                (P.S. Zero regrets for yelling that loudly.)
              </p>

              <button
                type="button"
                onClick={() => setState('sealed')}
                className="mt-5 cursor-pointer rounded-full border border-[#f2d572] bg-[#0b0e14]/70 px-6 py-2 font-display text-xs font-bold tracking-[0.16em] text-[#f2d572] uppercase hover:bg-[#0b0e14]"
              >
                Close &amp; Stop Shouting
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HowlerEnvelopeFx;
