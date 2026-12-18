import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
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
import { CinematicHogwartsFlight } from './components/CinematicHogwartsFlight';
import { HER_NAME } from './data/storyContent';

type SiteStage = 'entrance' | 'story' | 'dismissed';

const NAV_LINKS = [
  { href: '#trio', label: 'Birthday Trio' },
  { href: '#marauders-map', label: 'Our Map' },
  { href: '#memories', label: 'Polaroids' },
  { href: '#profile', label: 'Wizard Card' },
  { href: '#closing-letter', label: 'Birthday Note' },
];

function useFormattedClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 10000);
    return () => window.clearInterval(id);
  }, []);

  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  const timeLabel = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return { dateLabel, timeLabel };
}

export function App() {
  const [stage, setStage] = useState<SiteStage>('entrance');
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const { dateLabel, timeLabel } = useFormattedClock();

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
        {stage === 'story' && !cinemaOpen && (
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
          <HeroSection onOpenCinema={() => setCinemaOpen(true)} />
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

      {/* Fullscreen Video-Style Hogwarts Owl Flight Cinema View */}
      <AnimatePresence>
        {cinemaOpen && (
          <motion.div
            key="hogwarts-cinema"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#0b0e14] p-6"
          >
            <CinematicHogwartsFlight mode="cinema" />

            {/* Clean Lock-Screen-Inspired Header matching the video composition */}
            <div className="relative z-10 mt-10 text-center select-none">
              <p className="font-body text-sm font-medium tracking-[0.22em] text-[#f4e8c1]/75 uppercase sm:text-base">
                {dateLabel} • Happy Birthday, {HER_NAME}
              </p>
              <p className="font-display mt-1 text-6xl font-bold tracking-wider text-[#f4e8c1]/85 drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] sm:text-7xl">
                {timeLabel}
              </p>
            </div>

            {/* Bottom pill to close cinema view */}
            <div className="relative z-10 mb-6 flex flex-col items-center gap-3">
              <span className="rounded-full border border-[#d4af37]/30 bg-[#0b0e14]/70 px-4 py-1 text-xs font-medium tracking-[0.18em] text-[#f4e8c1]/80 uppercase backdrop-blur-sm">
                2,190 Days of Unspoken Bond
              </span>
              <button
                type="button"
                onClick={() => setCinemaOpen(false)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#131823]/85 px-6 py-2.5 font-display text-xs font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl backdrop-blur-md transition hover:border-[#f2d572] hover:bg-[#1c2333]"
              >
                <X className="h-4 w-4 text-[#d4af37]" />
                <span>Back to Birthday Story</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
