/**
 * Amitabh Bachchan KBC Host Voice Synthesizer
 * Uses Web Speech API tuned to a resonant, authoritative, baritone cadence (pitch 0.78, rate 0.88),
 * coupled with Web Audio API resonant harmonics and real-time live teleprompter subtitles.
 */

type DialogueListener = (subtitle: string | null) => void;

class AmitabhVoiceManager {
  private isMuted: boolean = false;
  private currentSubtitle: string | null = null;
  private listeners: DialogueListener[] = [];
  private audioCtx: AudioContext | null = null;
  private cachedVoices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kbc_host_voice_muted');
      if (saved) {
        this.isMuted = saved === 'true';
      }
      this.initVoices();
    }
  }

  private initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    
    this.cachedVoices = window.speechSynthesis.getVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        this.cachedVoices = window.speechSynthesis.getVoices();
      };
    }
  }

  public unlockVoice() {
    if (typeof window === 'undefined') return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.resume();
      if (this.cachedVoices.length === 0) {
        this.cachedVoices = window.speechSynthesis.getVoices();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
  }

  public subscribe(listener: DialogueListener): () => void {
    this.listeners.push(listener);
    if (this.currentSubtitle !== null) {
      setTimeout(() => listener(this.currentSubtitle), 0);
    }
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  public getCurrentSubtitle(): string | null {
    return this.currentSubtitle;
  }

  private notify(subtitle: string | null) {
    this.currentSubtitle = subtitle;
    // Asynchronously notify listeners so React components never update state during a parent's render
    setTimeout(() => {
      this.listeners.forEach(fn => fn(subtitle));
    }, 0);
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('kbc_host_voice_muted', String(muted));
    }
    if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      this.notify(null);
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  private playStudioMicHarmonic() {
    if (this.isMuted || typeof window === 'undefined') return;
    try {
      if (!this.audioCtx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      if (!this.audioCtx) return;

      // Deep resonant sub-bass resonance characteristic of TV studio broadcast mic
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(75, this.audioCtx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.35);
    } catch {}
  }

  public speak(dialogueHindi: string, subtitleEn?: string) {
    if (typeof window === 'undefined') return;
    
    // Always update visual subtitles for the contestant
    const displayText = subtitleEn ? `${dialogueHindi} (${subtitleEn})` : dialogueHindi;
    this.notify(dialogueHindi);

    if (this.isMuted) {
      // Auto-clear subtitle after delay even when muted
      setTimeout(() => {
        if (this.currentSubtitle === dialogueHindi) {
          this.notify(null);
        }
      }, 4000);
      return;
    }

    if (!('speechSynthesis' in window)) return;

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      this.playStudioMicHarmonic();

      const utterance = new SpeechSynthesisUtterance(dialogueHindi);

      // Pick best matching voice
      const voices = this.cachedVoices.length > 0 ? this.cachedVoices : window.speechSynthesis.getVoices();
      const hindiVoice = voices.find(v => v.lang.includes('hi') || v.name.toLowerCase().includes('hindi'));
      const indianVoice = voices.find(v => v.lang.includes('IN') || v.lang.includes('in'));
      const maleVoice = voices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('george') || v.name.toLowerCase().includes('natural'));

      if (hindiVoice) {
        utterance.voice = hindiVoice;
      } else if (indianVoice) {
        utterance.voice = indianVoice;
      } else if (maleVoice) {
        utterance.voice = maleVoice;
      }

      // Baritone, composed cadence matching Amitabh Bachchan's style
      utterance.pitch = 0.78;
      utterance.rate = 0.88;
      utterance.volume = 1.0;

      utterance.onend = () => {
        setTimeout(() => {
          if (this.currentSubtitle === dialogueHindi) {
            this.notify(null);
          }
        }, 1500);
      };

      utterance.onerror = () => {
        this.notify(null);
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback
    }
  }

  public testVoice() {
    this.unlockVoice();
    this.speak(
      "Namaskar! Main Amitabh Bachchan bol raha hoon. Swagat hai aapka Kaun Banega Crorepati mein! Kya aap tayyar hain?",
      "Hello! This is Amitabh Bachchan speaking. Welcome to KBC! Are you ready?"
    );
  }

  // --- Signature Amitabh Bachchan Voice Triggers ---
  public welcome() {
    this.speak(
      "Namaskar, aadaab, satsriakaal! Main Amitabh Bachchan, swagat karta hoon aapka Kaun Banega Crorepati mein! Devio aur sajjano, aaiye khel shuru karte hain!",
      "Welcome to KBC! Let us begin the game!"
    );
  }

  public lockAnswer(option: string) {
    this.speak(
      `Computer ji, option ${option} ko lock kiya jaye!`,
      `Computer ji, please lock option ${option}!`
    );
  }

  public suspense() {
    this.speak(
      "Kya yeh sahi uttar hai? Dekhte hain...",
      "Is this the correct answer? Let us see..."
    );
  }

  public correctAnswer(formattedPrize: string) {
    this.speak(
      `Adbhut! Shandaar! Bilkul sahi uttar! Aap jeet chuke hain pure ${formattedPrize} points!`,
      `Magnificent! Absolutely correct! You have won ${formattedPrize} points!`
    );
  }

  public wrongAnswer(correctOption: string) {
    this.speak(
      `Afsoos... yeh galat uttar hai! Sahi uttar tha option ${correctOption}.`,
      `Alas, that is incorrect. The correct answer was option ${correctOption}.`
    );
  }

  public firstPadavAchieved() {
    this.speak(
      "Adbhut! Badhaai ho! Pehla Padav ₹25,000 aapne safaltapoorvak paar kar liya hai! Ab aayega iss padav ka MAHA SAWAL!",
      "Magnificent! Congratulations! You have successfully secured the First Padav of ₹25,000! Now comes the MAHA SAWAL!"
    );
  }

  public secondPadavAchieved() {
    this.speak(
      "Shandaar! Itihaasik pal! Doosra Padav ₹5,00,000 aapne paar kar liya hai! Aur ab samay aa gaya hai SUPER SANDOOK ka!",
      "Splendid! Milestone moment! You have cleared the Second Padav of ₹5,00,000! And now it is time for the SUPER SANDOOK!"
    );
  }

  public mahaSawalAlert() {
    this.speak(
      "Deviyo aur sajjano, ab aapke samne aa raha hai iss padav ka MAHA SAWAL! Dhyan se kheliye!",
      "Ladies and gentlemen, here arrives the MAHA SAWAL of this milestone! Play with great focus!"
    );
  }

  public superSandookIntro() {
    this.speak(
      "Badhaai ho! Pehla padav paar ho gaya hai! Aur ab samay aa gaya hai... SUPER SANDOOK ka! Rapid fire sawal, shuru karte hain!",
      "Congratulations on clearing milestone 1! Now begins the Super Sandook rapid fire round!"
    );
  }

  public superSandookSuccess(points: number) {
    this.speak(
      `Kamaal kar diya aapne! Super Sandook mein aapne jama kiye hain pure ${points.toLocaleString('en-IN')} points!`,
      `Splendid! You have amassed ${points.toLocaleString('en-IN')} points in your Super Sandook!`
    );
  }

  public lifelineRevived(lifelineLabel: string) {
    this.speak(
      `Bohot badhiya! Aapne Super Sandook se ${lifelineLabel} lifeline ko punah jeevit kar liya hai!`,
      `Excellent decision! You have revived your ${lifelineLabel} lifeline from the Super Sandook!`
    );
  }

  public lifelineUsed(label: string) {
    this.speak(
      `Hamare contestant ne ${label} lifeline ka upayog karne ka faisla kiya hai!`,
      `Our contestant has chosen to invoke the ${label} lifeline!`
    );
  }

  public walkAway(formattedPrize: string) {
    this.speak(
      `Ek samajhdar khiladi ki tarah aapne khel chhodne ka faisla kiya hai. Aap le jaa rahe hain pure ${formattedPrize} points!`,
      `Like a wise player, you have decided to walk away with ${formattedPrize} points!`
    );
  }

  public crorepatiVictory() {
    this.speak(
      "Itihaas rach diya aapne! Adbhut! Avishwasniya! Aap ban chuke hain Crorepati!",
      "You have made history! Incredible! You are now a Crorepati!"
    );
  }
}

export const amitabhHost = new AmitabhVoiceManager();
