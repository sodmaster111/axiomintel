# AXIOMINTEL

MVP monorepo: Astro web, Cloudflare Worker API, and Supabase migrations.

## Structure

- `apps/web` Astro + MDX site
- `apps/worker` Cloudflare Worker API (Hono + TS)
- `supabase/migrations` SQL migrations
- `docs` project docs

## Local development

```bash
npm install
```

Web:

```bash
npm -w apps/web run dev
```

Worker:

```bash
npm -w apps/worker run dev
```

Build:

```bash
npm run build
```

## Content authoring

Add a post by creating an MDX file in `apps/web/src/content/posts` with frontmatter:

```mdx
---
title: "Post title"
description: "Short summary for lists and SEO (optional if excerpt is provided)."
excerpt: "Optional fallback summary if description is omitted."
pubDate: 2024-10-20
tags: ["ai", "ops"]
affiliate: false
---
```

Posts are sourced only from `apps/web/src/content/posts`.

### Tags

Tags are derived from the `tags` array in frontmatter. `/tags` lists all tags with counts, and `/tags/[tag]` lists posts by that tag in newest-first order.

### SEO

- RSS feed: `/feed.xml`
- Sitemap: `/sitemap-index.xml`

## Web commands

```bash
npm -w apps/web run dev
npm -w apps/web run build
```

## Affiliate banners

Edit `apps/web/content/affiliate-banners.json` to map tags to banners:

```json
{
  "default": {
    "title": "Default banner",
    "cta": "Call to action",
    "url": "https://example.com",
    "disclaimer": "Sponsored: disclosure text."
  },
  "ai": {
    "title": "AI picks",
    "cta": "See picks",
    "url": "https://example.com/ai",
    "disclaimer": "Sponsored: disclosure text."
  }
}
```

## Environment

Copy `.env.example` to `.env` and fill in provider keys locally.

## Deploy

Web (Cloudflare Pages):

```bash
npm -w apps/web run build
npx wrangler pages deploy apps/web/dist --project-name axiomintel
```

Web (GitHub Pages):

GitHub Pages deploys on push to `main` via `.github/workflows/deploy-pages.yml`.
Astro is configured with `site: https://sodmaster111.github.io` and `base: /axiomintel/`,
so local preview URLs include the base path.


Worker:

```bash
npm -w apps/worker run deploy
```

## Supabase

See `docs/supabase.md` for migration instructions.
