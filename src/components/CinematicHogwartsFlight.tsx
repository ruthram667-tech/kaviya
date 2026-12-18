import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CinematicHogwartsFlightProps {
  /** 'backdrop' dims slightly behind text; 'cinema' shows full-brightness video-like view */
  mode?: 'backdrop' | 'cinema';
}

const CYCLE_DURATION = 19; // Matches the 19-second cinematic reference pacing

const STEAM_PUFFS = [0, 1, 2, 3, 4, 5, 6];
const PINE_TREES_LEFT = [
  { delay: 3.6, scaleEnd: 1.55, xEnd: -250, height: 225, left: '33%' },
  { delay: 4.3, scaleEnd: 1.7, xEnd: -300, height: 265, left: '38%' },
  { delay: 5.0, scaleEnd: 1.55, xEnd: -225, height: 205, left: '43%' },
];
const PINE_TREES_RIGHT = [
  { delay: 3.7, scaleEnd: 1.55, xEnd: 250, height: 225, right: '33%' },
  { delay: 4.4, scaleEnd: 1.7, xEnd: 300, height: 265, right: '38%' },
  { delay: 5.1, scaleEnd: 1.55, xEnd: 225, height: 205, right: '43%' },
];

export const CinematicHogwartsFlight: React.FC<CinematicHogwartsFlightProps> = ({
  mode = 'backdrop',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isCinema = mode === 'cinema';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Cold Blue-Grey Fog vs Warm Amber Night Sky Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 34%, rgba(56, 78, 108, 0.34) 0%, rgba(44, 30, 20, 0.42) 38%, rgba(11, 14, 20, 0.96) 76%, #0b0e14 100%)',
        }}
      />

      {/* =================================================================== */}
      {/* SCENE 3 LAYER (8s - 19s): RISING OVER FOG TOWARD MOONLIT CASTLE     */}
      {/* =================================================================== */}
      <motion.div
        className="absolute inset-0"
        animate={
          shouldReduceMotion
            ? { opacity: isCinema ? 0.55 : 0.25 }
            : {
                opacity: [0.05, 0.05, 0.16, isCinema ? 0.92 : 0.36, isCinema ? 0.96 : 0.38, 0.06],
                scale: [1.12, 1.12, 1.09, 1.03, 1.0, 1.09],
                y: [28, 28, 18, 0, -10, 22],
              }
        }
        transition={{
          duration: CYCLE_DURATION,
          times: [0, 0.38, 0.5, 0.65, 0.92, 1],
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src="./images/hogwarts.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />

        {/* Warm Amber Castle Window Flicker */}
        <motion.div
          animate={{ opacity: [0.35, 0.8, 0.45, 0.85, 0.35] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 46% 42%, rgba(255, 198, 92, 0.2) 0%, transparent 28%), radial-gradient(circle at 68% 48%, rgba(255, 186, 78, 0.15) 0%, transparent 22%)',
          }}
        />
      </motion.div>

      {/* Rising Moon Behind Hogwarts Spires */}
      <motion.div
        className="absolute top-[22%] left-[55%] h-24 w-24 -translate-x-1/2 rounded-full sm:h-32 sm:w-32"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, #ffe6b8 0%, #e08d58 45%, rgba(168, 56, 38, 0.18) 78%, transparent 100%)',
          filter: 'blur(2px)',
        }}
        animate={
          shouldReduceMotion
            ? { opacity: 0.35 }
            : {
                opacity: [0, 0, 0.18, isCinema ? 0.8 : 0.42, isCinema ? 0.88 : 0.46, 0],
                y: [40, 40, 22, 0, -12, 32],
                scale: [0.82, 0.82, 0.9, 1, 1.06, 0.85],
              }
        }
        transition={{
          duration: CYCLE_DURATION,
          times: [0, 0.48, 0.58, 0.72, 0.92, 1],
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* =================================================================== */}
      {/* SCENE 1 LAYER (0s - 6s): NIGHT VIADUCT TRACK & HOGWARTS EXPRESS     */}
      {/* =================================================================== */}
      <motion.div
        className="absolute inset-x-0 bottom-[10%] h-56 sm:bottom-[14%] sm:h-72"
        animate={
          shouldReduceMotion
            ? { opacity: 0.25 }
            : {
                opacity: [isCinema ? 0.92 : 0.42, isCinema ? 0.95 : 0.42, 0, 0, isCinema ? 0.52 : 0.25],
                scale: [1, 1.08, 1.18, 1, 1],
              }
        }
        transition={{
          duration: CYCLE_DURATION,
          times: [0, 0.24, 0.38, 0.9, 1],
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Warm amber glow vs cool night haze behind viaduct */}
        <div
          className="absolute inset-x-0 top-0 h-36 opacity-65 blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at 50% 60%, rgba(212, 175, 55, 0.38) 0%, rgba(68, 98, 142, 0.22) 52%, transparent 82%)',
          }}
        />

        {/* Stone Viaduct & Railway Track Rails */}
        <svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-44 w-full opacity-90 sm:h-52"
        >
          <line x1="0" y1="74" x2="1200" y2="74" stroke="#d4af37" strokeOpacity="0.35" strokeWidth="2" />
          <path
            d="M0,78 L1200,78 L1200,96 L1120,96 C1110,96 1100,112 1100,140 L1100,220 L1050,220 L1050,140 C1050,112 1040,96 1010,96 C980,96 970,112 970,140 L970,220 L910,220 L910,140 C910,112 900,96 870,96 C840,96 830,112 830,140 L830,220 L770,220 L770,140 C770,112 760,96 730,96 C700,96 690,112 690,140 L690,220 L630,220 L630,140 C630,112 620,96 590,96 C560,96 550,112 550,140 L550,220 L490,220 L490,140 C490,112 480,96 450,96 C420,96 410,112 410,140 L410,220 L350,220 L350,140 C350,112 340,96 310,96 C280,96 270,112 270,140 L270,220 L210,220 L210,140 C210,112 200,96 170,96 C140,96 130,112 130,140 L130,220 L70,220 L70,140 C70,112 60,96 30,96 L0,96 Z"
            fill="#141112"
            stroke="#3d2e22"
            strokeWidth="1.5"
          />
        </svg>

        {/* Moving Hogwarts Express Steam Train */}
        {!shouldReduceMotion && (
          <motion.div
            className="absolute bottom-[134px] left-0 flex items-end gap-1 sm:bottom-[158px]"
            animate={{
              x: ['-38vw', '112vw'],
            }}
            transition={{
              duration: 6.4,
              repeat: Infinity,
              repeatDelay: CYCLE_DURATION - 6.4,
              ease: 'linear',
            }}
          >
            {[0, 1, 2, 3].map((car) => (
              <div
                key={car}
                className="flex h-6 w-20 items-center justify-around rounded-xs border border-[#d4af37]/40 bg-[#4b0809] px-1.5 shadow-md sm:h-7 sm:w-24"
              >
                {[0, 1, 2, 3, 4].map((win) => (
                  <span
                    key={win}
                    className="h-2.5 w-2.5 rounded-[1px] bg-[#ffd875] shadow-[0_0_6px_#ffd875]"
                  />
                ))}
              </div>
            ))}

            <div className="relative flex h-8 w-24 items-end rounded-r-md border border-[#d4af37]/60 bg-[#740001] px-2 shadow-lg sm:h-9 sm:w-28">
              <div className="mb-2 h-3.5 w-4 rounded-xs bg-[#ffe28a] shadow-[0_0_8px_#ffe28a]" />
              <div className="absolute -top-3 right-4 h-3.5 w-2.5 bg-[#1b1919]" />
              <div
                className="absolute top-2 -right-24 h-6 w-24 opacity-70 blur-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255, 226, 138, 0.85) 0%, transparent 100%)',
                  clipPath: 'polygon(0 35%, 100% 0, 100% 100%, 0 65%)',
                }}
              />
              <div className="pointer-events-none absolute -top-5 right-3">
                {STEAM_PUFFS.map((puff) => (
                  <motion.span
                    key={puff}
                    className="absolute h-7 w-10 rounded-full bg-[#d6dfe8]/45 blur-md"
                    animate={{
                      x: [-10 - puff * 28, -80 - puff * 34],
                      y: [0, -34 - puff * 6],
                      scale: [0.5, 2.2],
                      opacity: [0.6, 0],
                    }}
                    transition={{
                      duration: 2.2,
                      delay: puff * 0.22,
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
      {/* SCENE 2 LAYER (3.4s - 9s): DARK PINE FOREST SWOOP & LANTERNS        */}
      {/* =================================================================== */}
      {!shouldReduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {PINE_TREES_LEFT.map((tree, idx) => (
            <motion.div
              key={`tree-l-${idx}`}
              style={{ left: tree.left, bottom: '-20px' }}
              className="absolute origin-bottom"
              animate={{
                opacity: [0, 0, 0.88, 0, 0],
                scale: [0.45, 0.45, tree.scaleEnd, tree.scaleEnd + 0.35, 0.45],
                x: [0, 0, tree.xEnd, tree.xEnd - 90, 0],
              }}
              transition={{
                duration: CYCLE_DURATION,
                times: [
                  0,
                  tree.delay / CYCLE_DURATION,
                  (tree.delay + 2.5) / CYCLE_DURATION,
                  (tree.delay + 4.3) / CYCLE_DURATION,
                  1,
                ],
                repeat: Infinity,
                ease: 'easeIn',
              }}
            >
              <svg width="110" height={tree.height} viewBox="0 0 110 220">
                <polygon
                  points="55,0 15,85 38,85 10,150 34,150 2,220 108,220 76,150 100,150 72,85 95,85"
                  fill="#090c11"
                />
                <circle cx="84" cy="148" r="4" fill="#ffcf6e" />
                <circle cx="84" cy="148" r="14" fill="#ffcf6e" opacity="0.3" />
              </svg>
            </motion.div>
          ))}

          {PINE_TREES_RIGHT.map((tree, idx) => (
            <motion.div
              key={`tree-r-${idx}`}
              style={{ right: tree.right, bottom: '-20px' }}
              className="absolute origin-bottom"
              animate={{
                opacity: [0, 0, 0.88, 0, 0],
                scale: [0.45, 0.45, tree.scaleEnd, tree.scaleEnd + 0.35, 0.45],
                x: [0, 0, tree.xEnd, tree.xEnd + 90, 0],
              }}
              transition={{
                duration: CYCLE_DURATION,
                times: [
                  0,
                  tree.delay / CYCLE_DURATION,
                  (tree.delay + 2.5) / CYCLE_DURATION,
                  (tree.delay + 4.3) / CYCLE_DURATION,
                  1,
                ],
                repeat: Infinity,
                ease: 'easeIn',
              }}
            >
              <svg width="110" height={tree.height} viewBox="0 0 110 220">
                <polygon
                  points="55,0 15,85 38,85 10,150 34,150 2,220 108,220 76,150 100,150 72,85 95,85"
                  fill="#090c11"
                />
                <circle cx="26" cy="148" r="4" fill="#ffcf6e" />
                <circle cx="26" cy="148" r="14" fill="#ffcf6e" opacity="0.3" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* =================================================================== */}
      {/* COLD BLUE-GREY FOG VS WARM AMBER MIST PARTING OVER THE VIEW         */}
      {/* =================================================================== */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute top-[20%] left-[-15%] h-80 w-[70%] rounded-full bg-[#3f597d]/38 blur-3xl"
            animate={{
              opacity: [0.18, 0.72, 0.14, 0.12, 0.65, 0.18],
              x: ['0%', '-18%', '-36%', '0%', '-10%', '0%'],
              scale: [1, 1.25, 1.4, 1, 1.2, 1],
            }}
            transition={{
              duration: CYCLE_DURATION,
              times: [0, 0.22, 0.4, 0.78, 0.94, 1],
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute top-[28%] right-[-15%] h-80 w-[70%] rounded-full bg-[#5a422b]/35 blur-3xl"
            animate={{
              opacity: [0.16, 0.7, 0.14, 0.1, 0.6, 0.16],
              x: ['0%', '18%', '36%', '0%', '10%', '0%'],
              scale: [1, 1.25, 1.4, 1, 1.2, 1],
            }}
            transition={{
              duration: CYCLE_DURATION,
              times: [0, 0.22, 0.4, 0.78, 0.94, 1],
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </>
      )}

      {/* =================================================================== */}
      {/* GLIDING SNOWY OWL BETWEEN TREES & TOWARD MOONLIT HOGWARTS           */}
      {/* =================================================================== */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute z-10"
          style={{ left: '50%', top: '48%' }}
          animate={{
            x: ['34vw', '14vw', '-18vw', '-6vw', '18vw', '8vw', '-32vw'],
            y: ['6vh', '-4vh', '8vh', '-6vh', '-2vh', '-12vh', '-18vh'],
            scale: [0.85, 1.25, 0.95, 1.15, 0.85, 0.52, 0.28],
            rotate: [-8, -14, 12, -10, 6, -4, -12],
            opacity: [0, 0.95, 0.92, 0.95, 0.9, 0.75, 0],
          }}
          transition={{
            duration: CYCLE_DURATION,
            times: [0, 0.15, 0.34, 0.52, 0.7, 0.85, 0.97],
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2">
            <div className="absolute -inset-6 rounded-full bg-[#f4e8c1]/12 blur-xl" />
            <svg
              width="140"
              height="96"
              viewBox="0 0 140 96"
              className="drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
            >
              <motion.g
                style={{ transformOrigin: '64px 48px' }}
                animate={{
                  rotate: [-22, 26, -18, 22, -12, 0, -24],
                  scaleY: [0.9, 1.08, 0.85, 1.05, 0.92, 1, 0.88],
                }}
                transition={{
                  duration: 1.55,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <path
                  d="M64,48 C48,26 24,14 4,22 C16,36 32,48 64,53 Z"
                  fill="#ede5d4"
                  stroke="#bba98b"
                  strokeWidth="1"
                />
                <path
                  d="M58,49 C42,35 24,29 10,33"
                  fill="none"
                  stroke="#9c8a70"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
              </motion.g>

              <motion.g
                style={{ transformOrigin: '76px 48px' }}
                animate={{
                  rotate: [22, -26, 18, -22, 12, 0, 24],
                  scaleY: [0.9, 1.08, 0.85, 1.05, 0.92, 1, 0.88],
                }}
                transition={{
                  duration: 1.55,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <path
                  d="M76,48 C92,26 116,14 136,22 C124,36 108,48 76,53 Z"
                  fill="#f7f1e3"
                  stroke="#bba98b"
                  strokeWidth="1"
                />
                <path
                  d="M82,49 C98,35 116,29 130,33"
                  fill="none"
                  stroke="#9c8a70"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
              </motion.g>

              <path d="M64,58 L76,58 L81,76 L70,79 L59,76 Z" fill="#dcd1bc" />
              <ellipse cx="70" cy="52" rx="10" ry="15" fill="#f9f4e8" />
              <circle cx="70" cy="36" r="8.5" fill="#fffaf0" />
              <circle cx="67" cy="35" r="1.6" fill="#d48817" />
              <circle cx="73" cy="35" r="1.6" fill="#d48817" />
              <polygon points="68.5,37 71.5,37 70,40.5" fill="#3a2c20" />
            </svg>
          </div>
        </motion.div>
      )}

      {/* Readability Vignette for Backdrop Mode */}
      {!isCinema && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(11, 14, 20, 0.35) 0%, rgba(11, 14, 20, 0.72) 65%, #0b0e14 100%)',
          }}
        />
      )}
    </div>
  );
};
