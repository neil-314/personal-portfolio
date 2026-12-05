# Neil Pai — Personal Portfolio

A simple, responsive portfolio featuring a short introduction, selected software and finance projects, a brief background section, and contact links.

**Live portfolio:** [neil-pai.vercel.app](https://neil-pai.vercel.app/)

## Run locally

The site is static and has no package-install step:

```sh
node build-public.mjs
python3 -m http.server 8000 --directory .vercel-public
```

Open http://localhost:8000.

## Site files

- `index.html` contains the page content and navigation.
- `base.css` contains all page styles and responsive layouts.
- `assets/` contains project preview images and the profile photo.
- `build-public.mjs` copies only the files used by the public page into `.vercel-public`.

## Vercel

`vercel.json` builds the static site with `node build-public.mjs` and serves `.vercel-public`.

The repository also retains source files from the earlier Tokyo portfolio experiment. They are not loaded or included in the public build.