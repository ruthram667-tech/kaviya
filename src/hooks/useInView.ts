import { useEffect, useState, type RefObject } from 'react';

interface UseInViewOptions {
  rootMargin?: string;
  threshold?: number | number[];
  defaultValue?: boolean;
}

/**
 * Lightweight IntersectionObserver hook used to pause off-screen canvases
 * and infinite CSS/DOM animations, resuming smoothly when visible again.
 */
export function useInView(
  ref: RefObject<Element | null>,
  { rootMargin = '120px', threshold = 0, defaultValue = true }: UseInViewOptions = {},
): boolean {
  const [inView, setInView] = useState<boolean>(defaultValue);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return inView;
}
