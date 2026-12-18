import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Camera, RotateCw, Sparkles } from 'lucide-react';
import { POLAROID_MEMORIES, POLAROID_SECTION_HEADER, PolaroidMemory } from '../data/storyContent';
import { PolaroidSceneArt } from './MagicalIllustrations';
import { CinematicSectionReveal, AnimatedLetterHeading } from './ScrollEffects';

interface PolaroidGallerySectionProps {
  onPolaroidFlip?: () => void;
}

const scatterOffsets = [
  { x: -34, y: 46, rotate: -14 },
  { x: 24, y: 52, rotate: 11 },
  { x: -26, y: 44, rotate: 12 },
  { x: 32, y: 50, rotate: -12 },
];

const PolaroidCard: React.FC<{
  memory: PolaroidMemory;
  index: number;
  onFlip?: () => void;
}> = ({ memory, index, onFlip }) => {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const scatter = scatterOffsets[index % scatterOffsets.length];

  const handleToggle = () => {
    setFlipped((prev) => !prev);
    onFlip?.();
  };

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1, rotate: memory.tiltDeg }
          : {
              opacity: 0,
              x: scatter.x,
              y: scatter.y,
              rotate: scatter.rotate,
              scale: 0.84,
              filter: 'blur(4px)',
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotate: memory.tiltDeg,
        scale: 1,
        filter: 'blur(0px)',
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : { rotate: 0, y: -12, scale: 1.03 }
      }
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: 'spring',
        stiffness: 140,
        damping: 16,
        delay: index * 0.09,
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="perspective-1200 relative"
    >
      {/* Subtle independent floating wrapper when idle */}
      <motion.div
        animate={
          shouldReduceMotion || hovered
            ? { y: 0 }
            : { y: [0, -6, 0] }
        }
        transition={{
          duration: 4.4 + index * 0.45,
          delay: index * 0.35,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        {/* Soft magical golden glow behind Polaroid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#d4af37]/14 blur-xl transition-opacity duration-300"
        />

        {/* Washi / parchment tape accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 rotate-2 rounded-xs border border-[#d4af37]/40 bg-[#f4e8c1]/85 shadow-sm backdrop-blur-xs"
        />

        <motion.div
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggle();
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={`Flip Polaroid card: ${memory.title}`}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="preserve-3d relative grid min-h-[385px] w-full cursor-pointer"
        >
          {/* POLAROID FRONT */}
          <div
            style={{ transform: 'rotateY(0deg)' }}
            className={`backface-hidden col-start-1 row-start-1 flex flex-col justify-between rounded-md border border-[#e3d2a4] bg-[#fcf7ea] p-3.5 pb-4 text-[#2b1d12] shadow-[0_18px_35px_rgba(0,0,0,0.55)] ${
              flipped ? 'pointer-events-none' : ''
            }`}
          >
            <div className="relative h-56 w-full overflow-hidden rounded-xs border border-[#2b1d12]/15 bg-[#131823]">
              <PolaroidSceneArt
                sceneType={memory.sceneType}
                photoUrl={memory.photoUrl}
                title={memory.title}
              />
              <span className="absolute right-2 bottom-2 rounded-full bg-[#0b0e14]/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#f4e8c1] uppercase backdrop-blur-xs">
                {memory.dateTag}
              </span>
            </div>

            <div className="mt-3 flex flex-1 flex-col justify-between text-center">
              <div>
                <h3 className="font-display text-base font-bold text-[#2b1d12]">{memory.title}</h3>
                <p className="font-hand mt-1 text-xl leading-tight text-[#573d27]">
                  {memory.frontCaption}
                </p>
              </div>
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold tracking-[0.16em] text-[#740001] uppercase">
                <RotateCw className="h-3 w-3" />
                <span>Tap for inside joke</span>
              </div>
            </div>
          </div>

          {/* POLAROID BACK (Unfiltered Comedy Note) */}
          <div
            className={`backface-hidden rotate-y-180 parchment-surface col-start-1 row-start-1 flex flex-col justify-between rounded-md border-2 border-[#d4af37]/70 p-5 text-[#2b1d12] shadow-[0_18px_35px_rgba(0,0,0,0.55)] ${
              !flipped ? 'pointer-events-none' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#573d27]/25 pb-2">
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#740001] uppercase">
                  Classified Lore
                </span>
                <RotateCw className="h-3.5 w-3.5 text-[#573d27]" />
              </div>

              <h4 className="font-display mt-3 text-lg font-bold text-[#2b1d12]">{memory.title}</h4>

              <p className="font-body mt-2.5 text-base leading-relaxed text-[#2b1d12]/90">
                {memory.backStory}
              </p>
            </div>

            <div className="space-y-2 border-t border-[#573d27]/25 pt-3">
              <div className="rounded-md border border-[#1a472a]/35 bg-[#1a472a]/10 px-3 py-2 text-xs font-semibold italic text-[#1a472a]">
                {memory.snapeStamp}
              </div>
              <p className="text-center text-[10px] font-bold tracking-[0.16em] text-[#573d27] uppercase">
                Tap to return to photo
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const PolaroidGallerySection: React.FC<PolaroidGallerySectionProps> = ({
  onPolaroidFlip,
}) => {
  return (
    <section id="memories" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
      <CinematicSectionReveal>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/80 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
            <Camera className="h-3.5 w-3.5" />
            {POLAROID_SECTION_HEADER.eyebrow}
          </span>
          <AnimatedLetterHeading
            text={POLAROID_SECTION_HEADER.title}
            as="h2"
            className="font-display mt-4 text-3xl font-bold text-[#f4e8c1] sm:text-5xl"
          />
          <p className="font-body mt-3 flex items-center justify-center gap-2 text-lg text-[#f4e8c1]/80 sm:text-xl">
            <Sparkles className="hidden h-4 w-4 text-[#d4af37] sm:inline" />
            <span>{POLAROID_SECTION_HEADER.subtitle}</span>
          </p>
        </div>

        <div className="mx-auto grid max-w-sm grid-cols-1 gap-9 sm:max-w-none sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
          {POLAROID_MEMORIES.map((memory, idx) => (
            <PolaroidCard
              key={memory.id}
              memory={memory}
              index={idx}
              onFlip={onPolaroidFlip}
            />
          ))}
        </div>
      </CinematicSectionReveal>
    </section>
  );
};
