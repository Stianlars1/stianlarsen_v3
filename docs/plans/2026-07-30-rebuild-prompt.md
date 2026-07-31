# Rebuild prompt - stianlarsen_v3 layout + block system

Copy everything below the line into a fresh chat.

---

## Context

Repo: `/Users/stian/Developer/nettsider/stian_larsen/stianlarsen_v3`
Stack: Next.js 16 (App Router, webpack - Turbopack is deliberately opted out) + Payload CMS 3.86 + Postgres. Live at stianlarsenv3.vercel.app. pnpm 10.27.0.
Branch `main` is at `ecd9b15` and clean. A previous design pass is archived on branch `archive/graphics-pass` (`122b4f9`) - do not build on it, but you may read it for reference.

**There is no local database.** `DATABASE_URL` in both `.env.local` and `.env.production` points at the same remote Postgres host, and `push: false` is set in `src/payload.config.ts:45`. Local development, migrations and seeding all run against the live database. Treat every migration as production. Never print an env value.

Routing:
- `src/app/(frontend)/[[...segments]]/page.tsx` - one optional catch-all serving `/` and every subpage. `force-dynamic`. Reads the `pages` collection plus the `site-settings`, `navigation` and `footer` globals through `getPublishedSiteData` in `src/lib/cms/data.ts:19` at `depth: 2`. Home is matched by `isHome === true`, subpages by slug, both filtered to `_status === published`.
- `src/app/(frontend)/design-preview/page.tsx` renders every block through `BlockRenderer` from in-memory fixtures with **no database access** (dev only - it `notFound()`s in production). Use this while building blocks; it is much faster than seeding.
- Admin at `/admin`, REST at `/api`, both under `src/app/(payload)/`.

Fonts are already local via `next/font/local`: Geist Sans and Geist Mono from `public/fonts/`, exposed as `--font-sans` and `--font-mono` in `src/app/(frontend)/layout.tsx:9-21`. The reference sites use Inter; we keep Geist. Verify the metrics still work at 16px before assuming my numbers transfer.

I am the owner. I am Norwegian; site copy is English. Talk to me in Norwegian, write code and commits in English.

## What went wrong before, so you do not repeat it

The previous pass built a decorative layer - SVG "board" graphics, hero fields, section dividers, bento card artwork, alternating black/white full-bleed surface bands - on top of a layout whose bones were wrong. The home page ended up 8176px tall, with a left identity rail that sat empty for 7000px while content was squeezed into a ~370px column inside a 1440px viewport. Section widths jumped `content -> narrow -> wide -> wide -> content -> wide -> wide -> content` and surfaces flipped polarity twice mid-page. Every fix was cosmetic and none of it addressed the structure.

Do not add decoration. There are no illustrations, no hero graphics, no section dividers, no bento grids and no card artwork in this design. If you feel the page needs an image to look finished, the layout is wrong.

## The decision

We are building **Variant A: one centred column**, derived from two references I chose:

- https://jakub.kr (plus `/work`, `/writing`, `/components`, `/skills`, and article pages like `/work/shadows`)
- https://emilkowal.ski

I measured both. They converge on the same system:

**Canvas**
- One background per page. Never a per-section surface change. Never a full-bleed inverted band. Ever.
- jakub.kr light canvas `rgb(252 252 252)`, emilkowal.ski `rgb(253 253 252)` - a warm off-white, not pure white.
- Both reference sites are light-only. **Our site must support light and dark.** Derive the dark theme yourself with the same structure: one dark canvas, same hierarchy rules. Verify both.

**Type - this is the most important rule**
- Everything is 16px. Body copy, section headings, page titles, list item titles. jakub.kr's `h1` is `16px/500`. His `h2` section labels are `16px/500`. Emil's are the same.
- Hierarchy comes from **colour and space**, never from size. Ink for titles, muted for descriptions, large vertical gaps between sections.
- `line-height` 24px for UI text, 26px for prose paragraphs.
- Weight 500 for headings and item titles, 400 for body.
- `letter-spacing: normal`. Do not apply negative tracking - at 16px it is wrong.
- Measured colours: jakub ink ≈ `lab(12.3 0 0)` (~`#1c1c1c`), muted ≈ `lab(42.3 0 0)` (~`#6b6b6b`). Emil ink `rgb(33 32 28)`. Note the body copy is **muted**, not ink - only titles are ink.

This rule has a consequence I have accepted deliberately: **the big hero headline goes away.** Neither reference site has one. My current home page opens with "I'm Stian, a full stack developer and product maker in Norway." at 58px; in this system that becomes a normal 16px paragraph under my name. Build it that way. If it turns out to feel too flat once I see it on the real content, I will say so - do not pre-emptively soften the rule by sneaking in a 24px or 32px step.

**Layout**
- One centred column. jakub 692px, emil 644px. Use 660px, `padding-inline` 24px.
- Section-to-section gap ~96-110px. This large gap is what replaces dividers.
- Section label to its content: 12px for lists, 20px for card grids.
- List item to list item: ~24px, or ~34-40px rows when a thumbnail is present.

**Links**
- `text-decoration: underline` with `text-underline-offset: 3px`, ink coloured, 200ms colour transition. Not an accent colour.

**Subpage chrome (jakub's pattern, adopt it)**
- No global navigation bar. A back button and a copy-link button, ~34px circular with a faint background, at the **top and again at the bottom** of the page.
- The page header is a title (ink) plus one line of description (muted). Nothing else. No eyebrow, no graphic, no oversized display type.

**Motion (Emil Kowalski's rules - he wrote them, we follow them)**
- CSS transitions, not keyframes, so they stay interruptible.
- ease-out curves, 150-250ms for UI feedback.
- Hover states change colour, opacity or shadow only. **Never layout.** A previous bug shifted `padding-inline` on hover, which moved text under the cursor and read as a glitch.
- No entrance animation on page load content.
- Every transition wrapped by `@media (prefers-reduced-motion: reduce)`.

## Scope of the rebuild

### Delete

All three stylesheets are imported once, in `src/app/(frontend)/layout.tsx:5-7`. There are no CSS modules, no Tailwind, no styled-components. 3244 lines total, all of it going:

- `src/app/(frontend)/styles.css` (1782 lines) - rewrite from zero, do not refactor
- `src/app/(frontend)/resources.css` (806 lines) - fold whatever survives into the new stylesheet
- `src/app/(frontend)/graphics.css` (656 lines)
- `src/components/graphics/**` (11 files)
- `public/graphics/**`
- The `GraphicTransition` block and its component, plus `src/cms/fields/graphicSettings.ts` (146 lines) and the `graphic` group it injects into `hero`, `resourceHero`, `featureShowcase` and `graphicTransition`

### Keep

The entire Payload layer: collections, globals, migrations, seeded content, all the subpages. That is the whole reason v3 exists over v2.

### Root vs subpages - a hard requirement

- `/` may be code-owned and static. It is one page and it does not need to be editable.
- **Every subpage (`/about`, `/work`, `/apps`, `/resources`, `/contact`, and any future page) must be built dynamically from the CMS.** This is mandatory, not a preference. I want to add and reorder sections from `/admin` without a deploy.

### Blocks

There are 17 blocks in `src/cms/blocks/`, registered as `pageBlocks` in `src/cms/blocks/index.ts:21` and wired into the Pages collection at `src/cms/collections/Pages.ts:64`. They duplicate each other badly:

- `selectedWork`, `projectList` and `macOSApplications` are the same shape: heading + an array of (title, summary, optional upload, link).
- `resources` and `openSourceProjects` are byte-for-byte the same shape apart from one textarea being called `description` instead of `summary`; open source adds four progressive-disclosure fields on top.
- `hero` and `resourceHero` are both heading + description + graphic + settings.
- `simpleLinkFields()` (`src/cms/fields/link.ts:60`) and `resourceLinkFields()` (`src/cms/blocks/resourceFields.ts:35`) emit the identical three fields and differ only in a default.
- `linkList` and `projectList` are **dead** - no page uses them.

Collapse this. The new set should be smaller than the old one, not larger.

One field helper deserves special attention: `sectionSettings()` in `src/cms/fields/sectionSettings.ts` injects `anchor`, `width` (narrow/content/wide), `surface` (default/subtle/inverse) and `spacing` into 16 of the 17 blocks, and `src/components/blocks/Section.tsx:19` turns them into classes. **The `surface` field is what produced the black/white/black band strobe, and `width` is what produced the jumping column widths.** In the new system there is one column width and one canvas, so both fields should go. Keep `anchor` and `spacing`.

Design a block set that fits the content we actually have and the layout above. My starting proposal, which you should challenge before building:

| Block | Purpose | Notes |
| --- | --- | --- |
| `pageHeader` | title + one-line description | Replaces `Hero` and `ResourceHero` |
| `prose` | rich text with inline code | |
| `indexList` | the workhorse: rows of title + meta + link | `presentation: rows \| cards`, `source: manual \| collection` |
| `cardGrid` | 2-up cards with a mark, title, description | jakub's Projects section |
| `codeBlock` | filename header, copy button, syntax highlight | from jakub's article pages |
| `figure` | media with optional frame and caption | |
| `callToAction` | one label + one link | |

Every block needs a spacing control, and nothing else in the way of layout options. Resist adding variant fields - the previous pass drowned in them.

The content that has to survive the migration, per page:

| Page | Sections today |
| --- | --- |
| `/` (home) | hero, today, selected work (4), macOS applications (3), experience timeline (2), resources, open source (11 packages, progressive reveal), contact CTA |
| `/about` | hero, rich text introduction, media |
| `/work` | hero, feature showcase, graphic transition |
| `/apps` | hero, macOS applications |
| `/resources` | resource hero, featured resource, resource links |
| `/contact` | hero, link list |

Two behaviours in the current blocks are worth keeping because they are real features, not decoration: the progressive "show all packages (11) / show less" reveal on open source, and the copy-to-clipboard command chips on the resource blocks.

### Migrations

Payload on Postgres with `push: false`, against a remote database shared with production. Every schema change needs a migration and every migration is a production change.

There are 5 migrations on `main`, listed in `src/migrations/index.ts:7-33`. Note: the snapshot JSONs all carry `prevId: 00000000-0000-0000-0000-000000000000`, so there is **no real prevId chain** - ordering comes solely from the array in `index.ts` and the filename timestamps. Append in order and do not reorder existing entries.

Rules that cost me real time before, follow them:

- Omitting a field on write **keeps the previous database value**. Seeds must write explicit empty values (`''`, `null`) to clear a field.
- Enums are duplicated per table and again on every `_v` version table (versions are on with autosave). Renaming or removing a block touches roughly 8 enums.
- Never add an enum value and set it as a `defaultValue` in the same migration - Postgres errors with `55P04`.
- Additive first: add the new blocks, migrate content onto them, verify, and only then write a **separate** migration that removes the old ones. Never drop columns in the same migration that adds.
- Read every generated UP statement before running it. Payload will happily generate destructive DDL.
- Ask me before running any migration that drops or renames anything.

Commands: `pnpm migrate:create`, `pnpm migrate`, `pnpm migrate:status`, `pnpm generate:types`, `pnpm seed`.

Seeding: `src/content/editorial-preview.ts` (1069 lines) is both the design-preview fixture and the seed source, consumed by `src/seed.ts`. It populates `home`, `about`, `work`, `apps`, `resources`, `contact` plus the three globals. It is idempotent - existing pages are preserved unless forced through `PORTFOLIO_SEED_FORCE`, `PORTFOLIO_SEED_FORCE_PAGES` (comma-separated slugs) or `PORTFOLIO_SEED_FORCE_FOOTER_PRESENTATION`. It throws if an existing page is an unpublished draft. `ensureMedia` matches on filename, so swapping an image file needs an explicit refresh rather than a re-upload.

## Quality bar

I asked for precision and detail, so this is the standard for every component, block and line of CSS:

**Accessibility - mandatory, not a follow-up pass**
- Semantic landmarks (`header`, `main`, `nav`, `footer`), exactly one `h1` per page, no skipped heading levels.
- Visible `:focus-visible` styling on every interactive element. Never remove an outline without replacing it.
- Body text at 4.5:1 contrast, UI and large text at 3:1. Verify the muted colour in **both** themes - a muted grey that passes on off-white usually fails on near-black.
- `prefers-reduced-motion` honoured everywhere.
- A skip link to main content.
- `aria-current` on the active navigation item.
- Links navigate, buttons act. Never a `div` with a click handler.
- 44px minimum touch target on mobile.
- Keyboard reachable in a sensible order; test tab order on every page.

**CSS**
- One stylesheet, written from zero, ordered: reset, tokens, base elements, layout, components, utilities.
- Every value from a token. No magic numbers inline.
- Spacing on a 4px scale.
- Logical properties (`padding-inline`, `margin-block`) throughout.
- No `!important`.
- Symmetry: if a component has a top rule it has the matching bottom rule; if it has a hover state it has focus-visible and active states too.

## Verification - the part I care most about

The previous session repeatedly claimed things were fixed without looking at them. Do not do this.

Before saying any piece of work is done:

1. Take a **full-page screenshot at 1440 wide** of every route, in **both themes**, and actually look at it. Narrow screenshots and DOM measurements alone missed every single visual bug last time.
2. Assert `document.documentElement.scrollWidth === document.documentElement.clientWidth` on every page - horizontal overflow was a recurring bug.
3. For interactive state, read the DOM after `requestAnimationFrame`, not synchronously - a scroll listener that is rAF-throttled has not run yet when you read immediately after dispatching the event.
4. After switching theme, wait ~1s before screenshotting. CSS transitions on `background`/`color` mean an immediate capture shows a half-blended frame that looks like a rendering bug but is not.
5. `pnpm typecheck && pnpm lint && pnpm build` all green.
6. `pnpm migrate:status` clean.

Environment notes: the dev server is started through the browser-preview tooling using `.claude/launch.json` (name `dev`, `autoPort: true`) - never with a raw shell command. Port 3000 is sometimes taken by another project. If a screenshot comes back blank, resizing the viewport forces a repaint.

## Traps already discovered, do not rediscover them

- React 19: no `setState` inside an effect. Read `localStorage` through `useSyncExternalStore` with a server snapshot so SSR and first client render agree.
- A component rendered twice (header and footer) needs `useId` for radio group names, or the two instances become one document-wide group and fight.
- A sticky header whose child has `margin-block-start` collapses that margin through the header and pins the child to `0`. Use `padding` on the header instead - padding does not collapse.
- If anything is ever full-bleed, `overflow-x: clip` must be on `html`, not `body` - `documentElement.scrollWidth` grows regardless of the body rule.
- Payload's media helper short-circuits on filename, so replacing an image file requires an explicit refresh rather than a re-upload.

## How to start

1. Read `docs/plans/` and `MEMORY.md` first.
2. Confirm the current state of `main` and that the working tree is clean.
3. Look at the two reference sites yourself before writing any CSS. Measure them with the browser tools - do not trust my numbers blindly, verify them.
4. Build the token file and the first two blocks (`pageHeader` and `indexList` rendering the real `/work` content) against `/design-preview`, which needs no database. **Show me that before building anything else.** I want to react early, not after everything is written.
5. Then build outward: remaining blocks, then the CMS wiring and migration, then the static root page last.

Ask me before running any migration that drops or renames. Do not commit unless I ask.

There is a working reference implementation of the layout at `design/layout-studies/index.html` in this repo - a static file with three variants behind a toggle. Variant A is the one we chose. It is a sketch, not a template: the type scale in it is wrong (it uses a 58px display heading, which the reference sites do not), but the spacing rhythm, hairline treatment and row/card components are a reasonable starting point.
