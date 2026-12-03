// words.js — the forge's dictionary: every compound word the game knows,
// and the ten rounds the game plays. All words and clues are original,
// written for this game. The forge only accepts a fusion that is in MASTER;
// each round's tray is built so exactly one ordered pair fuses into the
// round's answer (checked by validate-words.mjs, outside the repo).

// One entry: the forged word, its two parts, and the clue the player sees.
export const MASTER = [
  { word: 'SUNFLOWER', parts: ['SUN', 'FLOWER'], clue: 'a tall yellow flower that follows the sun' },
  { word: 'SEAHORSE', parts: ['SEA', 'HORSE'], clue: 'a tiny fish with a horse’s head' },
  { word: 'BUTTERFLY', parts: ['BUTTER', 'FLY'], clue: 'an insect with painted wings' },
  { word: 'FIREWORK', parts: ['FIRE', 'WORK'], clue: 'a spark that paints the night sky' },
  { word: 'MOONLIGHT', parts: ['MOON', 'LIGHT'], clue: 'the sun’s silver echo at night' },
  { word: 'RAINBOW', parts: ['RAIN', 'BOW'], clue: 'a bridge of colour after the rain' },
  { word: 'STARFISH', parts: ['STAR', 'FISH'], clue: 'a star that lives on the sea floor' },
  { word: 'SNOWMAN', parts: ['SNOW', 'MAN'], clue: 'a winter friend built from snow' },
  { word: 'CUPCAKE', parts: ['CUP', 'CAKE'], clue: 'a little cake in a cup' },
  { word: 'BOOKWORM', parts: ['BOOK', 'WORM'], clue: 'a reader who never puts a book down' },
  { word: 'KEYBOARD', parts: ['KEY', 'BOARD'], clue: 'a piano for typing' },
  { word: 'WATERFALL', parts: ['WATER', 'FALL'], clue: 'a river that falls off a cliff' },
  { word: 'FOOTBALL', parts: ['FOOT', 'BALL'], clue: 'a game kicked with feet' },
  { word: 'HONEYMOON', parts: ['HONEY', 'MOON'], clue: 'a sweet trip after a wedding' },
  { word: 'POPCORN', parts: ['POP', 'CORN'], clue: 'corn that pops in the pan' },
  { word: 'SUNSET', parts: ['SUN', 'SET'], clue: 'the sun going down' },
  { word: 'TEACUP', parts: ['TEA', 'CUP'], clue: 'a small cup for tea' },
  { word: 'FIREFLY', parts: ['FIRE', 'FLY'], clue: 'a beetle that glows at night' },
  { word: 'SNOWFLAKE', parts: ['SNOW', 'FLAKE'], clue: 'a crystal that falls from winter clouds' },
  { word: 'DAYDREAM', parts: ['DAY', 'DREAM'], clue: 'a dream while you’re awake' },
  { word: 'SEASHELL', parts: ['SEA', 'SHELL'], clue: 'a home the sea leaves on the beach' },
  { word: 'SUNLIGHT', parts: ['SUN', 'LIGHT'], clue: 'daylight, straight from the sun' },
  { word: 'STARLIGHT', parts: ['STAR', 'LIGHT'], clue: 'the faint glow of distant suns' },
  { word: 'RAINCOAT', parts: ['RAIN', 'COAT'], clue: 'a coat that keeps the rain out' },
  { word: 'SNOWBALL', parts: ['SNOW', 'BALL'], clue: 'winter’s favourite throw' },
  { word: 'FOOTPRINT', parts: ['FOOT', 'PRINT'], clue: 'a mark your step leaves behind' },
  { word: 'BLACKBIRD', parts: ['BLACK', 'BIRD'], clue: 'a dark-feathered singer' },
  { word: 'LADYBUG', parts: ['LADY', 'BUG'], clue: 'a red beetle with black spots' },
  { word: 'JELLYFISH', parts: ['JELLY', 'FISH'], clue: 'a stinging umbrella that drifts in the sea' },
  { word: 'DRAGONFLY', parts: ['DRAGON', 'FLY'], clue: 'a glittering hunter over the pond' },
  { word: 'BIRTHDAY', parts: ['BIRTH', 'DAY'], clue: 'the day you arrived' },
  { word: 'PLAYGROUND', parts: ['PLAY', 'GROUND'], clue: 'where games live outdoors' },
  { word: 'BEDROOM', parts: ['BED', 'ROOM'], clue: 'where sleep lives' },
  { word: 'SUNSHINE', parts: ['SUN', 'SHINE'], clue: 'bright, warm daylight' },
  { word: 'MOONBEAM', parts: ['MOON', 'BEAM'], clue: 'a shaft of moonlight' },
  { word: 'FIREPLACE', parts: ['FIRE', 'PLACE'], clue: 'where the hearth burns' },
  { word: 'WATERMELON', parts: ['WATER', 'MELON'], clue: 'a giant green fruit, red inside' },
  { word: 'GRAPEFRUIT', parts: ['GRAPE', 'FRUIT'], clue: 'a big sour citrus' },
  { word: 'PINEAPPLE', parts: ['PINE', 'APPLE'], clue: 'a spiky tropical fruit' },
  { word: 'STRAWBERRY', parts: ['STRAW', 'BERRY'], clue: 'a red heart-shaped berry' },
  { word: 'BLUEBERRY', parts: ['BLUE', 'BERRY'], clue: 'a small blue fruit' },
  { word: 'BLACKBERRY', parts: ['BLACK', 'BERRY'], clue: 'a dark bramble fruit' },
  { word: 'BUTTERCUP', parts: ['BUTTER', 'CUP'], clue: 'a small yellow wildflower' },
  { word: 'TEAPOT', parts: ['TEA', 'POT'], clue: 'a pot that pours tea' },
  { word: 'CUPBOARD', parts: ['CUP', 'BOARD'], clue: 'a cabinet for cups and plates' },
  { word: 'DOORSTEP', parts: ['DOOR', 'STEP'], clue: 'the step at your front door' },
  { word: 'WINDOWSILL', parts: ['WINDOW', 'SILL'], clue: 'the ledge under a window' },
  { word: 'BOOKCASE', parts: ['BOOK', 'CASE'], clue: 'a shelf that holds books' },
  { word: 'NOTEBOOK', parts: ['NOTE', 'BOOK'], clue: 'paper bound for writing' },
  { word: 'KEYCHAIN', parts: ['KEY', 'CHAIN'], clue: 'a ring that keeps keys together' },
  { word: 'FOOTSTEP', parts: ['FOOT', 'STEP'], clue: 'the sound of a step' },
  { word: 'SUNBEAM', parts: ['SUN', 'BEAM'], clue: 'a ray of sunshine' },
  { word: 'MOONRISE', parts: ['MOON', 'RISE'], clue: 'the moon coming up' },
  { word: 'SUNRISE', parts: ['SUN', 'RISE'], clue: 'the sun coming up' },
  { word: 'DAYLIGHT', parts: ['DAY', 'LIGHT'], clue: 'light from the sun during the day' },
  { word: 'NIGHTFALL', parts: ['NIGHT', 'FALL'], clue: 'when darkness arrives' },
  { word: 'SEASIDE', parts: ['SEA', 'SIDE'], clue: 'the edge of the sea' },
  { word: 'SEASHORE', parts: ['SEA', 'SHORE'], clue: 'where the land meets the sea' },
  { word: 'SANDCASTLE', parts: ['SAND', 'CASTLE'], clue: 'a beach fort built from sand' },
  { word: 'SANDBOX', parts: ['SAND', 'BOX'], clue: 'a box of sand to play in' },
];

// Look a pair of tiles up in the dictionary. Order matters: SUN+FLOWER is a
// word, FLOWER+SUN is not. Returns the entry or null.
export function findCompound(first, second) {
  const joined = first + second;
  return MASTER.find((entry) => entry.word === joined) ?? null;
}

// The ten rounds. Each round names its answer (one MASTER entry) and the
// eight tiles on the tray: the answer's two parts plus six decoys. The decoys
// are chosen so no other ordered pair of the tray fuses into a MASTER word.
export const ROUNDS = [
  { answer: 'SUNFLOWER', tiles: ['SUN', 'FLOWER', 'MOON', 'CAKE', 'FIRE', 'BOOK', 'RAIN', 'STAR'] },
  { answer: 'SEAHORSE', tiles: ['SEA', 'HORSE', 'SAND', 'CORAL', 'MOON', 'CAKE', 'FIRE', 'STAR'] },
  { answer: 'BUTTERFLY', tiles: ['BUTTER', 'FLY', 'LADY', 'ROCK', 'JELLY', 'MOON', 'SNOW', 'CORN'] },
  { answer: 'FIREWORK', tiles: ['FIRE', 'WORK', 'POP', 'MOON', 'RAIN', 'CUP', 'BOOK', 'STAR'] },
  { answer: 'MOONLIGHT', tiles: ['MOON', 'LIGHT', 'FIRE', 'SEA', 'CUP', 'BOOK', 'SAND', 'CORN'] },
  { answer: 'RAINBOW', tiles: ['RAIN', 'BOW', 'SNOW', 'FIRE', 'CUP', 'CORN', 'SAND', 'LIGHT'] },
  { answer: 'STARFISH', tiles: ['STAR', 'FISH', 'CORAL', 'MOON', 'FIRE', 'CUP', 'BOOK', 'SAND'] },
  { answer: 'SNOWMAN', tiles: ['SNOW', 'MAN', 'FIRE', 'CUP', 'MOON', 'BOOK', 'CORN', 'SAND'] },
  { answer: 'CUPCAKE', tiles: ['CUP', 'CAKE', 'SAUCER', 'CANDLE', 'POP', 'MOON', 'FIRE', 'BOOK'] },
  { answer: 'KEYBOARD', tiles: ['KEY', 'BOARD', 'DOOR', 'MOON', 'FIRE', 'SAND', 'CORN', 'BOOK'] },
];

// The clue for a round's answer.
export function clueFor(answer) {
  return MASTER.find((entry) => entry.word === answer)?.clue ?? '';
}
