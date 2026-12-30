# joshuahoover.com

Personal blog migrated from WordPress to **Astro** and deployed on **Cloudflare** (Workers Static Assets).

## Features

- Minimalist editorial design with light/dark mode (`prefers-color-scheme` + persistent toggle)
- Exact WordPress permalink preservation via `permalink` frontmatter
- Chronological archive (`/archive/`), and categories & tags (`/categories/`, `/tags/`)
- Client-side search powered by **Pagefind** (`/search/`)
- RSS feed (`/rss.xml`) with automatic `/feed/` → `/rss.xml` redirect
- XML sitemap (`/sitemap-index.xml`) and `robots.txt` (`/robots.txt`)
- LLM-friendly site map and Markdown views (`/llms.txt`, `/llms-full.txt`, and `.md` endpoints for every post and index page), generated automatically on every build
- Automated Cloudflare deployment via GitHub Actions (`.github/workflows/deploy.yml`)

## Migrating Your WordPress Export

1. In WordPress admin, go to **Tools → Export → All content** and download the `.xml` file.
2. Run the importer (use `--clean` to remove the starter sample posts first):

```bash
npm run import:wp -- path/to/joshuahoover.wordpress.xml --clean
```

Optional flags:

- `--include-drafts` — imports draft/private/pending posts with `draft: true`
- `--download-media` — downloads referenced `wp-content/uploads/` images into `public/images/wp/` and rewrites URLs in Markdown

3. Rebuild and verify locally:

```bash
npm run build
npm run preview
```

## Deploying to Cloudflare

This repository reuses the same `cf` CLI deployment workflow as `snopees`:

1. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to **Settings → Secrets and variables → Actions** in GitHub.
2. Add `joshuahoover.com` to your Cloudflare account (if not already added) and update your domain registrar's nameservers to Cloudflare.
3. Push to `main` — GitHub Actions builds the Astro site + Pagefind index and deploys `./dist` to Cloudflare via `cloudflare.config.ts`.
