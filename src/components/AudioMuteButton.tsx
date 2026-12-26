import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { magicalAudio } from '../utils/magicalAudio';

/**
 * Compact, always-reachable 44x44px mute/unmute toggle positioned cleanly
 * next to the Nox/Lumos wand button in the bottom-right safe area.
 */
export const AudioMuteButton: React.FC = () => {
  const [muted, setMuted] = useState<boolean>(() => magicalAudio.getUserMuted());

  useEffect(() => {
    return magicalAudio.subscribeMute(setMuted);
  }, []);

  return (
    <button
      type="button"
      onClick={() => magicalAudio.toggle()}
      aria-pressed={muted}
      aria-label={muted ? 'Unmute background music and sounds' : 'Mute background music and sounds'}
      title={muted ? 'Unmute audio' : 'Mute audio'}
      className="safe-bottom-bar fixed z-[60] inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#0b0e14]/92 text-[#f2d572] shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572]"
      style={{
        right: 'calc(env(safe-area-inset-right, 0px) + 7.5rem)',
      }}
    >
      {muted ? (
        <VolumeX className="h-4 w-4 text-[#f4a8a8]" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
      )}
    </button>
  );
};
