# Repository Guidelines

## Ongoing LLM-Friendly Parity

This site ships both a human HTML UI and a parallel LLM-friendly Markdown surface generated at build time:

- `/llms.txt` (`src/pages/llms.txt.ts`) — site map and index following the [llms.txt](https://llmstxt.org/) specification
- `/llms-full.txt` (`src/pages/llms-full.txt.ts`) — concatenated Markdown content of all published posts
- `/index.md`, `/archive.md`, `/categories.md`, `/categories/[category].md`, `/tags.md`, `/tags/[tag].md`, and `/[...slug].md` — per-page Markdown twins formatted via `src/lib/llms.ts`
- `public/robots.txt` — crawler instructions referencing `/sitemap-index.xml` and `/llms.txt`

### Rules for Future Updates

- New or updated posts in `src/content/posts/`, categories, and tags are included automatically by the static endpoints on every build.
- Whenever you add a **new standalone page or content collection** (for example, wiring up `src/content/pages/` or adding a new route under `src/pages/`):
  1. Add a matching `.md.ts` endpoint (or `format*Markdown` helper in `src/lib/llms.ts`).
  2. Link the new `.md` URL in `formatLlmsTxt()` (and `formatLlmsFullTxt()` if it contains authored content).
  3. Pass `markdownUrl` to `BaseLayout` (or emit `<link rel="alternate" type="text/markdown" href="..." />` if the page does not use `BaseLayout`).
- Keep shared site metadata and external profile URLs in `src/consts.ts` so HTML and Markdown stay in sync.
- Run `npm run build` to verify both HTML and `.md` / `llms.txt` outputs compile cleanly.
