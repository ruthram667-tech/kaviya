import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Ambient distant Quidditch broomstick riders crossing the night sky occasionally.
 */
const QuidditchBroomsLayer: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  const riders = [
    { id: 0, top: '14vh', delay: 1.5, duration: 11, dir: 1 as const, scarf: '#d4af37' },
    { id: 1, top: '28vh', delay: 8, duration: 13.5, dir: -1 as const, scarf: '#c82325' },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-55"
    >
      {riders.map((r) => (
        <motion.div
          key={r.id}
          style={{ top: r.top }}
          initial={{ x: r.dir > 0 ? '-36vw' : '110vw' }}
          animate={{ x: r.dir > 0 ? '110vw' : '-36vw' }}
          transition={{
            duration: r.duration,
            delay: r.delay,
            repeat: Infinity,
            repeatDelay: 9,
            ease: 'linear',
          }}
          className="absolute left-0"
        >
          <svg
            width="144"
            height="69"
            viewBox="0 0 46 22"
            className={`h-auto w-28 sm:w-36 md:w-40 ${r.dir < 0 ? '-scale-x-100' : ''}`}
          >
            {/* Broom shaft & bristles */}
            <line x1="2" y1="13" x2="40" y2="11" stroke="#b9d6f2" strokeWidth="1.5" strokeLinecap="round" />
            <polygon points="2,13 11,9 11,17" fill="#b9d6f2" opacity="0.85" />
            {/* Leaning Seeker silhouette */}
            <path d="M18 11 L26 6 L31 11 Z" fill="#0d1729" stroke="#d9ecff" strokeWidth="0.6" />
            <circle cx="29" cy="5" r="2.2" fill="#e6f3ff" />
            {/* Tiny fluttering house scarf */}
            <path d="M23 7 Q16 5 11 8" stroke={r.scarf} strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default QuidditchBroomsLayer;
