import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Play, X, Sparkles } from 'lucide-react';
import { magicalAudio } from '../utils/magicalAudio';

interface EndingVideoOverlayProps {
  visible: boolean;
  onClose: () => void;
}

const VIDEO_SRC = './video/ending-video.mp4';

/**
 * Full-screen cinematic ending video overlay played automatically once the
 * user finishes everything ("Mischief Managed" -> "Always." -> video).
 * - Pauses background music while playing and resumes it on end/close.
 * - Handles mobile autoplay blocks with a crisp "Tap to Play" fallback button.
 * - Pauses safely when tab hides / phone locks (`visibilitychange`).
 */
export const EndingVideoOverlay: React.FC<EndingVideoOverlayProps> = ({
  visible,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [needsTap, setNeedsTap] = useState(false);

  const stopAndResumeBgm = () => {
    const v = videoRef.current;
    if (v && !v.paused) {
      v.pause();
    }
    magicalAudio.resumeAfterVoiceWish();
  };

  const handleClose = () => {
    stopAndResumeBgm();
    onClose();
  };

  useEffect(() => {
    if (!visible) return;
    const video = videoRef.current;
    if (!video) return;

    setNeedsTap(false);
    video.currentTime = 0;
    magicalAudio.pauseForVoiceWish();

    const tryPlay = async () => {
      try {
        await video.play();
        setNeedsTap(false);
      } catch {
        // Mobile browser blocked autoplay after delay -> show clear Play button
        magicalAudio.resumeAfterVoiceWish();
        setNeedsTap(true);
      }
    };

    void tryPlay();

    const onVisibility = () => {
      if (document.hidden && !video.paused) {
        video.pause();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('keydown', onKeyDown);
      if (!video.paused) {
        video.pause();
      }
      magicalAudio.resumeAfterVoiceWish();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    magicalAudio.pauseForVoiceWish();
    try {
      await video.play();
      setNeedsTap(false);
    } catch {
      setNeedsTap(true);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ending-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Final surprise birthday video"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: 'easeInOut' }}
          className="min-h-screen-dyn fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#03050a]/96 px-4 py-12"
          style={{
            paddingTop: 'max(3.5rem, calc(env(safe-area-inset-top, 0px) + 1.5rem))',
            paddingBottom: 'max(2rem, calc(env(safe-area-inset-bottom, 0px) + 1.5rem))',
          }}
        >
          {/* Close / Skip button (top-right safe area, >=44px tap target) */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close ending video"
            style={{
              top: 'max(0.75rem, calc(env(safe-area-inset-top, 0px) + 0.5rem))',
              right: 'max(0.75rem, calc(env(safe-area-inset-right, 0px) + 0.5rem))',
            }}
            className="fixed z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/55 bg-[#0b0e14]/92 text-[#f2d572] shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] md:hover:border-[#f2d572]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <p className="font-display mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#f2d572] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            One Final Surprise For You
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </p>

          <div className="relative flex max-h-[76dvh] w-full max-w-3xl items-center justify-center overflow-hidden rounded-2xl border-2 border-[#d4af37]/75 bg-black shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              playsInline
              controls
              preload="auto"
              onPlay={() => {
                magicalAudio.pauseForVoiceWish();
                setNeedsTap(false);
              }}
              onEnded={() => {
                magicalAudio.resumeAfterVoiceWish();
                onClose();
              }}
              className="max-h-[75dvh] w-full object-contain"
            />

            {/* Autoplay-blocked friendly fallback overlay */}
            {needsTap && (
              <button
                type="button"
                onClick={handleManualPlay}
                aria-label="Play final surprise video"
                className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 bg-[#050812]/72 transition-opacity focus-visible:outline-2 focus-visible:outline-[#f2d572]"
              >
                <span className="animate-gold-glow flex h-18 w-18 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#740001]/92 text-[#f2d572]">
                  <Play className="ml-1 h-8 w-8 fill-[#f2d572]" aria-hidden="true" />
                </span>
                <span className="font-display text-xs font-bold tracking-[0.2em] text-[#fff3c4] uppercase">
                  Tap to Play Video
                </span>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
