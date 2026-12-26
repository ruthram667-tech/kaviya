import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../utils/rafHub';
import { useInView } from '../hooks/useInView';

interface WalkingCharacterSpriteProps {
  /** [strideA, passing, strideB, standingFinalPose] */
  frames: [string, string, string, string];
  isWalking: boolean;
  alt: string;
  className?: string;
}

const WALK_ORDER = [0, 1, 2, 1];
const FRAME_MS = 175;

/**
 * Displays a 4-frame transparent character sprite sheet with zero React re-renders:
 * - Cycles stride frames via requestAnimationFrame while `isWalking` is true.
 * - Snaps cleanly to frame 3 (standing facing viewer) once `isWalking` becomes false.
 * - Automatically pauses frame cycling when tab is hidden.
 */
export const WalkingCharacterSprite: React.FC<WalkingCharacterSpriteProps> = ({
  frames,
  isWalking,
  alt,
  className = 'w-48 h-48',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(rootRef);
  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const bobRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const showFrame = (idx: number, bobY = 0) => {
      imgRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = i === idx ? '1' : '0';
      });
      if (bobRef.current) {
        bobRef.current.style.transform = `translate3d(0, ${bobY}px, 0)`;
      }
    };

    if (!isWalking || shouldReduceMotion) {
      showFrame(3, 0);
      return;
    }

    if (!inView) return;

    let step = 0;
    let elapsed = 0;

    showFrame(WALK_ORDER[0], -2);

    const unsubscribe = rafHub.subscribe((_now, dtSec) => {
      elapsed += dtSec * 1000;
      if (elapsed >= FRAME_MS) {
        elapsed -= FRAME_MS;
        step = (step + 1) % WALK_ORDER.length;
        const frameIdx = WALK_ORDER[step];
        // Slight lift on passing stride for lifelike walk cycle
        const bobY = frameIdx === 1 ? -4 : 0;
        showFrame(frameIdx, bobY);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [isWalking, shouldReduceMotion, inView]);

  return (
    <div
      ref={rootRef}
      className={`relative aspect-square select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        ref={bobRef}
        className="relative h-full w-full transition-transform duration-150 ease-out"
      >
        {frames.map((src, idx) => (
          <picture key={src} className="contents">
            <source srcSet={src.replace(/\.png$/i, '.webp')} type="image/webp" />
            <img
              ref={(el) => {
                imgRefs.current[idx] = el;
              }}
              src={src}
              width="256"
              height="256"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              draggable={false}
              style={{
                opacity: idx === 3 ? 1 : 0,
                willChange: isWalking ? 'opacity' : 'auto',
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom"
            />
          </picture>
        ))}
      </div>
    </div>
  );
};
