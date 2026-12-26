import React from 'react';
import { SunMedium, MoonStar } from 'lucide-react';
import { magicalAudio } from '../utils/magicalAudio';

interface LumosNoxToggleProps {
  /** When true, Nox flashlight darkness mode is ON (cursor wand light reveals page & hidden notes) */
  noxMaskOn: boolean;
  onToggle: () => void;
}

/**
 * Bottom-right wand button toggling Nox (cursor flashlight darkness revealing hidden messages) / Lumos (bright).
 * Never affects background music.
 */
export const LumosNoxAndPatronus: React.FC<LumosNoxToggleProps> = ({
  noxMaskOn,
  onToggle,
}) => {
  return (
    <button
      type="button"
      onClick={() => {
        onToggle();
        magicalAudio.playCardFlip();
      }}
      aria-label={noxMaskOn ? 'Cast Lumos to brighten the page' : 'Cast Nox for wand flashlight mode'}
      title="Lumos / Nox flashlight mode (long-press anywhere for Patronus!)"
      className={`safe-bottom-bar safe-right-edge fixed z-[60] inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 font-display text-[11px] font-bold tracking-[0.14em] uppercase shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] sm:px-4 ${
        noxMaskOn
          ? 'border-[#dff4ff] bg-[#162a42]/95 text-[#eef9ff] shadow-[0_0_22px_rgba(160,225,255,0.45)]'
          : 'border-[#d4af37]/50 bg-[#0b0e14]/92 text-[#f2d572] md:hover:border-[#f2d572]'
      }`}
    >
      {noxMaskOn ? (
        <>
          <SunMedium className="h-3.5 w-3.5 text-[#f2d572]" />
          <span>Lumos</span>
        </>
      ) : (
        <>
          <MoonStar className="h-3.5 w-3.5 text-[#c8ecff]" />
          <span>Nox</span>
        </>
      )}
    </button>
  );
};
