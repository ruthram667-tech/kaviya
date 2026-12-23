import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X, ChevronLeft } from 'lucide-react';
import { magicalAudio } from './utils/magicalAudio';
import { MagicalAtmosphere } from './components/MagicalAtmosphere';
import { EnchantedEntrance } from './components/EnchantedEntrance';
import { HeroSection } from './components/HeroSection';
import { SpellbookWishesSection } from './components/SpellbookWishesSection';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { SpecialBirthdayWishesSection } from './components/SpecialBirthdayWishesSection';
import { FunQuizSection } from './components/FunQuizSection';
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
type PageId = 'hero' | 'spellbook' | 'wishes' | 'quiz' | 'cake' | 'finale';

const PAGES: Array<{ id: PageId; label: string; shortLabel: string }> = [
  { id: 'hero', label: '1. Welcome', shortLabel: '1. Start' },
  { id: 'spellbook', label: '2. Spellbook', shortLabel: '2. Book' },
  { id: 'wishes', label: '3. Wishes', shortLabel: '3. Wishes' },
  { id: 'quiz', label: '4. Fun Quiz', shortLabel: '4. Quiz' },
  { id: 'cake', label: '5. Cake', shortLabel: '5. Cake' },
  { id: 'finale', label: '6. Last Wish', shortLabel: '6. Last' },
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
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const { dateLabel, timeLabel } = useFormattedClock();
  const shouldReduceMotion = useReducedMotion();
  const navTabRefs = useRef<Partial<Record<PageId, HTMLButtonElement | null>>>({});

  // Non-stop locked-on background music: auto-attempts play and unlocks on very first gesture
  useEffect(() => {
    magicalAudio.ensurePlaying();

    const unlockOnFirstGesture = () => {
      magicalAudio.ensurePlaying();
    };

    window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
    window.addEventListener('keydown', unlockOnFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
    };
  }, []);

  // Automatically glide the top chapter bar to center the active page pill
  useEffect(() => {
    if (stage !== 'story' || cinemaOpen) return;
    const activeBtn = navTabRefs.current[activePage];
    activeBtn?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activePage, stage, cinemaOpen]);

  const navigateToPage = (page: PageId) => {
    setActivePage(page);
    magicalAudio.playCardFlip();
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const activeIdx = PAGES.findIndex((p) => p.id === activePage);
  const progressFraction = (activeIdx + 1) / PAGES.length;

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

      {/* Auto-Moving Centered Chapter Bar (no stop/mute audio button anywhere!) */}
      <AnimatePresence>
        {stage === 'story' && !cinemaOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            aria-label="Birthday pages"
            className="fixed top-3.5 left-1/2 z-40 w-[calc(100vw-24px)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-full border border-[#d4af37]/40 bg-[#0b0e14]/94 shadow-[0_8px_28px_rgba(0,0,0,0.6)] sm:top-5 sm:w-auto sm:bg-[#0b0e14]/82 sm:backdrop-blur-md"
          >
            <div className="flex items-center gap-1 overflow-x-auto px-2.5 py-1.5 [scrollbar-width:none] sm:px-3">
              <span className="mr-1.5 hidden shrink-0 items-center gap-1.5 border-r border-[#d4af37]/25 pr-2.5 font-display text-xs font-bold tracking-widest text-[#d4af37] uppercase sm:flex">
                <Sparkles className="h-3.5 w-3.5" />
                Kaviya
              </span>
              {PAGES.map((page) => {
                const isCurrent = activePage === page.id;
                return (
                  <button
                    key={page.id}
                    ref={(el) => {
                      navTabRefs.current[page.id] = el;
                    }}
                    type="button"
                    onClick={() => navigateToPage(page.id)}
                    className={`relative shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase transition-colors sm:px-3 sm:text-xs ${
                      isCurrent
                        ? 'text-[#f4e8c1]'
                        : 'text-[#f4e8c1]/70 hover:text-[#f2d572]'
                    }`}
                  >
                    {/* Smoothly sliding active chapter highlight pill */}
                    {isCurrent && (
                      <motion.span
                        layoutId="active-chapter-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#740001] shadow-[0_0_12px_rgba(212,175,55,0.4)] ring-1 ring-[#d4af37]/75"
                      />
                    )}
                    <span className="hidden sm:inline">{page.label}</span>
                    <span className="sm:hidden">{page.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Automatic Chapter Progress Rail Gliding Along Bottom of Top Bar */}
            <div aria-hidden="true" className="h-[2px] w-full bg-[#1a2030]">
              <motion.div
                animate={{ scaleX: progressFraction }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#740001] via-[#d4af37] to-[#f2d572]"
              />
            </div>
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

      {/* Stage 2: Multi-Page Birthday Celebration (Welcome -> Spellbook -> Cake -> Special Wishes -> Last Wish) */}
      {stage !== 'entrance' && (
        <motion.main
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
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
              </motion.div>
            )}

            {activePage === 'spellbook' && (
              <motion.div
                key="page-spellbook"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpellbookWishesSection
                  onPageTurn={handleBookPageTurn}
                  onBackToHero={() => navigateToPage('hero')}
                  onContinueToCake={() => navigateToPage('wishes')}
                />
              </motion.div>
            )}

            {activePage === 'wishes' && (
              <motion.div
                key="page-wishes"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpecialBirthdayWishesSection
                  onPrevPage={() => navigateToPage('spellbook')}
                  onNextPage={() => navigateToPage('quiz')}
                />
              </motion.div>
            )}

            {activePage === 'quiz' && (
              <motion.div
                key="page-quiz"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <FunQuizSection
                  onPrevPage={() => navigateToPage('wishes')}
                  onNextPage={() => navigateToPage('cake')}
                />
              </motion.div>
            )}

            {activePage === 'cake' && (
              <motion.div
                key="page-cake"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <BirthdayCakeSection
                  onLightCandles={handleLightCandles}
                  onPrevPage={() => navigateToPage('quiz')}
                  onNextPage={() => navigateToPage('finale')}
                />
              </motion.div>
            )}

            {activePage === 'finale' && (
              <motion.div
                key="page-finale"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="pt-14"
              >
                <LastWishAudioSection
                  onVoiceStart={() => magicalAudio.pauseForVoiceWish()}
                  onVoiceStop={() => magicalAudio.resumeAfterVoiceWish()}
                />

                <div className="mx-auto mb-4 flex justify-center">
                  <MagneticButton
                    onClick={() => navigateToPage('cake')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/80 px-5 py-2 font-display text-xs font-semibold tracking-[0.15em] text-[#f4e8c1]/85 uppercase transition-colors hover:border-[#f2d572]"
                  >
                    <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
                    <span>Back to Cake Spell</span>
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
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
              <span className="rounded-full border border-[#d4af37]/30 bg-[#0b0e14]/70 px-4 py-1 text-xs font-medium tracking-[0.18em] text-[#f4e8c1]/80 uppercase">
                Happy Birthday, {HER_NAME}!
              </span>
              <MagneticButton
                onClick={() => setCinemaOpen(false)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#131823]/90 px-6 py-2.5 font-display text-xs font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572] hover:bg-[#1c2333]"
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
