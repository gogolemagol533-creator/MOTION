# PHASE 01 — Design System Foundation

## Design direction
Premium, restrained, editorial, and product-led. Avoid generic ecommerce card grids, excessive rounding, neon accents, and ornamental glow.

## Color tokens
- Background: Graphite / near-black (#111111)
- Surface: #191919
- Raised surface: #222222
- Text: warm off-white (#f1efeb)
- Muted text: titanium gray (#92918e)
- Accent: restrained matte gold (#b89a62)

## Typography
System fallback stack currently starts with Inter and falls back to system sans-serif. Font files are not yet included; a licensed font decision and loading optimization remain open.

## Spacing
Tokens use a 4px base increment, with larger editorial spacing values.

## Responsive
Container gutter uses CSS clamp and a max-width token. Breakpoints are defined as custom properties; media queries currently use a conservative mobile breakpoint and will be refined with responsive review.

## Motion and accessibility
Global focus-visible styling and prefers-reduced-motion overrides are present. Micro-interactions should use CSS. GSAP should be introduced in Phase 02 for timelines and scroll scenes.

## Base components
- Button: primary, secondary, quiet variants; sm/md/lg sizes; native disabled state; caller-controlled button type.
- Container: width-constrained layout wrapper with optional narrow mode.

## Phase 01 gaps
- Add more form, navigation, typography, and layout primitives as real pages need them.
- Evaluate accessibility and contrast with tooling.
- Install dependencies and execute build, lint, and tests locally.
- Add a verified npm lockfile.
