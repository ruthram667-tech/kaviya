import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { rafHub } from '../utils/rafHub';

interface WalkingCharacterSpriteProps {
  /** [strideA, passing, strideB, standingFinalPose] */
  frames: [string, string, string, string];
  isWalking: boolean;
  alt: string;
  enterFrom?: 'left' | 'right';
  className?: string;
}

const WALK_ORDER = [0, 1, 2, 1];
const FRAME_MS = 165;

/**
 * Displays a 4-frame transparent character sprite sheet with zero React re-renders:
 * - Starts on stride frame 0 (never flashes standing pose first) while `isWalking` is true.
 * - Cycles stride frames with subtle bounce & directional lean via the shared RAF hub.
 * - Snaps cleanly to frame 3 (standing facing viewer) once `isWalking` becomes false.
 * - Automatically pauses frame cycling when the tab is hidden (via rafHub).
 */
export const WalkingCharacterSprite: React.FC<WalkingCharacterSpriteProps> = ({
  frames,
  isWalking,
  alt,
  enterFrom = 'left',
  className = 'w-48 h-48',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const bobRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const showFrame = (idx: number, bobY = 0, leanDeg = 0) => {
      imgRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = i === idx ? '1' : '0';
      });
      if (bobRef.current) {
        bobRef.current.style.transform = `translate3d(0, ${bobY}px, 0) rotate(${leanDeg}deg)`;
      }
    };

    if (!isWalking || shouldReduceMotion) {
      showFrame(3, 0, 0);
      return;
    }

    const dirSign = enterFrom === 'left' ? 1 : -1;
    let step = 0;
    let elapsed = 0;

    showFrame(WALK_ORDER[0], -2, dirSign * 2.2);

    const unsubscribe = rafHub.subscribe((_now, dtSec) => {
      elapsed += dtSec * 1000;
      if (elapsed >= FRAME_MS) {
        elapsed -= FRAME_MS;
        step = (step + 1) % WALK_ORDER.length;
        const frameIdx = WALK_ORDER[step];
        // Subtle lift & rhythmic lean make every guest's walk cycle unmistakable
        const bobY = frameIdx === 1 ? -6 : 0;
        const leanDeg = dirSign * (frameIdx === 1 ? 1.2 : 2.6);
        showFrame(frameIdx, bobY, leanDeg);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [isWalking, shouldReduceMotion, enterFrom, frames]);

  const initialFrame = isWalking && !shouldReduceMotion ? 0 : 3;

  return (
    <div
      className={`relative aspect-square select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        ref={bobRef}
        style={{ transformOrigin: 'bottom center' }}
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
              decoding="sync"
              draggable={false}
              style={{
                opacity: idx === initialFrame ? 1 : 0,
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
