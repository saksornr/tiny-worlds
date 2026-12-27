# The Miniature American City — San Francisco

A handcrafted, living 3D miniature of San Francisco, built with Three.js. All buildings, terrain, boats, vehicles, trees, people, signs, and atmosphere are generated in code. No downloaded models, images, fonts, or textures are used.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To produce and preview a production build:

```sh
npm run build
npm run preview
```

## Explore

- Drag to orbit; scroll or pinch to zoom.
- Right-drag or use two fingers to pan.
- Select a landmark in the field guide, or click near it in the city.
- Take the scenic route for a six-stop camera tour.
- Choose daylight, golden hour, or after dark.
- Toggle drifting bay fog; pause the city to inspect a detail.
- Keyboard: arrow keys pan, `+` / `−` zoom, `Space` pauses, `R` resets, `Escape` closes a postcard.

The model includes Golden Gate Bridge traffic and suspension cables; a sculpted hill with Lombard Street switchbacks; Victorian houses and a picnic park; lantern-lined Chinatown; the Transamerica Pyramid, Salesforce-inspired tower, and Coit Tower; a clock-faced Ferry Building; piers, ferries, sailboats, sea lions, Alcatraz, cable cars, and 64 animated inhabitants. It is an affectionate geographic compression rather than a navigational map.

The application respects reduced-motion preferences by initially pausing city animation and using immediate camera transitions. WebGL and hardware acceleration are required. The view adapts to desktop and touch screens.

## Browser verification

```sh
PLAYWRIGHT_BROWSERS_PATH=.browsers npx playwright install chromium
npm run dev -- --port 5173
# In a second terminal:
PLAYWRIGHT_BROWSERS_PATH=.browsers npm test
```

The browser test checks loading, console errors, WebGL rendering, camera navigation, landmark postcards, lighting, pause/resume, fog, tour controls, keyboard shortcuts, and a mobile viewport. Screenshots and diagnostic measurements are saved to `test-results/`.
