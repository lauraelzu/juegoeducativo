/**
 * ICEICRAFT - Síntesis de audio procedural (Web Audio API, cero dependencias externas)
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  playTone(freq, duration = 0.12, type = 'triangle', gainVal = 0.08, slideTo = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playStep() {
    this.playTone(130 + Math.random() * 25, 0.055, 'sine', 0.028, 90);
  }

  playMine() {
    this.playTone(260, 0.09, 'square', 0.055, 140);
  }

  playPlace() {
    this.playTone(190, 0.08, 'triangle', 0.07, 290);
  }

  playPickup() {
    this.playTone(523.25, 0.09, 'triangle', 0.08, 659.25);
    setTimeout(() => this.playTone(783.99, 0.12, 'triangle', 0.08), 70);
  }

  playCraft() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.14, 'triangle', 0.075), i * 65);
    });
  }

  playHint() {
    this.playTone(587.33, 0.12, 'sine', 0.06, 659.25);
  }

  playSuccess() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.24, 'triangle', 0.09), i * 85);
    });
  }

  playError() {
    this.playTone(220, 0.14, 'sawtooth', 0.04, 165);
  }
}

export const soundEngine = new SoundEngine();
