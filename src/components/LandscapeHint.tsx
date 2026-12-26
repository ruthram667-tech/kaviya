import React, { useState } from 'react';
import { RotateCw, X } from 'lucide-react';

/**
 * Gentle, dismissible hint shown only on short phone landscape viewports
 * (`orientation: landscape` and `max-height: 520px`). Never blocks interaction.
 */
export const LandscapeHint: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="landscape-hint fixed left-1/2 z-[80] hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[#d4af37]/55 bg-[#0b0e14]/94 px-3.5 py-1.5 text-xs font-medium text-[#f4e8c1] shadow-lg"
      style={{ top: 'max(0.5rem, env(safe-area-inset-top))' }}
    >
      <RotateCw className="h-3.5 w-3.5 shrink-0 text-[#f2d572]" aria-hidden="true" />
      <span className="whitespace-nowrap">Rotate to portrait for the best view</span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss rotate hint"
        className="ml-1 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f2d572] hover:bg-[#d4af37]/15 focus-visible:outline-2 focus-visible:outline-[#f2d572]"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
