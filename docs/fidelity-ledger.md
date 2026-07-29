# Visual fidelity ledger

## Preserved from the design concepts

- Quiet monochrome palette with true white, true black and neutral gray.
- Compact header with centered primary navigation on wider screens.
- Left-side identity area on wider screens and a condensed identity row on mobile.
- Editorial typography, thin rules and generous but controlled spacing.
- Native theme control with light, dark and system options.

## Intentional refinements

- Personal links appear once in the identity area instead of being repeated in the hero.
- External-link icons are reserved for genuine off-site destinations instead of
  being repeated on every link.
- The footer is a compact CMS-owned set of independent link groups.
- The mobile hero is smaller than the concept to keep Today visible sooner.
- Project and resource content uses compact lists instead of oversized cards.

## Interaction principles

- Motion is limited to color, border and opacity feedback.
- Transitions use specific properties and are disabled for reduced-motion preferences.
- Navigation uses native links, lists and disclosure buttons.
- Focus states are always visible and do not depend on color alone.

## Reference-led graphic target

The reference matrix introduced the following refinements:

- Page graphics model real content or causal flow instead of generic circuitry.
- Graphics use a quiet base, a structural middle layer and one active signal.
- One restrained teal or cyan detail may identify an active or completed state.
- Motion follows idle, trace, activation and result, then stops.
- A large clipped plate may replace repeated horizontal dividers.
- Feature cards use one active cell, path or object at a time.
- The footer evolves toward a compact personal colophon rather than a corporate
  sitemap.

These items are implemented through the Payload graphics fields, reusable SVG
scene system and CMS-owned footer presentation.

## Delivery status

| Item                                 | Status           | Evidence boundary                                                                 |
| ------------------------------------ | ---------------- | --------------------------------------------------------------------------------- |
| Reference screenshot matrix          | Documented       | Analysis is recorded in `docs/reference-style-matrix.md`.                         |
| Block selector thumbnails            | Implemented      | Hero, resource hero, media, feature showcase and transition previews are assets. |
| Hero graphics selector fields        | Implemented      | Variant, tone, motion, intensity and optional tokens are Payload fields.          |
| FeatureShowcase runtime component    | Locally verified | CMS cards, real tokens, full-card links and input-equivalent motion render.       |
| GraphicTransition runtime component  | Locally verified | The restrained transition renders from a dedicated Payload block.                |
| Page-level motion and reduced motion | Locally verified | Motion is finite and reduced motion renders the final state immediately.          |
| Personal colophon footer refinement  | Locally verified | Footer content and presentation remain independently CMS-owned.                   |

## Anti-pattern register

- Generic circuit-board decoration without a content relationship
- Server-rack SaaS metaphors that do not describe Stian's work
- Fake metrics, logs, timelines or product states
- Giant 3D logos used as a substitute for page meaning
- The same bento layout repeated across every page
- Continuous glow, spinners, path tracers or marquees
- Low-contrast details that disappear in normal viewing conditions
- Repeated horizontal dividers where spacing or one transition plate is clearer
