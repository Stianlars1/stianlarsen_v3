# Reference style matrix

## Purpose and evidence boundary

This document records the visual patterns observed across the supplied Clerk
reference frames and the rules used by Portfolio V3.

The references are grouped by repeated visual mechanism. Several frames show
different states of the same interaction, so grouping them preserves the
causal sequence without inventing a unique lesson for every frame.

## Pattern matrix

| Pattern                             | What works                                                                                                        | Composition and depth                                                                                    | Implied motion                                                                             | Portfolio V3 translation                                                                                                                     | Risks to avoid                                                                                                       |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Personal CTA and information footer | A quiet invitation is followed by a structured information room. Identity and navigation have distinct ownership. | Large negative space, one restrained focal shape, then a grounded footer grid.                           | CTA feedback stays local. Footer is mostly static.                                         | Use a short personal colophon with identity, availability or location, two CMS-owned link groups, theme control and a compact social row.    | Corporate sitemap density, duplicated links, giant CTA cards and an excessively tall footer.                         |
| Technical hero field                | Very faint routes and nodes make the page feel engineered without competing with the heading.                     | Background routes, middle structural plates and one foreground semantic object.                          | A short path trace can connect the graphic to the page meaning, then stop.                 | Give each page a distinct CMS-selectable graphic variant such as folder, window, archive, identity contour or message route.                 | Generic circuitry, unrelated server infrastructure, unreadable low contrast and continuous glow.                     |
| Embedded functional interface       | The product concept is explained by a small working interface rather than decorative art.                         | Faint system geometry supports one crisp foreground panel or control.                                    | One state change demonstrates the feature and resolves visibly.                            | Use compact project, app or resource demonstrations built from confirmed content.                                                            | Fake product data, crowded screenshots and interaction that only works with hover.                                   |
| Clipped light and dark transition   | One shaped plate creates a memorable section boundary without repeated rules.                                     | A broad surface uses two shallow notches and a restrained line system below it.                          | The transition itself should remain still or use one brief reveal.                         | Provide a GraphicTransition variant that can bridge light and dark sections once in a page composition.                                      | Repeating the device between every section or turning it into a decorative zigzag.                                   |
| Feature showcase cards              | Each card gives one claim, one visual mechanism and one state of emphasis.                                        | Quiet card shell, integrated route or object and one active foreground detail.                           | Idle, trace, activation and result form a finite sequence.                                 | A FeatureShowcase block can present verified working principles, selected work or product capabilities with a graphic variant per item.      | Repeated bento formulas, low contrast, too much copy and every card animating at once.                               |
| Large focus object                  | A single tactile puck or mark gives the composition a clear optical center.                                       | One foreground object sits over a faint radial or routed field.                                          | The object can settle once while selected lines draw outward.                              | Use a page-relevant object only when it adds meaning, not as a repeated logo treatment.                                                      | Giant 3D branding, sunburst decoration and a focal object that overwhelms the title.                                 |
| Device to service flow              | A complete process is explained with few objects because the route shows cause and effect.                        | Source device, review or processing state and destination share one horizontal system.                   | A single signal travels from source to result and ends.                                    | Contact can show message delivery. Work can show an idea becoming a shipped result. Resources can show a package moving from command to use. | Server-rack SaaS metaphors, fake logs, spinners that never end and multiple competing signals.                       |
| Routed network card                 | The same card becomes understandable through changing node states rather than more prose.                         | One anchor puck and a small number of satellite endpoints sit on fixed routes.                           | Only the active path and destination gain contrast.                                        | Use stable geometry for open source relationships, project families or a contact route when the relationship is factual.                     | Random network diagrams, too many nodes and animation without a readable final state.                                |
| Logo grid spotlight                 | Stable cells keep the layout calm while one local spotlight supplies personality.                                 | Outline marks rest in a fixed grid. The active cell adds a bounded stipple field, label and brand color. | Hover and keyboard focus reveal the same local state without layout shift.                 | Use confirmed project or package logos with persistent accessible names and one shared interaction contract.                                 | Hidden labels, a logo wall without context, repeated external-link icons and color spreading beyond the active cell. |
| Curved token rail                   | A broad set feels tangible because the selected item occupies a clear center position.                            | Tokens follow one shallow curve with scale and shadow suggesting depth.                                  | Selection moves to the center and stops. Reduced motion shows the selected state directly. | A curated resources or tools view can use the device when each item has a real destination and concise context.                              | Infinite marquees, logo soup, autoplay and dependence on third-party brands for personality.                         |

## Distilled graphic grammar

### Meaning before decoration

- Every graphic must model a real page concept, relationship or causal flow.
- A line must connect meaningful states, not merely fill empty space.
- Visual claims must be supported by confirmed CMS content.

### Three depth layers

- Base layer: construction grid, route, stipple field or registration marks.
- Structure layer: folder, window, archive, card, plate or message plane.
- Signal layer: one active node, puck, logo, path or status.

The base layer stays quiet. The signal layer receives the strongest contrast.

### Color

- Start with true white, true black and neutral graphite.
- Use one restrained teal or cyan accent only for an active or completed state.
- Project brand color may appear inside a confirmed project mark.
- Do not introduce purple, decorative gradients or broad neon glow.

### Motion

- Use the sequence idle, trace, activation and result.
- A sequence runs once and reaches a stable end state.
- Only one path, object or cell is active at a time.
- Hover and keyboard focus expose equivalent information.
- Reduced motion renders the result immediately.
- Avoid continuous spinners, pulsing fields, automatic marquees and decorative
  loops.

### Shared system, distinct page composition

- Reuse stroke weight, radii, node shapes, stipple density and motion timing.
- Change the composition and metaphor to match the page.
- Work can use an opening folder or project route.
- Apps can use a controlled macOS window assembly.
- Resources can use an indexed archive or package route.
- About can use a restrained identity contour.
- Contact can use one message route resolving to a delivered state.

### Section and footer rules

- Prefer one large clipped plate over repeated horizontal dividers.
- Use the transition sparingly and only when it clarifies a theme or section
  change.
- Treat the footer as a personal information room.
- Keep footer link groups independently CMS-owned.
- Do not reproduce a corporate five-column sitemap.

## CMS ownership

The implemented ownership model is:

- Hero blocks may expose a graphics variant, tone, placement and motion setting.
- FeatureShowcase may expose a graphic variant per item while its text and links
  remain CMS-owned.
- GraphicTransition may be a dedicated compositional block with a small set of
  restrained variants.
- Code owns tested geometry, responsive behavior, focus behavior and reduced
  motion.
- Payload owns editorial selection and published content.

The schema, runtime rendering and selector previews follow this model.

## Appendix - all supplied frames

### Personal CTA and information footer

- Skjermbilde 2026-07-29 kl. 22.32.21.png
- Skjermbilde 2026-07-29 kl. 22.32.24.png
- Skjermbilde 2026-07-29 kl. 23.43.20.png

### Technical hero and infrastructure fields

- Skjermbilde 2026-07-29 kl. 22.32.33.png
- Skjermbilde 2026-07-29 kl. 23.40.23.png
- Skjermbilde 2026-07-29 kl. 23.42.47.png
- Skjermbilde 2026-07-29 kl. 23.44.00.png

### Embedded functional interface

- Skjermbilde 2026-07-29 kl. 22.32.37.png

### Clipped light and dark transition

- Skjermbilde 2026-07-29 kl. 22.32.44.png
- Skjermbilde 2026-07-29 kl. 23.39.04.png
- Skjermbilde 2026-07-29 kl. 23.41.41.png
- Skjermbilde 2026-07-29 kl. 23.41.51.png

### Feature showcase overview and state sequences

- Skjermbilde 2026-07-29 kl. 22.32.47.png
- Skjermbilde 2026-07-29 kl. 23.40.33.png
- Skjermbilde 2026-07-29 kl. 23.43.04.png
- Skjermbilde 2026-07-29 kl. 23.43.09.png
- Skjermbilde 2026-07-29 kl. 23.43.14.png
- Skjermbilde 2026-07-29 kl. 23.43.31.png

### Large focus object

- Skjermbilde 2026-07-29 kl. 23.38.34.png
- Skjermbilde 2026-07-29 kl. 23.43.37.png

### Device to service flow

- Skjermbilde 2026-07-29 kl. 23.40.36.png
- Skjermbilde 2026-07-29 kl. 23.40.50.png
- Skjermbilde 2026-07-29 kl. 23.40.59.png
- Skjermbilde 2026-07-29 kl. 23.41.00.png
- Skjermbilde 2026-07-29 kl. 23.41.01.png
- Skjermbilde 2026-07-29 kl. 23.41.02.png
- Skjermbilde 2026-07-29 kl. 23.41.05.png

### Routed network card states

- Skjermbilde 2026-07-29 kl. 23.41.10.png
- Skjermbilde 2026-07-29 kl. 23.41.17.png
- Skjermbilde 2026-07-29 kl. 23.41.18.png
- Skjermbilde 2026-07-29 kl. 23.41.19.png
- Skjermbilde 2026-07-29 kl. 23.41.20.png
- Skjermbilde 2026-07-29 kl. 23.41.20 1.png
- Skjermbilde 2026-07-29 kl. 23.41.22.png

### Logo grid spotlight

- Skjermbilde 2026-07-29 kl. 23.42.03.png
- Skjermbilde 2026-07-29 kl. 23.42.11.png
- Skjermbilde 2026-07-29 kl. 23.42.12.png
- Skjermbilde 2026-07-29 kl. 23.42.14.png
- Skjermbilde 2026-07-29 kl. 23.42.15.png

### Curved token rail

- Skjermbilde 2026-07-29 kl. 23.42.56.png
