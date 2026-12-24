# Portfolio

My personal site: one static page built with Astro, TypeScript and plain CSS. There's no backend, no tracking and a little JavaScript, used to move between questions and play the film only while it's on screen.

## Run

It needs Node 24 (see `.nvmrc`).

```bash
nvm use
npm install
npm run dev        # http://localhost:4321, shows placeholders for missing media
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/ the way visitors see it, with placeholders hidden
```

## Where things live

| What | Where |
|---|---|
| The questions, answers and their order | `src/data/answers.ts` |
| The picture for each answer | `src/components/Picture.astro` |
| What opens behind "How it works" | `src/components/Details.astro` |
| Name, email, links, CV, team tools and the three numbers | `src/data/site.ts` |
| Project write-ups | `src/content/projects/*.md` |
| Experiments | `src/content/experiments/*.md` |
| Videos, images and posters | `src/media/<project>/` (see `MEDIA.md`) |
| Colours, layout and scrolling | `src/pages/index.astro` |
| Social preview image | `src/pages/og.png.ts`, rendered at build time |

## Add a question

1. Add an entry to `src/data/answers.ts`. Its place in the list is its place on the page. Leave out `more` if nothing opens.
2. Draw its picture in `Picture.astro` and give the panel a colour in `index.astro`.
3. If it has `more`, say what opens in `Details.astro`.

On a wide window one swipe, wheel turn or arrow key moves one question. On a phone the answers are a plain page.

## Deploy

The site lives at **https://guventmz.github.io**, served from the `guventmz/guventmz.github.io` repo.

- Every push to `main` builds the site and publishes it through `.github/workflows/deploy.yml` (GitHub Pages, source: GitHub Actions).
- To publish by hand, run the "Deploy to GitHub Pages" workflow from the Actions tab.
- `SITE_URL` and `BASE_PATH` are set in the workflow. A custom domain later only needs `SITE_URL` changed and the domain added under Settings → Pages.
