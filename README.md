# Neil Pai | Portfolio

A compact dark portfolio with a quiet Barça-inspired accent, a short scroll narrative, and separate pages for selected work, education, experience, and personal interests.

**Live portfolio:** [neil-pai.vercel.app](https://neil-pai.vercel.app/)

## Pages

- `index.html`: introduction, current work, recently completed work, background highlights, and personal links.
- `work.html`: IncomeLens, equity research, Monte Carlo simulation, photography, and thermal-efficiency research.
- `background.html`: education, experience, leadership, certifications, awards, and skills.
- `off-hours.html`: soccer, travel, photography, One Piece, and Pokémon.
- `base.css`: shared responsive design system.
- `assets/`: selected project previews and a linked certificate.

## Run locally

```sh
node build-public.mjs
python3 -m http.server 8000 --directory .vercel-public
```

Open http://localhost:8000.

## Deployment

`vercel.json` runs `node build-public.mjs` and serves the generated `.vercel-public` directory.
