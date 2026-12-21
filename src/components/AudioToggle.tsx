import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { MagneticButton } from './ScrollEffects';

interface AudioToggleProps {
  isAudioOn: boolean;
  isMuted?: boolean;
  onToggle: () => void;
}

export const AudioToggle: React.FC<AudioToggleProps> = ({
  isAudioOn,
  isMuted = false,
  onToggle,
}) => {
  return (
    <MagneticButton
      id="audio-toggle-btn"
      onClick={onToggle}
      ariaLabel={isAudioOn ? 'Mute background music' : 'Play background music'}
      className={`fixed top-4 right-4 z-[60] flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium tracking-wider uppercase transition-colors duration-300 sm:top-5 sm:right-6 sm:backdrop-blur-md ${
        isAudioOn
          ? 'border-[#d4af37]/80 bg-[#131823]/95 text-[#f4e8c1] shadow-[0_0_20px_rgba(212,175,55,0.28)] sm:bg-[#131823]/85'
          : 'border-[#d4af37]/45 bg-[#0b0e14]/95 text-[#d4af37] hover:border-[#d4af37]/80 hover:text-[#f4e8c1] sm:bg-[#0b0e14]/80'
      }`}
    >
      {isAudioOn ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-[#d4af37]" />
          <span className="hidden sm:inline">Music: On</span>
          <span className="sm:hidden">Music On</span>
          <Sparkles className="h-3 w-3 animate-pulse text-[#f2d572]" />
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">
            {isMuted ? 'Music: Muted' : 'Tap for Music'}
          </span>
          <span className="sm:hidden">{isMuted ? 'Muted' : 'Play Music'}</span>
        </>
      )}
    </MagneticButton>
  );
};
