// sound.js — tiny synthesized sounds, no audio files. A few oscillator
// blips through WebAudio: a click for picking a tile, a rising arpeggio
// for a forge, a low buzz for a wrong fusion. Everything is guarded: no
// AudioContext, no sound, no crash — and M or the mute button silences it.

let ctx = null;

function audio() {
  if (ctx) return ctx;
  try {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, durMs, type, gain, whenMs = 0) {
  const ac = audio();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ac.currentTime + whenMs / 1000);
    amp.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (whenMs + durMs) / 1000);
    osc.connect(amp);
    amp.connect(ac.destination);
    osc.start(ac.currentTime + whenMs / 1000);
    osc.stop(ac.currentTime + (whenMs + durMs) / 1000);
  } catch {
    // Sound is garnish; a failure here must never break the game.
  }
}

// Play the sound for a forge.js event. `muted` silences everything.
export function playSound(event, muted) {
  if (muted || !event) return;
  if (event.type === 'click') tone(660, 60, 'sine', 0.06);
  else if (event.type === 'forged') {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 120, 'sine', 0.08, i * 70));
  } else if (event.type === 'wrong') tone(180, 180, 'sawtooth', 0.05);
  else if (event.type === 'reveal') {
    tone(330, 120, 'sine', 0.06);
    tone(220, 180, 'sine', 0.06, 120);
  } else if (event.type === 'gameEnd') {
    [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 160, 'sine', 0.08, i * 90));
  }
}
