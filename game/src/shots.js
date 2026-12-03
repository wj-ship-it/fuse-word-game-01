// shots.js — deterministic states for the screenshots. The game reads
// ?shot=start|play|end&seed=N and renders one fixed screen, so the
// screenshots are real renders of the app's own code, taken the same way
// every time. Real play never sees these states: no ?shot= means a fresh
// game on the title screen.

import { newGame, startRound } from './forge.js';
import { mulberry32 } from './random.js';

// Build the state for a screenshot. `query` is the page's URLSearchParams.
export function stateForShot(query) {
  const shot = query.get('shot') ?? 'start';
  const seed = Number(query.get('seed') ?? 1) || 1;
  const state = newGame(mulberry32(seed));
  if (shot === 'play') {
    // Mid-game: round 2 (SEAHORSE), one forge already banked, one tile on
    // the anvil, the score and combo showing.
    startRound(state, 1);
    state.score = 124;
    state.streak = 2;
    state.bestCombo = 2;
    state.forged = [{ word: 'SUNFLOWER', points: 124, firstTry: true }];
    state.firstTries = 1;
    state.timeLeftMs = 21000;
    state.sparks = 3;
    state.anvil = ['SEA', null];
    state.feedback = {
      kind: 'forged',
      text: 'SUNFLOWER forged! +124  (80 word + 24 speed + 20 first try)',
    };
  } else if (shot === 'end') {
    // The results screen after a finished game.
    state.screen = 'end';
    state.score = 847;
    state.streak = 0;
    state.bestCombo = 3;
    state.firstTries = 7;
    state.forged = [
      { word: 'SUNFLOWER', points: 124, firstTry: true },
      { word: 'SEAHORSE', points: 132, firstTry: true },
      { word: 'BUTTERFLY', points: 118, firstTry: true },
      { word: 'FIREWORK', points: 96, firstTry: false },
      { word: 'MOONLIGHT', points: 141, firstTry: true },
      { word: 'RAINBOW', points: 88, firstTry: true },
      { word: 'STARFISH', points: 104, firstTry: true },
      { word: 'SNOWMAN', points: 144, firstTry: true },
    ];
    state.revealed = ['CUPCAKE', 'KEYBOARD'];
  }
  return state;
}
