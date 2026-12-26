import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useIsTouch } from '../../hooks/useIsTouch';

/**
 * Mirror of Erised card: misty glass clears on pointer proximity/hover (desktop) or tap (mobile).
 */
const MirrorOfErised: React.FC = () => {
  const [clear, setClear] = useState(false);
  const isTouch = useIsTouch();

  return (
    <button
      type="button"
      onMouseEnter={isTouch ? undefined : () => setClear(true)}
      onMouseLeave={isTouch ? undefined : () => setClear(false)}
      onClick={() => setClear((c) => !c)}
      aria-pressed={clear}
      className="relative mx-auto block min-h-[120px] w-full max-w-xs cursor-pointer overflow-hidden rounded-t-[84px] rounded-b-2xl border-4 border-[#d4af37]/85 bg-gradient-to-b from-[#1e2c42] via-[#121c2d] to-[#0b101b] p-5 text-center shadow-[0_14px_34px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-[#f2d572]"
    >
      <span className="font-display text-[10px] font-bold tracking-[0.2em] text-[#f2d572]/90 uppercase">
        Erised Stra Ehru Oyt Ube Cafru
      </span>

      <div className="relative mt-3 flex min-h-[76px] items-center justify-center rounded-xl border border-[#d4af37]/30 bg-[#0d1626]/70 px-3 py-3">
        <motion.p
          animate={{ opacity: clear ? 1 : 0.14 }}
          transition={{ duration: 0.45 }}
          className="font-serif-ornate text-base font-medium italic text-[#fff2c2]"
        >
          &ldquo;You at 19 — endlessly happy, zero stress, giant slice of cake.&rdquo;
        </motion.p>

        {!clear && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[11px] font-semibold tracking-[0.14em] text-[#dcebff] uppercase">
            {isTouch ? 'Tap the mirror' : 'Hover or tap the mirror'}
          </span>
        )}
      </div>
    </button>
  );
};

export default MirrorOfErised;
