// render.js — draws the state forge.js produces. It builds the tile tray
// once per round and otherwise only updates text and classes, so a timer
// tick is cheap. It never invents game facts: every word it shows comes
// from the state.

import { ROUNDS_PER_GAME, ROUND_SECONDS } from './config.js';
import { summary } from './forge.js';

const $ = (id) => document.getElementById(id);

const screens = {
  start: $('screen-start'),
  play: $('screen-play'),
  end: $('screen-end'),
};

let lastRound = -1;
let trayTiles = [];

function showScreen(name) {
  for (const [key, el] of Object.entries(screens)) el.hidden = key !== name;
}

function buildTray(state) {
  const tray = $('tray');
  tray.textContent = '';
  trayTiles = state.round.tiles.slice();
  trayTiles.forEach((tile, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tile';
    btn.dataset.tile = tile;
    btn.textContent = tile;
    const key = document.createElement('span');
    key.className = 'key';
    key.textContent = String(i + 1);
    btn.appendChild(key);
    tray.appendChild(btn);
  });
}

function renderTray(state) {
  const buttons = document.querySelectorAll('#tray .tile');
  buttons.forEach((btn) => {
    const tile = btn.dataset.tile;
    const onAnvil = state.anvil.includes(tile);
    btn.classList.toggle('on-anvil', onAnvil);
    btn.disabled = state.roundOver || onAnvil;
  });
}

function renderPlay(state) {
  $('hud-round').textContent = `Round ${state.roundIndex + 1}/${ROUNDS_PER_GAME}`;
  $('hud-score').textContent = `Score ${state.score}`;
  $('hud-combo').textContent = state.streak > 1 ? `Combo ×${Math.min(state.streak, 3)}` : '';
  $('hud-sparks').textContent = '⚡'.repeat(Math.max(state.sparks, 0)) + '·'.repeat(Math.max(3 - state.sparks, 0));
  const seconds = Math.ceil(state.timeLeftMs / 1000);
  $('hud-time').textContent = `${seconds}s`;
  $('timerfill').style.width = `${(state.timeLeftMs / (ROUND_SECONDS * 1000)) * 100}%`;
  $('clue').textContent = `“${state.round.clue}”`;
  if (state.roundIndex !== lastRound) {
    buildTray(state);
    lastRound = state.roundIndex;
  }
  renderTray(state);
  const slot0 = $('slot-0');
  const slot1 = $('slot-1');
  slot0.textContent = state.anvil[0] ?? '';
  slot1.textContent = state.anvil[1] ?? '';
  slot0.classList.toggle('filled', state.anvil[0] !== null);
  slot1.classList.toggle('filled', state.anvil[1] !== null);
  const feedback = $('feedback');
  feedback.textContent = state.feedback.text;
  feedback.className = `feedback ${state.feedback.kind}`;
  const next = $('btn-next');
  next.hidden = !state.roundOver;
  next.textContent = state.roundIndex + 1 >= ROUNDS_PER_GAME ? 'See results →' : 'Next round →';
}

function renderEnd(state) {
  const s = summary(state);
  $('end-score').textContent = String(s.score);
  $('stat-forged').textContent = `${s.forged}/${s.rounds}`;
  $('stat-combo').textContent = `×${s.bestCombo}`;
  $('stat-accuracy').textContent = `${Math.round(s.accuracy * 100)}%`;
  const chips = $('end-words');
  chips.textContent = '';
  s.words.forEach((word) => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = word;
    chips.appendChild(chip);
  });
  $('end-missed').textContent = s.missed.length > 0 ? `Missed: ${s.missed.join(', ')}` : 'Nothing missed — every clue found its word.';
}

export function render(state) {
  showScreen(state.screen);
  $('btn-mute').textContent = state.muted ? 'Sound: off' : 'Sound: on';
  if (state.screen === 'play' && state.round) renderPlay(state);
  if (state.screen === 'end') renderEnd(state);
}

// The tray's tile words in display order, for the 1–8 keyboard shortcuts.
export function trayOrder() {
  return trayTiles.slice();
}
