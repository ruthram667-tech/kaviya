import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, X, Droplets, Flashlight, Hourglass } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';

const RemembrallOrb = lazy(() => import('./RemembrallOrb'));
const RevelioRevealCard = lazy(() => import('./RevelioRevealCard'));
const MirrorOfErised = lazy(() => import('./MirrorOfErised'));
const WishLanternsSky = lazy(() => import('./WishLanternsSky'));
const SnitchHuntMiniGame = lazy(() => import('./SnitchHuntMiniGame'));

interface EnchantedSpellDrawerProps {
  aguamentiOn: boolean;
  onToggleAguamenti: () => void;
  deluminatorOn: boolean;
  onToggleDeluminator: () => void;
  onTriggerTimeTurner: () => void;
}

/**
 * Compact collapsible "Spells" drawer (bottom-left) keeping the main pages cinematic & clutter-free
 * while giving instant access to Aguamenti, Deluminator, Time-Turner, Remembrall, Revelio,
 * Mirror of Erised, Wish Lanterns, and the Snitch Hunt mini-game.
 */
const EnchantedSpellDrawer: React.FC<EnchantedSpellDrawerProps> = ({
  aguamentiOn,
  onToggleAguamenti,
  deluminatorOn,
  onToggleDeluminator,
  onTriggerTimeTurner,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          magicalAudio.playCardFlip();
        }}
        aria-label="Open interactive Harry Potter spell toys"
        className="safe-bottom-bar safe-left-edge fixed z-[60] inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#d4af37]/55 bg-[#0b0e14]/92 px-3.5 py-2 font-display text-[11px] font-bold tracking-[0.14em] text-[#f2d572] uppercase shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572] sm:px-4"
      >
        <Wand2 className="h-3.5 w-3.5" />
        <span>Spells</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="spell-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[75] flex items-end justify-center bg-[#060912]/72 p-3 sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#d4af37]/75 bg-gradient-to-b from-[#151b2b] via-[#0e1320] to-[#080b12] p-5 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Spell Drawer"
                className="absolute top-3 right-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#f2d572]/90 hover:text-white focus-visible:outline-2 focus-visible:outline-[#f2d572]"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="font-display text-center text-xl font-bold text-[#f2d572] sm:text-2xl">
                Magical Spell Drawer
              </h3>
              <p className="font-body mt-1 text-center text-sm italic text-[#f4e8c1]/75">
                Tap any charm below to cast it across Kaviya&apos;s birthday page!
              </p>

              {/* Quick Toggle Charms */}
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onToggleAguamenti();
                    magicalAudio.playCardFlip();
                  }}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2.5 font-display text-[11px] font-bold tracking-wider uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572] ${
                    aguamentiOn
                      ? 'border-[#7ee0ff] bg-[#0e344d] text-[#dcf6ff]'
                      : 'border-[#d4af37]/50 bg-[#131823] text-[#f2d572]'
                  }`}
                >
                  <Droplets className="h-3.5 w-3.5" />
                  <span>{aguamentiOn ? 'Aguamenti: ON' : 'Aguamenti Water Cursor'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onToggleDeluminator();
                    magicalAudio.playAlohomora();
                  }}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2.5 font-display text-[11px] font-bold tracking-wider uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572] ${
                    deluminatorOn
                      ? 'border-[#fff2ba] bg-[#3b2f0b] text-[#fff6d1]'
                      : 'border-[#d4af37]/50 bg-[#131823] text-[#f2d572]'
                  }`}
                >
                  <Flashlight className="h-3.5 w-3.5" />
                  <span>{deluminatorOn ? 'Release Light Orbs' : 'Deluminator'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onTriggerTimeTurner();
                    magicalAudio.playAlohomora();
                  }}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/55 bg-[#740001]/85 px-4 py-2.5 font-display text-[11px] font-bold tracking-wider text-[#f4e8c1] uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572] md:hover:bg-[#8f0c0e]"
                >
                  <Hourglass className="h-3.5 w-3.5 text-[#f2d572]" />
                  <span>Time-Turner Rewind</span>
                </button>
              </div>

              {/* Interactive Artifact Cards */}
              <Suspense fallback={null}>
                <div className="mt-6 grid grid-cols-1 items-center gap-5 sm:grid-cols-2">
                  <RemembrallOrb />
                  <MirrorOfErised />
                </div>

                <div className="mt-5">
                  <RevelioRevealCard />
                </div>

                <div className="mt-5">
                  <p className="font-display mb-2 text-center text-[10px] font-bold tracking-[0.18em] text-[#d4af37] uppercase">
                    Release a Wish Lantern
                  </p>
                  <WishLanternsSky />
                </div>

                <div className="mt-5">
                  <SnitchHuntMiniGame />
                </div>
              </Suspense>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EnchantedSpellDrawer;
