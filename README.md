# Neil Pai | Portfolio

A concise personal portfolio about mathematics, finance, software, and the interests that shape how I think.

**Live portfolio:** [neil-pai.vercel.app](https://neil-pai.vercel.app/)

## Pages

- `index.html`: introduction, current work, recent completions, and one featured project.
- `work.html`: active projects, completed projects, and research.
- `background.html`: education, experience, leadership, and certifications.
- `off-hours.html`: football, travel, wildlife photography, and other interests.
- `base.css`: shared responsive design system.
- `assets/`: project previews, portrait, and linked certificates.

## Run locally

```sh
node build-public.mjs
python3 -m http.server 8000 --directory .vercel-public
```

Open http://localhost:8000.

## Deployment

`vercel.json` runs `node build-public.mjs` and serves the generated `.vercel-public` directory.
