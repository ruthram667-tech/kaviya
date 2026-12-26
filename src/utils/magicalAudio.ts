/**
 * Background Music Controller (./audio/theme.mp3) + Soft UI Chimes.
 * - Starts smoothly on the first user gesture (wax seal tap).
 * - Includes an always-reachable mute/unmute toggle for mobile & desktop.
 * - Loops seamlessly and never restarts across pages/sections.
 * - Automatically pauses when the screen locks / tab hides (`visibilitychange`)
 *   and resumes on return (unless muted or playing the personal voice wish).
 * - Temporarily pauses while a voice message plays, then resumes immediately.
 */

type Listener = (playing: boolean) => void;
type MuteListener = (muted: boolean) => void;

class MagicalAudioEngine {
  private bgm: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private isPlaying = false;
  private userMuted = false;
  private pausedForVoiceWish = false;
  private listeners = new Set<Listener>();
  private muteListeners = new Set<MuteListener>();

  constructor() {
    if (typeof window !== 'undefined') {
      this.initBackgroundTrack();
    }
  }

  private initBackgroundTrack(): void {
    if (this.bgm) return;

    const audio = new Audio('./audio/theme.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.55;
    // playsInline attribute keeps mobile iOS/Safari playing smoothly inline
    audio.setAttribute('playsinline', '');

    // Safety net: if any mobile browser stops at track end instead of looping, immediately replay
    audio.addEventListener('ended', () => {
      if (!this.userMuted) {
        audio.currentTime = 0;
        void this.tryPlayBgm();
      }
    });

    // Keep state synced
    audio.addEventListener('play', () => {
      this.setPlayingState(true);
    });
    // Keep playing continuously unless muted, hidden, or paused for a voice message
    audio.addEventListener('pause', () => {
      if (!this.userMuted && !this.pausedForVoiceWish && !document.hidden) {
        void this.tryPlayBgm();
      } else {
        this.setPlayingState(false);
      }
    });

    // Pause immediately when screen locks or app is backgrounded; resume on return
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (!audio.paused) {
          audio.pause();
        }
        this.setPlayingState(false);
      } else if (!this.userMuted && !this.pausedForVoiceWish && audio.paused) {
        void this.tryPlayBgm();
      }
    });

    window.addEventListener('focus', () => {
      if (!document.hidden && !this.userMuted && !this.pausedForVoiceWish && audio.paused) {
        void this.tryPlayBgm();
      }
    });

    this.bgm = audio;
  }

  private setPlayingState(playing: boolean): void {
    if (this.isPlaying !== playing) {
      this.isPlaying = playing;
      this.listeners.forEach((cb) => cb(playing));
    }
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public subscribeMute(listener: MuteListener): () => void {
    this.muteListeners.add(listener);
    listener(this.userMuted);
    return () => {
      this.muteListeners.delete(listener);
    };
  }

  public getEnabled(): boolean {
    return this.isPlaying;
  }

  public getUserMuted(): boolean {
    return this.userMuted;
  }

  private notifyMuteListeners(): void {
    this.muteListeners.forEach((cb) => cb(this.userMuted));
  }

  private async tryPlayBgm(): Promise<boolean> {
    this.initBackgroundTrack();
    if (!this.bgm) return false;
    try {
      await this.bgm.play();
      this.setPlayingState(true);
      return true;
    } catch {
      // Autoplay blocked by browser until user gesture
      this.setPlayingState(false);
      return false;
    }
  }

  /** Called on mount or any first user gesture; starts looping music unless explicitly muted */
  public ensurePlaying(): void {
    if (this.userMuted || this.pausedForVoiceWish) return;
    if (this.bgm && !this.bgm.paused) {
      this.setPlayingState(true);
      return;
    }
    void this.tryPlayBgm();
  }

  /** Temporarily pauses background music while the personal Final Wish voice message plays */
  public pauseForVoiceWish(): void {
    this.pausedForVoiceWish = true;
    if (this.bgm && !this.bgm.paused) {
      this.bgm.pause();
      this.setPlayingState(false);
    }
  }

  /** Resumes background music after the Final Wish voice message pauses or finishes */
  public resumeAfterVoiceWish(): void {
    this.pausedForVoiceWish = false;
    if (!this.userMuted) {
      void this.tryPlayBgm();
    }
  }

  public toggle(): boolean {
    this.initBackgroundTrack();
    this.userMuted = !this.userMuted;
    this.notifyMuteListeners();

    if (this.userMuted) {
      if (this.bgm && !this.bgm.paused) {
        this.bgm.pause();
      }
      this.setPlayingState(false);
      return false;
    }

    if (!this.pausedForVoiceWish) {
      void this.tryPlayBgm();
    }
    return true;
  }

  private ensureSfxContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.22, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playCelestaTone(freq: number, volume = 0.06, duration = 0.9, delaySec = 0): void {
    if (this.userMuted) return;
    const ctx = this.ensureSfxContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + delaySec;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playWaxCrack(): void {
    this.ensurePlaying();
    if (this.userMuted) return;
    this.playCelestaTone(659.25, 0.06, 0.65, 0.03);
    this.playCelestaTone(987.77, 0.05, 0.8, 0.12);
  }

  public playAlohomora(): void {
    this.ensurePlaying();
    if (this.userMuted) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((n, idx) => {
      this.playCelestaTone(n, 0.055, 0.9, idx * 0.07);
    });
  }

  public playCardFlip(): void {
    this.ensurePlaying();
    if (this.userMuted) return;
    this.playCelestaTone(783.99, 0.035, 0.45, 0);
    this.playCelestaTone(1046.5, 0.03, 0.55, 0.05);
  }

  /** Crisp magical finger-snap sound for Dobby's pop-in */
  public playSnap(): void {
    if (this.userMuted) return;
    this.ensurePlaying();
    const ctx = this.ensureSfxContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.08);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.014));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1600, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
    this.playCelestaTone(1567.98, 0.04, 0.25, 0.02);
  }

  public playSnapeNote(): void {
    this.ensurePlaying();
    if (this.userMuted) return;
    const ctx = this.ensureSfxContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(146.83, now);
    osc.frequency.linearRampToValueAtTime(123.47, now + 0.25);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.33);
  }

  public playMischiefManaged(): void {
    // Intentionally keeps background music playing without stopping!
    if (this.userMuted) return;
    const notes = [1046.5, 880.0, 739.99, 587.33];
    notes.forEach((n, idx) => {
      this.playCelestaTone(n, 0.045, 1.0, idx * 0.1);
    });
  }

  /**
   * Plays an Incendio-style rising fire whoosh + sparkle ignition fallback
   * when no custom spell-audio file is present.
   */
  public playIncendioSpell(): void {
    this.ensurePlaying();
    if (this.userMuted) return;
    const ctx = this.ensureSfxContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    // Filtered noise burst for fire ignition whoosh
    const bufferSize = Math.floor(ctx.sampleRate * 0.9);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.35));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.45);
    filter.Q.setValueAtTime(1.8, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.24, now + 0.18);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);

    // Rising wand chime arpeggio
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
      this.playCelestaTone(freq, 0.055, 0.75, 0.08 + idx * 0.08);
    });
  }
}

export const magicalAudio = new MagicalAudioEngine();
