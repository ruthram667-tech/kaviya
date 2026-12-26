import React, { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Gift, Delete, Sparkles, SkipForward, ChevronRight, LockOpen } from 'lucide-react';
import { magicalAudio } from '../../utils/magicalAudio';
import { SparkleConfettiBurst } from '../SparkleConfettiBurst';
import { useDeviceTier, scaleParticles } from '../../hooks/useDeviceTier';

const FireworksCanvas = lazy(() =>
  import('../FireworksCanvas').then((m) => ({ default: m.FireworksCanvas })),
);

/** Editable Gringotts Vault constants — update with Kaviya's real gift! */
const VAULT_CODE = '1227';
const VAULT_HINT = "Hint: Kaviya's birthday month & day in MMDD format.";
const GIFT_CONTENT: {
  title: string;
  message: string;
  imageSrc?: string;
  linkOrCode?: string;
} = {
  title: 'Your Secret Birthday Gift',
  message:
    'Replace this placeholder with your real birthday gift note for Kaviya! Happy 19th Birthday!',
  imageSrc: '',
  linkOrCode: 'REPLACE-WITH-GIFT-CODE',
};

interface GringottsVaultProps {
  onComplete: () => void;
}

const KEYPAD_DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * Gringotts-style vault door gift reveal with rotating gears, retracting bolts,
 * touch-friendly keypad, shake/hint feedback, rumble audio, coins, sparkles,
 * and fireworks before revealing the configurable gift card.
 */
export const GringottsVault: React.FC<GringottsVaultProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const tier = useDeviceTier();

  const [entry, setEntry] = useState('');
  const [wrongCount, setWrongCount] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [stage, setStage] = useState<'locked' | 'unlocking' | 'open'>('locked');

  const coinCount = scaleParticles(14, tier);

  const submitCode = (candidate: string) => {
    if (stage !== 'locked') return;
    if (candidate === VAULT_CODE) {
      setErrorMsg('');
      setStage('unlocking');
      magicalAudio.playVaultRumble();
      window.setTimeout(() => {
        setStage('open');
        magicalAudio.playAlohomora();
      }, shouldReduceMotion ? 220 : 1400);
    } else {
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      setShakeKey((k) => k + 1);
      setErrorMsg(nextWrong >= 2 ? `Wrong code. ${VAULT_HINT}` : 'Access denied. Try again!');
      setEntry('');
      magicalAudio.playSnapeNote();
    }
  };

  const pressDigit = (d: string) => {
    if (stage !== 'locked') return;
    if (entry.length >= VAULT_CODE.length) return;
    const next = entry + d;
    setEntry(next);
    if (errorMsg && wrongCount < 2) setErrorMsg('');
    magicalAudio.playTick();
    if (next.length === VAULT_CODE.length) {
      window.setTimeout(() => submitCode(next), 120);
    }
  };

  const pressDelete = () => {
    if (stage !== 'locked') return;
    setEntry((prev) => prev.slice(0, -1));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
        return;
      }
      if (stage === 'open' && e.key === 'Enter') {
        const t = e.target as HTMLElement | null;
        if (!t?.closest('button, a')) onComplete();
        return;
      }
      if (stage !== 'locked') return;
      if (/^[0-9]$/.test(e.key)) {
        pressDigit(e.key);
      } else if (e.key === 'Backspace') {
        pressDelete();
      } else if (e.key === 'Enter' && entry.length > 0) {
        submitCode(entry);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const isOpen = stage === 'open';
  const isUnlocking = stage === 'unlocking';
  const isLink = Boolean(GIFT_CONTENT.linkOrCode?.startsWith('http'));

  return (
    <section
      aria-label="Gringotts Vault Birthday Gift"
      className="min-h-screen-safe relative z-10 mx-auto flex max-w-2xl flex-col items-center justify-center px-4 pt-20 pb-24 text-center"
      style={{
        paddingTop: 'max(5rem, calc(env(safe-area-inset-top, 0px) + 4rem))',
        paddingBottom: 'max(5rem, calc(env(safe-area-inset-bottom, 0px) + 4rem))',
      }}
    >
      {/* Fireworks behind open vault */}
      {isOpen && (
        <Suspense fallback={null}>
          <FireworksCanvas active />
        </Suspense>
      )}

      {/* Visible Skip button */}
      <button
        type="button"
        onClick={onComplete}
        aria-label="Skip vault and go to Final Wish"
        className="safe-bottom-bar safe-right-edge fixed z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#0b0e14]/92 px-4 py-2 font-display text-[11px] font-bold tracking-[0.18em] text-[#f4e8c1] uppercase shadow-lg focus-visible:outline-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572]"
      >
        <span>Skip</span>
        <SkipForward className="h-3.5 w-3.5 text-[#f2d572]" aria-hidden="true" />
      </button>

      <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#131823]/92 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
        <Gift className="h-3.5 w-3.5 text-[#f2d572]" aria-hidden="true" />
        Gringotts Wizarding Bank • Vault 19
      </span>

      <h2 className="font-display fluid-section-title mt-3 font-bold text-[#fff3c4]">
        {isOpen ? 'Vault Unlocked!' : 'Unlock Your Birthday Vault'}
      </h2>

      {/* Round Layered Steel Vault Chamber */}
      <div
        className={`perspective-1200 relative mt-6 flex items-center justify-center ${
          isOpen ? 'min-h-[300px] w-full' : 'h-72 w-72 sm:h-80 sm:w-80'
        }`}
      >
        {/* Golden light pouring from inside once unlocking/open */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isUnlocking || isOpen ? 1 : 0, scale: isOpen ? 1.25 : 0.85 }}
          transition={{ duration: 0.9 }}
          className="pointer-events-none absolute -inset-6 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 243, 196, 0.72) 0%, rgba(242, 213, 114, 0.34) 44%, transparent 72%)',
          }}
        />

        {/* Bursting coins on open */}
        {isOpen && !shouldReduceMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
            {Array.from({ length: coinCount }, (_, i) => {
              const angle = (i / coinCount) * Math.PI * 2;
              const dist = 105 + (i % 3) * 28;
              return (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    scale: [0.6, 1.15, 0.5],
                    opacity: [1, 1, 0],
                  }}
                  transition={{ duration: 1.2, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#fff6d6] bg-gradient-to-br from-[#fff5cf] via-[#d4af37] to-[#8a6a1f]"
                />
              );
            })}
          </div>
        )}

        {isOpen && <SparkleConfettiBurst active count={26} spread={190} originY="50%" />}

        {/* Revealed Gift Interior */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="vault-gift-card"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="parchment-surface relative z-20 flex w-[92vw] max-w-sm flex-col items-center rounded-3xl border-2 border-[#d4af37] px-5 py-6 text-center shadow-2xl sm:px-7"
            >
              <LockOpen className="h-7 w-7 text-[#740001]" aria-hidden="true" />
              <h3 className="font-display mt-2 text-xl font-bold text-[#740001] sm:text-2xl">
                {GIFT_CONTENT.title}
              </h3>
              {GIFT_CONTENT.imageSrc && (
                <img
                  src={GIFT_CONTENT.imageSrc}
                  alt={GIFT_CONTENT.title}
                  className="mt-3 max-h-36 w-auto rounded-xl border border-[#d4af37]/60 object-contain"
                />
              )}
              <p className="font-body mt-3 text-base leading-relaxed text-[#2b1d12] sm:text-lg">
                {GIFT_CONTENT.message}
              </p>
              {GIFT_CONTENT.linkOrCode && (
                isLink ? (
                  <a
                    href={GIFT_CONTENT.linkOrCode}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#d4af37] bg-[#740001] px-5 py-2 font-display text-xs font-bold tracking-wider text-[#f4e8c1] uppercase"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#f2d572]" aria-hidden="true" />
                    <span>Open Gift Link</span>
                  </a>
                ) : (
                  <code className="mt-4 rounded-xl border border-[#740001]/35 bg-[#740001]/10 px-4 py-2 font-display text-sm font-bold tracking-[0.16em] text-[#740001] select-all">
                    {GIFT_CONTENT.linkOrCode}
                  </code>
                )
              )}
              <button
                type="button"
                onClick={onComplete}
                className="animate-gold-glow mt-5 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#740001] via-[#8f0c0e] to-[#740001] px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#f4e8c1] uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572]"
              >
                <span>Continue to Final Wish</span>
                <ChevronRight className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Heavy Swinging Steel Vault Door */}
        {!isOpen && (
          <motion.div
            key={`vault-door-${shakeKey}`}
            initial={{ rotateY: 0 }}
            animate={
              isUnlocking
                ? { rotateY: shouldReduceMotion ? 0 : -104, opacity: 0.15 }
                : shakeKey > 0 && !shouldReduceMotion
                  ? { x: [0, -10, 10, -8, 8, 0] }
                  : { rotateY: 0, x: 0 }
            }
            transition={
              isUnlocking
                ? { duration: 1.35, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.38 }
            }
            style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            className="relative z-10 flex h-full w-full items-center justify-center rounded-full border-[6px] border-[#d4af37]/80 bg-gradient-to-br from-[#374151] via-[#1f2937] to-[#0b0f19] shadow-[0_22px_55px_rgba(0,0,0,0.85)]"
          >
            {/* 4 Sliding Steel Locking Bolts */}
            {[0, 90, 180, 270].map((deg) => (
              <motion.span
                key={deg}
                animate={{
                  scaleX: isUnlocking ? 0.35 : 1,
                }}
                transition={{ duration: 0.55 }}
                style={{
                  transform: `rotate(${deg}deg) translateX(120px)`,
                  transformOrigin: 'center',
                }}
                className="absolute h-4 w-10 rounded-xs border border-[#d4af37]/50 bg-[#9ca3af]"
              />
            ))}

            {/* 3 Rotating Interlocking Gears */}
            <motion.svg
              viewBox="0 0 220 220"
              aria-hidden="true"
              animate={
                isUnlocking && !shouldReduceMotion
                  ? { rotate: 220 }
                  : { rotate: 0 }
              }
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] opacity-90"
            >
              <circle cx="110" cy="110" r="88" fill="none" stroke="#d4af37" strokeWidth="2.5" strokeDasharray="8 6" />
              <circle cx="110" cy="110" r="64" fill="none" stroke="#9ca3af" strokeWidth="4" strokeDasharray="14 8" />
              <circle cx="110" cy="110" r="38" fill="#111827" stroke="#f2d572" strokeWidth="2.5" />
            </motion.svg>

            {/* Center Turning Spoke Wheel */}
            <motion.svg
              viewBox="0 0 120 120"
              width="92"
              height="92"
              aria-hidden="true"
              animate={isUnlocking && !shouldReduceMotion ? { rotate: -320 } : { rotate: 0 }}
              transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <circle cx="60" cy="60" r="44" fill="none" stroke="#f2d572" strokeWidth="5" />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <line
                  key={a}
                  x1="60"
                  y1="60"
                  x2="60"
                  y2="16"
                  stroke="#d4af37"
                  strokeWidth="4"
                  strokeLinecap="round"
                  transform={`rotate(${a} 60 60)`}
                />
              ))}
              <circle cx="60" cy="60" r="12" fill="#d4af37" />
            </motion.svg>
          </motion.div>
        )}
      </div>

      {/* Touch-Friendly Numeric Keypad */}
      {!isOpen && (
        <div className="mt-6 flex w-full max-w-xs flex-col items-center">
          {/* Code slot indicators */}
          <div
            aria-label={`Entered ${entry.length} of ${VAULT_CODE.length} digits`}
            className="mb-3 flex items-center justify-center gap-3"
          >
            {Array.from({ length: VAULT_CODE.length }, (_, idx) => (
              <span
                key={idx}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 font-display text-lg font-bold ${
                  entry[idx]
                    ? 'border-[#f2d572] bg-[#740001]/70 text-[#fff3c4]'
                    : 'border-[#d4af37]/40 bg-[#0b0e14]/90 text-[#f4e8c1]/35'
                }`}
              >
                {entry[idx] ? '•' : ''}
              </span>
            ))}
          </div>

          {errorMsg && (
            <p className="font-body mb-3 rounded-lg border border-[#9e1b1d]/55 bg-[#740001]/30 px-3 py-1.5 text-sm text-[#f4a8a8]">
              {errorMsg}
            </p>
          )}

          <div className="grid w-full grid-cols-3 gap-2">
            {KEYPAD_DIGITS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pressDigit(d)}
                className="min-h-[48px] cursor-pointer rounded-xl border border-[#d4af37]/45 bg-[#131823]/92 font-display text-lg font-bold text-[#f4e8c1] shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#f2d572] active:scale-95 md:hover:border-[#f2d572]"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={pressDelete}
              aria-label="Delete last digit"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border border-[#d4af37]/35 bg-[#131823]/80 text-[#f2d572] focus-visible:outline-2 focus-visible:outline-[#f2d572] active:scale-95"
            >
              <Delete className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => pressDigit('0')}
              className="min-h-[48px] cursor-pointer rounded-xl border border-[#d4af37]/45 bg-[#131823]/92 font-display text-lg font-bold text-[#f4e8c1] shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#f2d572] active:scale-95 md:hover:border-[#f2d572]"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => submitCode(entry)}
              className="min-h-[48px] cursor-pointer rounded-xl border border-[#d4af37] bg-[#740001] font-display text-xs font-bold tracking-wider text-[#f4e8c1] uppercase focus-visible:outline-2 focus-visible:outline-[#f2d572] active:scale-95 md:hover:bg-[#8f0c0e]"
            >
              Open
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
