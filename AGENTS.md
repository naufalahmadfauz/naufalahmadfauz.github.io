<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio

- Before exploring the codebase, read [domain docs](docs/agents/domain.md).
- Track issues and specs in [GitHub Issues](docs/agents/issue-tracker.md). For triage, use the [label map](docs/agents/triage-labels.md).
- For Surface sky edits or cloud animation bugs, follow the [mist and motion checks](docs/agents/sky-motion.md).
- For static previews, publishing, or deployment verification, follow the [GitHub Pages checklist](docs/agents/publishing.md).
- Keep raw screenshots, reference captures, HAR files, and résumés local in `ref/`. Confirm Git ignores the path before saving.
