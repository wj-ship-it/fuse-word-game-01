// main.js — boot and wiring. Reads ?shot= for the deterministic screenshot
// states, otherwise starts a fresh game on the title screen. Owns the
// timer, the buttons and the keyboard; forge.js owns the rules, render.js
// owns the pixels, sound.js owns the noise.

import { newGame, startGame, selectTile, clearAnvil, nextRound, tick } from './forge.js';
import { render, trayOrder } from './render.js';
import { stateForShot } from './shots.js';
import { playSound } from './sound.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const state = shot ? stateForShot(params) : newGame(Math.random);

let timerId = null;

function handleEvent(event) {
  if (event) playSound(event, state.muted);
  render(state);
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    const event = tick(state, 100);
    if (event) handleEvent(event);
    else render(state);
  }, 100);
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

document.getElementById('btn-start').addEventListener('click', () => {
  handleEvent(startGame(state));
  startTimer();
});

document.getElementById('btn-next').addEventListener('click', () => {
  handleEvent(nextRound(state));
});

document.getElementById('btn-again').addEventListener('click', () => {
  handleEvent(startGame(state));
  startTimer();
});

document.getElementById('btn-mute').addEventListener('click', () => {
  state.muted = !state.muted;
  render(state);
});

document.getElementById('tray').addEventListener('click', (e) => {
  const btn = e.target.closest('.tile');
  if (!btn) return;
  handleEvent(selectTile(state, btn.dataset.tile));
});

for (const slotId of ['slot-0', 'slot-1']) {
  document.getElementById(slotId).addEventListener('click', () => {
    if (state.screen !== 'play' || state.roundOver) return;
    const tile = document.getElementById(slotId).textContent;
    if (tile) handleEvent(selectTile(state, tile));
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '8') {
    const order = trayOrder();
    const tile = order[Number(e.key) - 1];
    if (tile) handleEvent(selectTile(state, tile));
    return;
  }
  if (e.key === 'Backspace') {
    handleEvent(clearAnvil(state));
    e.preventDefault();
    return;
  }
  if (e.key === 'm' || e.key === 'M') {
    state.muted = !state.muted;
    render(state);
    return;
  }
  if (e.key === 'Enter') {
    if (state.screen === 'start') {
      handleEvent(startGame(state));
      startTimer();
    } else if (state.screen === 'play' && state.roundOver) {
      handleEvent(nextRound(state));
    } else if (state.screen === 'end') {
      handleEvent(startGame(state));
      startTimer();
    }
  }
});

render(state);
