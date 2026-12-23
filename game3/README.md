# Splat!

A coloring game for children. Pick a color on the right, tap a field with the same
number, and the paint is thrown onto the picture. Finish before the crayon runs out.

- 100 pictures in eight categories, each going from easy to hard. Each of the first six finished pictures colors in one letter of the title.
- Three clock speeds, or no clock at all. The clock starts with the first throw.
- Three stars: finish, at most one wrong throw, and a third of the time left (needs the clock).
- Works with touch, mouse and keyboard (number keys pick a color, Tab and Enter throw).

## Run

```
npm install
npm run dev        # http://localhost:5175
npm test           # unit tests
npm run test:e2e   # Playwright; first time: npx playwright install chromium webkit
```

## Change things

- `src/constants/pictures/`: the pictures by category, with drawing helpers in `shapes.ts`. Make a new one
  with `draw`, add it to the list at the end of the file, and run `npm run markers` to place its numbers.
- `src/constants/game.ts`: colors, time per field and star rules.
- `src/utils/paintEngine.ts`: the flying paint.
