# Sleepover!

A ball sort game for children. Tap a tube to pick up the animals on top, tap another to drop them.
When a tube is full of the same animal, they fall asleep. When everyone sleeps, the level is done.

- 100 levels in ten chapters, from 2 kinds of animals to 9. The first three unfinished levels are always open.
  A finished chapter lights up its constellation.
- Hidden animals from level 41 and locked tubes from level 61.
- Help: free undo and hints, and from level 21 one extra tube per level.
- Three stars: finish, no extra tube, and few enough moves. Undo gives the move back.
- Works with touch, mouse and keyboard (Tab and Enter).

## Run

```
npm install
npm run dev        # http://localhost:5176
npm test           # unit tests, including that every level can be won
npm run test:e2e   # Playwright; first time: npx playwright install chromium webkit
```

## Change things

- `scripts/make-levels.mjs`: the table with difficulty per chapter. Run `npm run levels` after a change; it
  takes about 15 seconds and writes `src/constants/levels.ts`. New boards keep the stars already won.
- `src/constants/game.ts`: how many extra moves the third star allows, where the extra tube starts, hop speed.
- `src/components/AnimalFace.tsx` and `src/constants/animals.ts`: the animals.
- `src/utils/solver.ts`: finds solutions, for the level script, the hints and the stuck message.
