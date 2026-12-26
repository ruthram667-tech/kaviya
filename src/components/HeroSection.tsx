import React, { useEffect, useRef, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { Sparkles, ChevronRight, MapPin, ShieldCheck, Cake, Headphones } from 'lucide-react';
import { HERO_CONTENT, EXPERIENCE_DISCLAIMERS } from '../data/storyContent';
import { FloatingCandle } from './MagicalAtmosphere';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import { CinematicHogwartsFlight } from './CinematicHogwartsFlight';
import { AnimatedLetterHeading, MagneticButton } from './ScrollEffects';
import { GoldenSnitchEasterEgg } from './GoldenSnitchEasterEgg';
import { HogwartsBirthdayTicket } from './HogwartsBirthdayTicket';
import { TimeTurnerCountdown } from './moments/TimeTurnerCountdown';
import { useIsTouch } from '../hooks/useIsTouch';
import { useDeviceTier } from '../hooks/useDeviceTier';

const GreatHallCeiling = lazy(() => import('./hp-fx/GreatHallCeiling'));
const WingardiumLeviosa = lazy(() => import('./hp-fx/WingardiumLeviosa'));
const HowlerEnvelopeFx = lazy(() => import('./hp-fx/HowlerEnvelopeFx'));
const HouseBannerUnfurl = lazy(() => import('./hp-fx-extra/HouseBannerUnfurl'));
const DiagonAlleySigns = lazy(() => import('./hp-fx-extra/DiagonAlleySigns'));

interface HeroSectionProps {
  onNextPage?: () => void;
}

const pillContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.55,
    },
  },
};

const pillItemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNextPage,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isTouch = useIsTouch();
  const tier = useDeviceTier();
  const useLightFx = isTouch || tier !== 'high';

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const candlesSlowY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const candlesFastY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  // Subtle mouse (desktop) + gyroscope (mobile) parallax shift on floating candles
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 120, damping: 14 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 120, damping: 14 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      tiltX.set(nx * -22);
      tiltY.set(ny * -14);
    };

    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const gx = Math.max(-25, Math.min(25, e.gamma)) / 25;
      const gy = Math.max(-25, Math.min(25, e.beta - 45)) / 25;
      tiltX.set(gx * -16);
      tiltY.set(gy * -12);
    };

    const requestGyroIfAllowed = () => {
      const devOrient = DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (typeof devOrient?.requestPermission === 'function') {
        // iOS 13+ requires user gesture; listen silently only if permission already granted or on first tap
        const onceTap = () => {
          void devOrient
            .requestPermission?.()
            .then((res) => {
              if (res === 'granted') {
                window.addEventListener('deviceorientation', onOrient, { passive: true });
              }
            })
            .catch(() => {});
        };
        window.addEventListener('pointerdown', onceTap, { once: true, passive: true });
        return () => window.removeEventListener('pointerdown', onceTap);
      }
      window.addEventListener('deviceorientation', onOrient, { passive: true });
      return undefined;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    const cleanupGyroTap = requestGyroIfAllowed();
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('deviceorientation', onOrient);
      cleanupGyroTap?.();
    };
  }, [shouldReduceMotion, tiltX, tiltY]);

  const badges = [
    { icon: Cake, iconClass: 'text-[#f2d572]', pillClass: 'border-[#d4af37]/30 bg-[#131823]/85', text: HERO_CONTENT.badgeLeft, floatDelay: 0 },
    { icon: ShieldCheck, iconClass: 'text-[#d4af37]', pillClass: 'border-[#d4af37]/30 bg-[#131823]/85', text: HERO_CONTENT.badgeMiddle, floatDelay: 0.5 },
    { icon: MapPin, iconClass: 'text-[#9e1b1d]', pillClass: 'border-[#1a472a]/70 bg-[#1a472a]/35', text: HERO_CONTENT.badgeRight, floatDelay: 1.0 },
  ];

  return (
    <section
      ref={heroRef}
      className="min-h-screen-safe compact-vh-pad relative flex w-full flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-20 sm:px-6"
      style={{
        paddingTop: 'max(5.5rem, calc(env(safe-area-inset-top, 0px) + 4.5rem))',
        paddingBottom: 'max(5rem, calc(env(safe-area-inset-bottom, 0px) + 4.5rem))',
      }}
    >
      {/* Living 19s Hogwarts Express, Forest Fly-Through, Owl Swoop & Castle Backdrop */}
      <CinematicHogwartsFlight mode="backdrop" />

      {/* Great Hall Enchanted Starry Ceiling + Unfurling House Banners */}
      <Suspense fallback={null}>
        <GreatHallCeiling />
        <HouseBannerUnfurl />
      </Suspense>

      {/* Celebratory Birthday Confetti & Sparkle Burst on Reveal */}
      <SparkleConfettiBurst active count={46} spread={295} originY="36%" />

      {/* Secret Interactive Golden Snitch Easter Egg */}
      <GoldenSnitchEasterEgg />

      {/* Top Great Hall Candle Ceiling with Scroll + Mouse/Gyro Parallax */}
      <motion.div
        style={
          shouldReduceMotion ? undefined : { y: candlesSlowY, x: smoothTiltX }
        }
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 mx-auto flex max-w-6xl justify-around px-4 opacity-90"
      >
        <FloatingCandle height={70} delay={0.1} duration={5.4} />
        <FloatingCandle height={92} delay={1.3} duration={6.2} className="mt-8 hidden sm:flex" />
        <FloatingCandle height={64} delay={0.6} duration={4.9} className="mt-2" />
        <FloatingCandle height={86} delay={1.8} duration={5.9} className="mt-10 hidden md:flex" />
        <FloatingCandle height={72} delay={0.4} duration={5.3} />
      </motion.div>

      {/* Secondary lower candle accent with faster parallax + gyro tilt */}
      <motion.div
        style={
          shouldReduceMotion ? undefined : { y: candlesFastY, x: smoothTiltY }
        }
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-20 mx-auto hidden max-w-5xl justify-between px-10 opacity-70 lg:flex"
      >
        <FloatingCandle height={58} delay={1.1} duration={5.1} />
        <FloatingCandle height={62} delay={0.5} duration={5.8} />
      </motion.div>

      {/* Main Hero Copy */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: textParallaxY, opacity: textOpacity }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.div
          initial={useLightFx ? { opacity: 0, scale: 0.94 } : { opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
          animate={useLightFx ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.5 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#0b0e14]/92 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#f2d572] uppercase sm:bg-[#0b0e14]/85 sm:backdrop-blur-sm"
        >
          <Headphones className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
          <span>{EXPERIENCE_DISCLAIMERS.headphoneBanner}</span>
        </motion.div>

        <motion.div
          initial={useLightFx ? { opacity: 0, scale: 0.94 } : { opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
          animate={useLightFx ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/92 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#d4af37] uppercase sm:bg-[#131823]/80 sm:backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f2d572]" />
          <span>{HERO_CONTENT.eyebrow}</span>
        </motion.div>

        {/* Letter-by-letter Hero Headline with Pure Gradient Glow Pulse & Shimmer */}
        <div className="relative overflow-hidden px-2">
          {!shouldReduceMotion && (
            <>
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.22, 0.45, 0.22], scale: [0.96, 1.04, 0.96] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.28) 0%, transparent 72%)',
                }}
              />
              {/* Moving gold shimmer band sweeping across headline area */}
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-120%', '140%'] }}
                transition={{ duration: 4.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-18"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255, 245, 200, 0.16) 50%, transparent 100%)',
                }}
              />
            </>
          )}
          <AnimatedLetterHeading
            text={HERO_CONTENT.headline}
            as="h1"
            trigger="mount"
            goldGradient
            staggerSec={0.018}
            className="font-display fluid-hero-title relative font-bold tracking-wide drop-shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
          />
        </div>

        <motion.p
          initial={useLightFx ? { opacity: 0, y: 12 } : { opacity: 0, y: 14, filter: 'blur(4px)' }}
          animate={useLightFx ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-body mt-5 max-w-2xl text-lg leading-relaxed text-[#f4e8c1]/92 sm:mt-6 sm:text-xl md:text-2xl"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>

        {/* Staggered & Gently Floating Stat Pills */}
        <motion.div
          variants={pillContainerVariants}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <motion.div key={badge.text} variants={pillItemVariants}>
                <motion.span
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [0, -5, 0] }
                  }
                  transition={{
                    duration: 3.8,
                    delay: badge.floatDelay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide text-[#f4e8c1] sm:text-sm sm:backdrop-blur-sm ${badge.pillClass}`}
                >
                  <Icon className={`h-4 w-4 ${badge.iconClass}`} />
                  {badge.text}
                </motion.span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Official Hogwarts Express Birthday Boarding Pass (3D Tilt + Wingardium Leviosa) */}
        <Suspense fallback={<HogwartsBirthdayTicket />}>
          <WingardiumLeviosa label="Wingardium Leviosa!">
            <HogwartsBirthdayTicket />
          </WingardiumLeviosa>
        </Suspense>

        {/* Moment 1: Time-Turner Midnight Countdown to 27 December */}
        <TimeTurnerCountdown />

        {/* Screaming Red Howler Birthday Shout Envelope */}
        <Suspense fallback={null}>
          <HowlerEnvelopeFx />
          <DiagonAlleySigns />
        </Suspense>

        {/* Primary Next-Page CTA (Watch Hogwarts Owl Flight button removed per request) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          {onNextPage && (
            <MagneticButton
              onClick={onNextPage}
              className="animate-gold-glow inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-7 py-3.5 font-display text-xs font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-xl transition-colors hover:border-[#f2d572] sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-[#f2d572]" />
              <span>Meet the Birthday Guests</span>
              <ChevronRight className="h-4 w-4 text-[#f2d572]" />
            </MagneticButton>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};
