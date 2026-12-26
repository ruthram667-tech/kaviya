import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Wind, X } from 'lucide-react';
import { rafHub } from '../../utils/rafHub';

/** Editable blow-detection constants */
const CALIBRATION_MS = 1000;
const SUSTAIN_MS = 400;
const LOW_FREQ_BIN_RATIO = 0.25;
const THRESHOLD_MULTIPLIER = 2.15;
const MIN_THRESHOLD = 36;

interface BlowCandlesControllerProps {
  /** Called once sustained breath is detected (or fallback "Tap to blow" pressed) */
  onBlowComplete: () => void;
  /** Live normalized blow strength (0..1) so candles flicker & lean harder */
  onIntensityChange?: (intensity: number) => void;
  /** Label shown on the tap fallback button */
  fallbackLabel?: string;
}

type MicState = 'idle' | 'calibrating' | 'listening' | 'denied' | 'unsupported';

/**
 * Microphone blow controller using Web Audio AnalyserNode on shared rafHub.
 * - Calibrates against ambient room noise during the first second.
 * - Measures sustained low-frequency energy for ~400ms to detect a real blow.
 * - Immediately releases microphone tracks on completion, cancel, or unmount.
 * - Always provides a clear "Tap to blow" fallback.
 */
export const BlowCandlesController: React.FC<BlowCandlesControllerProps> = ({
  onBlowComplete,
  onIntensityChange,
  fallbackLabel = 'Tap to blow',
}) => {
  const [micState, setMicState] = useState<MicState>('idle');
  const [meterPct, setMeterPct] = useState(0);

  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const unsubRafRef = useRef<(() => void) | null>(null);
  const completedRef = useRef(false);
  const onBlowRef = useRef(onBlowComplete);
  const onIntensityRef = useRef(onIntensityChange);

  useEffect(() => {
    onBlowRef.current = onBlowComplete;
    onIntensityRef.current = onIntensityChange;
  }, [onBlowComplete, onIntensityChange]);

  const stopMic = () => {
    if (unsubRafRef.current) {
      unsubRafRef.current();
      unsubRafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (ctxRef.current) {
      void ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setMeterPct(0);
    onIntensityRef.current?.(0);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const handleStartMic = async () => {
    if (micState === 'calibrating' || micState === 'listening') {
      stopMic();
      setMicState('idle');
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicState('unsupported');
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      setMicState('unsupported');
      return;
    }

    completedRef.current = false;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.6;
      source.connect(analyser);

      streamRef.current = stream;
      ctxRef.current = ctx;
      setMicState('calibrating');

      const data = new Uint8Array(analyser.frequencyBinCount);
      const lowBins = Math.max(4, Math.floor(data.length * LOW_FREQ_BIN_RATIO));

      let startMs = performance.now();
      let baselineSum = 0;
      let baselineCount = 0;
      let threshold = MIN_THRESHOLD;
      let calibrating = true;
      let sustainedMs = 0;

      const unsubscribe = rafHub.subscribe((now, dtSec) => {
        if (completedRef.current) return;
        analyser.getByteFrequencyData(data);

        let sum = 0;
        for (let i = 0; i < lowBins; i++) sum += data[i];
        const lowEnergy = sum / lowBins;

        if (calibrating) {
          baselineSum += lowEnergy;
          baselineCount += 1;
          if (now - startMs >= CALIBRATION_MS) {
            const ambient = baselineCount > 0 ? baselineSum / baselineCount : 12;
            threshold = Math.max(MIN_THRESHOLD, ambient * THRESHOLD_MULTIPLIER);
            calibrating = false;
            setMicState('listening');
          }
          return;
        }

        const norm = Math.max(0, Math.min(1, lowEnergy / Math.max(threshold * 1.45, 1)));
        onIntensityRef.current?.(norm);
        setMeterPct(Math.round(Math.min(100, (lowEnergy / threshold) * 100)));

        if (lowEnergy >= threshold) {
          sustainedMs += dtSec * 1000;
          if (sustainedMs >= SUSTAIN_MS) {
            completedRef.current = true;
            stopMic();
            setMicState('idle');
            onBlowRef.current();
          }
        } else {
          sustainedMs = Math.max(0, sustainedMs - dtSec * 600);
        }
      });

      unsubRafRef.current = unsubscribe;
    } catch {
      stopMic();
      setMicState('denied');
    }
  };

  const isActive = micState === 'calibrating' || micState === 'listening';

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-2.5">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={handleStartMic}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-2 px-5 py-2.5 font-display text-xs font-bold tracking-[0.15em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572] ${
            isActive
              ? 'border-[#84d9a2] bg-[#1a472a]/80 text-[#e4ffee]'
              : 'border-[#d4af37]/75 bg-[#131823]/92 text-[#f2d572] md:hover:border-[#f2d572]'
          }`}
        >
          {micState === 'denied' || micState === 'unsupported' ? (
            <MicOff className="h-4 w-4 text-[#f4a8a8]" aria-hidden="true" />
          ) : (
            <Mic className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {micState === 'calibrating'
              ? 'Listening to room...'
              : micState === 'listening'
                ? 'Blow Now!'
                : 'Blow to make your wish'}
          </span>
        </button>

        {isActive && (
          <button
            type="button"
            onClick={() => {
              stopMic();
              setMicState('idle');
            }}
            aria-label="Cancel microphone listening"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#131823]/85 px-3 text-[#f4e8c1] focus-visible:outline-2 focus-visible:outline-[#f2d572]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            stopMic();
            setMicState('idle');
            onBlowRef.current();
          }}
          className="animate-gold-glow inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-2 border-[#d4af37] bg-gradient-to-r from-[#1a472a] to-[#235e38] px-6 py-2.5 font-display text-xs font-bold tracking-[0.15em] text-[#f4e8c1] uppercase shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d572]"
        >
          <Wind className="h-4 w-4 text-[#f2d572]" aria-hidden="true" />
          <span>{fallbackLabel}</span>
        </button>
      </div>

      {/* Live blow-strength bar while listening */}
      {isActive && (
        <div
          aria-hidden="true"
          className="h-1.5 w-full max-w-[260px] overflow-hidden rounded-full bg-[#f4e8c1]/15"
        >
          <div
            style={{
              transform: `scaleX(${(meterPct / 100).toFixed(2)})`,
              transformOrigin: 'left center',
            }}
            className="h-full w-full rounded-full bg-gradient-to-r from-[#d4af37] via-[#f2d572] to-[#84d9a2] transition-transform duration-75"
          />
        </div>
      )}

      {/* Honest privacy disclosure & friendly fallback copy */}
      <p className="font-body max-w-sm text-center text-xs leading-relaxed text-[#f4e8c1]/80">
        {micState === 'denied'
          ? 'Microphone permission was denied — no worries, tap "Tap to blow" instead!'
          : micState === 'unsupported'
            ? 'Microphone blow detection is not supported here — tap "Tap to blow" instead!'
            : 'Audio is analyzed locally in your browser — never recorded or sent anywhere.'}
      </p>
    </div>
  );
};
