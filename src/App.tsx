import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, ChevronLeft, FastForward } from 'lucide-react';
import { magicalAudio } from './utils/magicalAudio';
import { MagicalAtmosphere } from './components/MagicalAtmosphere';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { EnchantedEntrance } from './components/EnchantedEntrance';
import { EnchantedPageTransition } from './components/EnchantedPageTransition';
import { LumosNoxAndPatronus } from './components/LumosNoxAndPatronus';
import { AudioMuteButton } from './components/AudioMuteButton';
import { LandscapeHint } from './components/LandscapeHint';
import { StageLoader } from './components/StageLoader';
import { WandCursor } from './components/WandCursor';
import {
  ScrollProgressBeam,
  ScrollGlidingOwl,
  MagneticButton,
} from './components/ScrollEffects';
import { HER_NAME } from './data/storyContent';

// Stage loaders (code-split by stage + background preloading of the next stage)
const loadQuiz = () => import('./components/FunQuizSection');
const loadPlatform934 = () => import('./components/hp-fx/Platform934Transition');
const loadFlight = () => import('./components/CinematicHogwartsFlight');
const loadHero = () => import('./components/HeroSection');
const loadWishes = () => import('./components/SpecialBirthdayWishesSection');
const loadCake = () => import('./components/BirthdayCakeSection');
const loadLastWish = () => import('./components/LastWishAudioSection');
const loadFooter = () => import('./components/ClosingLetterFooter');
const loadFireworks = () => import('./components/FireworksCanvas');

const FunQuizSection = lazy(() => loadQuiz().then((m) => ({ default: m.FunQuizSection })));
const CinematicHogwartsFlight = lazy(() =>
  loadFlight().then((m) => ({ default: m.CinematicHogwartsFlight })),
);
const HeroSection = lazy(() => loadHero().then((m) => ({ default: m.HeroSection })));
const SpecialBirthdayWishesSection = lazy(() =>
  loadWishes().then((m) => ({ default: m.SpecialBirthdayWishesSection })),
);
const BirthdayCakeSection = lazy(() =>
  loadCake().then((m) => ({ default: m.BirthdayCakeSection })),
);
const LastWishAudioSection = lazy(() =>
  loadLastWish().then((m) => ({ default: m.LastWishAudioSection })),
);
const ClosingLetterFooter = lazy(() =>
  loadFooter().then((m) => ({ default: m.ClosingLetterFooter })),
);
const MischiefDismissedOverlay = lazy(() =>
  loadFooter().then((m) => ({ default: m.MischiefDismissedOverlay })),
);

// Lazy-loaded reusable HP FX components
const Platform934Transition = lazy(loadPlatform934);
const QuidditchBroomsLayer = lazy(() => import('./components/hp-fx/QuidditchBroomsLayer'));
const PatronusStagFx = lazy(() => import('./components/hp-fx/PatronusStagFx'));
const LumosMaskOverlay = lazy(() => import('./components/hp-fx/LumosMaskOverlay'));

// Lazy-loaded extra HP FX components
const IncendioBurnTransition = lazy(() => import('./components/hp-fx-extra/IncendioBurnTransition'));
const AguamentiCursor = lazy(() => import('./components/hp-fx-extra/AguamentiCursor'));
const DeluminatorFx = lazy(() => import('./components/hp-fx-extra/DeluminatorFx'));
const TimeTurnerFx = lazy(() => import('./components/hp-fx-extra/TimeTurnerFx'));
const GringottsCartSparks = lazy(() => import('./components/hp-fx-extra/GringottsCartSparks'));
const ForbiddenForestAmbience = lazy(() => import('./components/hp-fx-extra/ForbiddenForestAmbience'));
const HogsmeadeSnowfall = lazy(() => import('./components/hp-fx-extra/HogsmeadeSnowfall'));
const EnchantedSpellDrawer = lazy(() => import('./components/hp-fx-extra/EnchantedSpellDrawer'));

type SiteStage =
  | 'intro'
  | 'entrance'
  | 'quiz'
  | 'platform934'
  | 'owlFlight'
  | 'story'
  | 'dismissed';
type PageId = 'hero' | 'wishes' | 'cake' | 'finale';

const PAGES: Array<{ id: PageId; label: string; shortLabel: string }> = [
  { id: 'hero', label: '1. Welcome', shortLabel: '1. Welcome' },
  { id: 'wishes', label: '2. Special Wishes', shortLabel: '2. Wishes' },
  { id: 'cake', label: '3. Cake Spell', shortLabel: '3. Cake' },
  { id: 'finale', label: '4. Final Wish', shortLabel: '4. Final' },
];

export function App() {
  const [stage, setStage] = useState<SiteStage>('intro');
  const [activePage, setActivePage] = useState<PageId>('hero');
  const [quizTags, setQuizTags] = useState<string[]>([]);
  const [lumosOn, setLumosOn] = useState(false);
  const [aguamentiOn, setAguamentiOn] = useState(false);
  const [deluminatorOn, setDeluminatorOn] = useState(false);
  const [timeTurnerActive, setTimeTurnerActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const navTabRefs = useRef<Partial<Record<PageId, HTMLButtonElement | null>>>({});

  const handleTimeTurnerDone = useCallback(() => {
    setTimeTurnerActive(false);
    setStage('story');
    setActivePage('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleIntroDone = useCallback(() => {
    setStage((prev) => (prev === 'intro' ? 'entrance' : prev));
  }, []);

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

  // Background preload & decode owl-flight artwork + next stage while user is on early screens
  useEffect(() => {
    const decodeBatch = (urls: string[]) => {
      urls.forEach((src) => {
        const img = new Image();
        img.src = src;
        if (typeof img.decode === 'function') {
          void img.decode().catch(() => {});
        }
      });
    };

    if (stage === 'intro' || stage === 'entrance') {
      decodeBatch([
        './images/hogwarts-castle-night.webp',
        './images/viaduct-bridge-night.webp',
        './images/foreground-branches.webp',
        './images/owl-frame-1.webp',
        './images/owl-frame-2.webp',
        './images/owl-frame-3.webp',
        './images/owl-frame-4.webp',
      ]);
      void loadQuiz();
      void loadPlatform934();
      void loadFlight();
    } else if (stage === 'quiz') {
      decodeBatch([
        './images/hogwarts-castle-night.webp',
        './images/viaduct-bridge-night.webp',
        './images/foreground-branches.webp',
      ]);
      void loadHero();
      void loadWishes();
    } else if (stage === 'owlFlight') {
      void loadHero();
    } else if (stage === 'story') {
      if (activePage === 'hero') void loadWishes();
      if (activePage === 'wishes') void loadCake();
      if (activePage === 'cake') {
        void loadLastWish();
        void loadFooter();
        void loadFireworks();
      }
    }
  }, [stage, activePage]);

  // Automatically glide the top chapter bar to center the active page pill
  useEffect(() => {
    if (stage !== 'story') return;
    const activeBtn = navTabRefs.current[activePage];
    activeBtn?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activePage, stage]);

  const navigateToPage = (page: PageId) => {
    setActivePage(page);
    magicalAudio.playCardFlip();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSealClick = () => {
    magicalAudio.playWaxCrack();
  };

  // Step 1 -> Step 2: Wax Seal opens directly into the 3-question Fun Quiz!
  const handleUnlockToQuiz = () => {
    magicalAudio.playAlohomora();
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Step 2 -> Platform 9¾ Brick-Wall Run-Through -> Owl Flight -> Welcome Page!
  const handleQuizComplete = (tags: string[]) => {
    setQuizTags(tags);
    magicalAudio.playAlohomora();
    setStage('platform934');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePlatform934Done = useCallback(() => {
    setStage((prev) => (prev === 'platform934' ? 'owlFlight' : prev));
  }, []);

  // Called automatically (or on Skip/tap/Escape/Enter) right as the owl arrives at Hogwarts
  const handleOwlFlightComplete = useCallback(() => {
    setStage((prev) => (prev === 'owlFlight' ? 'story' : prev));
    setActivePage('hero');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Keyboard skip during Owl Flight (Escape or Enter)
  useEffect(() => {
    if (stage !== 'owlFlight') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOwlFlightComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, handleOwlFlightComplete]);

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
    <div className="min-h-screen-dyn relative w-full overflow-x-clip bg-[#0b0e14] text-[#f4e8c1]">
      {/* Gentle non-blocking landscape rotate hint for short phone viewports */}
      <LandscapeHint />

      {/* 60fps Canvas Living Sky (stars brighten during Mischief Managed or Lumos) */}
      <MagicalAtmosphere dimmed={stage === 'dismissed'} lumosBoost={lumosOn} />

      {/* Global Wand Cursor Trail + Mobile Tap Ripple + Optional Haptics */}
      <WandCursor />

      {/* Enchanted Fog & Gold Dust + Incendio Fire-Edge Page Transition Curtain */}
      {stage !== 'intro' && (
        <>
          <EnchantedPageTransition transitionKey={`${stage}-${activePage}`} />
          <Suspense fallback={null}>
            <IncendioBurnTransition transitionKey={`${stage}-${activePage}`} />
          </Suspense>
        </>
      )}

      {/* Global Easter Eggs: Mute/Unmute (always reachable), Lumos/Nox Mask, Patronus, Quidditch, Snow, Forest, Gringotts & Spell Drawer */}
      {stage !== 'intro' && (
        <>
          <AudioMuteButton placement={stage === 'owlFlight' ? 'intro' : 'default'} />
          {stage !== 'owlFlight' && (
            <LumosNoxAndPatronus
              noxMaskOn={lumosOn}
              onToggle={() => setLumosOn((v) => !v)}
            />
          )}
          <Suspense fallback={null}>
            <LumosMaskOverlay noxActive={lumosOn} />
            <PatronusStagFx />
            <AguamentiCursor active={aguamentiOn} />
            <DeluminatorFx lightsAbsorbed={deluminatorOn} />
            <TimeTurnerFx active={timeTurnerActive} onComplete={handleTimeTurnerDone} />
            {stage === 'story' && (
              <>
                <QuidditchBroomsLayer />
                <HogsmeadeSnowfall />
                <ForbiddenForestAmbience />
                <GringottsCartSparks />
                <EnchantedSpellDrawer
                  aguamentiOn={aguamentiOn}
                  onToggleAguamenti={() => setAguamentiOn((v) => !v)}
                  deluminatorOn={deluminatorOn}
                  onToggleDeluminator={() => setDeluminatorOn((v) => !v)}
                  onTriggerTimeTurner={() => setTimeTurnerActive(true)}
                />
              </>
            )}
          </Suspense>
        </>
      )}

      {/* Top Crimson-to-Gold Scroll Progress Beam */}
      {stage === 'story' && <ScrollProgressBeam />}

      {/* Edge-Gliding Real Flapping Owl */}
      <ScrollGlidingOwl visible={stage === 'story'} />

      {/* Auto-Moving Centered Chapter Bar (no stop/mute audio button anywhere!) */}
      <AnimatePresence>
        {stage === 'story' && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            aria-label="Birthday pages"
            className="safe-top-nav fixed left-1/2 z-40 w-[calc(100vw-20px)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-full border border-[#d4af37]/40 bg-[#0b0e14]/95 shadow-[0_8px_28px_rgba(0,0,0,0.6)] sm:w-auto sm:bg-[#0b0e14]/84 sm:backdrop-blur-md"
          >
            <div className="flex items-center gap-1 overflow-x-auto px-2 py-1 [scrollbar-width:none] sm:px-3">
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
                    className={`relative min-h-[44px] shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-[#f2d572] sm:px-3.5 sm:text-xs ${
                      isCurrent
                        ? 'text-[#f4e8c1]'
                        : 'text-[#f4e8c1]/80 md:hover:text-[#f2d572]'
                    }`}
                  >
                    {isCurrent && (
                      <>
                        <motion.span
                          layoutId="active-chapter-pill"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="absolute inset-0 -z-10 rounded-full bg-[#740001] ring-1 ring-[#d4af37]/75"
                        />
                        <motion.span
                          layoutId="active-chapter-underline"
                          transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                          className="absolute right-2.5 bottom-0.5 left-2.5 h-[1.5px] rounded-full bg-[#f2d572]"
                        />
                      </>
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
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#740001] via-[#d4af37] to-[#f2d572]"
              />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Crossfading Stage Flow: next stage starts fading in while previous fades out (<= 0.35s) */}
      <AnimatePresence>
        {stage === 'intro' && (
          <CinematicIntro key="intro" onComplete={handleIntroDone} />
        )}

        {stage === 'entrance' && (
          <motion.div
            key="entrance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-0 z-10 overflow-y-auto"
          >
            <EnchantedEntrance
              onSealClick={handleSealClick}
              onUnlock={handleUnlockToQuiz}
            />
          </motion.div>
        )}

        {/* Step 2: 3-Question Casual Fun Quiz (right after opening the seal!) */}
        {stage === 'quiz' && (
          <motion.div
            key="stage-quiz"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-20 overflow-y-auto"
          >
            <Suspense fallback={<StageLoader label="Summoning Sorting Hat..." />}>
              <FunQuizSection onComplete={handleQuizComplete} />
            </Suspense>
          </motion.div>
        )}

        {/* Step 2 -> Platform 9¾ Brick-Wall Run-Through into Steam */}
        {stage === 'platform934' && (
          <Suspense key="stage-platform934" fallback={<StageLoader label="Opening Platform 9¾..." />}>
            <Platform934Transition onComplete={handlePlatform934Done} />
          </Suspense>
        )}

        {/* Fast 4.0s Owl Flight Scene (tap anywhere, Skip, Escape or Enter to jump straight to Welcome) */}
        {stage === 'owlFlight' && (
          <motion.div
            key="stage-owl-flight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            onClick={handleOwlFlightComplete}
            role="button"
            tabIndex={0}
            aria-label="Arriving at Hogwarts. Tap anywhere or press Skip to continue."
            className="min-h-screen-dyn fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-end overflow-hidden bg-[#050a14] pb-12"
            style={{
              paddingTop: 'env(safe-area-inset-top, 0px)',
              paddingBottom: 'max(3.5rem, calc(env(safe-area-inset-bottom, 0px) + 2.75rem))',
            }}
          >
            <Suspense fallback={<StageLoader label="Taking flight to Hogwarts..." />}>
              <CinematicHogwartsFlight
                mode="intro"
                onIntroComplete={handleOwlFlightComplete}
              />
            </Suspense>

            <motion.p
              initial={{ opacity: 0.92, y: 0 }}
              animate={{ opacity: [0.92, 1, 0.82] }}
              transition={{ duration: 3.6, times: [0, 0.45, 1] }}
              className="relative z-20 font-serif-ornate px-4 text-center text-base font-semibold tracking-[0.2em] text-[#eef9ff] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-xl"
            >
              Arriving at Hogwarts for {HER_NAME}...
            </motion.p>

            {/* Visible Skip Button (bottom-right safe area, >=44px target) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOwlFlightComplete();
              }}
              aria-label="Skip owl flight and open Welcome page"
              className="safe-bottom-bar safe-right-edge fixed z-[92] inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/55 bg-[#0b0e14]/92 px-4 py-2 font-display text-[11px] font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572] md:hover:text-[#f2d572]"
            >
              <span>Skip</span>
              <FastForward className="h-3.5 w-3.5 text-[#f2d572]" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 3 -> 4 -> 5: Welcome -> One-by-One Wishes -> Cake Spell -> Final Wish */}
      {(stage === 'story' || stage === 'dismissed') && (
        <motion.main
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={
            stage === 'dismissed'
              ? { opacity: 0, scale: 0.97 }
              : { opacity: 1, scale: 1 }
          }
          transition={{
            duration: stage === 'dismissed' ? 1.0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={stage === 'dismissed' ? 'pointer-events-none select-none' : ''}
        >
          <AnimatePresence mode="wait">
            {activePage === 'hero' && (
              <motion.div
                key="page-hero"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <Suspense fallback={<StageLoader label="Opening Great Hall..." />}>
                  <HeroSection onNextPage={() => navigateToPage('wishes')} />
                </Suspense>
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
                <Suspense fallback={<StageLoader label="Summoning Birthday Guests..." />}>
                  <SpecialBirthdayWishesSection
                    onPrevPage={() => navigateToPage('hero')}
                    onNextPage={() => navigateToPage('cake')}
                  />
                </Suspense>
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
                <Suspense fallback={<StageLoader label="Preparing Hagrid's Cake..." />}>
                  <BirthdayCakeSection
                    onLightCandles={handleLightCandles}
                    onPrevPage={() => navigateToPage('wishes')}
                    onNextPage={() => navigateToPage('finale')}
                  />
                </Suspense>
              </motion.div>
            )}

            {activePage === 'finale' && (
              <motion.div
                key="page-finale"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="pt-14 pb-20"
              >
                <Suspense fallback={<StageLoader label="Unlocking Final Vault..." />}>
                  <LastWishAudioSection
                    onVoiceStart={() => magicalAudio.pauseForVoiceWish()}
                    onVoiceStop={() => magicalAudio.resumeAfterVoiceWish()}
                    quizTags={quizTags}
                  />

                  <div className="mx-auto mb-4 flex justify-center">
                    <MagneticButton
                      onClick={() => navigateToPage('cake')}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/88 px-5 py-2.5 font-display text-xs font-semibold tracking-[0.15em] text-[#f4e8c1]/90 uppercase transition-colors md:hover:border-[#f2d572]"
                    >
                      <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
                      <span>Back to Cake Spell</span>
                    </MagneticButton>
                  </div>

                  <ClosingLetterFooter onMischiefManaged={handleMischiefManaged} />
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>
      )}

      {/* Stage 3: Final Starry Sky + Snape Birthday Sign-off */}
      <Suspense fallback={null}>
        <MischiefDismissedOverlay
          visible={stage === 'dismissed'}
          onReopen={handleReopen}
        />
      </Suspense>
    </div>
  );
}

export default App;
