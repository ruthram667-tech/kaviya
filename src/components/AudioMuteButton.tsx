import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { magicalAudio } from '../utils/magicalAudio';

interface AudioMuteButtonProps {
  /** 'default' sits bottom-right next to Nox/Lumos; 'intro' sits bottom-left clear of the Skip button */
  placement?: 'default' | 'intro';
}

/**
 * Compact, always-reachable 44x44px mute/unmute toggle positioned cleanly
 * within the safe area on both desktop and mobile viewports.
 */
export const AudioMuteButton: React.FC<AudioMuteButtonProps> = ({
  placement = 'default',
}) => {
  const [muted, setMuted] = useState<boolean>(() => magicalAudio.getUserMuted());

  useEffect(() => {
    return magicalAudio.subscribeMute(setMuted);
  }, []);

  const positionStyle =
    placement === 'intro'
      ? { left: 'calc(env(safe-area-inset-left, 0px) + 0.875rem)' }
      : { right: 'calc(env(safe-area-inset-right, 0px) + 7.5rem)' };

  return (
    <button
      type="button"
      onClick={() => magicalAudio.toggle()}
      aria-pressed={muted}
      aria-label={muted ? 'Unmute background music and sounds' : 'Mute background music and sounds'}
      title={muted ? 'Unmute audio' : 'Mute audio'}
      className="safe-bottom-bar fixed z-[92] inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#0b0e14]/92 text-[#f2d572] shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572]"
      style={positionStyle}
    >
      {muted ? (
        <VolumeX className="h-4 w-4 text-[#f4a8a8]" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
      )}
    </button>
  );
};
