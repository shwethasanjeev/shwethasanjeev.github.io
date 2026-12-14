# shwethasanjeev.github.io

A messy desk you can poke at. Built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Run it

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Change it

- **Words:** `src/data/site.ts` has the headline, section text and everything the mug says.
- **Drawings and their reactions:** `src/components/DeskObject.astro`
- **Desk layout:** `src/components/Desk.astro`
- **Colours:** the top of `src/styles/global.css`

## Add photos

1. Copy photos into `pictures/`. Git ignores this folder, so originals are never uploaded.
2. Run `npm run photos`. It saves web-sized copies in `src/assets/photos/` with location and camera data removed. HEIC files need a Mac.
3. List the new files in `src/data/photos.ts`, with a description and an optional caption.

## Publish it

Changes are made on `feature/dev` and merged into `main` by pull request. Every push to `main` builds and publishes the site.

This needs **Settings > Pages > Source** set to **GitHub Actions** in the repo (one time only).
