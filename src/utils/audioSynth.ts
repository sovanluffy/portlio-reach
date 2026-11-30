// Web Audio API ambient soundscape generator
// Generates gentle, soothing ambient drone chords without needing external MP3 files.

class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private filter: BiquadFilterNode | null = null;
  private analyser: AnalyserNode | null = null;

  public init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    this.ctx = new AudioContextClass();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public play() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.stop(); // Clear any previous instances

    const now = this.ctx.currentTime;
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.12, now + 2); // Soft 2s fade-in

    // Lowpass filter for warm, dreamy ambient tone
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(420, now);

    // Analyser node for visual equalizer bars
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 32;

    this.masterGain.connect(this.filter);
    this.filter.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    // Dreamy Cmaj9 / Fmaj9 ambient chord frequencies (Hz)
    // Low drone (C2: 65.41, G2: 98.0, C3: 130.81, E3: 164.81, B3: 246.94, D4: 293.66)
    const frequencies = [65.41, 130.81, 196.0, 246.94, 293.66, 329.63];

    this.oscillators = frequencies.map((freq, i) => {
      if (!this.ctx || !this.masterGain) return null as unknown as OscillatorNode;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      // Soft mix of sine and triangle for smooth celestial warmth
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Subtle detune for organic chorus drift
      const detuneAmount = (i - 2.5) * 4;
      osc.detune.setValueAtTime(detuneAmount, now);

      oscGain.gain.value = 0.18 / frequencies.length;
      osc.connect(oscGain);
      oscGain.connect(this.masterGain);

      osc.start(now);
      return osc;
    }).filter(Boolean) as OscillatorNode[];

    this.isPlaying = true;
  }

  public stop() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    try {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2); // Smooth 1.2s fade-out

      setTimeout(() => {
        this.oscillators.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Already stopped
          }
        });
        this.oscillators = [];
        this.isPlaying = false;
      }, 1250);
    } catch {
      this.isPlaying = false;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getAverageVolume(): number {
    if (!this.analyser || !this.isPlaying) return 0;
    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(dataArray);
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i];
    }
    return sum / dataArray.length;
  }
}

export const ambientSound = new AmbientSoundscape();
