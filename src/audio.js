const ctx = new (window.AudioContext || window.webkitAudioContext)();

const NOTE_FREQS = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
  G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46,
  G5: 783.99, A5: 880.00, B5: 987.77,
  'C#4': 277.18, 'D#4': 311.13, 'F#4': 369.99,
  'G#4': 415.30, 'A#4': 466.16,
  'C#5': 554.37, 'D#5': 622.25, 'F#5': 739.99,
  'G#5': 830.61, 'A#5': 932.33,
};

export function playNote(noteName, duration = 1.0) {
  if (ctx.state === 'suspended') ctx.resume();
  const freq = NOTE_FREQS[noteName];
  if (!freq) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);

  // add a slight harmonics for richness
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);
  gain2.gain.setValueAtTime(0.12, now);
  osc2.connect(gain2);
  gain2.connect(ctx.destination);

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.5, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(duration, 0.3));

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc2.start(now);
  osc.stop(now + Math.max(duration, 0.3));
  osc2.stop(now + Math.max(duration, 0.3));
}

export function playSuccess() {
  ['C4', 'E4', 'G4', 'C5'].forEach((note, i) => {
    setTimeout(() => playNote(note, 0.3), i * 120);
  });
}

export function playWrong() {
  if (ctx.state === 'suspended') ctx.resume();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(180, now);
  osc.frequency.linearRampToValueAtTime(100, now + 0.3);
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.3);
}
