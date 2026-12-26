import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, RotateCcw } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';

const TARGET = 3;

/**
 * Quick interactive Golden Snitch Hunt mini-game (catch 3 snitches to reveal a secret message!).
 */
const SnitchHuntMiniGame: React.FC = () => {
  const [caught, setCaught] = useState(0);
  const [pos, setPos] = useState({ x: 38, y: 36 });

  const handleCatch = () => {
    magicalAudio.playAlohomora();
    const next = caught + 1;
    setCaught(next);
    setPos({
      x: 15 + Math.floor(Math.random() * 68),
      y: 22 + Math.floor(Math.random() * 52),
    });
  };

  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-[#d4af37]/55 bg-[#0e1320]/92 p-4 text-center">
      <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.16em] text-[#f2d572] uppercase">
        <span>Snitch Hunt Mini-Game</span>
        <span>
          {Math.min(caught, TARGET)} / {TARGET}
        </span>
      </div>

      {caught < TARGET ? (
        <div className="relative mt-3 h-28 overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#070a12]">
          <motion.button
            type="button"
            onClick={handleCatch}
            animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
            aria-label="Tap the Golden Snitch"
            className="absolute flex min-h-[48px] min-w-[48px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center p-2 text-lg leading-none focus-visible:outline-2 focus-visible:outline-[#f2d572]"
          >
            <span className="inline-block h-5 w-5 rounded-full border border-[#fff4c2] bg-gradient-to-br from-[#fff5cf] via-[#f2d572] to-[#b58617] shadow-[0_0_12px_rgba(242,213,114,0.85)]" />
          </motion.button>
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-[#d4af37]/45 bg-[#740001]/35 p-3">
          <Trophy className="mx-auto h-6 w-6 text-[#f2d572]" />
          <p className="font-serif-ornate mt-1.5 text-base italic text-[#fff2c2]">
            &ldquo;Secret unlocked: Kaviya officially wins Seeker of the Year + unlimited cake!&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setCaught(0)}
            className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 text-[11px] font-bold tracking-wider text-[#f2d572] uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572]"
          >
            <RotateCcw className="h-3 w-3" /> Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default SnitchHuntMiniGame;
