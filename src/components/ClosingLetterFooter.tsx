import React, { useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Wand2, Sparkles, RotateCcw } from 'lucide-react';
import { CLOSING_FOOTER } from '../data/storyContent';
import { CharacterPortraitArt } from './MagicalIllustrations';
import { FloatingCandle } from './MagicalAtmosphere';
import { FireworksCanvas } from './FireworksCanvas';
import { CinematicSectionReveal, MagneticButton } from './ScrollEffects';

interface ClosingLetterFooterProps {
  onMischiefManaged: () => void;
}

export const ClosingLetterFooter: React.FC<ClosingLetterFooterProps> = ({
  onMischiefManaged,
}) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(footerRef, { amount: 0.25 });

  return (
    <footer
      ref={footerRef}
      id="closing-footer"
      className="relative z-10 mx-auto max-w-4xl px-4 pt-8 pb-24 sm:px-6"
    >
      {/* Night-sky fireworks behind the finale while in view */}
      <FireworksCanvas active={isInView} />

      <CinematicSectionReveal>
        <div className="flex flex-col items-center text-center">
          <p className="font-body mb-4 text-base tracking-wider text-[#f4e8c1]/75 italic">
            {CLOSING_FOOTER.promptNote}
          </p>

          <MagneticButton
            onClick={onMischiefManaged}
            className="animate-gold-glow group inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#131823] via-[#1c2333] to-[#131823] px-9 py-4 font-display text-base font-bold tracking-[0.2em] text-[#f2d572] uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-colors hover:border-[#f2d572] hover:text-[#fff7dc] sm:text-lg"
          >
            <Wand2 className="h-5 w-5 text-[#d4af37] transition-transform duration-300 group-hover:-rotate-12" />
            <span>{CLOSING_FOOTER.mischiefButtonText}</span>
            <Sparkles className="h-4 w-4 text-[#f2d572]" />
          </MagneticButton>
        </div>
      </CinematicSectionReveal>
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
          transition={{ duration: 1.15, ease: 'easeInOut' }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0b0e14]/55 px-4 py-10 backdrop-blur-[2px]"
        >
          <div className="mb-4 opacity-85">
            <FloatingCandle height={56} delay={0.2} duration={5.5} />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#2d7a4a]/80 bg-gradient-to-b from-[#0f2117]/95 via-[#0d1414]/95 to-[#0b0e14]/95 p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(26,71,42,0.35)]"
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
                {CLOSING_FOOTER.snapeFinalPopupTitle}
              </span>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#f4e8c1]">
                Mischief Managed.
              </h3>

              <p className="font-body mt-3 text-lg leading-relaxed italic text-[#f4e8c1]/90">
                {CLOSING_FOOTER.snapeFinalQuote}
              </p>

              <MagneticButton
                onClick={onReopen}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#1a472a]/55 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572] hover:bg-[#1a472a]/85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#f2d572]" />
                <span>{CLOSING_FOOTER.reopenButtonText}</span>
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
