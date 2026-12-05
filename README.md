# Neil Pai | Portfolio

A multi-page portfolio styled as personal field notes, with current work, selected projects and research, background, and personal interests.

**Live portfolio:** [neil-pai.vercel.app](https://neil-pai.vercel.app/)

## Run locally

The site is static and has no package-install step:

```sh
node build-public.mjs
python3 -m http.server 8000 --directory .vercel-public
```

Open http://localhost:8000.

## Pages and assets

- `index.html` is the home page with current work and recent completions.
- `work.html` contains projects and research.
- `background.html` contains experience, education, leadership, and courses.
- `off-hours.html` covers photography and personal interests.
- `base.css` contains shared styles and responsive layouts.
- `assets/` contains project previews, a profile image, and certificate records.
- `build-public.mjs` prepares the files served by Vercel.

## Vercel

`vercel.json` builds the site with `node build-public.mjs` and serves `.vercel-public`.