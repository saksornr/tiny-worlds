# 南北阁 · The Miniature Chinese World

A living Chinese garden on a little jade display plinth. Every roof tile, stone, blossom, bridge, boat, and resident is generated with code.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The current development server is running on **http://localhost:5181/**.

```sh
npm run build
npm run preview
```

The built application needs only a static HTTP server. All dependencies, lettering, and visual content are served locally; there are no runtime CDN requests, downloaded models, image textures, or API keys.

## Explore

- Drag to orbit, scroll or pinch to zoom, right-drag or use two fingers to pan.
- Choose daylight, golden hour, or lantern night. Watch for the fireflies.
- Click a pavilion or one of the four place names to visit it.
- Click open water to feed the koi and watch the school gather.
- Take a guided tour, or use **H** to return to the whole garden.
- Use **Space** or the pause control to hold a moment still.

Look for the tea gathering, the fisherman, the basket carrier, the slow morning exercise, the moon gate, the raked rock garden, the crane, and the little lotus flowers.

## Implementation

Three.js and Vite, with no UI framework. The scene uses parametric Chinese roofs, irregular extruded garden islands, shader-driven water, Catmull–Rom boat and walking routes, articulated residents, generated foliage, falling petals, and a gradual lighting transition. Static geometry is batched by material; rigid animated assemblies are batched separately to keep the handcrafted details economical.

The Chinese lettering is a locally bundled small character subset of Noto Serif SC, licensed under the SIL Open Font License. Its license is included in `public/fonts/OFL.txt`.

## Browser verification

```sh
PLAYWRIGHT_BROWSERS_PATH=.browser-cache npx playwright install chromium
npm test
```

The test starts and stops its own local server. It verifies real WebGL rendering, the inhabitants and boats, animation, lighting modes, pause and resume, landmark navigation, reset, guided tours, koi feeding, orbiting, the help dialog, and the phone layout. It also checks for browser and shader errors and saves screenshots plus a JSON report in `test-results/`.

The test supports locally extracted Linux Chromium libraries in `.browser-cache/libs/` when the host doesn't provide them. A normal desktop browser only needs `npm run dev`.
