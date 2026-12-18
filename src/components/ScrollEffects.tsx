import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

/* ============================================================================
 * 1. SCROLL PROGRESS BEAM (Crimson -> Gold top indicator)
 * ============================================================================ */
export const ScrollProgressBeam: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[65] h-[3px] bg-[#0b0e14]/40"
    >
      <motion.div
        style={{ scaleX, transformOrigin: 'left' }}
        className="h-full w-full bg-gradient-to-r from-[#740001] via-[#c77424] to-[#f2d572] shadow-[0_0_12px_rgba(242,213,114,0.75)]"
      />
    </div>
  );
};

/* ============================================================================
 * 2. SCROLL-GLIDING OWL (Edge companion with wing flap, sway & velocity tilt)
 * ============================================================================ */
export const ScrollGlidingOwl: React.FC<{ visible?: boolean }> = ({
  visible = true,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
  });

  const yPercent = useTransform(smoothProgress, [0, 1], [12, 78]);
  const topCss = useTransform(yPercent, (v) => `${v}vh`);

  // Horizontal sine-like gentle sway as user scrolls
  const swayX = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, -14, 4, -12, 0],
  );

  // Tilt based on scroll velocity
  const rawTilt = useTransform(scrollVelocity, [-1800, 0, 1800], [-22, -4, 20]);
  const smoothTilt = useSpring(rawTilt, { stiffness: 120, damping: 18 });

  if (!visible || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ top: topCss, x: swayX, rotate: smoothTilt }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.9 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none fixed right-2 z-30 w-12 sm:right-5 sm:w-16"
    >
      <div className="relative">
        <div className="absolute -inset-2 rounded-full bg-[#f2d572]/15 blur-md" />
        <svg viewBox="0 0 90 66" className="h-auto w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]">
          <motion.g
            style={{ transformOrigin: '41px 33px' }}
            animate={{ rotate: [-20, 22, -16, 20, -20] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M41,33 C29,18 14,10 2,16 C10,26 21,34 41,37 Z"
              fill="#f4e8c1"
              stroke="#b89b62"
              strokeWidth="0.9"
            />
          </motion.g>
          <motion.g
            style={{ transformOrigin: '49px 33px' }}
            animate={{ rotate: [20, -22, 16, -20, 20] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M49,33 C61,18 76,10 88,16 C80,26 69,34 49,37 Z"
              fill="#fbf5e4"
              stroke="#b89b62"
              strokeWidth="0.9"
            />
          </motion.g>
          <path d="M40,40 L50,40 L53,53 L45,55 L37,53 Z" fill="#dcd1bc" />
          <ellipse cx="45" cy="36" rx="6.5" ry="10" fill="#fff9ea" />
          <circle cx="45" cy="25" r="5.8" fill="#fffdf5" />
          <circle cx="43" cy="24.5" r="1.2" fill="#d48817" />
          <circle cx="47" cy="24.5" r="1.2" fill="#d48817" />
          <polygon points="44,26 46,26 45,28.5" fill="#2b1d12" />
        </svg>
      </div>
    </motion.div>
  );
};

/* ============================================================================
 * 3. CINEMATIC SECTION REVEAL (Fade, rise, scale up, un-blur on enter)
 * ============================================================================ */
export const CinematicSectionReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 34, scale: 0.96, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ============================================================================
 * 4. ANIMATED LETTER-BY-LETTER HEADING (Rise, un-blur, 3D rotateX)
 * ============================================================================ */
interface AnimatedLetterHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  /** 'mount' animates immediately (for Hero); 'inView' animates on scroll */
  trigger?: 'mount' | 'inView';
  /** Applies gold gradient per character without breaking WebKit bg-clip-text */
  goldGradient?: boolean;
  staggerSec?: number;
}

export const AnimatedLetterHeading: React.FC<AnimatedLetterHeadingProps> = ({
  text,
  as = 'h2',
  className = '',
  trigger = 'inView',
  goldGradient = false,
  staggerSec = 0.022,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (shouldReduceMotion) {
    return (
      <Tag
        className={`${className} ${
          goldGradient
            ? 'bg-gradient-to-b from-[#fff7dc] via-[#f4e8c1] to-[#d4af37] bg-clip-text text-transparent'
            : ''
        }`}
      >
        {text}
      </Tag>
    );
  }

  let charCounter = 0;

  return (
    <Tag
      aria-label={text}
      className={className}
      style={{ perspective: '700px' }}
    >
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        return (
          <span
            key={`${word}-${wIdx}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap"
          >
            {chars.map((ch, cIdx) => {
              const idx = charCounter++;
              const delay = idx * staggerSec;
              const charClass = goldGradient
                ? 'inline-block bg-gradient-to-b from-[#fff7dc] via-[#f4e8c1] to-[#d4af37] bg-clip-text text-transparent'
                : 'inline-block';

              if (trigger === 'mount') {
                return (
                  <motion.span
                    key={`${wIdx}-${cIdx}`}
                    initial={{
                      opacity: 0,
                      y: 20,
                      rotateX: 52,
                      filter: 'blur(6px)',
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      filter: 'blur(0px)',
                    }}
                    transition={{
                      duration: 0.55,
                      delay: 0.12 + delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={charClass}
                    style={{ transformOrigin: 'bottom center' }}
                  >
                    {ch}
                  </motion.span>
                );
              }

              return (
                <motion.span
                  key={`${wIdx}-${cIdx}`}
                  initial={{
                    opacity: 0,
                    y: 16,
                    rotateX: 46,
                    filter: 'blur(5px)',
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    filter: 'blur(0px)',
                  }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.45,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={charClass}
                  style={{ transformOrigin: 'bottom center' }}
                >
                  {ch}
                </motion.span>
              );
            })}
            {wIdx < words.length - 1 && (
              <span className="inline-block w-[0.28em]">&nbsp;</span>
            )}
          </span>
        );
      })}
    </Tag>
  );
};

/* ============================================================================
 * 5. MAGNETIC BUTTON (Pulls smoothly toward pointer on hover)
 * ============================================================================ */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  id?: string;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  id,
  strength = 0.28,
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, dx * strength)));
    y.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      id={id}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};
