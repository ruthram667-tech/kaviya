import React, { useRef } from 'react';

interface RevelioRevealCardProps {
  hiddenText?: string;
}

/**
 * Revelio parchment card: secret golden message appears only where the cursor or finger sweeps.
 */
const RevelioRevealCard: React.FC<RevelioRevealCardProps> = ({
  hiddenText = 'Secret note: Your laugh genuinely makes every single day brighter — happy 19th, Kaviya!',
}) => {
  const revealRef = useRef<HTMLDivElement | null>(null);

  const updateMask = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = revealRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const mask = `radial-gradient(circle 85px at ${x}px ${y}px, #000 0%, transparent 100%)`;
    el.style.maskImage = mask;
    el.style.webkitMaskImage = mask;
  };

  return (
    <div
      onPointerMove={updateMask}
      onPointerDown={updateMask}
      style={{ touchAction: 'none' }}
      className="parchment-surface relative mx-auto my-2 min-h-[104px] w-full max-w-sm cursor-crosshair overflow-hidden rounded-2xl border-2 border-[#d4af37]/75 px-5 py-6 text-center select-none"
    >
      <p className="font-display text-[10px] font-bold tracking-[0.2em] text-[#740001] uppercase">
        Revelio • Sweep Finger / Cursor Here
      </p>
      <p className="font-body mt-2 text-sm italic text-[#573d27]/70">
        (Hidden ink revealed beneath your wand light)
      </p>

      <div
        ref={revealRef}
        style={{
          maskImage: 'radial-gradient(circle 68px at 50% 60%, #000 0%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(circle 68px at 50% 60%, #000 0%, transparent 100%)',
        }}
        className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#131823]/94 px-5"
      >
        <p className="font-serif-ornate text-lg font-semibold italic text-[#f2d572]">
          {hiddenText}
        </p>
      </div>
    </div>
  );
};

export default RevelioRevealCard;
