# Phase 02 — Motion & Interaction Engine

## Principles
- Motion is functional: guide attention, explain hierarchy, and communicate state.
- Short, restrained timings for controls; longer easing for editorial entrances.
- No constant motion or neon/glow effects.
- All animation surfaces respect `prefers-reduced-motion`.
- GSAP contexts/tweens are reverted or killed on unmount.
- ScrollTrigger is limited to reveal-on-scroll; avoid global smooth-scroll hijacking.

## Tokens
- Instant: 120ms
- Fast: 220ms
- Standard: 480ms
- Slow: 720ms
- Cinematic: 1100ms
- Easing: standard `power2.out`, enter `power3.out`, cinematic custom cubic-bezier.
- Stagger: 45ms / 80ms / 120ms

CSS tokens are defined in `src/styles/tokens.css`. GSAP presets are defined in `src/motion/motionPresets.ts`.

## API
- `MotionReveal`: configurable fade/rise/scale/slide entrance; optional ScrollTrigger; delay and one-time behavior.
- `MotionPageTransition`: light page content entrance, suitable for route-level wrappers.
- `useReducedMotion`: reactive media-query preference hook.
- `motionTokens`, `motionPresetFrom`, `motionReduced`: shared timing and animation configuration.

## Lifecycle / performance
- Components initialize only their own DOM elements.
- GSAP context cleanup reverts Reveal timelines and ScrollTrigger instances.
- Page transition tween is killed on cleanup.
- No animation loops or forced layout reads.
- Reveal content is rendered normally; motion is an enhancement.

## Accessibility
- Reduced-motion preference disables animation.
- Content remains in the DOM and readable.
- Existing keyboard focus styles remain untouched.

## Tests
- Preset/token unit tests and Reveal rendering tests added.
- CI gates typecheck, lint, test, and production build before phase closure.
