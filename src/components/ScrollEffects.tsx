import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { RealisticSnowyOwl } from './RealisticSnowyOwl';

function useIsCompactMobile(): boolean {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setCompact(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return compact;
}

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
      className="pointer-events-none fixed right-2 z-30 w-24 sm:right-6 sm:w-32"
    >
      <motion.div
        animate={{ y: [0, -14, 4, -10, 0], x: [0, -6, 2, -4, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <div
          className="pointer-events-none absolute -inset-3 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(242, 213, 114, 0.18) 0%, transparent 70%)',
          }}
        />
        <RealisticSnowyOwl
          bankRotateY={6}
          className="h-auto w-full"
        />
      </motion.div>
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
  const isCompact = useIsCompactMobile();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: isCompact ? 18 : 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: isCompact ? 0.38 : 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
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
  const isCompact = useIsCompactMobile();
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

  // On mobile phones, animate by word with transform+opacity only (no per-letter blur) for 60fps smoothness
  if (isCompact) {
    return (
      <Tag aria-label={text} className={className}>
        {words.map((word, wIdx) => {
          const wordClass = goldGradient
            ? 'inline-block bg-gradient-to-b from-[#fff7dc] via-[#f4e8c1] to-[#d4af37] bg-clip-text text-transparent'
            : 'inline-block';
          return (
            <React.Fragment key={`${word}-${wIdx}`}>
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, y: 14 }}
                animate={trigger === 'mount' ? { opacity: 1, y: 0 } : undefined}
                whileInView={trigger === 'inView' ? { opacity: 1, y: 0 } : undefined}
                viewport={trigger === 'inView' ? { once: true, amount: 0.4 } : undefined}
                transition={{ duration: 0.4, delay: wIdx * 0.055, ease: 'easeOut' }}
                className={wordClass}
              >
                {word}
              </motion.span>
              {wIdx < words.length - 1 && <span aria-hidden="true"> </span>}
            </React.Fragment>
          );
        })}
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
      className={`btn-gold-shine focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d572] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e14] ${className}`}
    >
      {children}
    </motion.button>
  );
};
