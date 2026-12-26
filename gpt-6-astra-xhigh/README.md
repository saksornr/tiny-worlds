# 南北阁 · The Miniature Chinese World

An interactive, entirely procedural Chinese water garden, built with Three.js. A carved circular basin contains island gardens, layered pavilions, a four-story lantern tower, curved bridges, a moon gate, a raked rock garden, flowering trees, bamboo, and a living lotus pond.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL Vite prints. For a production build:

```sh
npm run build
npm run preview
```

No API keys, external services, downloaded models, image textures, or remote font requests are used. A small locally bundled Noto Serif SC character subset renders the Chinese typography (SIL Open Font License included). All scene content is code-built. After the dependencies are installed, the experience runs entirely locally.

## Explore

- **Orbit:** left drag / one finger
- **Pan:** right drag / two fingers
- **Zoom:** scroll / pinch
- **Discover:** the numbered garden markers, or “Wander the garden”
- **Lighting:** Morning, Golden hour, and Lantern night (`1`, `2`, `3`)
- **Pause:** toolbar pause button or `Space`
- **Slow orbit:** orbital icon in the toolbar
- **Home:** home icon or `H`
- **Feed koi:** “Feed the koi” or `F`
- **Release a wish:** appears during Lantern night

Twenty-two miniature inhabitants stroll, cross the bridge, share tea, fish, and practice tai chi. Three covered sampans follow the circular waterway. Eighteen koi gather at feeding time. Petals fall by day; fireflies and floating wish lanterns animate the night. Lighting transitions smoothly, including warm light pools and restrained bloom.

The UI adapts to narrow touch screens and supports keyboard focus, descriptive controls, a help dialog, and reduced-motion preferences (the world starts paused).

## Implementation

- `src/garden.js`: procedural geometry, roof surfaces and tile ribs, deterministic landscaping, architecture, inhabitants, boats, water shader, and material batching.
- `src/main.js`: renderer, camera and tour transitions, controls, lighting moods, simulation, and interactions.
- `src/style.css`: responsive interface.
- `tests/world.test.js`: deterministic geometry and layout checks.

The scene batches static geometry by material to reduce draw calls. WebGL 2 support is required. A read-only `window.__garden.state` object exposes simulation counts and positions for browser smoke tests.

## Validation

`npm test` checks deterministic generation, finite geometry, population counts, continuous walking loops, and the boat route’s clearance inside the basin.

Browser checks use Playwright. With the dev server running on port 5186:

```sh
npx playwright install chromium
npm run test:browser
npm run test:visual
```

The interaction suite covers pause/resume, moving boats, lighting, landmark tours, feeding, home view, slow orbit, help, wish lanterns, and mobile layout. Visual captures are written to `artifacts/`.
