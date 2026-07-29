# Stian Larsen portfolio V3

A Next.js and Payload CMS portfolio where published pages, navigation, footer
groups, identity content, and page blocks are managed in Payload.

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
- `pnpm seed` - idempotently seed confirmed portfolio content and media
- `pnpm vercel-build` - apply pending migrations and build for Vercel

The database adapter is configured with schema push disabled. Schema changes
must go through migrations so the same database configuration can be used
safely in local and production environments.
