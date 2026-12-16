// audio.js — fully procedural WebAudio: chimes, buzzes, fanfares and a soft
// generative music-box loop. No audio files, no network.
let ctx = null;
let master = null;
let enabled = true;
let musicTimer = null;
let musicStep = 0;

export function audioEnabled() {
  return enabled;
}

export function setAudioEnabled(on) {
  enabled = on;
  if (master) master.gain.value = on ? 0.9 : 0;
  if (!on) stopMusic();
}

function ensureContext() {
  if (ctx) {
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = enabled ? 0.9 : 0;
  const softener = ctx.createBiquadFilter();
  softener.type = "lowpass";
  softener.frequency.value = 7200;
  master.connect(softener);
  softener.connect(ctx.destination);
  return ctx;
}

// One bell-like tone: fundamental plus a quiet octave shimmer.
function tone(freq, at, dur, vol, type = "sine") {
  if (!ensureContext() || !enabled) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(vol, at + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(at);
  osc.stop(at + dur + 0.05);
  const shimmer = ctx.createOscillator();
  const shimmerGain = ctx.createGain();
  shimmer.type = "sine";
  shimmer.frequency.value = freq * 2;
  shimmerGain.gain.setValueAtTime(vol * 0.28, at);
  shimmerGain.gain.exponentialRampToValueAtTime(0.0001, at + dur * 0.55);
  shimmer.connect(shimmerGain);
  shimmerGain.connect(master);
  shimmer.start(at);
  shimmer.stop(at + dur);
}

const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

// A find chime that climbs the pentatonic ladder with the streak.
export function playFind(streak) {
  if (!ensureContext()) return;
  const t = ctx.currentTime;
  const base = PENTA[Math.min(streak, PENTA.length - 1)];
  tone(base, t, 0.5, 0.22);
  tone(base * 1.5, t + 0.07, 0.55, 0.16);
  if (streak >= 3) tone(base * 2, t + 0.14, 0.6, 0.12);
}

export function playWrong() {
  if (!ensureContext()) return;
  const t = ctx.currentTime;
  tone(196, t, 0.28, 0.16, "triangle");
  tone(185, t + 0.05, 0.32, 0.14, "triangle");
}

export function playHint() {
  if (!ensureContext()) return;
  const t = ctx.currentTime;
  tone(1567.98, t, 0.7, 0.1);
  tone(2093, t + 0.12, 0.8, 0.08);
}

export function playTick() {
  if (!ensureContext()) return;
  tone(1174.66, ctx.currentTime, 0.12, 0.07, "triangle");
}

export function playClick() {
  if (!ensureContext()) return;
  tone(783.99, ctx.currentTime, 0.14, 0.09, "triangle");
}

export function playFanfare(big = false) {
  if (!ensureContext()) return;
  const t = ctx.currentTime;
  const notes = big
    ? [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51, 1567.98]
    : [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, t + i * 0.13, 0.85, 0.18));
  tone(261.63, t, 1.4, 0.1, "triangle");
  tone(392, t + 0.26, 1.3, 0.09, "triangle");
}

export function playTimeUp() {
  if (!ensureContext()) return;
  const t = ctx.currentTime;
  [392, 329.63, 261.63].forEach((freq, i) => tone(freq, t + i * 0.22, 0.7, 0.15, "triangle"));
}

// Gentle music-box arpeggio in C major pentatonic, one note every 420 ms,
// with a soft bass note each bar. Starts only after a user gesture.
const MELODY = [0, 2, 4, 3, 2, 1, 2, 4, 5, 4, 3, 2, 1, 2, 0, -1,
                0, 2, 4, 6, 5, 4, 3, 2, 3, 4, 2, 1, 2, 0, -1, -1];
export function startMusic() {
  if (!ensureContext() || !enabled || musicTimer) return;
  musicTimer = setInterval(() => {
    if (!enabled || !ctx) return;
    const t = ctx.currentTime;
    const note = MELODY[musicStep % MELODY.length];
    if (note >= 0) tone(PENTA[note] * 2, t, 0.9, 0.045);
    if (musicStep % 8 === 0) tone(261.63, t, 1.8, 0.05, "triangle");
    if (musicStep % 16 === 8) tone(196, t, 1.8, 0.045, "triangle");
    musicStep++;
  }, 420);
}

export function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
}

export function unlockAudio() {
  ensureContext();
  startMusic();
}
