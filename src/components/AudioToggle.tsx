import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface AudioToggleProps {
  isAudioOn: boolean;
  onToggle: () => void;
}

export const AudioToggle: React.FC<AudioToggleProps> = ({ isAudioOn, onToggle }) => {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label={isAudioOn ? 'Mute magical ambient audio' : 'Play magical ambient audio'}
      className={`fixed top-4 right-4 z-[60] flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium tracking-wider uppercase backdrop-blur-md transition-colors duration-300 sm:top-5 sm:right-6 ${
        isAudioOn
          ? 'border-[#d4af37]/80 bg-[#131823]/85 text-[#f4e8c1] shadow-[0_0_20px_rgba(212,175,55,0.28)]'
          : 'border-[#d4af37]/35 bg-[#0b0e14]/75 text-[#d4af37]/85 hover:border-[#d4af37]/70 hover:text-[#f4e8c1]'
      }`}
    >
      {isAudioOn ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-[#d4af37]" />
          <span className="hidden sm:inline">Magic Audio: On</span>
          <span className="sm:hidden">Sound On</span>
          <Sparkles className="h-3 w-3 animate-pulse text-[#f2d572]" />
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Magic Audio: Muted</span>
          <span className="sm:hidden">Sound Off</span>
        </>
      )}
    </motion.button>
  );
};
