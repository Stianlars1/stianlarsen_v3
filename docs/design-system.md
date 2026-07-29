# Portfolio V3 design system

## Direction

The generated concepts are a visual guide for restraint, spacing, typography,
and the monochrome editorial tone. They are not a pixel-perfect contract.
Implementation intentionally reduces repeated social links, repeated external
link icons, and footer density.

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

## Motion

- Only navigation and state feedback animate
- Transitions name exact properties
- Most feedback lasts 120ms to 220ms
- No routine entrance animation
- No high-frequency decorative motion
- Reduced motion removes transforms and keeps only immediate color or opacity
  feedback

