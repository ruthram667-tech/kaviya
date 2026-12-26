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
      className={`fixed right-3 bottom-3 z-[60] inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.16em] uppercase shadow-lg transition-colors sm:right-5 sm:bottom-5 sm:px-3.5 sm:text-[11px] ${
        noxMaskOn
          ? 'border-[#dff4ff] bg-[#162a42]/95 text-[#eef9ff] shadow-[0_0_22px_rgba(160,225,255,0.5)]'
          : 'border-[#d4af37]/45 bg-[#0b0e14]/88 text-[#f2d572] hover:border-[#f2d572]'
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
