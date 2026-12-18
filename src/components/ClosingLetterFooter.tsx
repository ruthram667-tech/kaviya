import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, Sparkles, Heart, RotateCcw } from 'lucide-react';
import { CLOSING_LETTER } from '../data/storyContent';
import { CharacterPortraitArt } from './MagicalIllustrations';
import { FloatingCandle } from './MagicalAtmosphere';

interface ClosingLetterFooterProps {
  onMischiefManaged: () => void;
}

export const ClosingLetterFooter: React.FC<ClosingLetterFooterProps> = ({
  onMischiefManaged,
}) => {
  return (
    <footer id="closing-letter" className="relative z-10 mx-auto max-w-4xl px-4 pt-16 pb-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="parchment-surface relative overflow-hidden rounded-2xl border-2 border-[#d4af37]/80 px-6 py-10 sm:px-12 sm:py-14"
      >
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#740001]/20" />

        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#740001] uppercase">
            <Heart className="h-3.5 w-3.5 fill-[#740001]/25 text-[#740001]" />
            <span>{CLOSING_LETTER.eyebrow}</span>
          </div>

          <h2 className="font-serif-ornate text-3xl font-bold italic text-[#2b1d12] sm:text-4xl">
            {CLOSING_LETTER.salutation}
          </h2>

          <div className="mt-5 space-y-4">
            {CLOSING_LETTER.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-lg leading-relaxed text-[#2b1d12]/90 sm:text-xl"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t border-[#573d27]/20 pt-5">
            <p className="font-body text-base italic text-[#573d27] sm:text-lg">
              {CLOSING_LETTER.signOff}
            </p>
            <p className="font-hand mt-1 text-3xl font-bold text-[#740001]">
              {CLOSING_LETTER.signature}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Glowing Mischief Managed Button */}
      <div className="mt-14 flex flex-col items-center text-center">
        <p className="font-body mb-4 text-sm tracking-wider text-[#f4e8c1]/70 italic">
          Ready to tuck the parchment away into the night sky?
        </p>

        <motion.button
          type="button"
          onClick={onMischiefManaged}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="animate-gold-glow group inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#131823] via-[#1c2333] to-[#131823] px-9 py-4 font-display text-base font-bold tracking-[0.2em] text-[#f2d572] uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all hover:border-[#f2d572] hover:text-[#fff7dc] sm:text-lg"
        >
          <Wand2 className="h-5 w-5 text-[#d4af37] transition-transform duration-300 group-hover:-rotate-12" />
          <span>{CLOSING_LETTER.mischiefButtonText}</span>
          <Sparkles className="h-4 w-4 text-[#f2d572]" />
        </motion.button>
      </div>
    </footer>
  );
};

interface MischiefDismissedOverlayProps {
  visible: boolean;
  onReopen: () => void;
}

export const MischiefDismissedOverlay: React.FC<MischiefDismissedOverlayProps> = ({
  visible,
  onReopen,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mischief-dismissed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0b0e14]/75 px-4 py-10 backdrop-blur-[2px]"
        >
          {/* Quiet single candle above Snape's parting pop-up */}
          <div className="mb-4 opacity-80">
            <FloatingCandle height={56} delay={0.2} duration={5.5} />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#2d7a4a]/80 bg-gradient-to-b from-[#0f2117] via-[#0d1414] to-[#0b0e14] p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(26,71,42,0.35)]"
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4af37]/25" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#d4af37]/80 shadow-lg">
                <CharacterPortraitArt
                  characterId="snape"
                  portraitUrl="./images/snape.png"
                  name="Severus Snape"
                />
              </div>

              <span className="mt-4 text-[11px] font-bold tracking-[0.2em] text-[#84d9a2] uppercase">
                {CLOSING_LETTER.snapeFinalPopupTitle}
              </span>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#f4e8c1]">
                Mischief Managed.
              </h3>

              <p className="font-body mt-3 text-lg leading-relaxed italic text-[#f4e8c1]/90">
                {CLOSING_LETTER.snapeFinalQuote}
              </p>

              <motion.button
                type="button"
                onClick={onReopen}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#1a472a]/50 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase transition hover:border-[#f2d572] hover:bg-[#1a472a]/80"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#f2d572]" />
                <span>{CLOSING_LETTER.reopenButtonText}</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
