import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X, ChevronLeft } from 'lucide-react';
import { magicalAudio } from './utils/magicalAudio';
import { MagicalAtmosphere } from './components/MagicalAtmosphere';
import { AudioToggle } from './components/AudioToggle';
import { EnchantedEntrance } from './components/EnchantedEntrance';
import { HeroSection } from './components/HeroSection';
import { SpecialBirthdayWishesSection } from './components/SpecialBirthdayWishesSection';
import { SpellbookWishesSection } from './components/SpellbookWishesSection';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { LastWishAudioSection } from './components/LastWishAudioSection';
import {
  ClosingLetterFooter,
  MischiefDismissedOverlay,
} from './components/ClosingLetterFooter';
import { CinematicHogwartsFlight } from './components/CinematicHogwartsFlight';
import { WandCursor } from './components/WandCursor';
import {
  ScrollProgressBeam,
  ScrollGlidingOwl,
  MagneticButton,
} from './components/ScrollEffects';
import { HER_NAME } from './data/storyContent';

type SiteStage = 'entrance' | 'story' | 'dismissed';
type PageId = 'hero' | 'spellbook' | 'cake' | 'finale';

const PAGES: Array<{ id: PageId; label: string; shortLabel: string }> = [
  { id: 'hero', label: '1. Welcome', shortLabel: '1. Welcome' },
  { id: 'spellbook', label: '2. Spellbook', shortLabel: '2. Book' },
  { id: 'cake', label: '3. Cake Spell', shortLabel: '3. Cake' },
  { id: 'finale', label: '4. Final Wish', shortLabel: '4. Wish' },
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
  const [activePage, setActivePage] = useState<PageId>('hero');
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const { dateLabel, timeLabel } = useFormattedClock();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const unsubscribe = magicalAudio.subscribe((playing) => {
      setIsAudioOn(playing);
      setIsMuted(magicalAudio.getUserMuted());
    });

    magicalAudio.ensurePlaying();

    const unlockOnFirstGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('#audio-toggle-btn')) return;
      magicalAudio.ensurePlaying();
    };

    window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
    window.addEventListener('keydown', unlockOnFirstGesture, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
    };
  }, []);

  const navigateToPage = (page: PageId) => {
    setActivePage(page);
    magicalAudio.playCardFlip();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSpecialWishes = () => {
    magicalAudio.playCardFlip();
    const delayMs = activePage === 'hero' ? 40 : 480;
    setActivePage('hero');
    window.setTimeout(() => {
      const el = document.getElementById('special-wishes');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, delayMs);
  };

  const handleToggleAudio = () => {
    const enabled = magicalAudio.toggle();
    setIsAudioOn(enabled);
    setIsMuted(magicalAudio.getUserMuted());
  };

  const handleSealClick = () => {
    magicalAudio.playWaxCrack();
  };

  const handleUnlock = () => {
    magicalAudio.playAlohomora();
    setStage('story');
    setActivePage('hero');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBookPageTurn = (isSnapePage: boolean) => {
    if (isSnapePage) {
      magicalAudio.playSnapeNote();
    } else {
      magicalAudio.playCardFlip();
    }
  };

  const handleLightCandles = () => {
    magicalAudio.playAlohomora();
  };

  const handleMischiefManaged = () => {
    magicalAudio.playMischiefManaged();
    setStage('dismissed');
  };

  const handleReopen = () => {
    magicalAudio.playAlohomora();
    setStage('story');
    setActivePage('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#0b0e14] text-[#f4e8c1]">
      {/* 60fps Canvas Living Sky (stars brighten during Mischief Managed) */}
      <MagicalAtmosphere dimmed={stage === 'dismissed'} />

      {/* Wand Cursor Spark Trail & Click Burst (fine pointers only) */}
      <WandCursor />

      {/* Top Crimson-to-Gold Scroll Progress Beam */}
      {stage === 'story' && !cinemaOpen && <ScrollProgressBeam />}

      {/* Edge-Gliding Real Flapping Owl */}
      <ScrollGlidingOwl visible={stage === 'story' && !cinemaOpen} />

      {/* Optional Ambient Audio Toggle */}
      <AudioToggle
        isAudioOn={isAudioOn}
        isMuted={isMuted}
        onToggle={handleToggleAudio}
      />

      {/* Multi-Page Chapter Navigation Bar */}
      <AnimatePresence>
        {stage === 'story' && !cinemaOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            aria-label="Birthday pages"
            className="fixed top-4 left-3 z-40 flex max-w-[calc(100vw-130px)] items-center gap-1 overflow-x-auto rounded-full border border-[#d4af37]/35 bg-[#0b0e14]/92 px-2.5 py-1.5 sm:top-5 sm:left-6 sm:max-w-none sm:bg-[#0b0e14]/80 sm:px-3 sm:backdrop-blur-md"
          >
            <span className="mr-1.5 hidden items-center gap-1.5 border-r border-[#d4af37]/25 pr-2.5 font-display text-xs font-bold tracking-widest text-[#d4af37] uppercase sm:flex">
              <Sparkles className="h-3.5 w-3.5" />
              Kaviya
            </span>
            {PAGES.map((page) => {
              const isCurrent = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => navigateToPage(page.id)}
                  className={`shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase transition-colors sm:px-3 sm:text-xs ${
                    isCurrent
                      ? 'bg-[#740001] text-[#f4e8c1] shadow-[0_0_12px_rgba(212,175,55,0.35)] ring-1 ring-[#d4af37]/70'
                      : 'text-[#f4e8c1]/75 hover:bg-[#d4af37]/15 hover:text-[#f2d572]'
                  }`}
                >
                  <span className="hidden sm:inline">{page.label}</span>
                  <span className="sm:hidden">{page.shortLabel}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleJumpToSpecialWishes}
              className="shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#f2d572]/90 uppercase transition-colors hover:bg-[#d4af37]/15 hover:text-[#fff5d6] sm:px-3 sm:text-xs"
            >
              <span className="hidden sm:inline">Special Wishes</span>
              <span className="sm:hidden">Guests</span>
            </button>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Stage 1: Wax Seal Entrance */}
      <AnimatePresence mode="wait">
        {stage === 'entrance' && (
          <EnchantedEntrance
            key="entrance"
            onSealClick={handleSealClick}
            onUnlock={handleUnlock}
          />
        )}
      </AnimatePresence>

      {/* Stage 2: Multi-Page Birthday Celebration (transform+opacity only on transitions for mobile smoothness) */}
      {stage !== 'entrance' && (
        <motion.main
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.94 }
          }
          animate={
            stage === 'dismissed'
              ? { opacity: 0, scale: 0.97 }
              : { opacity: 1, scale: 1 }
          }
          transition={{
            duration: stage === 'dismissed' ? 1.1 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={stage === 'dismissed' ? 'pointer-events-none select-none' : ''}
        >
          <AnimatePresence mode="wait">
            {activePage === 'hero' && (
              <motion.div
                key="page-hero"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <HeroSection
                  onOpenCinema={() => setCinemaOpen(true)}
                  onNextPage={() => navigateToPage('spellbook')}
                />
                <SpecialBirthdayWishesSection />
              </motion.div>
            )}

            {activePage === 'spellbook' && (
              <motion.div
                key="page-spellbook"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpellbookWishesSection
                  onPageTurn={handleBookPageTurn}
                  onBackToHero={() => navigateToPage('hero')}
                  onContinueToCake={() => navigateToPage('cake')}
                />
              </motion.div>
            )}

            {activePage === 'cake' && (
              <motion.div
                key="page-cake"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <BirthdayCakeSection
                  onLightCandles={handleLightCandles}
                  onPrevPage={() => navigateToPage('spellbook')}
                  onNextPage={() => navigateToPage('finale')}
                />
              </motion.div>
            )}

            {activePage === 'finale' && (
              <motion.div
                key="page-finale"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="pt-12"
              >
                <LastWishAudioSection
                  onVoiceStart={() => magicalAudio.pauseForVoiceWish()}
                  onVoiceStop={() => magicalAudio.resumeAfterVoiceWish()}
                />

                <div className="mx-auto mb-4 flex justify-center">
                  <MagneticButton
                    onClick={() => navigateToPage('cake')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/75 px-5 py-2 font-display text-xs font-semibold tracking-[0.15em] text-[#f4e8c1]/85 uppercase transition-colors hover:border-[#f2d572]"
                  >
                    <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
                    <span>Back to Birthday Cake</span>
                  </MagneticButton>
                </div>

                <ClosingLetterFooter onMischiefManaged={handleMischiefManaged} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>
      )}

      {/* Stage 3: Final Starry Sky + Snape Birthday Sign-off */}
      <MischiefDismissedOverlay
        visible={stage === 'dismissed'}
        onReopen={handleReopen}
      />

      {/* Fullscreen Video-Style Hogwarts Owl Flight Cinema View */}
      <AnimatePresence>
        {cinemaOpen && (
          <motion.div
            key="hogwarts-cinema"
            initial={{ opacity: 0, filter: 'blur(8px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(8px)' }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#0b0e14] p-6"
          >
            <CinematicHogwartsFlight mode="cinema" />

            <div className="relative z-10 mt-10 text-center select-none">
              <p className="font-body text-sm font-medium tracking-[0.22em] text-[#f4e8c1]/75 uppercase sm:text-base">
                {dateLabel} • Royal Hogwarts Birthday Decree
              </p>
              <p className="font-display mt-1 text-6xl font-bold tracking-wider text-[#f4e8c1]/85 drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] sm:text-7xl">
                {timeLabel}
              </p>
            </div>

            <div className="relative z-10 mb-6 flex flex-col items-center gap-3">
              <span className="rounded-full border border-[#d4af37]/30 bg-[#0b0e14]/70 px-4 py-1 text-xs font-medium tracking-[0.18em] text-[#f4e8c1]/80 uppercase backdrop-blur-sm">
                Happy Birthday, {HER_NAME}!
              </span>
              <MagneticButton
                onClick={() => setCinemaOpen(false)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#131823]/85 px-6 py-2.5 font-display text-xs font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl backdrop-blur-md transition-colors hover:border-[#f2d572] hover:bg-[#1c2333]"
              >
                <X className="h-4 w-4 text-[#d4af37]" />
                <span>Back to Celebration</span>
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
