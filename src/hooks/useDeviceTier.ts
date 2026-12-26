import { useEffect, useState } from 'react';

export type DeviceTier = 'low' | 'mid' | 'high';

interface DeviceNavigator extends Navigator {
  deviceMemory?: number;
}

function detectTier(): DeviceTier {
  if (typeof window === 'undefined') return 'mid';

  const nav = navigator as DeviceNavigator;
  const width = window.innerWidth;
  const isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;

  // Low-end phones or very narrow/low-memory hardware
  if ((memory <= 2 && isCoarse) || cores <= 2 || (width <= 360 && cores <= 4)) {
    return 'low';
  }

  // Mid-range mobile devices, tablets, or modest CPUs
  if (isCoarse || width < 1024 || memory <= 4 || cores <= 4) {
    return 'mid';
  }

  return 'high';
}

/**
 * Classifies current hardware/viewport into `low | mid | high`
 * so canvas particle counts, DPR caps, and animation weight scale
 * smoothly while keeping every visual effect alive on mobile.
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>(() => detectTier());

  useEffect(() => {
    const update = () => setTier(detectTier());
    const mq = window.matchMedia?.('(pointer: coarse)');
    mq?.addEventListener?.('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      mq?.removeEventListener?.('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return tier;
}

/** Non-hook helper for imperative canvas setup functions */
export function getDeviceTier(): DeviceTier {
  return detectTier();
}

/** Scales a baseline desktop particle count cleanly by device tier (never 0!) */
export function scaleParticles(desktopCount: number, tier: DeviceTier): number {
  if (tier === 'low') return Math.max(4, Math.round(desktopCount * 0.35));
  if (tier === 'mid') return Math.max(6, Math.round(desktopCount * 0.52));
  return desktopCount;
}

/** Caps canvas DPR at 1.5 on phones/tablets/low/mid tiers to preserve 60fps */
export function getTierDpr(tier: DeviceTier): number {
  const raw = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  if (tier === 'low') return Math.min(raw, 1);
  if (tier === 'mid') return Math.min(raw, 1.35);
  const isMobileViewport = typeof window !== 'undefined' && window.innerWidth < 1024;
  return Math.min(raw, isMobileViewport ? 1.5 : 2);
}
