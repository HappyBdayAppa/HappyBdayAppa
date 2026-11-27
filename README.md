# Notes

A static one-page site. It needs no build step.

## Editing
- **All text lives in `js/content.js`.** Photos are referred to by ID (their file name in `images/lg/`, without `.jpg`).
- **New photos:** put the originals in `Dad/` and rerun the resize script. It writes `images/lg`, `images/sm` and `images/tile`, and strips location data.
- **Voice notes:** put them in `audio/`, then point `voices` (the shuffle jukebox) or `mom.audio` / `kids[].audio` at them. Use `.m4a` or `.mp3` so iPhones can play them.
- **Tab title:** `pageTitle` is kept as "Hello" on purpose. Change it on the day.
- **Preview locally:** `python -m http.server 8765`, then open http://localhost:8765.

## Hosting (GitHub Pages — loads in mainland China)
- `Dad/` (the full-size originals) and `.claude/` are git-ignored, so they never get uploaded.
- Push to a public repo with a plain name, then go to **Settings → Pages → Deploy from branch → main / (root)**.
- Before sharing, check the site loads from mainland China (e.g. a Globalping HTTP test from CN probes).
