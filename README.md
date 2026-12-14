# Portfolio

An editable local recreation of [yivani.dev](https://yivani.dev/), captured December 14, 2026.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site includes `/`, `/projects`, `/legal`, and `/privacy`. For a production preview, use `npm run build` followed by `npm start`.

## GitHub Pages

1. Push the project, including `.github/workflows/pages.yml`, to the default branch (`master`).
2. Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Open **Actions → Deploy to GitHub Pages → Run workflow** and select `master`. Run it again whenever you want to publish an update.

The default site URL is `https://naufalahmadfauz.github.io/portofolio/`. The workflow reads the actual Pages URL at build time, including any custom domain.

To build the same static files locally, run `npm run build:pages` with Node.js 24 or later. It creates `out/` with HTML for each route, JavaScript, fonts, media, and responsive AVIF images. Serve that directory at `/portofolio/` or set `PAGES_URL` before building to target another URL. The workflow uploads `out/` directly; it stays out of Git.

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
