/**
 * Subtle Web Audio API synthesizer for NEXUS UI feedback.
 * Disabled by default; only produces sound when explicitly enabled by the user.
 */
class NexusSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next && !this.ctx && typeof window !== "undefined") {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (next) {
      this.playTone(540, 0.06, "sine", 0.035);
    }
  }

  public playHover(): void {
    if (!this.enabled) return;
    this.playTone(680, 0.035, "sine", 0.018);
  }

  public playClick(): void {
    if (!this.enabled) return;
    this.playTone(420, 0.055, "triangle", 0.03);
  }

  public playOpen(): void {
    if (!this.enabled) return;
    this.playTone(360, 0.07, "sine", 0.025);
    window.setTimeout(() => this.playTone(580, 0.09, "sine", 0.025), 55);
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number
  ): void {
    if (!this.ctx) return;
    try {
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + duration
      );
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Ignore audio errors if browser blocks autoplay
    }
  }
}

export const nexusSound = new NexusSoundEngine();
