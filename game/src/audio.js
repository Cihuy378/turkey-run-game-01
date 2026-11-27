// Tiny generated WebAudio sounds: no audio files, no network.
export function createAudio() {
  let context = null;
  function ensureContext() {
    if (!context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) context = new AudioCtor();
    }
    if (context && context.state === 'suspended') context.resume();
    return context;
  }
  function tone(frequency, seconds, type, gainValue, slideTo) {
    const ctx = ensureContext();
    if (!ctx) return;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + seconds);
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + seconds);
  }
  return {
    unlock() { ensureContext(); },
    step() { tone(180, 0.05, 'triangle', 0.03); },
    dash() { tone(320, 0.16, 'sawtooth', 0.05, 640); },
    spotted() { tone(880, 0.14, 'square', 0.06); },
    corn() { tone(660, 0.1, 'sine', 0.07, 990); },
    hit() { tone(220, 0.22, 'sawtooth', 0.09, 90); },
    gate() { tone(523, 0.18, 'triangle', 0.08, 784); },
    win() { tone(523, 0.3, 'triangle', 0.09, 1046); },
    lose() { tone(392, 0.35, 'triangle', 0.09, 130); },
  };
}
