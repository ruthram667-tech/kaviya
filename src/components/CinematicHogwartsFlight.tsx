import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RealisticSnowyOwl } from './RealisticSnowyOwl';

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

    let rafId = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (depthLayerRef.current) {
        depthLayerRef.current.style.transform = `translate3d(${(-cx * 14).toFixed(1)}px, ${(-cy * 9).toFixed(1)}px, 0) scale(1.05)`;
      }
      if (fgLayerRef.current) {
        fgLayerRef.current.style.transform = `translate3d(${(cx * 20).toFixed(1)}px, ${(cy * 11).toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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

      {/* Deep Parallax Plane: Moon, Castle & Glowing Lake Reflection */}
      <div ref={depthLayerRef} className="absolute inset-0 will-change-transform">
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
          <img
            src="./images/hogwarts.jpg"
            alt=""
            decoding="async"
            className="h-full w-full object-cover object-center opacity-80 mix-blend-lighten"
            style={{ filter: 'hue-rotate(12deg) saturate(1.35) brightness(0.95)' }}
          />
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
      {/* SCENE 2 (frame_16): HOGWARTS EXPRESS + LUMINOUS CYAN STEAM          */}
      {/* =================================================================== */}
      <motion.div
        className="absolute inset-x-0 bottom-[16%] h-44 sm:h-56"
        animate={
          shouldReduceMotion
            ? { opacity: 0 }
            : isIntro
              ? { opacity: [0.9, 0.92, 0.35, 0], scale: [1, 1.06, 1.12, 1.14] }
              : {
                  opacity: [0, isCinema ? 0.9 : 0.44, isCinema ? 0.85 : 0.4, 0, 0],
                  scale: [0.95, 1.04, 1.12, 1.16, 0.95],
                }
        }
        transition={{
          duration: isIntro ? 3.2 : CYCLE_DURATION,
          times: isIntro ? [0, 0.42, 0.75, 1] : [0, 0.14, 0.28, 0.38, 1],
          repeat: activeRepeat,
          ease: 'easeInOut',
        }}
      >
        {!shouldReduceMotion && (
          <motion.div
            className="absolute bottom-8 left-0 flex -rotate-6 items-end gap-1"
            animate={{ x: ['-36vw', '108vw'] }}
            transition={{
              duration: isIntro ? 3.6 : 5.8,
              delay: isIntro ? 0 : 1.5,
              repeat: activeRepeat,
              repeatDelay: isIntro ? 0 : CYCLE_DURATION - 5.8,
              ease: 'linear',
            }}
          >
            {[0, 1, 2, 3].map((car) => (
              <div
                key={car}
                className="flex h-6 w-20 items-center justify-around rounded-xs border border-[#5ad3ff]/40 bg-[#3a0b0e] px-1.5 sm:h-7 sm:w-24"
              >
                {[0, 1, 2, 3].map((win) => (
                  <span
                    key={win}
                    className="h-2.5 w-2.5 rounded-[1px] bg-[#ffe082]"
                  />
                ))}
              </div>
            ))}
            <div className="relative flex h-8 w-24 items-end rounded-r-md border border-[#72ddff]/55 bg-[#5c0d11] px-2 sm:h-9 sm:w-28">
              <div className="mb-2 h-3.5 w-4 rounded-xs bg-[#fff2a6]" />
              {/* Luminous cyan-blue steam trail billowing into canyon (exact frame_16 hue!) */}
              <div className="pointer-events-none absolute -top-6 right-2">
                {STEAM_PUFFS.map((puff) => (
                  <motion.span
                    key={puff}
                    className="absolute h-10 w-16 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(96, 206, 255, 0.62) 0%, rgba(28, 132, 232, 0.25) 52%, transparent 78%)',
                    }}
                    animate={{
                      x: [-10 - puff * 30, -85 - puff * 38],
                      y: [0, -34 - puff * 8],
                      scale: [0.55, 2.25],
                      opacity: [0.75, 0],
                    }}
                    transition={{
                      duration: 2.0,
                      delay: puff * 0.2,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </div>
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
    </div>
  );
};
