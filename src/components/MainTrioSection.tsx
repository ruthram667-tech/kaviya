import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { RotateCw, Sparkles, Quote, Flame, BookOpen, FlaskConical } from 'lucide-react';
import { TRIO_CHARACTERS, TrioCharacter } from '../data/storyContent';
import { CharacterPortraitArt } from './MagicalIllustrations';
import {
  CinematicSectionReveal,
  AnimatedLetterHeading,
  MagneticButton,
} from './ScrollEffects';

interface MainTrioSectionProps {
  onCardInteract?: (isSnape: boolean) => void;
}

const themeStyles = {
  crimson: {
    border: 'border-[#9e1b1d]/70',
    glow: 'hover:shadow-[0_0_42px_rgba(158,27,29,0.48)]',
    badgeBg: 'bg-[#740001]/80 border-[#d4af37]/50 text-[#f4e8c1]',
    backBg: 'from-[#220a0c] via-[#14090c] to-[#0b0e14]',
    accentText: 'text-[#f2d572]',
    buttonBg: 'bg-[#740001] hover:bg-[#8f0e10] border-[#d4af37]/60 text-[#f4e8c1]',
    Icon: Flame,
  },
  gold: {
    border: 'border-[#d4af37]/70',
    glow: 'hover:shadow-[0_0_42px_rgba(212,175,55,0.42)]',
    badgeBg: 'bg-[#5c4310]/85 border-[#f2d572]/60 text-[#f4e8c1]',
    backBg: 'from-[#221a0a] via-[#14110b] to-[#0b0e14]',
    accentText: 'text-[#f2d572]',
    buttonBg: 'bg-[#8f6b18] hover:bg-[#a67e20] border-[#f2d572]/60 text-[#fff8e1]',
    Icon: BookOpen,
  },
  emerald: {
    border: 'border-[#2d7a4a]/75',
    glow: 'hover:shadow-[0_0_44px_rgba(45,122,74,0.48)]',
    badgeBg: 'bg-[#1a472a]/90 border-[#68b884]/45 text-[#e6f5ea]',
    backBg: 'from-[#0c2015] via-[#0b1512] to-[#0b0e14]',
    accentText: 'text-[#84d9a2]',
    buttonBg: 'bg-[#1a472a] hover:bg-[#235c37] border-[#84d9a2]/45 text-[#f4e8c1]',
    Icon: FlaskConical,
  },
};

const CharacterAuraOverlay: React.FC<{
  characterId: TrioCharacter['id'];
  active: boolean;
}> = ({ characterId, active }) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  if (characterId === 'harry') {
    const sparks = [
      { left: '16%', delay: 0, dur: 2.3, color: '#f2d572' },
      { left: '34%', delay: 0.5, dur: 2.6, color: '#e04f4f' },
      { left: '58%', delay: 0.2, dur: 2.1, color: '#f2d572' },
      { left: '78%', delay: 0.8, dur: 2.5, color: '#ff8e53' },
      { left: '86%', delay: 1.1, dur: 2.2, color: '#f2d572' },
    ];
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ${
          active ? 'opacity-100' : 'opacity-35'
        }`}
      >
        {sparks.map((sp, i) => (
          <motion.span
            key={i}
            style={{
              left: sp.left,
              bottom: '8%',
              backgroundColor: sp.color,
              boxShadow: `0 0 8px ${sp.color}`,
            }}
            className="absolute h-1.5 w-1.5 rounded-full"
            animate={{
              y: [0, -190],
              x: [0, i % 2 === 0 ? 12 : -12, 0],
              opacity: [0, 0.9, 0],
              scale: [0.6, 1.3, 0.4],
            }}
            transition={{
              duration: sp.dur,
              delay: sp.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>
    );
  }

  if (characterId === 'hermione') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ${
          active ? 'opacity-100' : 'opacity-40'
        }`}
      >
        {/* Warm book-page golden shimmer sweeping gently across the frame */}
        <motion.div
          animate={{
            x: ['-120%', '140%'],
            opacity: [0, 0.35, 0],
          }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#f2d572]/25 to-transparent"
        />
        {[0, 1, 2].map((idx) => (
          <motion.span
            key={idx}
            style={{ left: `${24 + idx * 25}%`, top: `${24 + idx * 22}%` }}
            className="absolute text-xs text-[#f2d572]/70"
            animate={{
              y: [0, -12, 0],
              opacity: [0.25, 0.85, 0.25],
              scale: [0.9, 1.15, 0.9],
            }}
            transition={{
              duration: 3 + idx * 0.5,
              delay: idx * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            ✦
          </motion.span>
        ))}
      </div>
    );
  }

  // Severus Snape: curling emerald green potion mist
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ${
        active ? 'opacity-100' : 'opacity-45'
      }`}
    >
      <motion.div
        animate={{
          y: [18, -14, 18],
          x: [-14, 14, -14],
          scale: [1, 1.12, 1],
          opacity: [0.28, 0.55, 0.28],
        }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-10 left-[-15%] h-36 w-[130%] rounded-full bg-[#2d7a4a]/35 blur-2xl"
      />
      <motion.div
        animate={{
          y: [10, -24, 10],
          x: [12, -16, 12],
          opacity: [0.2, 0.48, 0.2],
        }}
        transition={{ duration: 6.4, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-8 left-[10%] h-28 w-4/5 rounded-full bg-[#68d391]/20 blur-xl"
      />
    </div>
  );
};

const TrioPortraitCard: React.FC<{
  character: TrioCharacter;
  index: number;
  onCardInteract?: (isSnape: boolean) => void;
}> = ({ character, index, onCardInteract }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const style = themeStyles[character.themeColor];
  const RoleIcon = style.Icon;

  // Cursor-following 3D tilt + spotlight position (pure transform)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 200,
    damping: 22,
  });
  const smoothSpotX = useSpring(spotX, { stiffness: 220, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    spotX.set(e.clientX - rect.left - 110);
    spotY.set(e.clientY - rect.top - 110);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
    onCardInteract?.(character.id === 'snape');
  };

  const handleNextBonusQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % character.bonusQuotes.length);
    onCardInteract?.(character.id === 'snape');
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay: index * 0.12 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              perspective: 1200,
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
            }
      }
      className="perspective-1200 w-full"
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d relative grid min-h-[500px] w-full sm:min-h-[520px]"
      >
        {/* FRONT FACE: Ornate Enchanted Portrait */}
        <div
          onClick={handleFlip}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleFlip();
            }
          }}
          role="button"
          tabIndex={isFlipped ? -1 : 0}
          style={{ transform: 'rotateY(0deg)' }}
          aria-label={`Flip ${character.name} portrait card to read their commentary`}
          className={`backface-hidden group col-start-1 row-start-1 relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-2 bg-gradient-to-b from-[#161c29] to-[#0b0e14] p-5 transition-shadow duration-500 ${style.border} ${style.glow} ${
            isFlipped ? 'pointer-events-none' : ''
          }`}
        >
          {/* Cursor-following gold spotlight (GPU transform + opacity) */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ x: smoothSpotX, y: smoothSpotY }}
              animate={{ opacity: isHovered && !isFlipped ? 0.32 : 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute top-0 left-0 h-56 w-56 rounded-full bg-[#f2d572]/35 blur-2xl"
            />
          )}

          {/* Character-specific effect overlay */}
          <CharacterAuraOverlay characterId={character.id} active={isHovered} />

          {/* Ornate inner corner filigree */}
          <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4af37]/25" />

          {/* Top badge */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-widest uppercase ${style.badgeBg}`}
            >
              <RoleIcon className="h-3.5 w-3.5" />
              {character.titleBadge}
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#0b0e14]/70 text-[#d4af37] transition-transform duration-300 group-hover:rotate-180">
              <RotateCw className="h-3.5 w-3.5" />
            </span>
          </div>

          {/* Portrait Frame */}
          <div className="relative z-10 mx-auto my-4 aspect-square w-48 overflow-hidden rounded-t-[90px] rounded-b-2xl border-4 border-[#d4af37]/75 shadow-[0_12px_30px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.03] sm:w-52">
            <CharacterPortraitArt
              characterId={character.id}
              portraitUrl={character.portraitUrl}
              name={character.name}
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#fff4cf]/25" />
          </div>

          {/* Name & Teaser Quote */}
          <div className="relative z-10 text-center">
            <h3 className="font-display text-2xl font-bold tracking-wide text-[#f4e8c1]">
              {character.name}
            </h3>
            <p className="font-body mt-2 text-base leading-snug italic text-[#f4e8c1]/85">
              {character.frontQuote}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#d4af37] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{character.frontPrompt}</span>
            </div>
          </div>
        </div>

        {/* BACK FACE: Comedy Lore, Roast & Interactive Quote Cycler */}
        <div
          className={`backface-hidden rotate-y-180 col-start-1 row-start-1 relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 bg-gradient-to-br p-5 sm:p-6 ${style.border} ${style.backBg} ${
            !isFlipped ? 'pointer-events-none' : ''
          }`}
        >
          <CharacterAuraOverlay characterId={character.id} active={isFlipped} />

          <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4af37]/20" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs font-bold tracking-[0.18em] uppercase ${style.accentText}`}>
                {character.name} • Field Notes
              </span>
              <MagneticButton
                onClick={handleFlip}
                ariaLabel={`Flip ${character.name} card back to portrait`}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#d4af37]/35 bg-[#0b0e14]/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#f4e8c1] uppercase transition-colors hover:border-[#d4af37]"
              >
                <RotateCw className="h-3 w-3" />
                Portrait
              </MagneticButton>
            </div>

            <h4 className="font-display mt-3 text-xl font-bold text-[#f4e8c1]">
              {character.backHeadline}
            </h4>

            <p className="font-body mt-2.5 text-base leading-relaxed text-[#f4e8c1]/90">
              {character.backBody}
            </p>

            {/* Birthday decree highlight box */}
            <div className="mt-3.5 rounded-xl border border-[#d4af37]/30 bg-[#0b0e14]/60 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#d4af37] uppercase">
                <Quote className="h-3.5 w-3.5" />
                <span>Royal Birthday Note</span>
              </div>
              <p className="font-body text-sm leading-relaxed text-[#f4e8c1]/90">
                {character.birthdayBlessing}
              </p>
            </div>
          </div>

          {/* Interactive cycler for bonus roasts/quotes */}
          <div className="relative z-10 mt-3 border-t border-[#d4af37]/20 pt-3">
            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIndex}
                initial={{ opacity: 0, y: 6, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -6, filter: 'blur(3px)' }}
                transition={{ duration: 0.24 }}
                className={`font-body min-h-[44px] text-sm italic ${style.accentText}`}
              >
                {character.bonusQuotes[quoteIndex]}
              </motion.p>
            </AnimatePresence>

            <MagneticButton
              onClick={handleNextBonusQuote}
              className={`mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors ${style.buttonBg}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{character.extraButtonLabel}</span>
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const MainTrioSection: React.FC<MainTrioSectionProps> = ({ onCardInteract }) => {
  return (
    <section id="trio" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
      <CinematicSectionReveal>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/80 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Birthday Wishes from the Trio
          </span>
          <AnimatedLetterHeading
            text="Your Official Hogwarts Birthday Hosts"
            as="h2"
            className="font-display mt-4 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
          <p className="font-body mt-3 text-lg text-[#f4e8c1]/80 sm:text-xl">
            Click any floating portrait to flip it in 3D—for birthday hype from Harry,
            top-marks cheer from Hermione, or deadpan cake orders from Snape.
          </p>
        </div>

        <div className="mx-auto grid max-w-md grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3 lg:gap-7">
          {TRIO_CHARACTERS.map((char, idx) => (
            <TrioPortraitCard
              key={char.id}
              character={char}
              index={idx}
              onCardInteract={onCardInteract}
            />
          ))}
        </div>
      </CinematicSectionReveal>
    </section>
  );
};
