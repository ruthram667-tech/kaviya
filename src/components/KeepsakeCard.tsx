import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, BookmarkCheck } from 'lucide-react';
import { HER_NAME } from '../data/storyContent';

interface KeepsakeCardProps {
  quizTags: string[];
}

const DEFAULT_TAGS = ['Cake CEO', 'Pure Magic', 'Main Character'];

export const KeepsakeCard: React.FC<KeepsakeCardProps> = ({ quizTags }) => {
  const shouldReduceMotion = useReducedMotion();
  const displayTags = quizTags.length > 0 ? quizTags : DEFAULT_TAGS;
  const dateString = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-8 w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#d4af37]/80 bg-gradient-to-br from-[#1d150c] via-[#121622] to-[#0b0e14] p-5 text-center shadow-[0_18px_42px_rgba(0,0,0,0.6)] sm:p-6"
    >
      {/* Decorative Gold Corners */}
      <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#d4af37]/30" />

      <div className="relative z-10 flex flex-col items-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/12 px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] text-[#f2d572] uppercase">
          <BookmarkCheck className="h-3 w-3" />
          Screenshot Keepsake
        </span>

        <h3 className="font-display mt-3 bg-gradient-to-b from-[#fff7dc] via-[#f2d572] to-[#d4af37] bg-clip-text text-xl font-bold tracking-wide text-transparent sm:text-2xl">
          {HER_NAME}&apos;s Birthday Card
        </h3>

        <p className="mt-1 text-[11px] font-medium tracking-[0.16em] text-[#f4e8c1]/65 uppercase">
          Chapter 19 • {dateString} • Platform 9¾ Edition
        </p>

        <div className="mt-4 h-px w-32 bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />

        <p className="mt-3 text-[10px] font-bold tracking-[0.18em] text-[#d4af37]/85 uppercase">
          Your Official Quiz Vibe
        </p>

        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {displayTags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/45 bg-[#740001]/45 px-3 py-1 text-xs font-semibold text-[#f4e8c1]"
            >
              <Sparkles className="h-2.5 w-2.5 text-[#f2d572]" />
              {tag}
            </span>
          ))}
        </div>

        <p className="font-serif-ornate mt-4 text-lg italic text-[#f2d572]">
          &ldquo;Never stop smiling — the world is better with your vibe.&rdquo;
        </p>
      </div>
    </motion.div>
  );
};
