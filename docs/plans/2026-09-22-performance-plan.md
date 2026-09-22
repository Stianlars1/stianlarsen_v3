# Performance plan: instant navigation, cached rendering, fast images

Date: 2026-09-22. Baseline: `main` @ `afe5ebe`, Next 16.2.12, Payload 3.86.0, React 19.2.8.
Docs used: the version-matched Next docs bundled in `node_modules/next/dist/docs/` (Caching,
Revalidating, Instant navigation, `instant` segment config, Prefetching, Image), plus the installed
Payload and `@payloadcms/storage-vercel-blob` source.

Status (2026-09-22): **§0, Phase 0, Phase 1 Path A and Phase 2.1–2.2 are live** (deployed from
`main` @ `9d2585d`). **Phase 3, Phase 4 and Speed Insights are done on `feat/seo-and-polish`**, and
scheduled publishing is removed. Path B is ready on `perf/cache-components` but should not ship yet.
§7 logs the first round and §8 the second.

---

## 0. Security first (verified 2026-09-22)

- **Next 16.2.12 is vulnerable** to [GHSA-2xp9-vwfh-vxw4](https://github.com/vercel/next.js/security/advisories/GHSA-2xp9-vwfh-vxw4):
  critical (CVSS 9.5), unauthenticated remote code execution in the Image Optimization API when an
  attacker-controlled AVIF image is optimized (libheif via sharp).
  - Affected: every version `< 16.3.3`. Patched: **16.3.3**. There is no 16.2.x backport.
  - The patched releases turn AVIF optimization off ([August 2026 security release](https://nextjs.org/blog/august-2026-security-release)).
  - The advisory does not say whether Vercel-hosted optimization is exposed, so treat it as
    exposed. `next dev` and `next start` certainly are.
- **Your config widens the attack surface.** `images.remotePatterns` allows
  `*.public.blob.vercel-storage.com`, which matches **any** Vercel Blob store, including one an
  attacker controls. Pin it to your own store hostname. That also stops strangers from spending your
  image-transformation quota.
- **Payload.** Next 16.3 needs `@payloadcms/*` **≥ 3.87.1**; earlier versions silently break config
  hot-reload in dev because 16.3 renamed the HMR socket.
  - 3.88 moved the templates to 16.3.
  - **3.90.0 ships critical security fixes.** It needs `generate:types` and an additive migration
    (the `resetPasswordRequestedAt` column), and hardens uploads (stricter SVG/XML, a 50 MB multipart
    cap).
  - That migration runs against the shared production database, so it needs your explicit go-ahead.
- Do not enable AVIF (`images.formats`) until upstream ships a fixed libheif.

---

## 1. Measurements (production, `stianlarsenv3.vercel.app` = www.stianlarsen.com)

| Probe | Result |
| --- | --- |
| HTML TTFB, all 5 routes | 0.47-0.9 s warm, 1.5 s cold. `Cache-Control: private, no-cache, no-store`, `x-vercel-cache: MISS` on every request |
| Where it renders | `x-vercel-id: arn1::iad1::…`: edge in Stockholm, **function in Washington DC**. `vercel inspect`: every route, `_not-found` included, is a `λ` (20.5 MB) in `[iad1]` |
| Client navigation (`<Link>` click → RSC fetch) | 0.5 s warm, **2.0 s cold**, always `MISS`. The viewport prefetch response is **206 bytes**, so nothing useful is prefetched |
| Where the data is | dbhost.app on **Hetzner Helsinki** (traceroute hop `core31.hel1.hetzner.com`), no pooler |
| Image via Payload route `/api/media/file/…` | **3.6 s cold**, 90 ms warm (edge HIT, but only until the next deploy) |
| Same file from the Blob CDN directly | 450 ms cold, 70-110 ms warm |
| Headers on HTML | `accept-ch` + `critical-ch: Sec-CH-Prefers-Color-Scheme` (added by `withPayload` to every route) |
| Sitemap | 1.2 s TTFB, uncached (`force-dynamic`) |
| Admin (your editing experience) | `/admin/login` ~2.0 s TTFB warm. Trivial REST reads (`/api/pages?limit=1&depth=0`) 0.34-1.27 s |
| JS / CSS | ~141 KB br JS (app code ~12 KB), 3.4 KB br CSS: **not** the bottleneck |
| SEO head | No `og:image` on any page, `twitter:card=summary`, home `<title>` is "Home - Stian Larsen" and `og:title` is "Home" |

## 2. Root causes, ranked by impact

### Why navigation is not instant

1. **Every page is rendered on demand.** `export const dynamic = 'force-dynamic'` in
   `src/app/(frontend)/[[...segments]]/page.tsx:11` makes each view a function invocation plus
   3 parallel Payload queries (page at `depth: 2`, two globals at `depth: 2`) plus population
   round trips. Nothing is ever cached, so nothing can be served from the CDN.
2. **The function runs an ocean away from the database.** iad1 to Hetzner hel1 is ~90-100 ms per
   round trip, and a render needs several sequential ones. That is the ~470 ms TTFB floor.
3. **Dynamic pages are not prefetched.** Per the Prefetching guide, a dynamic route without
   `loading.js` is not prefetched and needs a server round trip on click, so even the `<Link>`s in
   the footer and back button wait ~0.5 s before anything changes.
4. **In-content internal links are plain `<a>`**: `IndexRow.tsx:47`, `Cards.tsx:25`,
   `CallToAction.tsx:13`. Those do full document reloads (new HTML, re-hydration).
5. **`Critical-CH` on public HTML.** When a critical client hint is missing from the first request,
   Chromium throws the response away and restarts the navigation, once per origin. That doubles the
   first document load for new Chrome visitors, and every Lighthouse, PageSpeed Insights and
   incognito run. Safari and Firefox are unaffected. Only the Payload admin uses the hint.
   Tracked upstream as [payload#17906](https://github.com/payloadcms/payload/issues/17906), still open.

### Why images take seconds on first paint

1. **Every image goes through a Payload function.** Without `disablePayloadAccessControl`, media
   URLs are `/api/media/file/<name>`. Per request the static handler runs `getFilePrefix` (a DB
   query to Helsinki from iad1), then `head()` against the Blob API, then a `no-store` fetch of the
   blob, then streams it. The image optimizer sits in front of that. Measured: 3.6 s cold.
2. **Image URLs change on every deploy.** `next/image` appends `&dpl=<deploymentId>` to relative
   `src` values only (`next/dist/shared/lib/image-loader.js:106`).
   - Vercel's docs say redeploys do not invalidate transformations: the key is a content hash for
     local sources and the absolute URL for remote ones.
   - The URL still changes, so browser caches and CDN edge entries start over after each deploy.
   - Unverified: whether Vercel re-fetches a function-served source (`/api/media/file/*`) to hash it.
     Check `x-vercel-cache` on `/_next/image` right after a deploy.
   - Remote Blob URLs carry no `dpl`, so neither kind of cache resets.
3. **Figures have no `sizes`.** Without `sizes`, next/image builds a `1x/2x` srcset from the
   intrinsic width. The /about portrait (1564 px) becomes `w=1920 1x, w=3840 2x`. It renders at
   **318×318** (`figure--small`), so a 2x screen downloads the full 1564 px original (49.5 KB WebP)
   when `w=640` (11.9 KB) would do: about 4× the bytes.
4. **The likely LCP image is lazy.** The /about figure sits near the top with `loading="lazy"` and
   no priority hint. `priority` (still used on the home avatar) is deprecated in Next 16 in favour of
   `preload` / `fetchPriority`.

### Smaller findings

- `src/app/sitemap.ts` is `force-dynamic` (1.2 s, uncached).
- `getPublishedSiteData` fetches everything at `depth: 2`. This matters less once rendering is
  cached, but it slows every rebuild and revalidation.
- Geist Mono is preloaded on every page but is not above the fold. Set `preload: false`.
- `x-powered-by: Next.js, Payload` is sent. Set `poweredByHeader: false`.
- **Latent bug:** `schedulePublish: true` on Pages queues `schedulePublish` jobs, but no jobs
  runner is configured (no `jobs.autoRun`, no cron), so scheduled publishes probably never fire in
  production. Check `payload_jobs` for rows that never completed.
- Favicon is a 34 KB `.ico` and there is no SVG or Apple touch icon. `resume.pdf` is 1.5 MB.
- `stianlarsen.com` → `www.stianlarsen.com` is a **307** (temporary). Make it permanent (308) in
  Vercel → Domains so the canonical `www` host consolidates search signals.

## 3. Target architecture

```
Visitor ──> Vercel CDN (arn1) ──> prerendered HTML + RSC payload      0 DB queries on the hot path
               │                     (Path A: static/ISR route; Path B: whole page is the static shell)
               └─ <Link> prefetch ──> same payloads, cached client-side ──> click = instant

/admin publish ──> Payload afterChange ──> revalidateTag('cms', { expire: 0 })
               ──> next request re-renders in arn1 (~10 ms to hel1) ──> CDN updated

<Image> ──> /_next/image?url=https://<store>.public.blob.vercel-storage.com/… ──> Blob CDN
            (no dpl, stable across deploys; WebP only, no AVIF, see §0)
```

Principles:

- **Static by default, invalidated on publish.** No page content depends on the request. Theme
  is client-side, and there are no users on the public site. The whole page is the static shell.
- **One cache tag (`cms`) for all CMS reads.** The site is a handful of pages that cross-reference
  each other (links embed slugs, blocks embed media, every page embeds both globals). Expiring
  everything on any publish is correct and costs a few renders. Per-document tags would only add ways
  to serve a stale cross-reference.
- **Suspense only where data really varies per request.** Today nothing does. The first candidate
  is draft preview: draft mode renders at request time, and on Path B it bypasses `use cache`
  automatically.
- **Compute next to the data.** Functions in arn1 (Stockholm), ~8-10 ms from Helsinki. arn1 is
  already the edge PoP for Norwegian visitors.

## 4. Phases

### Phase 0: security, infrastructure and config (low risk, no rendering change)

0.0 **Upgrade:** `next` and `eslint-config-next` to 16.3.3 or later, and all `@payloadcms/*` to one
    aligned version, at least 3.87.1 and ideally at least 3.90 (see §0). Run the 3.90 migration only
    after reading its generated UP SQL, with your go-ahead. In 16.3, `unstable_instant` becomes
    `instant`, and a Navigation Inspector replaces the 16.2 DevTools toggle.

0.1 **Function region to `arn1`.** Vercel → Project → Settings → Functions → Region, or
    `regions: ['arn1']` in `vercel.json` / `vercel.ts`. This also speeds up the Payload admin, which
    does several queries per view.

0.2 **Keep client hints on `/admin` only, and drop `x-powered-by`.** In `next.config.mjs`:

```js
const config = withPayload({ ...nextConfig, poweredByHeader: false })

/* withPayload sends Accept-CH + Critical-CH (Sec-CH-Prefers-Color-Scheme) on every route so the
   admin can theme itself on the server. On the public site Critical-CH makes Chromium retry the
   first navigation to attach the hint: a full extra round trip. Keep it on /admin only. */
export default {
  ...config,
  async headers() {
    const rules = await config.headers()
    return rules.map((rule) =>
      rule.source === '/:path*' ? { ...rule, source: '/admin/:path*' } : rule,
    )
  },
}
```

0.3 **Serve media straight from the Blob CDN.** In `src/payload.config.ts`, set
    `collections.media.disablePayloadAccessControl: true`. Media already has `read: () => true`, so
    no protection is lost. URLs are computed in the plugin's `afterRead` hook, so **no data
    migration** is needed. Simplify `resolveMediaSource` in `src/lib/cms/media.ts` to return
    `media.url`. `remotePatterns` must allow your store host, pinned in 0.4.
    Optional: add a permanent redirect `/api/media/file/:file` → `https://<store>.public.blob.vercel-storage.com/:file`
    for old URLs that crawlers or social caches picked up. The static handler stops serving them
    once the flag is on.

0.4 **Pin `images.remotePatterns` to your own Blob store**, e.g.
    `{ protocol: 'https', hostname: '<storeId>.public.blob.vercel-storage.com' }`. The store id is
    public: it appears in every file URL. The current wildcard lets any Blob store through your
    optimizer. **No AVIF** until libheif is fixed (§0).

0.5 Geist Mono: `preload: false` in `src/app/(frontend)/layout.tsx`.

### Phase 1: static rendering and instant navigation (the core)

There are two ways to get there. Both give CDN-served HTML, fully prefetched routes, instant clicks
and freshness on publish. Steps 1.3, 1.5, 1.6 and 1.7 apply to both.

**Path A (recommended now): the previous caching model.** This is what Payload's own
`templates/website` does.

- A1. Remove `force-dynamic` from the page and from `sitemap.ts`. The route reads no request-time
  data, so it becomes static. The Prefetching guide says static pages are prefetched in full, with
  no server round trip on click.
- A2. `generateStaticParams`, as in 1.3.
- A3. Wrap the getters in `unstable_cache(fn, [key], { tags: [CMS_TAG] })`. Then
  `revalidateTag(CMS_TAG, { expire: 0 })` expires both the data and every route that used it.
- A4. Revalidation hooks, as in 1.5.

Why A: the site has no per-request content, so Partial Prerendering has nothing to split, and A
gives the same result for visitors with **zero admin risk**. A is also shaped so that B later is a
mechanical swap: `unstable_cache` becomes `'use cache'` + `cacheTag(CMS_TAG)`, with the same tag and
the same hooks.

**Path B: Cache Components** (`cacheComponents`, `'use cache'`, `instant`). Adopt it once Payload
declares full support, or after a preview deployment shows the admin is clean. Payload's docs say
it can be enabled without admin errors but do not guarantee full compatibility. Open issues:
- [#15893](https://github.com/payloadcms/payload/issues/15893): "Create New" makes **two drafts**
  with autosave on Vercel, which is your exact configuration.
- [#16270](https://github.com/payloadcms/payload/issues/16270): the media picker sometimes reloads the
  page.
- Known leftovers: a grey flash on hard refresh, and admin `notFound()` returning HTTP 200.

1.1 (B) `next.config.mjs`: `cacheComponents: true`. On 16.2, also set
    `experimental.instantNavigationDevToolsToggle: true`; 16.3 has the Navigation Inspector instead.
    With the flag on, `withPayload` sets `PAYLOAD_CACHE_COMPONENTS_ENABLED`, and the Payload
    `RootLayout` wraps the admin in `<Suspense>`. Remove `force-dynamic` from the page and from
    `sitemap.ts`. Optional on 16.3: `partialPrefetching: true`.

1.2 (B) **Cached data layer.** Replace `React.cache` in `src/lib/cms/data.ts` with `'use cache'`
    functions. Path A uses the same shape with `unstable_cache`. Put the tag in a dependency-free `src/lib/cms/tags.ts`. The Payload hooks import it,
    and importing `data.ts` from collection configs would create a cycle through `@payload-config`.

```ts
export async function getPage(slug?: string) {
  'use cache'
  cacheLife('max')
  cacheTag(CMS_TAG)
  const payload = await getPayload({ config })
  // same query as today, split out of getPublishedSiteData
}
// getSiteSettings(), getNavigation(), getPublishedPages({ includeNoIndex }): same shape
```

1.3 **Prerender every published page.** In the catch-all page, add `generateStaticParams` that
    returns all published slugs, including `noIndex` pages, with home as the empty segment. Check the
    root param shape at build: the docs show `['']` for an optional catch-all root. Pages created in
    `/admin` after a build render on first request and are then kept, so no deploy is needed.

1.4 (B) Instant-navigation validation on the catch-all page: `export const unstable_instant =
    { prefetch: 'static' }` on 16.2, or `export const instant = true` on 16.3, where validation runs
    in dev only. Next checks that every entry point produces an instant static shell. Inspect the
    result with Instant Navs on 16.2 or the Navigation Inspector on 16.3.

1.5 **Revalidate from Payload.** New `src/cms/hooks/revalidate.ts`:
    - Pages `afterChange` / `afterDelete`: expire only when a change touches the public site, meaning
      `doc._status === 'published' || previousDoc?._status === 'published'`. Autosave writes drafts
      every ~600 ms and must not trigger renders.
    - Both globals and Media: `afterChange` / `afterDelete`.
    - Guard with `req.context.disableRevalidate`. `src/seed.ts` passes that context, because it
      runs outside Next, where `revalidateTag` throws.
    - Use `revalidateTag(CMS_TAG, { expire: 0 })`. Hooks run in Route Handler context, where
      `updateTag` is not allowed. `{ expire: 0 }` means the next visit (usually you checking your
      publish) waits for fresh content. `'max'` would serve one stale view first.

1.6 **Internal links go through `next/link`.** Add a small `CMSLink` that renders `<Link>` for
    internal hrefs and `<a>` otherwise, and use it in `IndexRow`, `Cards` and `CallToAction`. Note that
    `/resume.pdf` starts with `/` but is a file and must stay a plain `<a>`.

1.7 Optional structural step: move `SiteShell` (ThemeScript, skip link, chrome, footer) into
    `(frontend)/layout.tsx`, fetching globals there through the cached getters. The shell then renders
    once, and Next 16's layout deduplication stops re-sending it with every page payload. The
    `isHome` checks become `usePathname()` in the two small client bits.

Behaviour change on Path B only: with Cache Components, routes are kept in React `<Activity>` instead
of unmounting. For example, the "Show all packages" state in `RevealList` survives back/forward.
That is probably desirable here.

### Phase 2: image pipeline

2.1 `Figure`: add `sizes`. The column is 660 px of content inside 24 px gutters (page max 708 px).
    Full width: `(max-width: 708px) calc(100vw - 48px), 660px`. Small:
    `(max-width: 368px) calc(100vw - 48px), 320px`. Fixed 32/40/44 px thumbs stay on `1x/2x`,
    which is already correct.
2.2 Priority for the above-the-fold figure: `fetchPriority="high"`, plus `loading="eager"` when it
    is not a light/dark pair, because eager would load both. Replace the deprecated `priority` on
    the home avatar.
2.3 Optional: use Payload's generated `sizes.content` (1280 w) as the optimizer source for figures.
    1280 px nearly covers a 660 px column at 2x (1320), and a smaller source means a faster first
    transform.
2.4 Optional: blur placeholders. Add a `blurDataURL` field on Media, generated with sharp in
    `beforeChange` (~200 bytes each). This needs one additive migration.

### Phase 3: SEO and metadata

3.1 Home: `title: { absolute: … }` so it is not "Home - Stian Larsen". Use the templated title
    for `og:title`. Set `og:locale` to `en_US` or `en_GB`, and add `twitter.creator: '@stianlarsen_'`.
3.2 **Generated OG cards**: `opengraph-image.tsx` in the catch-all using `next/og` with Geist:
    title and description on the site canvas. It is prerendered and expired by the same `cms` tag.
    File-based OG takes priority over `generateMetadata`, so render the CMS `meta.image` inside the
    card when one is set.
3.3 Icons: `app/icon.svg` plus `apple-icon.png`, and slim the 34 KB `favicon.ico`.
3.4 JSON-LD: `ProfilePage` on /about and `BreadcrumbList` on subpages, next to the existing
    Person/WebSite/WebPage graph.
3.5 Sitemap reads the cached `getPublishedPages()`. It becomes static and expires on publish.

### Phase 4: developer experience

4.1 Drop `--webpack` from `dev` and `build`.
    - Payload has supported Turbopack production builds since 3.68: an earlier attempt was pulled in
      3.65 over bundle size, and 3.68 restored it. `withPayload` marks drizzle-kit, sharp, libsql and
      pino as server externals.
    - 16.3 turns on the Turbopack build cache by default.
    - The research found no evidence-based reason to keep webpack. Compare function size before and
      after switching.
4.2 The 16.3 upgrade itself is now in 0.0 because of the security fix.
4.3 Dev never prefetches (prefetch runs in production only). Judge "instant" on a preview
    deployment or `next build && next start`, not on `next dev`.

### Phase 5: new features (pick any)

- **Directional view transitions** (16.2 adds `transitionTypes` on `<Link>`): back slides one way
  and forward the other, in 150-200 ms. Reduced motion turns them off. View transitions use
  keyframes on pseudo-elements, which bends the "transitions, not keyframes" motion rule, so this is
  your call.
- **Live Preview in /admin** with draft mode. Cached functions re-run automatically while draft mode
  is on, so public caching is untouched.
- **Scheduled publishing that fires**: a Vercel Cron job calls `/api/payload-jobs/run` with a
  `CRON_SECRET` check in `jobs.access.run`. Hobby crons are limited to daily runs.
- **Live stats on open-source rows** (GitHub stars or npm weekly downloads) via `'use cache'` +
  `cacheLife('hours')`. They stay in the static shell and cost nothing per request. This is where
  `use cache` pays off beyond CMS data.
- **`/llms.txt`** generated from CMS content, cached under the same tag, so AI assistants can read
  the portfolio.
- **Proof it worked**: Vercel Speed Insights for real-user LCP/INP before and after, and an
  `@next/playwright` `instant()` test for home → work.

## 5. Verification checklist (per phase)

- `pnpm typecheck && pnpm lint && pnpm build`. The build output must show the catch-all as
  prerendered (SSG/ISR on Path A, a static shell on Path B). Path B must also show no
  "blocking route" errors for `/admin` or `/api`.
- Path B only: on a **preview deployment**, "Create New" on Pages must create exactly one draft
  ([#15893](https://github.com/payloadcms/payload/issues/15893)), and the media picker must not
  reload the page.
- Production headers: `x-vercel-cache: HIT` or `PRERENDER` on pages, `x-vercel-id: …::arn1::…`,
  no `critical-ch` on public HTML.
- Image URLs point at your own `<storeId>.public.blob.vercel-storage.com` with no `dpl`. A foreign
  Blob host returns 400 from `/_next/image`. Re-time a cold variant.
- Publish a change in /admin, then reload: the new content appears on the next request. An
  autosaved draft must not change the public page.
- Instant navigation. Both paths: on production, clicking home → work fires **no** network request,
  because the page was prefetched. Path B also: the Instant Navs panel (16.2) or the Navigation
  Inspector (16.3) shows the full page with no fallback.
- Admin smoke test: upload media, "use existing" drawer, publish, and a global save.
  (See memory: never set Payload `serverURL`.)

## 6. Decisions for you

0. **Path A now, B later** (recommended), or go straight to B and accept the open Payload admin
   issues, which you would test on a preview deployment first?
0b. Go-ahead for the Next 16.3.3 + Payload ≥ 3.90 upgrade, including the additive 3.90 migration on
   the shared production database.
1. Revalidation freshness: `{ expire: 0 }` (the next visit sees your publish) or `'max'` (one
   stale view first). The plan assumes `{ expire: 0 }`.
2. Which hrefs count as internal for `<Link>`: paths only, same-origin absolute URLs too, and how to
   treat file paths and `#anchors`.
3. Which image gets `fetchPriority="high"`: the first figure within the first N blocks? What N?
4. View transitions: yes or no, given the motion rules.
5. Vercel plan (Hobby or Pro). This affects cron frequency for scheduled publishing.

## 7. Implementation log (2026-09-22, branch `perf/instant-navigation`)

### Done

- §0: `next` 16.3.6, `eslint-config-next` 16.3.6, all `@payloadcms/*` + `payload` 3.90.1, and
  `sharp` 0.35.4 (dependency and override; next 16.3.6 requires `^0.35.4`). Types regenerated. The
  import map was unchanged.
- Migration `20260922_175605_payload_3_90_upgrade` is purely additive: two nullable columns,
  `users.reset_password_requested_at` and `media._objectkey`.
  - **It has not been applied to production.** `vercel-build` (`pnpm migrate && pnpm build`) applies
    it on the next deploy.
  - Payload 3.90 selects `media._objectkey`, so any build or `next dev` against the production
    database fails until the migration has run there.
- Phase 0:
  - `vercel.json` sets `regions: ["arn1"]`.
  - Client hints are scoped to `/admin/:path*`, and `poweredByHeader` is false.
  - `disablePayloadAccessControl: true` on media.
  - `remotePatterns` is pinned to the store host, derived from the token.
  - Permanent redirect `/api/media/file/:file` → Blob.
  - Geist Mono is no longer preloaded.
- Phase 1, Path A:
  - `CMS_TAG` lives in `src/lib/cms/tags.ts`.
  - `unstable_cache` getters include the deployment id in their keys, so the data cache never
    carries data across deployments.
  - Payload hooks: `src/cms/hooks/revalidate.ts` (draft-aware for Pages), wired into Pages, Media and
    both globals. The seed passes `disableRevalidate`.
  - `generateStaticParams`; `force-dynamic` is removed from the page and the sitemap.
  - `SmartLink` is used for rows, cards and calls to action, plus a rich-text link converter.
    - Prose links such as "See more projects" → `/work` used to be full page reloads.
    - Internal doc links used to render `href="#"`.
- Phase 2.1–2.2: `Figure` gets `sizes` and `fetchPriority`/`eager` for the first figure within the
  first 3 blocks, and the avatar uses `loading="eager"` instead of the deprecated `priority`.

### Verified locally

No production reads or writes. Auto mode blocks direct production database reads; they were not
needed.

- **Migration:** up, down and up again on a throwaway Postgres 17 (Homebrew, port 55432) in the
  session scratchpad.
- **Test database:** the scratch database was seeded with `pnpm seed`. The media rows were
  pre-inserted so `ensureMedia` found them by alt; they point at filenames already public on the
  Blob CDN, so nothing was uploaded.
- **Build:**
  - `pnpm typecheck` passes. `pnpm lint` shows 0 errors; the only warnings are unused `payload`/`req`
    arguments in generated migrations, as before.
  - `pnpm build` routes: the catch-all is `●` SSG (5 paths), and `/_not-found`, `/sitemap.xml` and
    `/robots.txt` are `○` static.
  - Every page's `.meta` carries the `cms` tag.
- **`next start`:**
  - Pages: `x-nextjs-cache: HIT`, `s-maxage=31536000`, TTFB 3–5 ms.
  - No `critical-ch` or `x-powered-by` on pages; `/admin` keeps its hints.
  - The legacy media URL returns a 308 to Blob.
- **Prefetch payload for `/work`:** 22 KB (page segment) and 23 KB (`_full`), against **206 B** on
  production today.
- **Navigation:**
  - Footer, call-to-action and prose links navigate client-side: a marker on `window` survives, and
    there is no document request.
  - Click to render: 33–36 ms locally.
- **Images:**
  - All images come from Blob with no `dpl`.
  - /about at 1440 px, 2x: the browser picks `w=640`, 11.6 KB; it was `w=3840`, 49.5 KB.
  - Logos stay lazy.
- **Admin:** renders on 3.90.1 + 16.3.6 (create-first-user on the empty users table). No server or
  console errors.

### Not verified. Do these on the first preview or production deploy

1. The deploy runs the migration: check the build log for `Migrated: 20260922_175605_payload_3_90_upgrade`.
2. `x-vercel-id` shows `::arn1::`. Pages show `x-vercel-cache: HIT` or `PRERENDER`.
3. Publish a text change in /admin. The next page load shows it (revalidation hook). An autosaved
   draft must not change the public page. This needs a login, so it could not be tested locally.
4. `/_next/image` URLs point at your Blob host with no `dpl`. Time a cold variant.
5. Chrome DevTools on production: clicking a footer link fires no network request, because the page
   was prefetched.

### Still open (not started)

1.7 (shell into layout), 2.3/2.4, Phase 3 (SEO: home title, OG cards, icons, JSON-LD), Phase 4
(Turbopack), Phase 5 (features), the `schedulePublish` runner, and apex → www 308 (Vercel Domains
setting).

## 8. Second round (2026-09-22, branch `feat/seo-and-polish`)

Deployed: round one went live as `dpl_75zf8j6zzBAJc7tbseKimMcDnrDs` (arn1). Measured on production:
pages 28–31 ms at the edge (`PRERENDER`/`HIT`), prefetch payloads 13–24 KB (were 206 B), cold
optimized images 0.37–0.59 s (were 3.6 s), `/admin/login` 137–167 ms (was ~2 s).

### Done

- **Scheduled publishing removed.** Nothing ran Payload's job queue on Vercel, so scheduled
  publishes never fired. Removing `schedulePublish` removes the only job task and with it the
  `payload-jobs` collection. Migration `20260922_193649_remove_schedule_publish` **drops**
  `payload_jobs`, `payload_jobs_log` and their three enums (tested up/down/up on scratch).
  `/api/payload-jobs/run` now returns 404.
- **Phase 3 (SEO):**
  - One title for `<title>`, `og:title` and `twitter:title` (`src/lib/cms/seo.ts`). Home reads
    "Stian Larsen - Full Stack Developer" (was "Home - Stian Larsen").
  - `og:locale` `en_US`, `summary_large_image`, `twitter:creator`/`site` taken from the X link.
  - Share cards: `app/(frontend)/og/[slug]/route.tsx`, 1200×630, prerendered (●), tagged `cms`,
    Geist 400/500 as static TTFs in `src/assets/fonts` (traced into the function). A CMS meta
    image still wins. The `og:image` URL carries `?v=<fingerprint>` of the card content; every
    fingerprint is served from the one prerendered card (`x-nextjs-cache: HIT`).
  - Heading clamps to 1 line and description to 3 (4 on home), so a 180-character description
    cannot overflow.
  - JSON-LD: `ProfilePage` (mainEntity Person) on `/about`, `BreadcrumbList` on subpages.
  - Icons from the original 1200 px avatar: `favicon.ico` 16/32/48 PNG frames (7 KB, was 34 KB),
    `(frontend)/icon.png` 192 px, `(frontend)/apple-icon.png` 180 px on the canvas colour. No SVG:
    the avatar is raster.
- **Speed Insights:** `@vercel/speed-insights` 2.0.0 in the frontend layout (already enabled on
  the project; `/_vercel/speed-insights/script.js` returns 200 in production).
- **Phase 4 (Turbopack):** `--webpack` dropped from `dev` and `build`. Local build step 36 s → 14 s,
  no compile warnings, same route table. Traced function sizes grow: pages +2%, OG/API +6%,
  admin +16%. `next dev` is ready in 0.3 s and serves pages, cards, admin and API.

### Path B, prepared but not merged (`perf/cache-components`)

`cacheComponents: true`, `'use cache'` + `cacheTag(cms)` + `cacheLife('max')` getters, and the share
card caches its finished PNG. Verified locally: pages have no postponed state (fully static),
unknown slugs still return 404, cards are static, admin renders, client navigation is 27 ms.
**Hold it** until Payload closes [#15893](https://github.com/payloadcms/payload/issues/15893)
(duplicate drafts on "Create New" with autosave, Vercel only) and
[#16270](https://github.com/payloadcms/payload/issues/16270) (media selection reloads the edit view
and loses changes). Both are open as of 2026-09-22 and neither can be reproduced without a login.

### Not done

- **Apex → www 308.** `stianlarsen.com` is a domain-level **307**. Changing it via `vercel api`
  was blocked by the auto-mode permission guard (domain changes). Set it in Vercel → Domains.
