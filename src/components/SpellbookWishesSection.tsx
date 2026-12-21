import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ScrollText,
  Flame,
  FlaskConical,
  Feather,
} from 'lucide-react';
import {
  TRIO_CHARACTERS,
  BIRTHDAY_DECREE,
  TrioCharacter,
} from '../data/storyContent';
import { CharacterPortraitArt } from './MagicalIllustrations';
import {
  AnimatedLetterHeading,
  CinematicSectionReveal,
  MagneticButton,
} from './ScrollEffects';

interface SpellbookWishesSectionProps {
  onPageTurn?: (isSnapePage: boolean) => void;
  onContinueToCake?: () => void;
  onBackToHero?: () => void;
}

const BOOK_PAGES = [
  { id: 'harry', tabLabel: 'I. Harry', pageNum: 'Page 14' },
  { id: 'hermione', tabLabel: 'II. Hermione', pageNum: 'Page 92' },
  { id: 'snape', tabLabel: 'III. Snape', pageNum: 'Page 394' },
  { id: 'decree', tabLabel: 'IV. Decree', pageNum: 'Final Page' },
] as const;

const CharacterPageAura: React.FC<{ characterId: TrioCharacter['id'] }> = ({
  characterId,
}) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  if (characterId === 'harry') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            style={{ left: `${18 + i * 21}%`, bottom: '10%' }}
            className="absolute h-1.5 w-1.5 rounded-full bg-[#d4af37] shadow-[0_0_8px_#f2d572]"
            animate={{ y: [0, -140], opacity: [0, 0.85, 0], scale: [0.6, 1.2, 0.4] }}
            transition={{ duration: 2.4, delay: i * 0.45, repeat: Infinity }}
          />
        ))}
      </div>
    );
  }

  if (characterId === 'hermione') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: ['-120%', '140%'], opacity: [0, 0.35, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#f2d572]/30 to-transparent"
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [14, -10, 14], opacity: [0.22, 0.45, 0.22] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-8 left-[-10%] h-28 w-[120%] rounded-full bg-[#1a472a]/35 blur-2xl"
      />
    </div>
  );
};

export const SpellbookWishesSection: React.FC<SpellbookWishesSectionProps> = ({
  onPageTurn,
  onContinueToCake,
  onBackToHero,
}) => {
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [bonusIdxByChar, setBonusIdxByChar] = useState<Record<string, number>>({
    harry: 0,
    hermione: 0,
    snape: 0,
  });
  const shouldReduceMotion = useReducedMotion();

  const totalPages = BOOK_PAGES.length;
  const currentMeta = BOOK_PAGES[pageIdx];
  const activeChar: TrioCharacter | undefined =
    pageIdx < TRIO_CHARACTERS.length ? TRIO_CHARACTERS[pageIdx] : undefined;

  const goToPage = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalPages || nextIdx === pageIdx) return;
    setDirection(nextIdx > pageIdx ? 1 : -1);
    setPageIdx(nextIdx);
    onPageTurn?.(BOOK_PAGES[nextIdx].id === 'snape');
  };

  const handleCycleBonus = (char: TrioCharacter) => {
    setBonusIdxByChar((prev) => ({
      ...prev,
      [char.id]: ((prev[char.id] ?? 0) + 1) % char.bonusQuotes.length,
    }));
    onPageTurn?.(char.id === 'snape');
  };

  const pageTurnVariants = {
    enter: (dir: 1 | -1) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? 52 : -52,
            scale: 0.96,
            filter: 'blur(4px)',
          },
    center: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: (dir: 1 | -1) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? -48 : 48,
            scale: 0.96,
            filter: 'blur(4px)',
            transition: { duration: 0.38, ease: 'easeIn' as const },
          },
  };

  const getCharBadge = (char: TrioCharacter) => {
    if (char.id === 'harry') return { Icon: Flame, color: 'text-[#740001]', bg: 'bg-[#740001]/12 border-[#740001]/35' };
    if (char.id === 'hermione') return { Icon: BookOpen, color: 'text-[#7c590a]', bg: 'bg-[#d4af37]/20 border-[#8f6b18]/45' };
    return { Icon: FlaskConical, color: 'text-[#1a472a]', bg: 'bg-[#1a472a]/15 border-[#1a472a]/45' };
  };

  return (
    <section
      id="spellbook"
      className="relative z-10 mx-auto flex min-h-[82vh] max-w-5xl flex-col justify-center px-4 pt-22 pb-16 sm:px-6"
    >
      <CinematicSectionReveal>
        {/* Header */}
        <div className="mx-auto mb-7 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/85 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
            <BookOpen className="h-3.5 w-3.5 text-[#f2d572]" />
            The Hogwarts Birthday Spellbook
          </span>
          <AnimatedLetterHeading
            text="Turn Each Page for a Wish"
            as="h2"
            trigger="mount"
            className="font-display mt-3 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
          <p className="font-body mt-2 text-base text-[#f4e8c1]/80 sm:text-lg">
            Every chapter inside this enchanted tome holds a birthday wish crafted for Kaviya.
          </p>
        </div>

        {/* Ribbon Bookmark Tabs */}
        <div className="mx-auto mb-4 flex flex-wrap items-center justify-center gap-2">
          {BOOK_PAGES.map((meta, idx) => {
            const isActive = idx === pageIdx;
            return (
              <button
                key={meta.id}
                type="button"
                onClick={() => goToPage(idx)}
                className={`cursor-pointer rounded-t-xl border px-3.5 py-1.5 font-display text-xs font-bold tracking-wider uppercase transition-all ${
                  isActive
                    ? 'border-[#d4af37] bg-[#740001] text-[#f4e8c1] shadow-[0_0_16px_rgba(212,175,55,0.35)]'
                    : 'border-[#d4af37]/30 bg-[#131823]/80 text-[#f4e8c1]/70 hover:border-[#d4af37]/70 hover:text-[#f2d572]'
                }`}
              >
                {meta.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Ornate Leather & Gold Hardcover Tome Frame */}
        <div className="perspective-1200 relative mx-auto w-full max-w-4xl rounded-3xl border-4 border-[#5a3b18] bg-gradient-to-br from-[#2a170d] via-[#1c0f09] to-[#120906] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_45px_rgba(212,175,55,0.16)] sm:p-4">
          {/* Gold Corner Brackets on Book Cover */}
          <div className="pointer-events-none absolute inset-1.5 rounded-[20px] border border-[#d4af37]/45" />

          {/* Stacked Paper Edges Accent */}
          <div className="relative overflow-hidden rounded-2xl border border-[#b58d3c]/70 bg-[#e8d5a3] p-1 sm:p-1.5">
            {/* Animated Turning Book Spread */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentMeta.id}
                custom={direction}
                variants={pageTurnVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{
                  transformOrigin: direction > 0 ? 'left center' : 'right center',
                  transformStyle: 'preserve-3d',
                }}
                className="parchment-surface relative min-h-[450px] overflow-hidden rounded-xl border border-[#8f6b18]/45"
              >
                {/* Center Book Spine Shadow on Desktop Double-Page Spread */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 md:block"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(62,38,14,0.16) 45%, rgba(43,29,18,0.28) 50%, rgba(62,38,14,0.14) 55%, transparent 100%)',
                  }}
                />

                {activeChar ? (
                  /* CHARACTER WISH SPREAD (Harry / Hermione / Snape) */
                  <div className="relative grid min-h-[450px] grid-cols-1 md:grid-cols-2">
                    {/* LEFT PAGE: Illuminated Portrait Plate */}
                    <div className="relative flex flex-col items-center justify-between border-b border-[#573d27]/20 p-6 text-center md:border-r md:border-b-0 md:p-8">
                      <CharacterPageAura characterId={activeChar.id} />

                      <div className="relative z-10 flex w-full items-center justify-between text-[11px] font-bold tracking-[0.18em] text-[#573d27] uppercase">
                        <span>{currentMeta.pageNum}</span>
                        <span>Hogwarts Archive</span>
                      </div>

                      {/* Ornate Gold Picture Frame */}
                      <div
                        className={`relative z-10 my-5 h-52 w-44 overflow-hidden rounded-t-[88px] rounded-b-2xl border-4 shadow-[0_14px_30px_rgba(43,29,18,0.4)] sm:h-56 sm:w-48 ${
                          activeChar.id === 'snape'
                            ? 'border-[#1a472a]'
                            : 'border-[#b58b1f]'
                        }`}
                      >
                        <CharacterPortraitArt
                          characterId={activeChar.id}
                          portraitUrl={activeChar.portraitUrl}
                          name={activeChar.name}
                        />
                        <div className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-[#d4af37]/65" />
                      </div>

                      <div className="relative z-10">
                        {(() => {
                          const badge = getCharBadge(activeChar);
                          const RoleIcon = badge.Icon;
                          return (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase ${badge.bg} ${badge.color}`}
                            >
                              <RoleIcon className="h-3.5 w-3.5" />
                              {activeChar.titleBadge}
                            </span>
                          );
                        })()}

                        <h3 className="font-display mt-2.5 text-2xl font-bold text-[#2b1d12] sm:text-3xl">
                          {activeChar.name}
                        </h3>
                      </div>
                    </div>

                    {/* RIGHT PAGE: Inked Birthday Wish & Bonus Notes */}
                    <div className="relative flex flex-col justify-between p-6 md:p-8">
                      <div>
                        <div className="flex items-center justify-between border-b border-[#573d27]/20 pb-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] text-[#740001] uppercase">
                            <Feather className="h-3.5 w-3.5" />
                            Birthday Entry
                          </span>
                          <span className="font-serif-ornate text-sm font-semibold italic text-[#573d27]">
                            For Kaviya
                          </span>
                        </div>

                        <h4 className="font-display mt-4 text-xl font-bold text-[#2b1d12] sm:text-2xl">
                          {activeChar.backHeadline}
                        </h4>

                        <p className="font-body mt-3 text-lg leading-relaxed text-[#2b1d12]/92">
                          {activeChar.backBody}
                        </p>

                        <div className="mt-4 rounded-xl border border-[#740001]/25 bg-[#740001]/8 p-3.5">
                          <p className="text-[11px] font-bold tracking-[0.16em] text-[#740001] uppercase">
                            Royal Birthday Margin Note
                          </p>
                          <p className="font-body mt-1 text-sm leading-relaxed italic text-[#2b1d12]">
                            {activeChar.birthdayBlessing}
                          </p>
                        </div>
                      </div>

                      {/* Cyclable P.S. Wish on the bottom of the page */}
                      <div className="mt-5 border-t border-[#573d27]/20 pt-4">
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={`${activeChar.id}-${bonusIdxByChar[activeChar.id] ?? 0}`}
                            initial={{ opacity: 0, y: 6, filter: 'blur(3px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -6, filter: 'blur(3px)' }}
                            transition={{ duration: 0.25 }}
                            className={`font-body min-h-[42px] text-sm font-medium italic ${
                              activeChar.id === 'snape'
                                ? 'text-[#1a472a]'
                                : 'text-[#573d27]'
                            }`}
                          >
                            {
                              activeChar.bonusQuotes[
                                bonusIdxByChar[activeChar.id] ?? 0
                              ]
                            }
                          </motion.p>
                        </AnimatePresence>

                        <MagneticButton
                          onClick={() => handleCycleBonus(activeChar)}
                          className={`mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 font-display text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                            activeChar.id === 'snape'
                              ? 'border-[#1a472a]/70 bg-[#1a472a] text-[#f4e8c1] hover:bg-[#235c37]'
                              : 'border-[#8f6b18]/60 bg-[#740001] text-[#f4e8c1] hover:bg-[#8e0d0f]'
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5 text-[#f2d572]" />
                          <span>{activeChar.extraButtonLabel}</span>
                        </MagneticButton>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* PAGE 4: THE HOGWARTS BIRTHDAY DECREE SPREAD */
                  <div className="relative flex min-h-[450px] flex-col justify-between p-6 sm:p-10 md:px-14">
                    <div className="mx-auto w-full max-w-2xl">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#573d27]/25 pb-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.18em] text-[#740001] uppercase">
                          <ScrollText className="h-3.5 w-3.5" />
                          {BIRTHDAY_DECREE.eyebrow}
                        </span>
                        <span className="text-xs font-bold tracking-[0.16em] text-[#573d27] uppercase">
                          {currentMeta.pageNum}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-2xl font-bold text-[#2b1d12] sm:text-3xl">
                        {BIRTHDAY_DECREE.title}
                      </h3>

                      <p className="font-serif-ornate mt-4 text-2xl font-bold italic text-[#740001]">
                        {BIRTHDAY_DECREE.salutation}
                      </p>

                      <div className="mt-4 space-y-3.5">
                        {BIRTHDAY_DECREE.lines.map((line, i) => (
                          <motion.p
                            key={i}
                            initial={
                              shouldReduceMotion
                                ? undefined
                                : { opacity: 0, x: -10, filter: 'blur(3px)' }
                            }
                            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                            transition={{ duration: 0.5, delay: 0.14 + i * 0.14 }}
                            className="font-body text-lg leading-relaxed text-[#2b1d12]/90"
                          >
                            {line}
                          </motion.p>
                        ))}
                      </div>

                      <div className="mt-7 border-t border-[#573d27]/20 pt-4">
                        <p className="font-body text-base italic text-[#573d27]">
                          {BIRTHDAY_DECREE.signOff}
                        </p>
                        <p className="font-hand mt-1 text-3xl font-bold text-[#740001]">
                          {BIRTHDAY_DECREE.signature}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Book Page-Turn Controls & Chapter Transition */}
        <div className="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-between gap-4">
          {pageIdx > 0 ? (
            <MagneticButton
              onClick={() => goToPage(pageIdx - 1)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#131823]/85 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase transition-colors hover:border-[#f2d572]"
            >
              <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
              <span>Previous Page</span>
            </MagneticButton>
          ) : onBackToHero ? (
            <MagneticButton
              onClick={onBackToHero}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/75 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1]/85 uppercase transition-colors hover:border-[#f2d572]"
            >
              <ChevronLeft className="h-4 w-4 text-[#d4af37]" />
              <span>Back to Welcome</span>
            </MagneticButton>
          ) : (
            <div />
          )}

          <span className="font-body text-sm tracking-widest text-[#d4af37]/90 uppercase">
            Page {pageIdx + 1} of {totalPages}
          </span>

          {pageIdx < totalPages - 1 ? (
            <MagneticButton
              onClick={() => goToPage(pageIdx + 1)}
              className="animate-gold-glow inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#740001] to-[#8f0c0e] px-6 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase shadow-lg transition-colors hover:border-[#f2d572]"
            >
              <span>Turn Page</span>
              <ChevronRight className="h-4 w-4 text-[#f2d572]" />
            </MagneticButton>
          ) : (
            onContinueToCake && (
              <MagneticButton
                onClick={onContinueToCake}
                className="animate-gold-glow inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#911012] to-[#740001] px-6 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase shadow-lg transition-colors hover:border-[#f2d572]"
              >
                <span>Next: Light the Candles</span>
                <ChevronRight className="h-4 w-4 text-[#f2d572]" />
              </MagneticButton>
            )
          )}
        </div>
      </CinematicSectionReveal>
    </section>
  );
};
