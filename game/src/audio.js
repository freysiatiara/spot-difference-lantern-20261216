// Tiny WebAudio chimes — no audio files, everything synthesized.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = "sine", vol = 0.16) {
  const ac = ensure(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, ac.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol, ac.currentTime + t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t0 + dur);
  o.connect(g).connect(ac.destination);
  o.start(ac.currentTime + t0); o.stop(ac.currentTime + t0 + dur + 0.05);
}
export const sfx = {
  found() { tone(880, 0, 0.18); tone(1318, 0.09, 0.28); },
  wrong() { tone(196, 0, 0.22, "triangle", 0.14); tone(165, 0.1, 0.26, "triangle", 0.12); },
  hint() { tone(1046, 0, 0.16); tone(1046, 0.2, 0.16); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.4)); },
  click() { tone(660, 0, 0.08, "triangle", 0.08); },
};
