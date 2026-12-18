import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { magicalAudio } from './utils/magicalAudio';
import { MagicalAtmosphere } from './components/MagicalAtmosphere';
import { AudioToggle } from './components/AudioToggle';
import { EnchantedEntrance } from './components/EnchantedEntrance';
import { HeroSection } from './components/HeroSection';
import { MainTrioSection } from './components/MainTrioSection';
import { MaraudersMapSection } from './components/MaraudersMapSection';
import { PolaroidGallerySection } from './components/PolaroidGallerySection';
import { MagicalProfileSection } from './components/MagicalProfileSection';
import {
  ClosingLetterFooter,
  MischiefDismissedOverlay,
} from './components/ClosingLetterFooter';

type SiteStage = 'entrance' | 'story' | 'dismissed';

const NAV_LINKS = [
  { href: '#trio', label: 'Birthday Squad' },
  { href: '#marauders-map', label: 'Our Map' },
  { href: '#memories', label: 'Polaroids' },
  { href: '#profile', label: 'Wizard Card' },
  { href: '#closing-letter', label: 'Birthday Note' },
];

export function App() {
  const [stage, setStage] = useState<SiteStage>('entrance');
  const [isAudioOn, setIsAudioOn] = useState(false);

  const handleToggleAudio = () => {
    const enabled = magicalAudio.toggle();
    setIsAudioOn(enabled);
  };

  const handleSealClick = () => {
    magicalAudio.playWaxCrack();
  };

  const handleUnlock = () => {
    magicalAudio.playAlohomora();
    setStage('story');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrioInteract = (isSnape: boolean) => {
    if (isSnape) {
      magicalAudio.playSnapeNote();
    } else {
      magicalAudio.playCardFlip();
    }
  };

  const handlePolaroidFlip = () => {
    magicalAudio.playCardFlip();
  };

  const handleMischiefManaged = () => {
    magicalAudio.playMischiefManaged();
    setStage('dismissed');
  };

  const handleReopen = () => {
    magicalAudio.playAlohomora();
    setStage('story');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0b0e14] text-[#f4e8c1]">
      {/* Persistent Starry Sky & Floating Golden Sparkles */}
      <MagicalAtmosphere dimmed={stage === 'dismissed'} />

      {/* Optional Ambient Audio Toggle */}
      <AudioToggle isAudioOn={isAudioOn} onToggle={handleToggleAudio} />

      {/* Subtle Floating Navigation Bar (only visible during main story) */}
      <AnimatePresence>
        {stage === 'story' && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            aria-label="Story sections"
            className="fixed top-4 left-4 z-40 hidden items-center gap-1 rounded-full border border-[#d4af37]/30 bg-[#0b0e14]/75 px-3 py-1.5 backdrop-blur-md md:top-5 md:left-6 md:flex"
          >
            <span className="mr-2 flex items-center gap-1.5 border-r border-[#d4af37]/25 pr-3 font-display text-xs font-bold tracking-widest text-[#d4af37] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              M&amp;M
            </span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 text-xs font-medium tracking-wider text-[#f4e8c1]/80 uppercase transition-colors hover:bg-[#d4af37]/15 hover:text-[#f2d572]"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Stage 1: Enchanted Wax Seal Entrance */}
      <AnimatePresence mode="wait">
        {stage === 'entrance' && (
          <EnchantedEntrance
            key="entrance"
            onSealClick={handleSealClick}
            onUnlock={handleUnlock}
          />
        )}
      </AnimatePresence>

      {/* Stage 2 & 3: Main Single-Page Story (smoothly dims when Mischief Managed is clicked) */}
      {stage !== 'entrance' && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === 'dismissed' ? 0.06 : 1 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className={stage === 'dismissed' ? 'pointer-events-none select-none' : ''}
        >
          <HeroSection />
          <MainTrioSection onCardInteract={handleTrioInteract} />
          <MaraudersMapSection />
          <PolaroidGallerySection onPolaroidFlip={handlePolaroidFlip} />
          <MagicalProfileSection />
          <ClosingLetterFooter onMischiefManaged={handleMischiefManaged} />
        </motion.main>
      )}

      {/* Stage 3: Final Starry Sky + Snape Farewell Note */}
      <MischiefDismissedOverlay
        visible={stage === 'dismissed'}
        onReopen={handleReopen}
      />
    </div>
  );
}

export default App;
