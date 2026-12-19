import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RealisticSnowyOwlProps {
  className?: string;
  /** Optional subtle 3D banking angle (deg) */
  bankRotateY?: number;
}

/**
 * Photorealistic Snowy Owl (./images/owl.png) with 3D aerodynamic wing-flex,
 * thermal glide breath, and automatic anatomical SVG fallback if image fails.
 */
export const RealisticSnowyOwl: React.FC<RealisticSnowyOwlProps> = ({
  className = 'w-48 h-auto',
  bankRotateY = 0,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const uid = useId().replace(/:/g, '');
  const shouldReduceMotion = useReducedMotion();

  if (!imgFailed) {
    return (
      <div
        className={`relative select-none ${className}`}
        style={{ perspective: '700px' }}
        aria-hidden="true"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  // Realistic flap-flap-soar aerodynamic wing compression & lift
                  scaleY: [1, 0.78, 1.07, 0.8, 1.03, 0.98, 1],
                  scaleX: [1, 1.03, 0.97, 1.02, 0.99, 1, 1],
                  rotateX: [0, 22, -14, 18, -6, 2, 0],
                  rotateZ: [0, -2.5, 2, -2, 1, 0, 0],
                  y: [0, 6, -8, 5, -4, -1, 0],
                }
          }
          transition={{
            duration: 3.4,
            times: [0, 0.14, 0.28, 0.42, 0.56, 0.78, 1],
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            transformStyle: 'preserve-3d',
            transform: bankRotateY !== 0 ? `rotateY(${bankRotateY}deg)` : undefined,
          }}
        >
          <img
            src="./images/owl.png"
            alt=""
            onError={() => setImgFailed(true)}
            className="h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.72)]"
            draggable={false}
          />
        </motion.div>
      </div>
    );
  }

  // Fallback anatomical SVG Snowy Owl if owl.png cannot load
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-body`} cx="45%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e7dfd0" />
          <stop offset="100%" stopColor="#7c7366" />
        </radialGradient>
      </defs>
      <path d="M148,93 C110,75 50,62 12,68 C32,88 76,104 146,106 Z" fill={`url(#${uid}-body)`} />
      <path d="M172,93 C210,75 270,62 308,68 C288,88 244,104 174,106 Z" fill={`url(#${uid}-body)`} />
      <ellipse cx="160" cy="100" rx="16" ry="26" fill={`url(#${uid}-body)`} />
      <circle cx="160" cy="76" r="12" fill={`url(#${uid}-body)`} />
    </svg>
  );
};
