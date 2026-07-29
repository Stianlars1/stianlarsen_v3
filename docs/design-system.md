# Portfolio V3 design system

## Direction

The generated concepts are a visual guide for restraint, spacing, typography,
and the monochrome editorial tone. They are not a pixel-perfect contract.
Implementation intentionally reduces repeated social links, repeated external
link icons, and footer density.

The Clerk reference analysis supplies the graphic grammar for the implemented
CMS-selectable illustrations and feature presentations.

## Tokens

- Backgrounds: true white and true black
- Text: black or white with neutral gray secondary text
- Rules: 1px neutral structural borders
- Radius: 8px default, 999px only for the portrait
- Content measure: 60ch to 70ch for prose
- Control target: at least 44px on touch layouts
- Desktop identity rail: 320px to 360px
- Main content width: up to 960px
- Mobile gutter: 20px
- Desktop gutter: 32px to 48px

## Typography

- Family: Geist Sans for content and controls
- Metadata: Geist Mono
- Body: 16px to 18px with 1.55 line height
- Display: responsive 38px to 64px with 1.05 to 1.1 line height
- Section heading: responsive 28px to 36px
- Small UI text: never below 13px

## Components

- Header: brand, primary navigation, theme menu, mobile disclosure
- Identity: portrait, name, working title, location, social links
- Editorial section: heading, optional introduction, open content
- Index row: title, optional metadata, optional description, link affordance
- App row: icon, name, short description, one clear destination
- Footer: one identity area and independent CMS-managed link groups

## Graphic grammar

### Layers

- Base: construction grid, route, stipple field or registration marks
- Structure: folder, window, archive, plate, card or message plane
- Signal: one active path, node, puck, logo or status

The base remains low contrast. The signal receives the strongest contrast and
the only semantic accent.

### Geometry

- Graphic stroke: 1px at the reference viewport
- Structural stroke: 1px to 1.5px
- Nodes: 4px to 8px with a larger tactile puck only when it carries meaning
- Graphic radius: 8px to 16px
- Stipple: localized fade, never a full-page texture
- Registration marks: sparse and aligned to the content grid
- Section transition: one shallow clipped plate, used sparingly

### Color

- Light graphics: white and neutral gray with black foreground
- Dark graphics: true black and graphite with white or gray foreground
- Active signal: one restrained teal or cyan
- Project color: allowed only inside a confirmed project mark
- Avoid purple, decorative gradients, broad glow and colored background noise

### Composition families

- Hero graphic: page-relevant symbolic background with protected text space
- Feature showcase: one claim, one graphic mechanism and one active state
- Routed flow: source, one review or processing state and one result
- Logo grid: stable cells with a local spotlight and persistent accessible name
- Graphic transition: one clipped plate that clarifies a section or theme change
- Footer colophon: identity, two link groups, theme control and a compact bottom
  line

### CMS ownership

- Editorial content and selected graphic variant belong to Payload.
- Code owns SVG geometry, responsive reflow, focus behavior and reduced motion.
- A hero may expose variant, tone, placement and motion settings.
- FeatureShowcase may expose a graphic variant per item.
- GraphicTransition may expose a small restrained set of variants.
- Selector previews live in `public/block-thumbnails`.

These fields are implemented in the current Payload schema.

## Motion

- Only navigation and state feedback animate
- Transitions name exact properties
- Most feedback lasts 120ms to 220ms
- Graphic explanations may use one finite idle, trace, activation and result
  sequence
- No routine text entrance animation
- No high-frequency decorative motion
- No continuous path tracing, glow, spinner or marquee
- Only one path, object or cell is active at a time
- Reduced motion removes transforms and keeps only immediate color or opacity
  feedback and the readable final state

## Reference assets

- `public/block-thumbnails/feature-showcase.svg` is the FeatureShowcase selector
  thumbnail.
- `public/block-thumbnails/graphic-transition.svg` is the GraphicTransition
  selector thumbnail.
- `public/block-thumbnails/media.svg` is the Media selector thumbnail.
- `docs/reference-style-matrix.md` records the observed reference patterns and
  their risks.

The thumbnails are editor-selection assets wired to their Payload blocks.
