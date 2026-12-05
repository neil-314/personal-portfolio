# Neil Pai | Portfolio

A concise, responsive personal portfolio covering selected projects, work experience, academic research, leadership, education, professional learning, photography, and interests.

**Live portfolio:** [neil-pai.vercel.app](https://neil-pai.vercel.app/)

## Run locally

The site is static and has no package-install step:

```sh
node build-public.mjs
python3 -m http.server 8000 --directory .vercel-public
```

Open http://localhost:8000.

## Site files

- `index.html` contains the portfolio and section navigation.
- `base.css` contains the responsive page styles.
- `assets/project-*.webp` contains project interface previews.
- `assets/certificates/` contains linked learning records.
- `build-public.mjs` copies only page assets into `.vercel-public`.

## Vercel

`vercel.json` builds the static site with `node build-public.mjs` and serves `.vercel-public`.