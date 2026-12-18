/**
 * Lightweight Web Audio API Synthesizer for Ambient Hogwarts-Style Soundscape & UI SFX.
 * Zero external audio assets required — works offline and cleanly obeys browser mute/autoplay rules.
 */

class MagicalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientTimer: number | null = null;
  private droneOscs: OscillatorNode[] = [];
  private droneGain: GainNode | null = null;
  private isEnabled = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.32, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  public toggle(): boolean {
    if (this.isEnabled) {
      this.stopAmbient();
      return false;
    } else {
      this.startAmbient();
      return true;
    }
  }

  public startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (this.isEnabled) return;

    this.isEnabled = true;

    // Warm, velvety midnight chord pad (soft low D2 + A2 + F#3 shimmer)
    this.droneGain = ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.001, ctx.currentTime);
    this.droneGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 2.2);
    this.droneGain.connect(this.masterGain);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, ctx.currentTime);
    filter.connect(this.droneGain);

    const freqs = [146.83, 220.0, 293.66]; // D3, A3, D4
    this.droneOscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime(idx === 1 ? 4 : -3, ctx.currentTime);
      osc.connect(filter);
      osc.start();
      return osc;
    });

    // Crisp music-box / celesta waltz phrase matching the enchanted winter night chime feel
    const waltzPhrase: Array<{ freq: number; waitMs: number }> = [
      { freq: 493.88, waitMs: 420 }, // B4
      { freq: 659.25, waitMs: 560 }, // E5
      { freq: 783.99, waitMs: 280 }, // G5
      { freq: 739.99, waitMs: 420 }, // F#5
      { freq: 659.25, waitMs: 760 }, // E5
      { freq: 987.77, waitMs: 440 }, // B5
      { freq: 880.0, waitMs: 820 },  // A5
      { freq: 739.99, waitMs: 920 }, // F#5
      { freq: 659.25, waitMs: 540 }, // E5
      { freq: 783.99, waitMs: 280 }, // G5
      { freq: 739.99, waitMs: 420 }, // F#5
      { freq: 622.25, waitMs: 720 }, // D#5
      { freq: 659.25, waitMs: 480 }, // E5
      { freq: 493.88, waitMs: 1450 }, // B4
    ];

    let step = 0;
    const playNextWaltzNote = () => {
      if (!this.isEnabled || !this.ctx || !this.masterGain) return;
      const item = waltzPhrase[step % waltzPhrase.length];
      this.playCelestaTone(item.freq, 0.065, 1.85);
      step += 1;
      this.ambientTimer = window.setTimeout(playNextWaltzNote, item.waitMs);
    };

    playNextWaltzNote();
  }

  public stopAmbient(): void {
    this.isEnabled = false;
    if (this.ambientTimer !== null) {
      window.clearTimeout(this.ambientTimer);
      this.ambientTimer = null;
    }

    if (this.ctx && this.droneGain) {
      const now = this.ctx.currentTime;
      try {
        this.droneGain.gain.cancelScheduledValues(now);
        this.droneGain.gain.setValueAtTime(Math.max(0.001, this.droneGain.gain.value), now);
        this.droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      } catch {
        // Ignore ramp errors during teardown
      }
    }

    const oscs = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      });
    }, 650);
  }

  private playCelestaTone(freq: number, volume = 0.07, duration = 1.4, delaySec = 0): void {
    if (!this.ctx || !this.masterGain || !this.isEnabled) return;
    const now = this.ctx.currentTime + delaySec;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    osc.connect(gain);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  public playWaxCrack(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    // Soft crisp seal pop
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.14);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.18);

    // Subtle sparkle chimes
    this.playCelestaTone(659.25, 0.06, 0.8, 0.05);
    this.playCelestaTone(987.77, 0.05, 1.0, 0.14);
  }

  public playAlohomora(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((n, idx) => {
      this.playCelestaTone(n, 0.075, 1.3, idx * 0.075);
    });
  }

  public playCardFlip(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    this.playCelestaTone(783.99, 0.045, 0.55, 0);
    this.playCelestaTone(1046.5, 0.035, 0.65, 0.06);
  }

  public playSnapeNote(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(146.83, now);
    osc.frequency.linearRampToValueAtTime(123.47, now + 0.25);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.35);
  }

  public playMischiefManaged(): void {
    if (!this.isEnabled) return;
    this.ensureContext();
    const notes = [1046.5, 880.0, 739.99, 587.33, 440.0];
    notes.forEach((n, idx) => {
      this.playCelestaTone(n, 0.06, 1.5, idx * 0.11);
    });
  }
}

export const magicalAudio = new MagicalAudioEngine();
