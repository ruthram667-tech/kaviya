import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Wand2, Sparkles, RotateCcw, Play } from 'lucide-react';
import { CLOSING_FOOTER } from '../data/storyContent';
import { CharacterPortraitArt } from './MagicalIllustrations';
import { CinematicSectionReveal, MagneticButton } from './ScrollEffects';
import { EndingVideoOverlay } from './EndingVideoOverlay';

const FireworksCanvas = lazy(() =>
  import('./FireworksCanvas').then((m) => ({ default: m.FireworksCanvas })),
);
const WeasleyDragonFx = lazy(() => import('./hp-fx/WeasleyDragonFx'));
const FawkesPhoenixFx = lazy(() => import('./hp-fx/FawkesPhoenixFx'));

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
      {/* Weasley Dragon Firework soaring across sky right before KAVIYA particle bursts */}
      <Suspense fallback={null}>
        <WeasleyDragonFx active={isInView} />
      </Suspense>

      {/* Night-sky fireworks (including "KAVIYA" particle text) behind finale */}
      <Suspense fallback={null}>
        <FireworksCanvas active={isInView} />
      </Suspense>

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
  const [showVideo, setShowVideo] = useState(false);

  // Automatically play the final surprise video once "After all this time? -> Always." finishes
  useEffect(() => {
    if (!visible) {
      setShowVideo(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setShowVideo(true);
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <>
      <AnimatePresence>
        {visible && (
        <motion.div
          key="mischief-dismissed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.15, ease: 'easeInOut' }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#060912]/90 px-4 py-10 sm:bg-[#060912]/80 sm:backdrop-blur-[2px]"
          style={{
            paddingTop: 'max(2.5rem, calc(env(safe-area-inset-top, 0px) + 1rem))',
            paddingBottom: 'max(2.5rem, calc(env(safe-area-inset-bottom, 0px) + 1.5rem))',
          }}
        >
          {/* Fawkes the Phoenix bursts into flames and rises reborn */}
          <Suspense fallback={null}>
            <FawkesPhoenixFx active={visible} />
          </Suspense>

          {/* Marauder's Map Footprints Stepping & Dissolving Across the Sky */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center gap-6 opacity-55">
            {[0, 1, 2, 3, 4, 5].map((step) => (
              <motion.span
                key={step}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 0.85, 0], scale: [0.7, 1, 0.85] }}
                transition={{
                  duration: 2.2,
                  delay: step * 0.36,
                  ease: 'easeInOut',
                }}
                style={{ transform: step % 2 === 0 ? 'translateY(-8px) rotate(12deg)' : 'translateY(8px) rotate(-12deg)' }}
                className="h-4 w-2.5 rounded-full bg-[#d4af37]/75"
              />
            ))}
          </div>

          {/* Step 1: First "After all this time?" appears in luminous silver serif */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-ornate mb-5 text-center text-3xl font-medium tracking-wide italic text-[#d8e8f8] sm:text-4xl"
          >
            {CLOSING_FOOTER.snapeQuestionLine}
          </motion.p>

          {/* Step 2: Severus Snape emerges from the dark emerald mist */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 1.0, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#2d7a4a]/80 bg-gradient-to-b from-[#0d1f16]/95 via-[#0b1314]/95 to-[#060912]/96 p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4af37]/25" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-[#d4af37]/80 shadow-lg">
                <CharacterPortraitArt
                  characterId="snape"
                  portraitUrl="./images/snape.png"
                  name="Severus Snape"
                />
              </div>

              <span className="mt-4 text-[11px] font-bold tracking-[0.2em] text-[#84d9a2] uppercase">
                {CLOSING_FOOTER.snapeFinalPopupTitle}
              </span>

              {/* Step 3: "Always." reveals beneath Snape with soft silver-gold glow */}
              <motion.h3
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.05, delay: 2.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-ornate mt-2 bg-gradient-to-b from-[#ffffff] via-[#dbeeff] to-[#98c8f5] bg-clip-text text-5xl font-bold tracking-wide italic text-transparent sm:text-6xl"
              >
                {CLOSING_FOOTER.snapeFinalQuote}
              </motion.h3>

              <p className="font-body mt-2 text-sm tracking-[0.18em] text-[#d4af37]/75 uppercase">
                Happy 19th Birthday, Kaviya
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 3.35 }}
                className="mt-6 flex flex-col items-center gap-3"
              >
                <MagneticButton
                  onClick={() => setShowVideo(true)}
                  className="animate-gold-glow inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase transition-colors md:hover:border-[#f2d572]"
                >
                  <Play className="h-3.5 w-3.5 fill-[#f2d572] text-[#f2d572]" />
                  <span>Replay Final Video</span>
                </MagneticButton>

                <MagneticButton
                  onClick={onReopen}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#1a472a]/55 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase transition-colors md:hover:border-[#f2d572] md:hover:bg-[#1a472a]/85"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#f2d572]" />
                  <span>{CLOSING_FOOTER.reopenButtonText}</span>
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Auto-playing Ending Video after she has seen everything */}
      <EndingVideoOverlay visible={showVideo} onClose={() => setShowVideo(false)} />
    </>
  );
};
