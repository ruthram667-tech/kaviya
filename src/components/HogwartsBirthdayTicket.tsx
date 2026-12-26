import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Sparkles, TrainFront } from 'lucide-react';
import { HER_NAME } from '../data/storyContent';
import { useIsTouch } from '../hooks/useIsTouch';

export const HogwartsBirthdayTicket: React.FC = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isTouch = useIsTouch();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 20 });
  const sy = useSpring(my, { stiffness: 180, damping: 20 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTouch || shouldReduceMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="perspective-1200 mx-auto mt-8 w-full max-w-md px-2">
      <motion.div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
        style={shouldReduceMotion || isTouch ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
        className="relative overflow-hidden rounded-2xl border-2 border-[#d4af37]/85 bg-gradient-to-br from-[#5d0507] via-[#3c0305] to-[#1a0507] text-left shadow-[0_18px_42px_rgba(0,0,0,0.65)]"
      >
        {/* Subtle Gold Foil Shimmer Sweep */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-130%', '210%'] }}
            transition={{ duration: 4.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-18 bg-gradient-to-r from-transparent via-[#f2d572]/22 to-transparent"
          />
        )}

        {/* Inner Double Hairline Frame */}
        <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#d4af37]/40" />

        <div className="relative grid grid-cols-[1fr_auto] items-stretch">
          {/* Main Ticket Body */}
          <div className="px-4 py-3.5 sm:px-5 sm:py-4">
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#f2d572] uppercase">
              <TrainFront className="h-3.5 w-3.5" />
              <span>Hogwarts Express • Birthday Pass</span>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-2 border-b border-[#d4af37]/30 pb-2">
              <div>
                <span className="block text-[9px] font-semibold tracking-[0.18em] text-[#f4e8c1]/65 uppercase">
                  Passenger
                </span>
                <span className="font-display text-lg font-bold tracking-wider text-[#fff5d6] uppercase sm:text-xl">
                  {HER_NAME}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[9px] font-semibold tracking-[0.18em] text-[#f4e8c1]/65 uppercase">
                  Class
                </span>
                <span className="font-serif-ornate text-sm font-semibold italic text-[#f2d572]">
                  Chapter 19
                </span>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] font-semibold tracking-[0.12em] text-[#f4e8c1]/85 uppercase">
              <span>19th Birthday Special</span>
              <span className="inline-flex items-center gap-1 text-[#f2d572]">
                <Sparkles className="h-2.5 w-2.5" />
                Unlimited Cake
              </span>
            </div>
          </div>

          {/* Perforated Stub: Platform 9¾ */}
          <div className="flex w-20 flex-col items-center justify-center border-l-2 border-dashed border-[#d4af37]/50 bg-[#290204]/70 px-2 py-3 text-center sm:w-24">
            <span className="text-[9px] font-bold tracking-[0.16em] text-[#f2d572]/80 uppercase">
              Platform
            </span>
            <span className="font-display mt-0.5 text-2xl font-bold text-[#f2d572] sm:text-3xl">
              9¾
            </span>
            <span className="mt-0.5 text-[9px] tracking-[0.12em] text-[#f4e8c1]/65 uppercase">
              One Way Joy
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
