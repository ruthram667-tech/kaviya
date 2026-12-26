import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { HER_NAME } from '../../data/storyContent';

interface SortingHatCeremonyProps {
  /** Triggered after the quiz result card displays */
  active: boolean;
}

/**
 * Sorting Hat dramatic wobble -> think -> house announcement ceremony
 * using Kaviya's real transparent Sorting Hat cutout.
 */
const SortingHatCeremony: React.FC<SortingHatCeremonyProps> = ({ active }) => {
  const [step, setStep] = useState<'wobble' | 'think' | 'announce'>('wobble');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    if (shouldReduceMotion) {
      setStep('announce');
      return;
    }
    setStep('wobble');
    const t1 = window.setTimeout(() => setStep('think'), 750);
    const t2 = window.setTimeout(() => setStep('announce'), 1650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [active, shouldReduceMotion]);

  if (!active) return null;

  return (
    <div className="my-3 flex flex-col items-center text-center">
      <AnimatePresence mode="wait">
        {step === 'wobble' && (
          <motion.p
            key="sh-wobble"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="font-serif-ornate text-base italic text-[#573d27]"
          >
            *Hat wobbles vigorously...*
          </motion.p>
        )}
        {step === 'think' && (
          <motion.p
            key="sh-think"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="font-serif-ornate text-base italic text-[#573d27]"
          >
            &ldquo;Hmm... bold heart, sharp wit, serious cake skills...&rdquo;
          </motion.p>
        )}
        {step === 'announce' && (
          <motion.span
            key="sh-announce"
            initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 14 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-4 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#f2d572] uppercase shadow-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>House Announced: Royal Legend • {HER_NAME}!</span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SortingHatCeremony;
