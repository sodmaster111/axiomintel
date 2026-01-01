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

## Environment

Copy `.env.example` to `.env` and fill in provider keys locally.

## Deploy

Web (Cloudflare Pages):

```bash
npm -w apps/web run build
npx wrangler pages deploy apps/web/dist --project-name axiomintel
```

Worker:

```bash
npm -w apps/worker run deploy
```

## Supabase

See `docs/supabase.md` for migration instructions.
