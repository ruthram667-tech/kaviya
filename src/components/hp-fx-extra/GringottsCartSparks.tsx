import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Gringotts cart-ride fast-scroll detector: emits lateral golden wheel-sparks when scrolling quickly.
 */
const GringottsCartSparks: React.FC = () => {
  const [sparkKey, setSparkKey] = useState(0);
  const [active, setActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let hideTimer = 0;

    const onScroll = () => {
      const now = performance.now();
      const dy = Math.abs(window.scrollY - lastY);
      const dt = Math.max(now - lastT, 16);
      lastY = window.scrollY;
      lastT = now;

      if (dy / dt > 1.8) {
        setActive(true);
        setSparkKey((k) => k + 1);
        if (hideTimer) window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => setActive(false), 450);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, [shouldReduceMotion]);

  if (!active || shouldReduceMotion) return null;

  return (
    <div
      key={sparkKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[25] flex justify-between px-4"
    >
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          initial={{ y: 0, x: 0, opacity: 1, scale: 1 }}
          animate={{ y: -32 - i * 8, x: i < 2 ? -24 : 24, opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          className="h-2 w-2 rounded-full bg-[#f2d572]"
        />
      ))}
    </div>
  );
};

export default GringottsCartSparks;
