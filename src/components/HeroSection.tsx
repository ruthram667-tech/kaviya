import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ChevronDown, MapPin, ShieldCheck, Cake, Film } from 'lucide-react';
import { HERO_CONTENT } from '../data/storyContent';
import { FloatingCandle } from './MagicalAtmosphere';
import { SparkleConfettiBurst } from './SparkleConfettiBurst';
import { CinematicHogwartsFlight } from './CinematicHogwartsFlight';

interface HeroSectionProps {
  onOpenCinema?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCinema }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const candlesSlowY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const candlesFastY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 sm:px-6"
    >
      {/* Living 18s Hogwarts Express, Forest Fly-Through, Owl Swoop & Castle Backdrop */}
      <CinematicHogwartsFlight mode="backdrop" />

      {/* Celebratory Birthday Confetti & Sparkle Burst on Reveal */}
      <SparkleConfettiBurst active count={44} spread={290} originY="36%" />

      {/* Top Great Hall Candle Ceiling with Parallax */}
      <motion.div
        style={{ y: candlesSlowY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 mx-auto flex max-w-6xl justify-around px-4 opacity-90"
      >
        <FloatingCandle height={70} delay={0.1} duration={5.4} />
        <FloatingCandle height={92} delay={1.3} duration={6.2} className="mt-8 hidden sm:flex" />
        <FloatingCandle height={64} delay={0.6} duration={4.9} className="mt-2" />
        <FloatingCandle height={86} delay={1.8} duration={5.9} className="mt-10 hidden md:flex" />
        <FloatingCandle height={72} delay={0.4} duration={5.3} />
      </motion.div>

      {/* Secondary lower candle accent with faster parallax */}
      <motion.div
        style={{ y: candlesFastY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-20 mx-auto hidden max-w-5xl justify-between px-10 opacity-70 lg:flex"
      >
        <FloatingCandle height={58} delay={1.1} duration={5.1} />
        <FloatingCandle height={62} delay={0.5} duration={5.8} />
      </motion.div>

      {/* Main Hero Copy */}
      <motion.div
        style={{ y: textParallaxY, opacity: textOpacity }}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-[#f2d572]" />
          <span>{HERO_CONTENT.eyebrow}</span>
        </div>

        <h1 className="font-display bg-gradient-to-b from-[#fff7dc] via-[#f4e8c1] to-[#d4af37] bg-clip-text text-4xl leading-[1.12] font-bold tracking-wide text-transparent drop-shadow-[0_6px_28px_rgba(212,175,55,0.2)] sm:text-6xl md:text-7xl">
          {HERO_CONTENT.headline}
        </h1>

        <p className="font-body mt-6 max-w-2xl text-lg leading-relaxed text-[#f4e8c1]/90 sm:text-xl md:text-2xl">
          {HERO_CONTENT.subtitle}
        </p>

        {/* Witty Stat Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#131823]/85 px-4 py-2 text-xs font-medium tracking-wide text-[#f4e8c1] sm:text-sm">
            <Cake className="h-4 w-4 text-[#f2d572]" />
            {HERO_CONTENT.badgeLeft}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#131823]/85 px-4 py-2 text-xs font-medium tracking-wide text-[#f4e8c1] sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
            {HERO_CONTENT.badgeMiddle}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1a472a]/70 bg-[#1a472a]/35 px-4 py-2 text-xs font-medium tracking-wide text-[#f4e8c1] sm:text-sm">
            <MapPin className="h-4 w-4 text-[#9e1b1d]" />
            {HERO_CONTENT.badgeRight}
          </span>
        </div>

        {/* Optional Cinema View button to watch the full Hogwarts Flight animation */}
        {onOpenCinema && (
          <motion.button
            type="button"
            onClick={onOpenCinema}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#131823]/80 px-5 py-2 font-display text-xs font-semibold tracking-[0.16em] text-[#f2d572] uppercase shadow-lg backdrop-blur-sm transition hover:border-[#f2d572] hover:bg-[#1c2333]"
          >
            <Film className="h-3.5 w-3.5 text-[#d4af37]" />
            <span>Watch Full Hogwarts Flight</span>
          </motion.button>
        )}

        {/* Scroll Anchor */}
        <motion.a
          href="#trio"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-14 inline-flex flex-col items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#d4af37]/90 uppercase transition-colors hover:text-[#f2d572]"
        >
          <span>{HERO_CONTENT.scrollPrompt}</span>
          <ChevronDown className="h-5 w-5" />
        </motion.a>
      </motion.div>
    </section>
  );
};
