# Validation

Validated on 26 December 2026.

- `npm run build`: production bundle builds successfully.
- `npm test`: both geometry tests pass. Generated vertices are finite, routes loop continuously, and the boats remain inside the basin with hull clearance.
- `tests/interactions.mjs`: 12 checks pass, covering simulation pause/resume, boat movement, lighting, landmark navigation, koi feeding, home view, slow orbit, help, wish lanterns, and mobile layout.
- `tests/production.mjs`: 8 checks pass against the built application, covering actual mouse orbit/pan, scroll zoom, keyboard controls, reduced motion, and local-only network requests.
- No page errors or browser console errors during those runs.
- Desktop (1440 × 1000) and mobile (390 × 844) views were visually inspected. Captures and JSON reports are in `artifacts/`.

Browser validation used Chromium with SwiftShader. The host's shared T3 browser was unavailable because two host libraries were missing, so the browser and those libraries were installed inside this project for testing. Hardware GPU performance was not measured. The application automatically lowers rendering quality on slower renderers.

The dev server is configured for port 5186; production preview uses port 5187. No API keys or runtime external network access are required.
