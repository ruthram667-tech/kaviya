import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RealisticSnowyOwl } from './RealisticSnowyOwl';
import { rafHub } from '../utils/rafHub';
import { getDeviceTier, getTierDpr, scaleParticles } from '../hooks/useDeviceTier';

interface CinematicHogwartsFlightProps {
  /** 'backdrop' blends gently behind page text; 'cinema' shows full vivid scene; 'intro' plays a 4.0s flight arriving at Hogwarts then calls onIntroComplete */
  mode?: 'backdrop' | 'cinema' | 'intro';
  onIntroComplete?: () => void;
}

const CYCLE_DURATION = 19;
const INTRO_DURATION = 4.0; // Fast cinematic flight arriving straight at the castle tower
const STEAM_PUFFS = [0, 1, 2, 3, 4];

// Subtle ambient static film grain data URI (no animation cost)
const FILM_GRAIN_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E\")";

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  warm: boolean;
}

/**
 * Believable multi-layer cinematic Hogwarts night flight built from real artwork:
 *  1. Deep navy-teal sky with moon glow, god-rays, twinkling stars & floating fireflies canvas
 *  2. Far layer: real painted Hogwarts castle matte on craggy cliffs above a misty lake
 *  3. Atmospheric drifting fog banks between depth layers
 *  4. Mid layer: real Glenfinnan stone viaduct cutout + Hogwarts Express aligned to the steel rails
 *  5. Near layer: real dark pine trunks and overhanging branches framing the viewport
 *  6. Snowy Owl flying across the moon and landing near the castle tower, with subtle vignette & grain
 */
export const CinematicHogwartsFlight: React.FC<CinematicHogwartsFlightProps> = ({
  mode = 'backdrop',
  onIntroComplete,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isIntro = mode === 'intro';
  const isCinema = mode === 'cinema' || isIntro;

  const dustCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const castleParallaxRef = useRef<HTMLDivElement | null>(null);
  const branchParallaxRef = useRef<HTMLDivElement | null>(null);

  // Trigger Welcome page automatically once the owl lands (4.0s, or 1.0s under reduced motion)
  useEffect(() => {
    if (!isIntro || !onIntroComplete) return;
    const ms = shouldReduceMotion ? 1000 : INTRO_DURATION * 1000;
    const id = window.setTimeout(() => {
      onIntroComplete();
    }, ms);
    return () => window.clearTimeout(id);
  }, [isIntro, onIntroComplete, shouldReduceMotion]);

  // Desktop fine-pointer parallax across castle & foreground branch layers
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
      if (castleParallaxRef.current) {
        castleParallaxRef.current.style.transform = `translate3d(${(-cx * 12).toFixed(1)}px, ${(-cy * 8).toFixed(1)}px, 0)`;
      }
      if (branchParallaxRef.current) {
        branchParallaxRef.current.style.transform = `translate3d(${(cx * 22).toFixed(1)}px, ${(cy * 10).toFixed(1)}px, 0)`;
      }
    });

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('pointermove', onMove);
    };
  }, [shouldReduceMotion]);

  // Floating fireflies, twinkling stars & dust particles on shared rafHub canvas (tier-scaled, DPR <= 1.5)
  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    const canvas = dustCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let tier = getDeviceTier();
    let dpr = Math.min(getTierDpr(tier), 1.5);
    let motes: DustMote[] = [];
    let lastDraw = 0;

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      tier = getDeviceTier();
      dpr = Math.min(getTierDpr(tier), 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = scaleParticles(isCinema ? 44 : 26, tier);
      motes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 14,
        vy: -6 - Math.random() * 14,
        r: 0.9 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        warm: i % 3 !== 0,
      }));
    };

    init();

    const unsubscribe = rafHub.subscribe((now, dt) => {
      if (tier === 'low' && now - lastDraw < 32) return;
      lastDraw = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < -12) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 10;
        if (m.x > width + 12) m.x = -10;

        const twinkle = 0.45 + 0.55 * Math.sin(t * 2.6 + m.phase);
        ctx.fillStyle = m.warm
          ? `rgba(242, 213, 114, ${(0.25 + twinkle * 0.55).toFixed(2)})`
          : `rgba(176, 232, 255, ${(0.2 + twinkle * 0.48).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    window.addEventListener('resize', init, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('resize', init);
    };
  }, [shouldReduceMotion, isCinema]);

  const activeDuration = isIntro ? INTRO_DURATION : CYCLE_DURATION;
  const activeRepeat = isIntro ? 0 : Infinity;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050a14] select-none"
    >
      {/* 1. Deep navy-to-teal night sky base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 56% 24%, rgba(36, 134, 168, 0.34) 0%, rgba(11, 36, 68, 0.62) 38%, #050a14 82%)',
        }}
      />

      {/* 2. Far Layer: Real Painted Hogwarts Castle Matte on Rocky Cliff Above Misty Lake */}
      <div ref={castleParallaxRef} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={isIntro && !shouldReduceMotion ? { scale: 1.0, opacity: 0.9 } : false}
          animate={
            shouldReduceMotion
              ? { opacity: isCinema ? 0.95 : 0.42, scale: 1 }
              : isIntro
                ? { scale: [1.0, 1.14], opacity: [0.92, 1] }
                : { scale: [1.02, 1.08, 1.02], opacity: isCinema ? 0.94 : 0.46 }
          }
          transition={{
            duration: activeDuration,
            repeat: activeRepeat,
            ease: isIntro ? [0.16, 1, 0.3, 1] : 'easeInOut',
          }}
        >
          <img
            src="./images/hogwarts-castle-night.webp"
            width="1280"
            height="720"
            alt=""
            decoding="sync"
            loading="eager"
            className="h-full w-full object-cover object-[48%_38%]"
          />

          {/* Subtle warm golden candlelit pulse radiating from Great Hall & turret windows */}
          {!shouldReduceMotion && (
            <motion.div
              animate={{ opacity: [0.18, 0.42, 0.22] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-[32%] left-[22%] h-[32%] w-[42%] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(242, 213, 114, 0.36) 0%, rgba(212, 152, 46, 0.14) 46%, transparent 74%)',
              }}
            />
          )}
        </motion.div>

        {/* Subtle volumetric moonlight god-rays slanting down from the moon */}
        {!shouldReduceMotion && (
          <motion.div
            animate={{ opacity: [0.18, 0.32, 0.18] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'conic-gradient(from 192deg at 56% 22%, transparent 0deg, rgba(164, 224, 245, 0.18) 12deg, transparent 26deg, rgba(206, 242, 255, 0.12) 38deg, transparent 52deg)',
            }}
          />
        )}
      </div>

      {/* 3. Drifting Atmospheric Fog Banks Between Lake & Midground Viaduct */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[18%] h-[36%] overflow-hidden">
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: ['-12%', '8%', '-12%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-x-24 inset-y-0"
          style={{
            background:
              'radial-gradient(ellipse at 32% 62%, rgba(128, 186, 214, 0.22) 0%, transparent 56%), radial-gradient(ellipse at 74% 55%, rgba(72, 146, 178, 0.18) 0%, transparent 58%)',
          }}
        />
      </div>

      {/* 4. Mid Layer: Real Scottish Stone Viaduct Cutout + Hogwarts Express Aligned to Rails */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex justify-center overflow-hidden"
        initial={isIntro && !shouldReduceMotion ? { opacity: 0.96, y: 0 } : false}
        animate={
          shouldReduceMotion
            ? { opacity: isCinema ? 0.65 : 0.25 }
            : isIntro
              ? {
                  opacity: [0.95, 0.88, 0.28],
                  scale: [1, 1.06, 1.18],
                  y: [0, 8, 28],
                }
              : {
                  opacity: [0, isCinema ? 0.92 : 0.56, isCinema ? 0.92 : 0.56, 0, 0],
                }
        }
        transition={{
          duration: activeDuration,
          times: isIntro ? [0, 0.52, 1] : [0, 0.12, 0.34, 0.44, 1],
          repeat: activeRepeat,
          ease: 'easeInOut',
        }}
      >
        <div className="relative w-full min-w-[780px] max-w-[1680px]">
          <img
            src="./images/viaduct-bridge-night.webp"
            width="1280"
            height="245"
            alt=""
            decoding="sync"
            loading="eager"
            className="block h-auto w-full object-contain object-bottom"
          />

          {/* Detailed 4-6-0 Steam Locomotive + Tender + 3 Mk1 Coaches riding exact steel rail Y (4.9%) */}
          {!shouldReduceMotion && (
            <motion.div
              className="absolute left-0"
              style={{ top: '4.9%', transform: 'translateY(-94%)' }}
              animate={{ x: ['-660px', '108%'] }}
              transition={{
                duration: isIntro ? 3.1 : 6.2,
                delay: isIntro ? 0 : 0.8,
                repeat: activeRepeat,
                repeatDelay: isIntro ? 0 : CYCLE_DURATION - 6.2,
                ease: 'linear',
              }}
            >
              <div className="relative h-[46px] w-[340px] sm:h-[68px] sm:w-[500px]">
                {/* Billowing Steam Plumes pouring straight out of the flared chimney mouth */}
                <div className="pointer-events-none absolute top-[2px] right-[20px] sm:right-[28px]">
                  {STEAM_PUFFS.map((puff) => (
                    <motion.span
                      key={puff}
                      className="absolute h-7 w-12 rounded-full sm:h-9 sm:w-14"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(164, 224, 245, 0.62) 0%, rgba(44, 128, 178, 0.24) 52%, transparent 78%)',
                      }}
                      animate={{
                        x: [-6 - puff * 26, -78 - puff * 34],
                        y: [0, -24 - puff * 7],
                        scale: [0.45, 2.2],
                        opacity: [0.82, 0],
                      }}
                      transition={{
                        duration: 1.85,
                        delay: puff * 0.19,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                    />
                  ))}
                </div>

                {/* Headlamp Forward Light Cone slicing along the rail */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[18%] -right-[110px] h-[64%] w-[125px]"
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
                    <linearGradient id="coachCrimsonReal" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#6e1418" />
                      <stop offset="55%" stopColor="#450a0d" />
                      <stop offset="100%" stopColor="#1e0507" />
                    </linearGradient>
                    <linearGradient id="roofRimReal" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#5c799e" />
                      <stop offset="100%" stopColor="#1a2232" />
                    </linearGradient>
                  </defs>

                  {/* 3 Classic British Mk1 Passenger Coaches */}
                  {[0, 130, 260].map((cx) => (
                    <g key={cx} transform={`translate(${cx}, 0)`}>
                      <rect x="122" y="34" width="10" height="32" rx="1" fill="#0d0f16" />
                      <path d="M2,34 Q61,21 120,34 Z" fill="url(#roofRimReal)" />
                      <rect x="2" y="34" width="118" height="34" rx="2" fill="url(#coachCrimsonReal)" stroke="#7089b0" strokeOpacity="0.3" strokeWidth="0.8" />
                      <line x1="2" y1="53" x2="120" y2="53" stroke="#d4af37" strokeOpacity="0.52" strokeWidth="1" />
                      {[12, 34, 56, 78, 98].map((wx) => (
                        <g key={wx}>
                          <rect x={wx} y="40" width="14" height="11" rx="1.8" fill="#ffd982" opacity="0.92" />
                          <rect x={wx} y="40" width="14" height="4" rx="1" fill="#fff6d4" opacity="0.72" />
                        </g>
                      ))}
                      <rect x="4" y="68" width="114" height="4" fill="#0b0d14" />
                      {[18, 34, 86, 102].map((wcx) => (
                        <circle key={wcx} cx={wcx} cy="76" r="5" fill="#141824" stroke="#6d86aa" strokeWidth="1.2" />
                      ))}
                    </g>
                  ))}

                  {/* Coal Tender */}
                  <g transform="translate(390, 0)">
                    <rect x="0" y="66" width="8" height="4" fill="#0d0f16" />
                    <path d="M8,36 L74,36 L74,66 L8,66 Z" fill="url(#coachCrimsonReal)" stroke="#7089b0" strokeOpacity="0.35" strokeWidth="0.8" />
                    <path d="M12,36 Q32,26 50,31 Q64,28 70,36 Z" fill="#0e1118" />
                    <line x1="8" y1="53" x2="74" y2="53" stroke="#d4af37" strokeOpacity="0.52" strokeWidth="1" />
                    <rect x="10" y="66" width="62" height="5" fill="#0b0d14" />
                    {[22, 41, 60].map((wcx) => (
                      <circle key={wcx} cx={wcx} cy="75" r="5.5" fill="#141824" stroke="#6d86aa" strokeWidth="1.2" />
                    ))}
                  </g>

                  {/* 4-6-0 Steam Locomotive */}
                  <g transform="translate(468, 0)">
                    <path d="M0,26 L36,26 L36,64 L0,64 Z" fill="#520c0f" stroke="#7089b0" strokeOpacity="0.35" strokeWidth="0.8" />
                    <path d="M-3,26 Q18,19 40,26 Z" fill="url(#roofRimReal)" />
                    <rect x="8" y="33" width="16" height="13" rx="2" fill="#ffe194" opacity="0.94" />
                    <rect x="36" y="31" width="76" height="28" rx="3" fill="url(#coachCrimsonReal)" stroke="#7ea2d0" strokeOpacity="0.35" strokeWidth="0.9" />
                    <path d="M62,31 Q71,19 80,31 Z" fill="#d4af37" opacity="0.78" />
                    <rect x="104" y="29" width="22" height="31" rx="2" fill="#121622" stroke="#6d8eb8" strokeOpacity="0.45" strokeWidth="0.9" />
                    <path d="M111,29 L109,11 L121,11 L119,29 Z" fill="#10141f" stroke="#6d8eb8" strokeOpacity="0.5" strokeWidth="0.8" />
                    <rect x="107" y="9" width="16" height="3.5" rx="1" fill="#1c2436" />
                    <circle cx="127" cy="40" r="3.5" fill="#fff3c4" />
                    <rect x="0" y="59" width="132" height="6" fill="#1a1216" />
                    <rect x="106" y="61" width="20" height="12" rx="1.5" fill="#1b2030" />
                    <polygon points="126,64 146,78 126,78" fill="#111622" stroke="#5c79a2" strokeOpacity="0.4" strokeWidth="0.8" />
                    {[42, 66, 90].map((wcx) => (
                      <g key={wcx}>
                        <circle cx={wcx} cy="71" r="10.5" fill="#10141f" stroke="#7692ba" strokeWidth="1.6" />
                        <circle cx={wcx} cy="71" r="3" fill="#d4af37" opacity="0.85" />
                      </g>
                    ))}
                    <line x1="42" y1="74" x2="96" y2="74" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
                    {[114, 127].map((wcx) => (
                      <circle key={wcx} cx={wcx} cy="76" r="5" fill="#141824" stroke="#7692ba" strokeWidth="1.2" />
                    ))}
                  </g>
                </svg>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Misty Mid-Depth Pine Forest Layer (scaled offset real cutout — zero boxed edges!) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[6] opacity-40"
        initial={isIntro && !shouldReduceMotion ? { scale: 1.06 } : false}
        animate={
          shouldReduceMotion
            ? undefined
            : isIntro
              ? { scale: [1.06, 1.24] }
              : { scale: [1.06, 1.12, 1.06] }
        }
        transition={{ duration: activeDuration, repeat: activeRepeat, ease: 'easeInOut' }}
      >
        <img
          src="./images/foreground-branches.webp"
          width="1280"
          height="720"
          alt=""
          decoding="sync"
          loading="eager"
          className="h-full w-full object-cover object-center opacity-60"
        />
      </motion.div>

      {/* 5. Near Foreground Real Dark Pine Trunks & Overhanging Branches */}
      <div ref={branchParallaxRef} className="pointer-events-none absolute inset-0 z-[8]">
        <motion.div
          className="h-full w-full"
          initial={isIntro && !shouldReduceMotion ? { scale: 1.0, opacity: 0.92 } : false}
          animate={
            shouldReduceMotion
              ? { opacity: isCinema ? 0.72 : 0.4 }
              : isIntro
                ? { scale: [1.0, 1.32], opacity: [0.92, 0.36] }
                : { scale: [1.02, 1.08, 1.02], opacity: isCinema ? 0.85 : 0.44 }
          }
          transition={{
            duration: activeDuration,
            repeat: activeRepeat,
            ease: isIntro ? [0.16, 1, 0.3, 1] : 'easeInOut',
          }}
        >
          <img
            src="./images/foreground-branches.webp"
            width="1280"
            height="720"
            alt=""
            decoding="sync"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </div>

      {/* 6. Floating Fireflies & Stars Canvas (shared rafHub, tier-scaled, DPR <= 1.5) */}
      <canvas
        ref={dustCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[9]"
      />

      {/* Luminous Snowy Owl sweeping across the moon and landing near the castle tower */}
      {!shouldReduceMotion && (
        <motion.div
          className="pointer-events-none absolute z-[10]"
          style={{ left: '50%', top: '42%' }}
          animate={
            isIntro
              ? {
                  x: ['34vw', '12vw', '-3vw', '-12vw', '-14vw'],
                  y: ['-2vh', '-14vh', '-12vh', '-7vh', '-6vh'],
                  scale: [1.18, 0.96, 0.68, 0.36, 0.3],
                  rotate: [-8, -4, 3, 0, 0],
                  opacity: [0, 1, 1, 1, 0.95],
                }
              : {
                  x: ['38vw', '14vw', '-2vw', '-10vw', '4vw', '-6vw'],
                  y: ['6vh', '-12vh', '-10vh', '-4vh', '-14vh', '-8vh'],
                  scale: [0.85, 1.05, 0.88, 0.66, 0.44, 0.28],
                  rotate: [-6, -8, 4, -2, 3, -2],
                  opacity: [0, 0.95, 1, 0.9, 0.68, 0],
                }
          }
          transition={{
            duration: activeDuration,
            times: isIntro ? [0, 0.28, 0.58, 0.84, 1] : [0, 0.18, 0.4, 0.62, 0.82, 1],
            repeat: activeRepeat,
            ease: 'easeInOut',
          }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2">
            <div
              className="pointer-events-none absolute -inset-8 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(164, 224, 245, 0.38) 0%, rgba(36, 134, 168, 0.16) 48%, transparent 74%)',
              }}
            />
            <RealisticSnowyOwl bankRotateY={-6} className="h-auto w-44 sm:w-64" />
          </div>
        </motion.div>
      )}

      {/* Readability Vignette (deeper in backdrop mode so cards/letters pop cleanly) */}
      <div
        className="pointer-events-none absolute inset-0 z-[11]"
        style={{
          background: isCinema
            ? 'radial-gradient(circle at 50% 44%, transparent 32%, rgba(5, 10, 20, 0.48) 78%, rgba(3, 6, 14, 0.82) 100%)'
            : 'radial-gradient(circle at 50% 46%, rgba(5, 10, 20, 0.34) 0%, rgba(5, 10, 20, 0.72) 70%, #050a14 100%)',
        }}
      />

      {/* Subtle static cinematic film grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[12] opacity-[0.045]"
        style={{ backgroundImage: FILM_GRAIN_BG }}
      />

      {/* Warm subtle golden bloom right as owl lands at the castle (Intro mode) */}
      {isIntro && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: [0, 0, 0.46, 0.14], scale: [0.85, 0.95, 1.35, 1.85] }}
          transition={{ duration: INTRO_DURATION, times: [0, 0.72, 0.92, 1], ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-[13]"
          style={{
            background:
              'radial-gradient(circle at 38% 36%, rgba(242, 213, 114, 0.56) 0%, rgba(164, 224, 245, 0.22) 34%, transparent 68%)',
          }}
        />
      )}
    </div>
  );
};
