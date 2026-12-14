# Portfolio

An editable local recreation of [yivani.dev](https://yivani.dev/), captured December 14, 2026.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site includes `/`, `/projects`, `/legal`, and `/privacy`. For a production preview, use `npm run build` followed by `npm start`.

## GitHub Pages

Live site: [naufalahmadfauz.github.io/portofolio](https://naufalahmadfauz.github.io/portofolio/).

The editable source lives on `master`. GitHub Pages publishes the root of `gh-pages` whenever that branch is updated. Pushing `master` alone does not change the live site.

To publish an update, run `npm run build:pages` on `master` with Node.js 24 or later. Replace the published files on `gh-pages` with the contents of `out/`, including `.nojekyll`, and push that branch. The build pre-generates the responsive images and uses `/portofolio/` as its base path. Set `PAGES_URL` before building to target another URL.

The optional **Deploy to GitHub Pages** workflow requires switching **Settings → Pages → Source** to **GitHub Actions**. In that mode, run the workflow from `master` to build and publish directly.

## Editing

- `content/profile.ts` — profile, biography, social links, time zone, and tools
- `content/projects.ts` — catalog and featured order on the homepage
- `content/photos.ts` — gallery order, captions, and categories
- `content/activity.json` — local snapshot of the contribution grid
- `content/zones.ts` — section labels and depths
- `app/page.tsx` and `app/components/` — page copy, layout, and interactions
- `app/styles/` — theme, typography, and responsive styles
- `public/` — local photos, project images, video, icons, and fonts

The reference design, styles, copy, and media are from [Yivani](https://yivani.dev/legal#credits). The Berlin clock uses the browser's time. External project, profile, and email links keep their original destinations. Font licenses are in `public/fonts/`.
