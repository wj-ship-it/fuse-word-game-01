# FUSE — the compound-word forge

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wj-ship-it/fuse-word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wj-ship-it/fuse-word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete word game you can actually play: **FUSE**, the compound-word forge. Read a clue, pick two word tiles, fuse them on the anvil into a real compound word. The twist: you never guess a word — you **build** it. The forge knows 60 words; every fusion must be a real one.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No install, no network — the game is static files under `game/`, served by any static HTTP server.

## How it plays

- **10 rounds.** Each round shows a clue ("a tiny fish with a horse's head") and a tray of 8 word tiles.
- **Pick two tiles** — click them, or press 1–8. They land on the anvil and fuse at once.
- **Forge the word** (`SEA` + `HORSE` = `SEAHORSE`) and score: longer words pay more, leftover seconds pay more, a first-try forge pays +20 and grows your combo (up to ×3).
- **A wrong fusion costs one spark.** Three sparks a round, 30 seconds a round. Run out of either and the answer is revealed.
- **The forge knows 60 words.** Every tray is built so exactly one pair fuses into the clue's word — brute-forcing burns sparks, reading the clue wins.

Controls: click tiles or press 1–8 · Backspace clears the anvil · Enter starts / moves on · M mutes the sounds.

## Files

- `game/index.html` — the page: title screen with the rules, the forge, the results screen.
- `game/src/words.js` — the 60-word dictionary and the ten rounds.
- `game/src/forge.js` — the rules: rounds, sparks, timer, scoring, combos.
- `game/src/render.js` — draws the state.
- `game/src/main.js` — boot, buttons, keyboard, timer.
- `game/src/shots.js` — deterministic screenshot states (`?shot=start|play|end`).
- `game/src/random.js` — seeded shuffle. `game/src/sound.js` — synthesized blips, no audio files. `game/src/config.js` — tuning. `game/src/style.css` — the forge's look.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `screenshots/` — three real renders of the game in a browser: the title screen, a round in progress, the results screen.
