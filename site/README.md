# Games site

One page to pick a game from, together with all the games, as a folder of plain files.

```
npm run build      # builds the page and all games into dist/
npm run preview    # shows dist/ on http://localhost:5170
npm run pictures   # takes new pictures of the games (needs the preview running; then build again)
```

There is nothing to install here, but every game needs its own `npm install` first.

**Deploy:** every push to `main` publishes the site to GitHub Pages. `dist/` also works on any other static host, since all its addresses are relative.

**Add a game:** add it to `games.mjs` and put a square picture in `src/images/<slug>.jpg`.
