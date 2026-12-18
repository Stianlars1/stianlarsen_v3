# Stian Larsen portfolio V3

A Next.js and Payload CMS portfolio. Content is edited in /admin. Restore the
editorial database and its Blob store when provisioning a copy of the site.
Schema migrations alone do not include content.

## Publishing

- Create a Project, choose a category and upload the gallery in Media. The
  first image is the cover. You can also set an independent social image,
  theme-specific logos, a download link and an optional MP4 demo.
- Create a Resource once. Select its Project to list it on both the project
  page and Resources. Standalone entries need no project. Open source groups
  packages together while retaining their project links.
- Check Feature on homepage and set Position. Lower values come first.
  The two featured Catalog blocks on Home set the display limits and labels.
  Use {count} in a label to include the live total.
- The Products and Resources pages each have a Catalog block. Keep their
  slugs stable. Navigation controls the footer links. Publishing refreshes
  the site and sitemap without a deployment.
- The former code catalog and seed are retired. Do not replay old seeds over
  the editorial database. Existing public image paths are kept for old links.

## Required environment variables

Copy `.env.example` to `.env` and set:

- `DATABASE_URL` - the PostgreSQL connection string used by local and production
- `PAYLOAD_SECRET` - a long random secret used to sign Payload sessions
- `BLOB_READ_WRITE_TOKEN` - required on Vercel for persistent media uploads
- `NEXT_PUBLIC_SERVER_URL` - the public origin, for example `http://localhost:3000`

Do not commit `.env`.

## Commands

- `pnpm dev` - run Next.js and Payload locally
- `pnpm typecheck` - run TypeScript checks
- `pnpm lint` - run ESLint
- `pnpm build` - create a production build
- `pnpm generate:types` - regenerate Payload types
- `pnpm generate:importmap` - regenerate the Payload admin import map
- `pnpm migrate:create` - create a PostgreSQL migration
- `pnpm migrate` - apply pending PostgreSQL migrations
- `pnpm migrate:status` - inspect applied and pending PostgreSQL migrations
- `pnpm vercel-build` - apply pending migrations and build for Vercel

The database adapter is configured with schema push disabled. Schema changes
must go through migrations so the same database configuration can be used
safely in local and production environments.
