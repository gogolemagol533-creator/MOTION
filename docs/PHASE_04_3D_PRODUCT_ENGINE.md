# Phase 04 — 3D Product Engine

## Goal
Introduce a reusable, performant and accessible Three.js product-viewing layer that can be used by product cards and future product-detail pages.

## Delivered
- Added a typed product model registry for headphones, smartphone and smartwatch models.
- Built reusable `ProductViewer` around Three.js with studio lighting and model-specific geometry.
- Added pointer drag rotation, keyboard arrow-key rotation and a reset-view control.
- Kept rendering demand-driven by default; no perpetual animation loop is used unless `autoRotate` is explicitly enabled.
- Respects the shared reduced-motion preference by disabling optional auto-rotation.
- Added a graceful CSS visual fallback when WebGL is unavailable.
- Added accessible labels and keyboard-operable viewer surface.
- Integrated the 3D viewer into the homepage featured product cards.
- Added model registry, geometry and viewer fallback tests.

## Architecture
- `src/product3d/productModels.ts`: typed product model registry and Three.js geometry factories.
- `src/product3d/ProductViewer.tsx`: renderer lifecycle, input controls, resize handling and fallback.
- `src/product3d/ProductViewer.module.css`: viewer stage and fallback presentation.
- `src/product3d/index.ts`: public exports.

## Performance and accessibility
- Pixel ratio capped at 2 and renderer requests low-power mode.
- Scene renders on setup, resize and interaction; continuous rendering is opt-in.
- Renderer, geometries, materials and animation frames are disposed/cancelled on unmount.
- Arrow keys rotate the model; Reset view restores the initial orientation.
- Reduced-motion preference disables optional auto-rotation.
- Non-WebGL environments retain a CSS-rendered product preview.

## Scope boundaries
- Models are procedural Three.js geometry, not production CAD/GLTF assets or final photorealistic product models.
- Product detail route, GLTF loading pipeline, hotspots, zoom and persistent model state remain future work.

## Validation
Phase closure requires GitHub Actions to pass typecheck, lint, tests and production build on the final phase commit.
