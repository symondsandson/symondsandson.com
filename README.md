# Symonds & Son

The consultancy site lives in `site/`. It runs as static HTML, CSS and JavaScript with no build step. From the repository root, start a preview with

```sh
python3 -m http.server 4322 --bind 127.0.0.1 --directory site
```

Open http://127.0.0.1:4322/ in a browser. GitHub Pages serves the contents of `site/` from the root of the `gh-pages` branch. Keep `CNAME` and `.nojekyll` in the published tree. The legacy Middleman source remains in `source/` and the original client quotes in `data/clients.yml`.

The hero uses the original ten-second Muse clip in `site/assets/muse.mp4`. The browser loops it muted. `orbit.js` handles play and pause, respects reduced motion and data saving, and pauses playback when the hero leaves the viewport.

The About section uses `site/assets/josh-charming-avatar.png`. The header and footer use the original firm emblem. Newsreader, DM Sans and IBM Plex Mono are self-hosted with their licenses in `site/assets/fonts/`.
