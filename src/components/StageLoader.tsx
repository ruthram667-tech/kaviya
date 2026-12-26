import React from 'react';
import { Sparkles } from 'lucide-react';

interface StageLoaderProps {
  label?: string;
}

/**
 * Themed lightweight Suspense fallback shown during lazy stage fetches
 * so users never see a blank dark screen on mobile networks.
 */
export const StageLoader: React.FC<StageLoaderProps> = ({
  label = 'Conjuring next page...',
}) => (
  <div
    role="status"
    aria-live="polite"
    className="flex min-h-[60svh] w-full flex-col items-center justify-center px-4 text-center"
  >
    <div className="relative flex h-12 w-12 items-center justify-center">
      <span className="absolute inset-0 animate-spin rounded-full border-2 border-[#d4af37]/25 border-t-[#f2d572]" />
      <Sparkles className="h-5 w-5 text-[#f2d572]" aria-hidden="true" />
    </div>
    <p className="font-display mt-4 text-xs font-semibold tracking-[0.22em] text-[#f2d572] uppercase">
      {label}
    </p>
  </div>
);
