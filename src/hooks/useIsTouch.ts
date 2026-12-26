import { useEffect, useState } from 'react';

function checkIsTouch(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(pointer: coarse)').matches ||
    window.matchMedia?.('(hover: none)').matches ||
    'ontouchstart' in window
  );
}

/**
 * Detects touch-primary devices so hover interactions gracefully adapt
 * to tap, press-and-release, or long-press equivalents.
 */
export function useIsTouch(): boolean {
  const [isTouch, setIsTouch] = useState<boolean>(() => checkIsTouch());

  useEffect(() => {
    const mq = window.matchMedia?.('(pointer: coarse)');
    const update = () => setIsTouch(checkIsTouch());
    mq?.addEventListener?.('change', update);
    return () => {
      mq?.removeEventListener?.('change', update);
    };
  }, []);

  return isTouch;
}
