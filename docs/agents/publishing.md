# GitHub Pages checklist

Use the [README](../../README.md#github-pages) for build requirements.
Documentation-only changes stay on `master`.

## Build and preview

1. For a release, record the `master` commit and build from a clean checkout
   of that commit. Use a temporary detached worktree if unrelated edits are
   present. Run `npm ci` in fresh checkouts.
2. For a release, set `PAGES_URL` to the `html_url` returned by
   `gh api 'repos/{owner}/{repo}/pages'`. For a root preview, unset it.
   Run `npm run typecheck` and `npm run build:pages`. Require both to exit
   successfully. The
   [export script](../../scripts/build-pages.mjs) generates responsive images
   **after** the page build. Check `out/.nojekyll` and the generated images
   under `out/images/` before copying anything.
3. For the root site, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory out`
   and open `http://127.0.0.1:8000/`. For the project site only, mount
   `out/` at `/portofolio/` and open `http://127.0.0.1:8000/portofolio/`:

   ```sh
   preview=$(mktemp -d)
   ln -s "$PWD/out" "$preview/portofolio"
   python3 -m http.server 8000 --bind 127.0.0.1 --directory "$preview"
   ```

4. Run the [site checks](#site-checks) on the preview.
   Stop the server and remove any temporary link and directory after checking.
   For a preview-only request, remove any temporary worktree and finish here.

## Publish an approved release

1. Check `gh api 'repos/{owner}/{repo}/pages' --jq '{build_type,source,html_url}'`.
   Continue with branch publishing only for the expected URL and `gh-pages`
   at `/` (`legacy`). For `workflow`, follow the README's Actions instructions.
2. Fetch `origin`. Confirm `master` still points to the tested commit. Set
   `pages` to a new absolute path outside the checkout. Run
   `git worktree add "$pages" gh-pages`. Proceed only with a clean worktree
   at `origin/gh-pages`.
3. From the build checkout, mirror the complete export. The deletion step
   clears stale assets; the exclusion protects the worktree's Git metadata.

   ```sh
   rsync -ac --delete --exclude=/.git out/ "${pages:?}/"
   diff -qr --exclude=.git out/ "${pages:?}/"
   ```

4. Require an empty diff. Stage the export with `git -C "$pages" add -A`.
   Review the staged files for unintended changes or private material. Commit
   in the Pages worktree with the source SHA in the message. Record the Pages
   commit and run `git push --atomic origin master gh-pages`.

## Verify a deployment

1. Set `deploy` to the recorded Pages commit. To check the current release
   independently, fetch `origin` and use `git rev-parse origin/gh-pages`.
   Find the Pages run with `gh run list --branch gh-pages --commit "$deploy"`.
   For Actions publishing, use the run for the tested source commit instead.
2. Require `gh run watch <run-id> --exit-status` to succeed. Repeat the
   [site checks](#site-checks) on the live URL using the matching export.
3. Remove clean temporary worktrees. Report the source and deployment commits,
   the run result, and any differences on the live site.

## Site checks

- Open the homepage, Catalog, Legal, and Privacy directly under the base path.
  Match the served HTML, linked stylesheet, and changed assets byte for byte
  against the original `out/` or the recorded Pages commit. Rebuilding the
  same source can produce a different build ID.
- Run `node scripts/test-altitude.cjs "$home"` with the [browser setup](sky-motion.md)
  and the homepage URL including its trailing slash. Require all five stops,
  the Catalog return and old bookmarks to pass.
- Exercise the changed behavior in a browser. For Cirrus sky or image-loading
  changes, run the [sky motion checks](sky-motion.md) against this homepage.
