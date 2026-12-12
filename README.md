# Portfolio

My personal site: one static page built with Astro, TypeScript and plain CSS. There's no backend, no tracking and about 1 kB of JavaScript, used to play videos only while they're on screen.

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
| Name, email, links, CV, and the "At Insider" list | `src/data/site.ts` |
| Featured projects | `src/content/projects/*.md` |
| Experiments | `src/content/experiments/*.md` |
| Videos, images and posters | `src/media/<project>/` (see `MEDIA.md`) |
| Colours, type scale and spacing | `src/styles/global.css` |
| Project figures | `src/components/KinLoop.astro`, `Diagram.astro`, `Moments.astro` |
| Social preview image | `src/pages/og.png.ts`, rendered at build time |

## Add a project

1. Copy `src/content/projects/popout.md` to a new file and edit the frontmatter.
   - `order` sets its number and position.
   - `figure` picks the drawing that explains it (`kin`, `desk` or `popout`; add a component for a new one).
   - `layout` (`phone` or `pair`) arranges its videos once they exist.
   - `story` holds four short lines: problem, built, hard, result.
   - `media` lists files under `src/media/`.
2. The Markdown body is the "How it works" list: three to five bold-led points.
3. Drop the media files in. The schema in `src/content.config.ts` fails the build if a field is missing.

An experiment is just frontmatter. `figure` picks one of the small drawings in `src/components/Figure.astro`.

## Media rule

A media item shows only when its file exists. Missing files appear as placeholders in `npm run dev` and are left out of the build.

Until a project has a recording, its figure fills the stage under the title. Once a recording exists, the video takes the stage and the figure moves below the four facts, so both stay on the page.

## Deploy

The site lives at **https://guventmz.github.io**, served from the `guventmz/guventmz.github.io` repo.

- Every push to `main` builds the site and publishes it through `.github/workflows/deploy.yml` (GitHub Pages, source: GitHub Actions).
- To publish by hand, run the "Deploy to GitHub Pages" workflow from the Actions tab.
- `SITE_URL` and `BASE_PATH` are set in the workflow. A custom domain later only needs `SITE_URL` changed and the domain added under Settings → Pages.
