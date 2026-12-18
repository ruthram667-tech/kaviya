import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { Sparkles, Wand2, Award, AlertTriangle, Star } from 'lucide-react';
import { HER_MAGICAL_PROFILE } from '../data/storyContent';
import { HouseCrestBadge } from './MagicalIllustrations';

export const MagicalProfileSection: React.FC = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  // 3D pointer tilt & gold shimmer coordinates (normalized -0.5 to 0.5, and 0..100%)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const shimmerX = useMotionValue(50);
  const shimmerY = useMotionValue(50);

  const springRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 180,
    damping: 20,
  });
  const springRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 20,
  });

  const shimmerBg = useMotionTemplate`radial-gradient(circle at ${shimmerX}% ${shimmerY}%, rgba(242, 213, 114, 0.28) 0%, rgba(212, 175, 55, 0.08) 32%, transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    shimmerX.set(px * 100);
    shimmerY.set(py * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    shimmerX.set(50);
    shimmerY.set(50);
  };

  const profile = HER_MAGICAL_PROFILE;

  return (
    <section id="profile" className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#131823]/80 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
          <Award className="h-3.5 w-3.5" />
          Collector Edition Wizard Card
        </span>
        <h2 className="font-display mt-4 text-3xl font-bold text-[#f4e8c1] sm:text-5xl">
          Official Magical Profile
        </h2>
        <p className="font-body mt-3 text-lg text-[#f4e8c1]/80 sm:text-xl">
          Tilt the card for enchanted gold shimmer—verified by the Ministry (and roasted by Snape).
        </p>
      </motion.div>

      <div className="perspective-1200 mx-auto max-w-3xl">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
            transformStyle: 'preserve-3d',
          }}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-3xl border-2 border-[#d4af37] bg-gradient-to-br from-[#181f2e] via-[#111622] to-[#0b0e14] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.75),0_0_40px_rgba(212,175,55,0.16)] sm:p-9"
        >
          {/* Interactive gold holographic shimmer overlay */}
          <motion.div
            aria-hidden="true"
            style={{ background: shimmerBg }}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          />

          {/* Ornate inner golden frame */}
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#d4af37]/35" />

          <div className="relative z-10">
            {/* Top Edition Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4af37]/25 pb-5">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#d4af37] uppercase">
                {profile.cardEdition}
              </span>
              <HouseCrestBadge house={profile.house} />
            </div>

            {/* Header: Avatar / Crest + Name & Core Specs */}
            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              {/* Pentagonal / Arched Collector Frame */}
              <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl border-4 border-[#d4af37] bg-[#0b0e14] shadow-[0_0_25px_rgba(212,175,55,0.28)]">
                {profile.portraitUrl && profile.portraitUrl.trim().length > 0 && !portraitFailed ? (
                  <img
                    src={profile.portraitUrl}
                    alt={profile.name}
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <svg
                    viewBox="0 0 160 160"
                    className="h-full w-full"
                    aria-label="Enchanted Witch Collector Avatar"
                  >
                    <defs>
                      <radialGradient id="witchCardGrad" cx="50%" cy="35%" r="70%">
                        <stop offset="0%" stopColor="#740001" />
                        <stop offset="65%" stopColor="#1d2538" />
                        <stop offset="100%" stopColor="#0b0e14" />
                      </radialGradient>
                    </defs>
                    <rect width="160" height="160" fill="url(#witchCardGrad)" />
                    <circle
                      cx="80"
                      cy="80"
                      r="62"
                      fill="none"
                      stroke="#d4af37"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      opacity="0.7"
                    />
                    {/* Witch Hat & Sparkles */}
                    <path
                      d="M42 96 L118 96 L94 42 L80 28 L64 56 Z"
                      fill="#0b0e14"
                      stroke="#d4af37"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <ellipse
                      cx="80"
                      cy="96"
                      rx="46"
                      ry="10"
                      fill="#131823"
                      stroke="#d4af37"
                      strokeWidth="2.5"
                    />
                    <text x="80" y="88" textAnchor="middle" fill="#f4e8c1" fontSize="22" fontWeight="bold">
                      K
                    </text>
                    <text x="80" y="132" textAnchor="middle" fill="#f2d572" fontSize="11" fontWeight="bold" letterSpacing="1.5">
                      2,190 DAYS
                    </text>
                  </svg>
                )}
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-display bg-gradient-to-r from-[#fff6d6] via-[#f4e8c1] to-[#d4af37] bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                  {profile.name}
                </h3>
                <p className="font-serif-ornate mt-1 text-lg italic text-[#d4af37]">
                  {profile.subtitle}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#d4af37]/25 bg-[#0b0e14]/75 p-3">
                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-widest text-[#d4af37] uppercase sm:justify-start">
                      <Sparkles className="h-3.5 w-3.5" />
                      Patronus
                    </div>
                    <p className="font-display mt-1 text-sm font-semibold text-[#f4e8c1]">
                      {profile.patronus}
                    </p>
                    <p className="font-body mt-0.5 text-xs italic text-[#f4e8c1]/70">
                      {profile.patronusNote}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#d4af37]/25 bg-[#0b0e14]/75 p-3">
                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-widest text-[#d4af37] uppercase sm:justify-start">
                      <Wand2 className="h-3.5 w-3.5" />
                      Wand
                    </div>
                    <p className="font-display mt-1 text-sm font-semibold text-[#f4e8c1]">
                      {profile.wand}
                    </p>
                    <p className="font-body mt-0.5 text-xs italic text-[#f4e8c1]/70">
                      {profile.wandNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* House Points Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1a472a]/70 bg-[#1a472a]/25 px-4 py-2.5 text-sm">
              <span className="font-semibold text-[#84d9a2]">Current House Standing:</span>
              <span className="font-body italic text-[#f4e8c1]">{profile.housePoints}</span>
            </div>

            {/* Strengths & Hilarious Weaknesses Columns */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Magical Strengths */}
              <div className="rounded-2xl border border-[#d4af37]/30 bg-[#0b0e14]/65 p-5">
                <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#f2d572] uppercase">
                  <Star className="h-4 w-4 text-[#d4af37]" />
                  Magical Strengths
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {profile.magicalStrengths.map((item, idx) => (
                    <li
                      key={idx}
                      className="font-body flex items-start gap-2.5 text-base leading-snug text-[#f4e8c1]/90"
                    >
                      <span className="mt-1 text-xs text-[#d4af37]">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hilarious Weaknesses */}
              <div className="rounded-2xl border border-[#9e1b1d]/45 bg-[#740001]/12 p-5">
                <h4 className="font-display flex items-center gap-2 text-base font-bold tracking-wider text-[#f4a8a8] uppercase">
                  <AlertTriangle className="h-4 w-4 text-[#e07070]" />
                  Hilarious Weaknesses
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {profile.hilariousWeaknesses.map((item, idx) => (
                    <li
                      key={idx}
                      className="font-body flex items-start gap-2.5 text-base leading-snug text-[#f4e8c1]/90"
                    >
                      <span className="mt-1 text-xs text-[#e07070]">⚡</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
