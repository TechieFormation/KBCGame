/**
 * Web Audio API synthesizer for KBC Game Show
 * Completely standalone, no external mp3 assets that could 404 or fail to load.
 */

class SoundEffectsManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private tensionOsc1: OscillatorNode | null = null;
  private tensionOsc2: OscillatorNode | null = null;
  private tensionGain: GainNode | null = null;
  private themeTimeout: NodeJS.Timeout | null = null;
  private isThemePlaying: boolean = false;

  public unlockAudio(): void {
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  private getContext(): AudioContext | null {
    if (this.isMuted) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public playTick(urgent: boolean = false) {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(urgent ? 880 : 520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(urgent ? 440 : 260, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch {
      // Audio autoplay policy catch
    }
  }

  public playClick() {
    this.playTick(false);
  }

  public playStart() {
    this.playLifeline();
  }

  public playLock() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Signature metallic locking gong
      const freqs = [220, 330, 440, 554];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);

        gain.gain.setValueAtTime(0.25 / freqs.length, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      });
    } catch {}
  }

  public playCorrect() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Victorious ascending fanfare (C major to high G)
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        const startTime = ctx.currentTime + idx * 0.09;
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.2, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.45);
      });
    } catch {}
  }

  public playWrong() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Dramatic descending minor dissonance
      const notes = [311.13, 293.66, 277.18, 207.65];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        const startTime = ctx.currentTime + idx * 0.14;
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.18, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.5);
      });
    } catch {}
  }

  public playLifeline() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Shimmering chime
      const freqs = [587.33, 739.99, 880.00, 1174.66];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        const st = ctx.currentTime + i * 0.07;
        osc.frequency.setValueAtTime(f, st);

        gain.gain.setValueAtTime(0.18, st);
        gain.gain.exponentialRampToValueAtTime(0.001, st + 0.4);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(st);
        osc.stop(st + 0.4);
      });
    } catch {}
  }

  public playSahiJawab() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // 1. Triumphant Brass Stabs: Chord 1 -> Chord 2
      const chord1 = [293.66, 369.99, 440.00]; // D major
      const chord2 = [392.00, 493.88, 587.33, 783.99]; // G major victory
      const subKick = 73.42; // Low D2 sub-kick

      // Sub bass hit
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(subKick, ctx.currentTime);
      subOsc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.4);
      subGain.gain.setValueAtTime(0.35, ctx.currentTime);
      subGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      subOsc.connect(subGain);
      subGain.connect(ctx.destination);
      subOsc.start(ctx.currentTime);
      subOsc.stop(ctx.currentTime + 0.45);

      // Chord 1 (Immediate stab)
      chord1.forEach(f => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.22);
      });

      // Chord 2 (Explosive resolution after 0.24s)
      const t2 = ctx.currentTime + 0.24;
      chord2.forEach(f => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t2);
        gain.gain.setValueAtTime(0.2, t2);
        gain.gain.exponentialRampToValueAtTime(0.001, t2 + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t2);
        osc.stop(t2 + 0.7);
      });

      // Shimmering Golden Bell Cascade
      const sparkles = [1174.66, 1318.51, 1567.98, 1760.00, 2093.00, 2349.32];
      sparkles.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const st = t2 + 0.1 + idx * 0.06;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, st);
        gain.gain.setValueAtTime(0.15, st);
        gain.gain.exponentialRampToValueAtTime(0.001, st + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(st);
        osc.stop(st + 0.5);
      });
    } catch {}
  }

  public playKbcTheme(onEnd?: () => void) {
    const ctx = this.getContext();
    if (!ctx) return;

    this.stopKbcTheme();
    this.isThemePlaying = true;

    try {
      const now = ctx.currentTime;

      // 1. Timpani roll in D
      const timpani = ctx.createOscillator();
      const timpaniGain = ctx.createGain();
      timpani.type = 'sine';
      timpani.frequency.setValueAtTime(73.42, now);
      timpani.frequency.exponentialRampToValueAtTime(55, now + 1.2);
      timpaniGain.gain.setValueAtTime(0.3, now);
      timpaniGain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
      timpani.connect(timpaniGain);
      timpaniGain.connect(ctx.destination);
      timpani.start(now);
      timpani.stop(now + 1.4);

      // 2. Iconic KBC Melodic Theme: D3 -> F3 -> G3 -> Ab3 -> A3 -> D4 -> C4 -> A3 -> F3 -> D3
      const themeNotes = [
        { f: 146.83, dur: 0.35, delay: 0.1 },  // D3
        { f: 174.61, dur: 0.30, delay: 0.45 }, // F3
        { f: 196.00, dur: 0.35, delay: 0.75 }, // G3
        { f: 207.65, dur: 0.20, delay: 1.10 }, // Ab3
        { f: 220.00, dur: 0.55, delay: 1.30 }, // A3
        { f: 293.66, dur: 0.80, delay: 1.90 }, // D4 (Peak)
        { f: 261.63, dur: 0.35, delay: 2.75 }, // C4
        { f: 220.00, dur: 0.35, delay: 3.10 }, // A3
        { f: 174.61, dur: 0.45, delay: 3.45 }, // F3
        { f: 146.83, dur: 1.20, delay: 3.90 }, // D3 (Final resolution chord)
      ];

      themeNotes.forEach(note => {
        const st = now + note.delay;

        // Brass lead
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(note.f, st);
        gain1.gain.setValueAtTime(0.18, st);
        gain1.gain.exponentialRampToValueAtTime(0.001, st + note.dur + 0.15);

        // Warm harmonic sub-oscillator
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(note.f * 2, st);
        gain2.gain.setValueAtTime(0.12, st);
        gain2.gain.exponentialRampToValueAtTime(0.001, st + note.dur + 0.2);

        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);

        osc1.start(st);
        osc1.stop(st + note.dur + 0.15);
        osc2.start(st);
        osc2.stop(st + note.dur + 0.2);
      });

      // Final gong shimmer at end of theme
      const gongTime = now + 4.1;
      const gongFrequencies = [293.66, 440.00, 587.33, 880.00];
      gongFrequencies.forEach(f => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, gongTime);
        gain.gain.setValueAtTime(0.15, gongTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, gongTime + 1.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(gongTime);
        osc.stop(gongTime + 1.8);
      });

      this.themeTimeout = setTimeout(() => {
        this.isThemePlaying = false;
        if (onEnd) onEnd();
      }, 5500);
    } catch {
      this.isThemePlaying = false;
    }
  }

  public stopKbcTheme() {
    if (this.themeTimeout) {
      clearTimeout(this.themeTimeout);
      this.themeTimeout = null;
    }
    this.isThemePlaying = false;
  }

  public getIsThemePlaying(): boolean {
    return this.isThemePlaying;
  }

  public startTensionDrone() {
    const ctx = this.getContext();
    if (!ctx || this.tensionGain) return;

    try {
      this.tensionGain = ctx.createGain();
      this.tensionGain.gain.setValueAtTime(0.04, ctx.currentTime);

      this.tensionOsc1 = ctx.createOscillator();
      this.tensionOsc1.type = 'sawtooth';
      this.tensionOsc1.frequency.setValueAtTime(73.42, ctx.currentTime); // D2

      this.tensionOsc2 = ctx.createOscillator();
      this.tensionOsc2.type = 'sine';
      this.tensionOsc2.frequency.setValueAtTime(146.83, ctx.currentTime); // D3

      this.tensionOsc1.connect(this.tensionGain);
      this.tensionOsc2.connect(this.tensionGain);
      this.tensionGain.connect(ctx.destination);

      this.tensionOsc1.start();
      this.tensionOsc2.start();
    } catch {}
  }

  public stopTensionDrone() {
    try {
      if (this.tensionGain && this.ctx) {
        this.tensionGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.3);
      }
      setTimeout(() => {
        if (this.tensionOsc1) {
          this.tensionOsc1.stop();
          this.tensionOsc1.disconnect();
          this.tensionOsc1 = null;
        }
        if (this.tensionOsc2) {
          this.tensionOsc2.stop();
          this.tensionOsc2.disconnect();
          this.tensionOsc2 = null;
        }
        if (this.tensionGain) {
          this.tensionGain.disconnect();
          this.tensionGain = null;
        }
      }, 350);
    } catch {}
  }

  public playVictory() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Grand Crorepati theme fanfare
      const melody = [
        { f: 261.63, d: 0.2 },
        { f: 329.63, d: 0.2 },
        { f: 392.00, d: 0.2 },
        { f: 523.25, d: 0.4 },
        { f: 440.00, d: 0.2 },
        { f: 523.25, d: 0.2 },
        { f: 659.25, d: 0.2 },
        { f: 783.99, d: 0.8 },
      ];

      let t = ctx.currentTime;
      melody.forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, t);

        gain.gain.setValueAtTime(0.25, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + note.d);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t);
        osc.stop(t + note.d);
        t += note.d * 0.85;
      });
    } catch {}
  }
}

export const sounds = new SoundEffectsManager();
