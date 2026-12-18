# Naufal’s portfolio

Naufal Ahmad Fauzan’s backend and conversational AI projects, on a descent from Cirrus at 12,000 m to Alun-Alun Sumedang.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site includes `/`, `/projects`, `/legal`, and `/privacy`. For a production preview, use `npm run build` followed by `npm start`.

## GitHub Pages

The root build targets [naufalahmadfauz.github.io](https://naufalahmadfauz.github.io/). Until GitHub renames the repository to `naufalahmadfauz.github.io`, the [project site](https://naufalahmadfauz.github.io/portofolio/) needs a build with `PAGES_URL=https://naufalahmadfauz.github.io/portofolio/`.

The editable source lives on `master`. GitHub Pages publishes the root of `gh-pages` whenever that branch is updated. Pushing `master` alone does not change the live site.

To publish an update, run `npm run build:pages` on `master` with Node.js 24 or later. Replace the published files on `gh-pages` with the contents of `out/`, including `.nojekyll`, and push that branch. The build pre-generates responsive images. The root build also forwards old `/portofolio/` bookmarks. Follow the [publishing checklist](docs/agents/publishing.md) to verify the target and preview the export.

The optional **Deploy to GitHub Pages** workflow requires switching **Settings → Pages → Source** to **GitHub Actions**. In that mode, run the workflow from `master` to build and publish directly.

## Editing

- `content/profile.ts` — profile, biography, social links, time zone, and tools
- `content/projects.ts` — catalog and featured order on the homepage
- `content/activity.json` — snapshot of [Naufal’s public GitHub calendar](https://github.com/users/naufalahmadfauz/contributions), with daily counts and levels in date order from the first Sunday
- `content/layers.ts` — Layer names, anchors and Altitude stops
- `content/photos.ts` and `app/components/gallery.tsx` — inactive gallery, ready for a new collection
- `app/page.tsx` and `app/components/` — page copy, layout, and interactions
- `app/styles/` — theme, typography, and responsive styles
- `public/` — sky, avatar, project images, icons, social preview and fonts

This portfolio adapts an existing design. See the [original credits](https://github.com/naufalahmadfauz/portofolio/blob/cd35c9ccde7faac5ad919b2935f4119a47ff533b/README.md#editing), [software license](LICENSE), and [font licenses](public/fonts/).
