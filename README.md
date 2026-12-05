# Neil Pai | The Numbers Game

A finance and football-inspired portfolio with a matchday-style home page and separate pages for work, background, and off-pitch interests.

**Live portfolio:** [neil-pai.vercel.app](https://neil-pai.vercel.app/)

## Pages

- `index.html`: current work and recent completions.
- `work.html`: projects and research.
- `background.html`: experience, education, leadership, and certifications.
- `off-hours.html`: football, Barça, photography, and personal interests.
- `base.css`: shared styles.
- `assets/`: project previews, profile photo, and linked certificates.

## Run locally

```sh
node build-public.mjs
python3 -m http.server 8000 --directory .vercel-public
```

Open http://localhost:8000.

## Vercel

`vercel.json` builds the static site with `node build-public.mjs` and serves `.vercel-public`.