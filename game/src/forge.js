// forge.js — the game's state machine: rounds, sparks, the timer, scoring
// and combos. It knows nothing about the DOM; render.js draws the state it
// returns, main.js turns its events into sounds. Pure logic, easy to test.
//
// A game: 10 rounds. Each round shows a clue and 8 tiles. The player puts
// two tiles on the anvil and they fuse at once. A fusion that makes the
// round's answer forges it and scores; any other pair is not a word and
// costs one spark. Three sparks per round, 30 seconds per round. Forge on
// the first try and the combo grows, multiplying the round's points.

import { ROUNDS, MASTER, findCompound, clueFor } from './words.js';
import {
  ROUNDS_PER_GAME,
  ROUND_SECONDS,
  SPARKS_PER_ROUND,
  POINTS_PER_LETTER,
  FIRST_TRY_BONUS,
  SPEED_POINTS_PER_SECOND,
  COMBO_CAP,
  TILES_PER_ROUND,
} from './config.js';
import { shuffle } from './random.js';

// A fresh game. `rand` shuffles each round's tray; pass a seeded generator
// for deterministic trays (screenshots), Math.random for real play.
export function newGame(rand) {
  const state = {
    screen: 'start',
    roundIndex: 0,
    round: null,
    anvil: [null, null],
    sparks: SPARKS_PER_ROUND,
    timeLeftMs: ROUND_SECONDS * 1000,
    score: 0,
    streak: 0,
    bestCombo: 0,
    forged: [],
    revealed: [],
    firstTries: 0,
    wrongThisRound: 0,
    feedback: { kind: 'info', text: 'Pick two tiles. If they fuse into a real word, you score.' },
    roundOver: false,
    muted: false,
  };
  state.rand = rand;
  return state;
}

// Deal a round: shuffle its tray, reset sparks, timer and the anvil.
export function startRound(state, index) {
  const def = ROUNDS[index];
  state.roundIndex = index;
  state.round = {
    answer: def.answer,
    clue: clueFor(def.answer),
    tiles: shuffle(def.tiles, state.rand).slice(0, TILES_PER_ROUND),
  };
  state.anvil = [null, null];
  state.sparks = SPARKS_PER_ROUND;
  state.timeLeftMs = ROUND_SECONDS * 1000;
  state.wrongThisRound = 0;
  state.roundOver = false;
  state.screen = 'play';
  state.feedback = { kind: 'info', text: `Round ${index + 1} of ${ROUNDS_PER_GAME} — forge the word the clue describes.` };
  return { type: 'roundStart' };
}

export function startGame(state) {
  state.score = 0;
  state.streak = 0;
  state.bestCombo = 0;
  state.forged = [];
  state.revealed = [];
  state.firstTries = 0;
  return startRound(state, 0);
}

// The player picks a tile from the tray (by its word). A tile already on the
// anvil comes back off; a tile on the tray goes to the first empty slot.
// Two tiles on the anvil fuse at once.
export function selectTile(state, tile) {
  if (state.screen !== 'play' || state.roundOver) return null;
  const slot = state.anvil.indexOf(tile);
  if (slot !== -1) {
    state.anvil[slot] = null;
    state.feedback = { kind: 'info', text: `${tile} back on the tray.` };
    return { type: 'click' };
  }
  const empty = state.anvil.indexOf(null);
  if (empty === -1) return null;
  state.anvil[empty] = tile;
  if (state.anvil[0] !== null && state.anvil[1] !== null) return attemptFuse(state);
  state.feedback = { kind: 'info', text: `${tile} is on the anvil. Pick one more tile to fuse.` };
  return { type: 'click' };
}

// Clear both anvil slots back to the tray.
export function clearAnvil(state) {
  if (state.screen !== 'play' || state.roundOver) return null;
  state.anvil = [null, null];
  state.feedback = { kind: 'info', text: 'Anvil cleared.' };
  return { type: 'click' };
}

// Fuse the two tiles on the anvil. Returns an event for sound and feedback.
export function attemptFuse(state) {
  const [first, second] = state.anvil;
  const hit = findCompound(first, second);
  if (hit && hit.word === state.round.answer) return forgeWord(state, hit);
  if (hit) {
    // A real word, but not the one the clue asks for. The tray is built so
    // this cannot happen; if it ever does, it costs nothing, only a nudge.
    state.anvil = [null, null];
    state.feedback = { kind: 'info', text: `${hit.word} is a real word — but not the one the clue asks for.` };
    return { type: 'click' };
  }
  state.anvil = [null, null];
  state.wrongThisRound += 1;
  state.streak = 0;
  state.sparks -= 1;
  if (state.sparks <= 0) return failRound(state, 'The sparks are gone.');
  state.feedback = { kind: 'wrong', text: `${first} + ${second} is not a word. One spark lost.` };
  return { type: 'wrong' };
}

// The pair made the round's answer: score it, record it, end the round.
function forgeWord(state, hit) {
  const word = hit.word;
  const firstTry = state.wrongThisRound === 0;
  const secondsLeft = Math.ceil(state.timeLeftMs / 1000);
  const base = word.length * POINTS_PER_LETTER;
  const speed = secondsLeft * SPEED_POINTS_PER_SECOND;
  const bonus = firstTry ? FIRST_TRY_BONUS : 0;
  if (firstTry) {
    state.streak = Math.min(state.streak + 1, COMBO_CAP);
    state.firstTries += 1;
  } else {
    state.streak = 0;
  }
  const mult = firstTry ? state.streak : 1;
  const points = (base + speed + bonus) * mult;
  state.bestCombo = Math.max(state.bestCombo, state.streak);
  state.score += points;
  state.forged.push({ word, points, firstTry });
  state.roundOver = true;
  state.feedback = {
    kind: 'forged',
    text: `${word} forged! +${points}  (${base} word + ${speed} speed${bonus ? ` + ${bonus} first try` : ''}${mult > 1 ? ` × ${mult} combo` : ''})`,
  };
  return { type: 'forged', word, points };
}

// The round is lost: show the answer, record it, end the round.
function failRound(state, why) {
  state.roundOver = true;
  state.streak = 0;
  state.revealed.push(state.round.answer);
  state.feedback = { kind: 'reveal', text: `${why} The word was ${state.round.answer}.` };
  return { type: 'reveal', word: state.round.answer };
}

// One timer tick (dtMs milliseconds). At zero the round times out.
export function tick(state, dtMs) {
  if (state.screen !== 'play' || state.roundOver) return null;
  state.timeLeftMs -= dtMs;
  if (state.timeLeftMs <= 0) {
    state.timeLeftMs = 0;
    return failRound(state, 'Time ran out.');
  }
  return null;
}

// Move on: next round, or the results screen after the last one.
export function nextRound(state) {
  if (!state.roundOver) return null;
  if (state.roundIndex + 1 >= ROUNDS_PER_GAME) {
    state.screen = 'end';
    state.feedback = { kind: 'info', text: '' };
    return { type: 'gameEnd' };
  }
  return startRound(state, state.roundIndex + 1);
}

// The end-of-game summary for the results screen.
export function summary(state) {
  return {
    score: state.score,
    forged: state.forged.length,
    rounds: ROUNDS_PER_GAME,
    bestCombo: state.bestCombo,
    accuracy: state.forged.length === 0 ? 0 : state.firstTries / state.forged.length,
    words: state.forged.map((f) => f.word),
    missed: state.revealed,
  };
}

// How many MASTER words the forge knows (shown on the title screen).
export function dictionarySize() {
  return MASTER.length;
}
