import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Compass, Sparkles, MapPin, Calendar } from 'lucide-react';
import {
  MARAUDERS_MAP_HEADER,
  STORY_MILESTONES,
  CharacterId,
} from '../data/storyContent';

const FootstepsPair: React.FC<{ flipped?: boolean; className?: string }> = ({
  flipped = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 44 44"
    aria-hidden="true"
    className={`h-9 w-9 ${flipped ? '-scale-x-100' : ''} ${className}`}
  >
    {/* Left shoe print */}
    <g transform="translate(6, 4) rotate(-8)">
      <ellipse cx="7" cy="9" rx="4.5" ry="7.2" fill="#3a2313" opacity="0.82" />
      <rect x="3.5" y="17.5" width="7" height="4.5" rx="2" fill="#3a2313" opacity="0.82" />
    </g>
    {/* Right shoe print */}
    <g transform="translate(23, 18) rotate(8)">
      <ellipse cx="7" cy="9" rx="4.5" ry="7.2" fill="#3a2313" opacity="0.82" />
      <rect x="3.5" y="17.5" width="7" height="4.5" rx="2" fill="#3a2313" opacity="0.82" />
    </g>
  </svg>
);

const commentatorAccent: Record<
  CharacterId,
  { border: string; bg: string; tagColor: string; labelIcon: string }
> = {
  harry: {
    border: 'border-[#740001]/40',
    bg: 'bg-[#740001]/10',
    tagColor: 'text-[#740001]',
    labelIcon: '⚡',
  },
  hermione: {
    border: 'border-[#8f6b18]/45',
    bg: 'bg-[#d4af37]/15',
    tagColor: 'text-[#6e4e0d]',
    labelIcon: '✨',
  },
  snape: {
    border: 'border-[#1a472a]/50',
    bg: 'bg-[#1a472a]/12',
    tagColor: 'text-[#1a472a]',
    labelIcon: '🧪',
  },
};

export const MaraudersMapSection: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: mapContainerRef,
    offset: ['start 75%', 'end 80%'],
  });

  const trailScaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section id="marauders-map" className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:py-24">
      <div
        ref={mapContainerRef}
        className="parchment-surface map-fold-lines relative overflow-hidden rounded-2xl border-2 border-[#b58d3c]/70 px-5 py-12 sm:px-10 sm:py-16"
      >
        {/* Inner decorative antique border */}
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#573d27]/25" />

        {/* Subtle Compass Rose Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-8 hidden opacity-15 sm:block"
        >
          <Compass className="h-28 w-28 text-[#3a2313]" strokeWidth={1.2} />
        </div>

        {/* Map Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="font-serif-ornate text-sm font-bold tracking-[0.22em] text-[#740001] uppercase sm:text-base">
            &ldquo;{MARAUDERS_MAP_HEADER.motto}&rdquo;
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#2b1d12] sm:text-5xl">
            {MARAUDERS_MAP_HEADER.title}
          </h2>
          <p className="font-body mt-3 text-lg text-[#573d27] sm:text-xl">
            {MARAUDERS_MAP_HEADER.subtitle}
          </p>
        </motion.div>

        {/* Scroll-animated Ink Timeline */}
        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Background faint dotted ink track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-4 left-5 w-0.5 border-l-2 border-dashed border-[#573d27]/30 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-driven active ink line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: trailScaleY, transformOrigin: 'top' }}
            className="absolute top-2 bottom-4 left-5 w-0.5 bg-gradient-to-b from-[#740001] via-[#3a2313] to-[#1a472a] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-16">
            {STORY_MILESTONES.map((milestone, idx) => {
              const isLeftDesktop = idx % 2 === 0;
              const accent = commentatorAccent[milestone.commentator];

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.08 }}
                  className={`relative flex flex-col pl-14 md:flex-row md:items-center md:justify-between md:pl-0 ${
                    isLeftDesktop ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Animated Footsteps node on the map track */}
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: 0.15 }}
                    className="absolute top-3 left-0.5 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#740001]/70 bg-[#f4e8c1] shadow-md md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <FootstepsPair flipped={idx % 2 === 1} className="h-7 w-7" />
                  </motion.div>

                  {/* Trailing walking footprints between nodes (visual spice) */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, x: isLeftDesktop ? -8 : 8 }}
                    whileInView={{ opacity: 0.55, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    className={`pointer-events-none hidden md:flex md:w-[43%] ${
                      isLeftDesktop ? 'justify-start pl-6' : 'justify-end pr-6'
                    } order-2`}
                  >
                    <div className="flex items-center gap-4 opacity-70">
                      <FootstepsPair flipped={!isLeftDesktop} />
                      <FootstepsPair flipped={isLeftDesktop} className="translate-y-3" />
                      <span className="font-hand text-xl text-[#573d27]">
                        {milestone.locationPlaceholder}
                      </span>
                    </div>
                  </motion.div>

                  {/* Milestone Content Scroll Box */}
                  <div className="order-1 w-full rounded-xl border border-[#573d27]/30 bg-[#fbf3da]/75 p-5 shadow-md backdrop-blur-[2px] md:w-[44%] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#740001] px-3 py-0.5 text-[11px] font-bold tracking-[0.16em] text-[#f4e8c1] uppercase">
                        <Sparkles className="h-3 w-3 text-[#f2d572]" />
                        {milestone.phaseLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#573d27]">
                        <Calendar className="h-3.5 w-3.5 text-[#740001]" />
                        {milestone.datePlaceholder}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl font-bold text-[#2b1d12]">
                      {milestone.title}
                    </h3>

                    <div className="mt-1 flex items-center gap-1 text-xs font-medium text-[#573d27] md:hidden">
                      <MapPin className="h-3 w-3 text-[#740001]" />
                      <span>{milestone.locationPlaceholder}</span>
                    </div>

                    <p className="font-body mt-3 text-base leading-relaxed text-[#2b1d12]/90 sm:text-lg">
                      {milestone.story}
                    </p>

                    {/* Character Commentary Note */}
                    <div
                      className={`mt-4 rounded-lg border px-3.5 py-2.5 ${accent.border} ${accent.bg}`}
                    >
                      <p
                        className={`text-xs font-bold tracking-widest uppercase ${accent.tagColor}`}
                      >
                        <span aria-hidden="true" className="mr-1.5">
                          {accent.labelIcon}
                        </span>
                        {milestone.commentatorName}:
                      </p>
                      <p className="font-body mt-1 text-sm italic text-[#2b1d12]">
                        {milestone.commentary}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
