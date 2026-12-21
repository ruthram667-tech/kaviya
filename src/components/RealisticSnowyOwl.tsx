import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RealisticSnowyOwlProps {
  className?: string;
  /** Optional subtle 3D banking angle (deg) */
  bankRotateY?: number;
}

/**
 * Multi-layered photorealistic Snowy Owl using articulated wing cutouts:
 * - owl-left-wing.png pivots around the left shoulder joint
 * - owl-right-wing.png pivots around the right shoulder joint
 * - owl-body.png stays centered with natural aerodynamic lift response
 */
export const RealisticSnowyOwl: React.FC<RealisticSnowyOwlProps> = ({
  className = 'w-56 h-auto',
  bankRotateY = 0,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Natural bird cadence: 3 crisp wingbeats followed by a wide soaring glide
  const cycleDuration = 2.9;
  const times = [0, 0.14, 0.28, 0.42, 0.56, 0.72, 0.86, 1];

  if (imgFailed) {
    return (
      <img
        src="./images/owl.png"
        alt=""
        className={`h-auto w-full object-contain ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <div
      className={`relative aspect-[16/9] select-none ${className}`}
      style={{ perspective: '800px' }}
      aria-hidden="true"
    >
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: 'preserve-3d',
          transform: bankRotateY !== 0 ? `rotateY(${bankRotateY}deg)` : undefined,
        }}
      >
        {/* LEFT WING: Pivots at shoulder joint (45% x, 60% y) */}
        <motion.img
          src="./images/owl-left-wing.png"
          alt=""
          onError={() => setImgFailed(true)}
          draggable={false}
          style={{ transformOrigin: '45% 60%' }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotateZ: [4, -30, 22, -28, 20, -24, 6, 4],
                  scaleY: [1, 0.82, 1.06, 0.84, 1.05, 0.88, 1, 1],
                  rotateX: [0, 18, -14, 16, -12, 12, 0, 0],
                }
          }
          transition={{
            duration: cycleDuration,
            times,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.68)]"
        />

        {/* RIGHT WING: Pivots at shoulder joint (56% x, 52% y) */}
        <motion.img
          src="./images/owl-right-wing.png"
          alt=""
          onError={() => setImgFailed(true)}
          draggable={false}
          style={{ transformOrigin: '56% 52%' }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotateZ: [-4, 30, -22, 28, -20, 24, -6, -4],
                  scaleY: [1, 0.82, 1.06, 0.84, 1.05, 0.88, 1, 1],
                  rotateX: [0, 18, -14, 16, -12, 12, 0, 0],
                }
          }
          transition={{
            duration: cycleDuration,
            times,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.68)]"
        />

        {/* CENTER BODY, HEAD & TAIL FAN: Subtle aerodynamic lift */}
        <motion.img
          src="./images/owl-body.png"
          alt=""
          onError={() => setImgFailed(true)}
          draggable={false}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -7, 4, -6, 3, -5, 0, 0],
                  rotateZ: [0, -1.5, 1.2, -1.2, 1, -0.8, 0, 0],
                }
          }
          transition={{
            duration: cycleDuration,
            times,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
        />
      </div>
    </div>
  );
};
