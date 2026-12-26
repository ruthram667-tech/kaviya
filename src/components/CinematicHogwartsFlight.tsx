import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RealisticSnowyOwl } from './RealisticSnowyOwl';
import { rafHub } from '../utils/rafHub';

interface CinematicHogwartsFlightProps {
  /** 'backdrop' blends gently behind page text; 'cinema' shows full vivid 3D illusion; 'intro' plays one seamless flight to Hogwarts then calls onIntroComplete */
  mode?: 'backdrop' | 'cinema' | 'intro';
  onIntroComplete?: () => void;
}

const CYCLE_DURATION = 19; // Exact 19s pacing of the reference video
const INTRO_DURATION = 6.8; // One crisp cinematic flight arriving at Hogwarts before Welcome Page

const STEAM_PUFFS = [0, 1, 2, 3, 4];

// Perspective pairs rushing outward from the central vanishing point (optical depth tunnel)
const TUNNEL_TREES = [
  { side: 'left' as const, delay: 3.4, endX: '-36vw', endScale: 2.3, h: 240, lantern: true },
  { side: 'right' as const, delay: 3.55, endX: '36vw', endScale: 2.3, h: 240, lantern: true },
  { side: 'left' as const, delay: 4.35, endX: '-42vw', endScale: 2.5, h: 270, lantern: false },
  { side: 'right' as const, delay: 4.5, endX: '42vw', endScale: 2.5, h: 270, lantern: false },
  { side: 'left' as const, delay: 5.3, endX: '-34vw', endScale: 2.2, h: 230, lantern: true },
  { side: 'right' as const, delay: 5.45, endX: '34vw', endScale: 2.2, h: 230, lantern: true },
];

export const CinematicHogwartsFlight: React.FC<CinematicHogwartsFlightProps> = ({
  mode = 'backdrop',
  onIntroComplete,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isIntro = mode === 'intro';
  const isCinema = mode === 'cinema' || isIntro;
  const depthLayerRef = useRef<HTMLDivElement | null>(null);
  const fgLayerRef = useRef<HTMLDivElement | null>(null);

  // Trigger Welcome page automatically once the owl reaches Hogwarts and settles
  useEffect(() => {
    if (!isIntro || !onIntroComplete) return;
    const ms = shouldReduceMotion ? 1600 : INTRO_DURATION * 1000;
    const id = window.setTimeout(() => {
      onIntroComplete();
    }, ms);
    return () => window.clearTimeout(id);
  }, [isIntro, onIntroComplete, shouldReduceMotion]);

  // Subtle 3D window-depth parallax illusion following pointer on desktop (GPU transform only)
  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const unsubscribe = rafHub.subscribe(() => {
      if (Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002) return;
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (depthLayerRef.current) {
        depthLayerRef.current.style.transform = `translate3d(${(-cx * 14).toFixed(1)}px, ${(-cy * 9).toFixed(1)}px, 0) scale(1.05)`;
      }
      if (fgLayerRef.current) {
        fgLayerRef.current.style.transform = `translate3d(${(cx * 20).toFixed(1)}px, ${(cy * 11).toFixed(1)}px, 0)`;
      }
    });

    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener('pointermove', onMove);
    };
  }, [shouldReduceMotion]);

  const activeDuration = isIntro ? INTRO_DURATION : CYCLE_DURATION;
  const activeRepeat = isIntro ? 0 : Infinity;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Electric Sapphire-Cyan Night Sky Base (matches reference video palette!) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 34%, rgba(28, 178, 255, 0.34) 0%, rgba(12, 68, 148, 0.48) 34%, rgba(4, 18, 42, 0.94) 72%, #050a14 100%)',
        }}
      />

      {/* Deep Parallax Plane: Moon, Far Mountains, Castle & Glowing Lake Reflection */}
      <div ref={depthLayerRef} className="absolute inset-0 will-change-transform">
        {/* Far Mountain Range Parallax Layer */}
        <motion.svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          animate={shouldReduceMotion ? undefined : { y: [0, 12, 0] }}
          transition={{ duration: activeDuration, repeat: activeRepeat, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-x-0 bottom-[26%] h-40 w-full opacity-55"
        >
          <path
            d="M0,220 L0,145 L140,80 L280,152 L430,68 L585,140 L740,58 L910,132 L1065,84 L1200,148 L1200,220 Z"
            fill="#071326"
          />
        </motion.svg>
        {/* Iconic Glowing Cyan-Blue Full Moon Halo (frame_4 & frame_70) */}
        <motion.div
          className="absolute top-[16%] left-1/2 h-48 w-48 -translate-x-1/2 rounded-full sm:h-72 sm:w-72"
          style={{
            background:
              'radial-gradient(circle, rgba(220, 250, 255, 0.92) 0%, rgba(62, 206, 255, 0.62) 18%, rgba(14, 118, 224, 0.34) 45%, transparent 74%)',
          }}
          animate={
            shouldReduceMotion
              ? { opacity: isCinema ? 0.88 : 0.46 }
              : isIntro
                ? {
                    opacity: [0.22, 0.35, 0.88, 0.98],
                    scale: [0.78, 0.9, 1.06, 1.12],
                  }
                : {
                    opacity: [
                      isCinema ? 0.9 : 0.48,
                      0.22,
                      0.26,
                      isCinema ? 0.95 : 0.54,
                      isCinema ? 0.92 : 0.5,
                    ],
                    scale: [1, 0.86, 0.92, 1.12, 1],
                  }
          }
          transition={{
            duration: activeDuration,
            times: isIntro ? [0, 0.35, 0.72, 1] : [0, 0.25, 0.52, 0.78, 1],
            repeat: activeRepeat,
            ease: 'easeInOut',
          }}
        />

        {/* Crisp Moon Disc */}
        <motion.div
          className="absolute top-[20%] left-1/2 h-11 w-11 -translate-x-1/2 rounded-full bg-[#e6fbff] shadow-[0_0_28px_rgba(72,224,255,0.9)] sm:h-14 sm:w-14"
          animate={
            shouldReduceMotion
              ? { opacity: isCinema ? 0.95 : 0.5 }
              : isIntro
                ? { opacity: [0.15, 0.3, 0.92, 1], y: [22, 14, -4, -10] }
                : {
                    opacity: [isCinema ? 0.9 : 0.55, 0.08, 0.14, isCinema ? 1 : 0.65, isCinema ? 0.9 : 0.55],
                    y: [0, 14, 8, -10, 0],
                  }
          }
          transition={{
            duration: activeDuration,
            times: isIntro ? [0, 0.38, 0.74, 1] : [0, 0.24, 0.52, 0.8, 1],
            repeat: activeRepeat,
            ease: 'easeInOut',
          }}
        />

        {/* Hogwarts Castle Silhouette Rising Through Cyan Fog (frame_4, frame_56, frame_70) */}
        <motion.div
          className="absolute inset-0"
          animate={
            shouldReduceMotion
              ? { opacity: isCinema ? 0.72 : 0.3 }
              : isIntro
                ? {
                    opacity: [0.06, 0.22, 0.82, 0.96],
                    scale: [1.14, 1.09, 1.02, 1.0],
                    y: [34, 20, -2, -6],
                  }
                : {
                    opacity: [
                      isCinema ? 0.78 : 0.36,
                      0.1,
                      0.14,
                      isCinema ? 0.88 : 0.42,
                      isCinema ? 0.86 : 0.4,
                    ],
                    scale: [1.02, 1.1, 1.07, 1.0, 1.02],
                    y: [0, 26, 18, -6, 0],
                  }
          }
          transition={{
            duration: activeDuration,
            times: isIntro ? [0, 0.38, 0.72, 1] : [0, 0.24, 0.52, 0.78, 1],
            repeat: activeRepeat,
            ease: 'easeInOut',
          }}
        >
          <picture className="contents">
            <source srcSet="./images/hogwarts.webp" type="image/webp" />
            <img
              src="./images/hogwarts.jpg"
              width="240"
              height="326"
              alt=""
              decoding="async"
              className="h-full w-full object-cover object-center opacity-80 mix-blend-lighten"
              style={{ filter: 'hue-rotate(12deg) saturate(1.35) brightness(0.95)' }}
            />
          </picture>
          {/* Electric blue-cyan atmospheric glaze tying the castle to the moonlit sky */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16, 114, 210, 0.28) 0%, rgba(12, 84, 168, 0.22) 55%, rgba(4, 16, 38, 0.78) 100%)',
            }}
          />
        </motion.div>

        {/* Vertical Shimmering Cyan Moonlight Reflection Over Misty Lake (frame_56 & frame_70) */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-[34%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 108, 198, 0.16) 0%, rgba(8, 42, 92, 0.58) 45%, rgba(3, 12, 28, 0.94) 100%)',
          }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.5 }
              : isIntro
                ? { opacity: [0.12, 0.28, 0.82, 0.94] }
                : { opacity: [0.65, 0.14, 0.2, 0.85, 0.72] }
          }
          transition={{
            duration: activeDuration,
            times: isIntro ? [0, 0.38, 0.74, 1] : [0, 0.24, 0.52, 0.78, 1],
            repeat: activeRepeat,
            ease: 'easeInOut',
          }}
        >
          {/* Central shimmering moonlight pillar */}
          <motion.div
            animate={
              shouldReduceMotion ? undefined : { opacity: [0.55, 0.95, 0.55], scaleX: [0.92, 1.12, 0.92] }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto h-full w-24 sm:w-32"
            style={{
              background:
                'linear-gradient(180deg, rgba(160, 240, 255, 0.58) 0%, rgba(48, 178, 255, 0.34) 45%, rgba(16, 108, 210, 0.06) 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* =================================================================== */}
      {/* SCENE 2: REALISTIC HOGWARTS EXPRESS ON ARCHED STONE VIADUCT         */}
      {/* =================================================================== */}
      <motion.div
        className="absolute inset-x-0 bottom-[10%] h-56 sm:bottom-[12%] sm:h-64"
        animate={
          shouldReduceMotion
            ? { opacity: 0 }
            : isIntro
              ? { opacity: [0.92, 0.96, 0.42, 0], scale: [1, 1.03, 1.06, 1.08] }
              : {
                  opacity: [0, isCinema ? 0.94 : 0.62, isCinema ? 0.92 : 0.58, 0, 0],
                  scale: [0.98, 1.02, 1.05, 1.07, 0.98],
                }
        }
        transition={{
          duration: isIntro ? 3.4 : CYCLE_DURATION,
          times: isIntro ? [0, 0.45, 0.78, 1] : [0, 0.14, 0.28, 0.38, 1],
          repeat: activeRepeat,
          ease: 'easeInOut',
        }}
      >
        {/* Grounded Glenfinnan Arched Stone Viaduct (so the train rides real tracks!) */}
        <svg
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 w-full sm:h-36"
        >
          <defs>
            <linearGradient id="viaductStone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1c273b" />
              <stop offset="45%" stopColor="#0f1727" />
              <stop offset="100%" stopColor="#070b14" />
            </linearGradient>
          </defs>
          {/* Steel rail glint illuminated by cyan moonlight */}
          <line x1="0" y1="15" x2="1200" y2="15" stroke="#7dd9ff" strokeOpacity="0.48" strokeWidth="2" />
          <line x1="0" y1="18" x2="1200" y2="18" stroke="#d4af37" strokeOpacity="0.22" strokeWidth="1" />
          {/* Parapet & classic tall stone arches */}
          <path
            d="M0,18 L1200,18 L1200,36 L1126,36 C1114,36 1102,52 1102,84 L1102,180 L1056,180 L1056,84 C1056,52 1044,36 1018,36 C992,36 980,52 980,84 L980,180 L934,180 L934,84 C934,52 922,36 896,36 C870,36 858,52 858,84 L858,180 L812,180 L812,84 C812,52 800,36 774,36 C748,36 736,52 736,84 L736,180 L690,180 L690,84 C690,52 678,36 652,36 C626,36 614,52 614,84 L614,180 L568,180 L568,84 C568,52 556,36 530,36 C504,36 492,52 492,84 L492,180 L446,180 L446,84 C446,52 434,36 408,36 C382,36 370,52 370,84 L370,180 L324,180 L324,84 C324,52 312,36 286,36 C260,36 248,52 248,84 L248,180 L202,180 L202,84 C202,52 190,36 164,36 C138,36 126,52 126,84 L126,180 L80,180 L80,84 C80,52 68,36 42,36 L0,36 Z"
            fill="url(#viaductStone)"
            stroke="#324667"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>

        {/* Detailed 4-6-0 Steam Locomotive + Tender + 3 Arched-Roof Coaches */}
        {!shouldReduceMotion && (
          <motion.div
            className="absolute bottom-[112px] left-0 sm:bottom-[126px]"
            animate={{ x: ['-760px', '108vw'] }}
            transition={{
              duration: isIntro ? 3.8 : 6.4,
              delay: isIntro ? 0 : 1.2,
              repeat: activeRepeat,
              repeatDelay: isIntro ? 0 : CYCLE_DURATION - 6.4,
              ease: 'linear',
            }}
          >
            <div className="relative h-[84px] w-[620px]">
              {/* Cyan-Blue Steam Plumes pouring straight out of the flared chimney mouth */}
              <div className="pointer-events-none absolute top-[2px] right-[37px]">
                {STEAM_PUFFS.map((puff) => (
                  <motion.span
                    key={puff}
                    className="absolute h-10 w-16 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(130, 222, 255, 0.68) 0%, rgba(42, 146, 240, 0.28) 52%, transparent 78%)',
                    }}
                    animate={{
                      x: [-8 - puff * 34, -95 - puff * 44],
                      y: [0, -32 - puff * 9],
                      scale: [0.45, 2.3],
                      opacity: [0.8, 0],
                    }}
                    transition={{
                      duration: 2.1,
                      delay: puff * 0.22,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </div>

              {/* Headlamp Forward Light Cone slicing out of the front lamp lens */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[13px] -right-[145px] h-[54px] w-[170px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255, 232, 152, 0.52) 0%, rgba(255, 214, 112, 0.16) 45%, transparent 100%)',
                  clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 60%)',
                }}
              />

              <svg
                viewBox="0 0 620 84"
                width="620"
                height="84"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="coachCrimson" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6a1216" />
                    <stop offset="55%" stopColor="#450a0d" />
                    <stop offset="100%" stopColor="#220608" />
                  </linearGradient>
                  <linearGradient id="roofRim" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#587096" />
                    <stop offset="100%" stopColor="#1b2333" />
                  </linearGradient>
                </defs>

                {/* 3 Classic British Mk1 Passenger Coaches (with curved roofs, bellows, bogies, curtains) */}
                {[0, 130, 260].map((cx) => (
                  <g key={cx} transform={`translate(${cx}, 0)`}>
                    {/* Gangway bellows coupling */}
                    <rect x="122" y="34" width="10" height="32" rx="1" fill="#0d0f16" />
                    {/* Curved steel roof + vents */}
                    <path d="M2,34 Q61,21 120,34 Z" fill="url(#roofRim)" />
                    <rect x="28" y="25" width="7" height="3" rx="1" fill="#101521" />
                    <rect x="86" y="25" width="7" height="3" rx="1" fill="#101521" />
                    {/* Crimson carriage body + cream waist stripe */}
                    <rect x="2" y="34" width="118" height="34" rx="2" fill="url(#coachCrimson)" stroke="#7089b0" strokeOpacity="0.3" strokeWidth="0.8" />
                    <line x1="2" y1="53" x2="120" y2="53" stroke="#d4af37" strokeOpacity="0.48" strokeWidth="1" />
                    {/* Warm glowing arched passenger windows */}
                    {[12, 34, 56, 78, 98].map((wx) => (
                      <g key={wx}>
                        <rect x={wx} y="40" width="14" height="11" rx="1.8" fill="#ffd982" opacity="0.88" />
                        <rect x={wx} y="40" width="14" height="4" rx="1" fill="#fff4d1" opacity="0.65" />
                        <line x1={wx + 7} y1="40" x2={wx + 7} y2="51" stroke="#5a3416" strokeWidth="0.8" opacity="0.55" />
                      </g>
                    ))}
                    {/* Underframe chassis & twin bogie wheels */}
                    <rect x="4" y="68" width="114" height="4" fill="#0b0d14" />
                    {[18, 34, 86, 102].map((wcx) => (
                      <circle key={wcx} cx={wcx} cy="76" r="5" fill="#141824" stroke="#647aa0" strokeWidth="1.2" />
                    ))}
                  </g>
                ))}

                {/* Drawbar & Coal Tender (x=390..462) */}
                <g transform="translate(390, 0)">
                  <rect x="0" y="66" width="8" height="4" fill="#0d0f16" />
                  <path d="M8,36 L74,36 L74,66 L8,66 Z" fill="url(#coachCrimson)" stroke="#7089b0" strokeOpacity="0.35" strokeWidth="0.8" />
                  {/* Heaped coal mound */}
                  <path d="M12,36 Q32,26 50,31 Q64,28 70,36 Z" fill="#0e1118" />
                  <line x1="8" y1="53" x2="74" y2="53" stroke="#d4af37" strokeOpacity="0.5" strokeWidth="1" />
                  <rect x="10" y="66" width="62" height="5" fill="#0b0d14" />
                  {[22, 41, 60].map((wcx) => (
                    <circle key={wcx} cx={wcx} cy="75" r="5.5" fill="#141824" stroke="#647aa0" strokeWidth="1.2" />
                  ))}
                </g>

                {/* 4-6-0 Steam Locomotive (Hogwarts Express style, x=468..618) */}
                <g transform="translate(468, 0)">
                  {/* Engineer Cab + curved roof + warm glowing cab window */}
                  <path d="M0,26 L36,26 L36,64 L0,64 Z" fill="#4f0b0e" stroke="#7089b0" strokeOpacity="0.35" strokeWidth="0.8" />
                  <path d="M-3,26 Q18,19 40,26 Z" fill="url(#roofRim)" />
                  <rect x="8" y="33" width="16" height="13" rx="2" fill="#ffe194" opacity="0.92" />
                  {/* Cylindrical boiler barrel + smokebox front */}
                  <rect x="36" y="31" width="76" height="28" rx="3" fill="url(#coachCrimson)" stroke="#7ea2d0" strokeOpacity="0.35" strokeWidth="0.9" />
                  {/* Brass steam dome */}
                  <path d="M62,31 Q71,19 80,31 Z" fill="#d4af37" opacity="0.72" />
                  {/* Black steel smokebox & flared chimney stack */}
                  <rect x="104" y="29" width="22" height="31" rx="2" fill="#121622" stroke="#6d8eb8" strokeOpacity="0.45" strokeWidth="0.9" />
                  <path d="M111,29 L109,11 L121,11 L119,29 Z" fill="#10141f" stroke="#6d8eb8" strokeOpacity="0.5" strokeWidth="0.8" />
                  <rect x="107" y="9" width="16" height="3.5" rx="1" fill="#1c2436" />
                  {/* Boiler gold handrail bands */}
                  <line x1="56" y1="31" x2="56" y2="59" stroke="#d4af37" strokeOpacity="0.45" strokeWidth="1" />
                  <line x1="84" y1="31" x2="84" y2="59" stroke="#d4af37" strokeOpacity="0.45" strokeWidth="1" />
                  {/* Front headlamp glow */}
                  <circle cx="127" cy="40" r="3.5" fill="#fff3c4" />
                  {/* Running board & cylinder block & cowcatcher */}
                  <rect x="0" y="59" width="132" height="6" fill="#1a1216" />
                  <rect x="106" y="61" width="20" height="12" rx="1.5" fill="#1b2030" />
                  <polygon points="126,64 146,78 126,78" fill="#111622" stroke="#5c79a2" strokeOpacity="0.4" strokeWidth="0.8" />
                  {/* Large spoked driving wheels + coupling rod */}
                  {[42, 66, 90].map((wcx) => (
                    <g key={wcx}>
                      <circle cx={wcx} cy="71" r="10.5" fill="#10141f" stroke="#7692ba" strokeWidth="1.6" />
                      <circle cx={wcx} cy="71" r="3" fill="#d4af37" opacity="0.85" />
                    </g>
                  ))}
                  <line x1="42" y1="74" x2="96" y2="74" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
                  {/* Front pony bogie wheels */}
                  {[114, 127].map((wcx) => (
                    <circle key={wcx} cx={wcx} cy="76" r="5" fill="#141824" stroke="#7692ba" strokeWidth="1.2" />
                  ))}
                </g>
              </svg>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* =================================================================== */}
      {/* SCENE 3 (frame_28 & frame_42): 3D PINE FOREST PERSPECTIVE ILLUSION  */}
      {/* =================================================================== */}
      <div ref={fgLayerRef} className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform">
        {/* Glowing Cyan Forest Avenue Leading to the Vanishing Point */}
        {!shouldReduceMotion && (
          <motion.div
            className="absolute inset-x-0 bottom-0 h-[55%]"
            animate={
              isIntro
                ? { opacity: [0.1, 0.85, 0.8, 0] }
                : { opacity: [0, 0, isCinema ? 0.72 : 0.36, isCinema ? 0.75 : 0.38, 0, 0] }
            }
            transition={{
              duration: activeDuration,
              times: isIntro ? [0, 0.25, 0.62, 1] : [0, 0.2, 0.32, 0.56, 0.68, 1],
              repeat: activeRepeat,
              ease: 'easeInOut',
            }}
          >
            <div
              className="mx-auto h-full w-[78%]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 10%, rgba(92, 224, 255, 0.45) 0%, rgba(16, 98, 186, 0.28) 42%, transparent 76%)',
                clipPath: 'polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)',
              }}
            />
          </motion.div>
        )}

        {/* Perspective Pines Sweeping Outward From Center Vanishing Point */}
        {!shouldReduceMotion &&
          TUNNEL_TREES.map((tree, idx) => {
            const delaySec = isIntro ? 0.5 + idx * 0.32 : tree.delay;
            const spanSec = isIntro ? 2.4 : 2.8;
            const fadeSec = isIntro ? 3.5 : 4.4;
            return (
              <motion.div
                key={`tunnel-tree-${idx}`}
                style={{ left: '50%', bottom: '-18px' }}
                className="absolute -translate-x-1/2 origin-bottom"
                animate={{
                  opacity: [0, 0, isCinema ? 0.94 : 0.66, 0, 0],
                  x: ['0vw', '0vw', tree.endX, tree.endX, '0vw'],
                  scale: [0.18, 0.18, tree.endScale, tree.endScale + 0.4, 0.18],
                }}
                transition={{
                  duration: activeDuration,
                  times: [
                    0,
                    Math.min(0.9, delaySec / activeDuration),
                    Math.min(0.94, (delaySec + spanSec) / activeDuration),
                    Math.min(0.98, (delaySec + fadeSec) / activeDuration),
                    1,
                  ],
                  repeat: activeRepeat,
                  ease: 'easeIn',
                }}
              >
                <svg width="110" height={tree.h} viewBox="0 0 110 220">
                  <polygon
                    points="55,0 15,85 38,85 10,150 34,150 2,220 108,220 76,150 100,150 72,85 95,85"
                    fill="#040914"
                  />
                  {tree.lantern && (
                    <>
                      <circle
                        cx={tree.side === 'left' ? 86 : 24}
                        cy="168"
                        r="4"
                        fill="#fff0aa"
                      />
                      <circle
                        cx={tree.side === 'left' ? 86 : 24}
                        cy="168"
                        r="14"
                        fill="#4fd1ff"
                        opacity="0.32"
                      />
                    </>
                  )}
                </svg>
              </motion.div>
            );
          })}

        {/* Luminous Cyan-Backlit Snowy Owl Flying Straight Into Hogwarts & Settling */}
        {!shouldReduceMotion && (
          <motion.div
            className="absolute z-10"
            style={{ left: '50%', top: '48%' }}
            animate={
              isIntro
                ? {
                    x: ['34vw', '10vw', '0vw', '0vw', '0vw'],
                    y: ['14vh', '4vh', '-2vh', '-13vh', '-14vh'],
                    scale: [1.35, 1.15, 0.92, 0.44, 0.42],
                    rotate: [-6, -2, 0, 0, 0],
                    opacity: [0, 1, 1, 1, 1],
                  }
                : {
                    x: ['38vw', '16vw', '0vw', '-6vw', '2vw', '-8vw', '-12vw'],
                    y: ['10vh', '0vh', '2vh', '-4vh', '-8vh', '-12vh', '-16vh'],
                    scale: [0.9, 1.24, 1.05, 0.92, 0.68, 0.44, 0.24],
                    rotate: [-4, -8, 4, -3, 3, -2, -4],
                    opacity: [0, 0.96, 1, 0.98, 0.9, 0.72, 0],
                  }
            }
            transition={{
              duration: activeDuration,
              times: isIntro ? [0, 0.28, 0.56, 0.84, 1] : [0, 0.16, 0.36, 0.54, 0.72, 0.86, 0.98],
              repeat: activeRepeat,
              ease: 'easeInOut',
            }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              {/* Cyan backlight halo on owl wings matching frame_28 & frame_42 (pure gradient, 0 blur!) */}
              <div
                className="pointer-events-none absolute -inset-8 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(84, 224, 255, 0.42) 0%, rgba(16, 118, 228, 0.18) 46%, transparent 74%)',
                }}
              />
              <RealisticSnowyOwl bankRotateY={-6} className="h-auto w-52 sm:w-68" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Crisp Readability Vignette for Backdrop Mode */}
      {!isCinema && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(5, 10, 22, 0.28) 0%, rgba(5, 10, 22, 0.68) 68%, #050a14 100%)',
          }}
        />
      )}

      {/* Drifting Floating Snowy Feathers & Foreground Branch Silhouette (Intro/Cinema) */}
      {isCinema && !shouldReduceMotion && (
        <>
          {[0, 1, 2, 3].map((fIdx) => (
            <motion.span
              key={`feather-${fIdx}`}
              initial={{ x: `${18 + fIdx * 20}vw`, y: '-8vh', opacity: 0, rotate: -20 }}
              animate={{
                x: [`${18 + fIdx * 20}vw`, `${12 + fIdx * 20}vw`, `${24 + fIdx * 18}vw`],
                y: ['-8vh', '46vh', '108vh'],
                opacity: [0, 0.72, 0],
                rotate: [-20, 32, -16],
              }}
              transition={{
                duration: 6.2 + fIdx * 0.7,
                delay: fIdx * 0.9,
                repeat: isIntro ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute top-0 left-0 h-2 w-6 rounded-full bg-gradient-to-r from-[#fff9ea] to-[#b5e8ff]"
            />
          ))}

          {/* Foreground dark framing branches moving softly for depth */}
          <svg
            viewBox="0 0 240 160"
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-4 h-36 w-52 opacity-70"
          >
            <path d="M0 0 L190 42 M40 10 L130 68 M18 32 L92 98" stroke="#030712" strokeWidth="7" strokeLinecap="round" />
          </svg>
          <svg
            viewBox="0 0 240 160"
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-4 h-36 w-52 -scale-x-100 opacity-70"
          >
            <path d="M0 0 L190 42 M40 10 L130 68 M18 32 L92 98" stroke="#030712" strokeWidth="7" strokeLinecap="round" />
          </svg>
        </>
      )}

      {/* Final Light Bloom Right as Owl Arrives & Settles at Hogwarts (Intro mode) */}
      {isIntro && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: [0, 0, 0.72, 0.2], scale: [0.75, 0.9, 1.5, 2.2] }}
          transition={{ duration: INTRO_DURATION, times: [0, 0.74, 0.91, 1], ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, rgba(212, 248, 255, 0.78) 0%, rgba(242, 213, 114, 0.32) 34%, transparent 68%)',
          }}
        />
      )}
    </div>
  );
};
