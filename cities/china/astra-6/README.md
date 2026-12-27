# Small Worlds · Chongqing

**The Miniature Chinese City** — an interactive, entirely procedural miniature of Chongqing, built with Three.js and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build`, then `npm run preview`.

## Explore

- Drag to orbit; right-drag to pan; scroll or pinch to zoom.
- Click a landmark label or **Take a little tour**. The arrow buttons visit all five landmarks.
- Switch between **Golden hour** and **After dark**.
- Use the right-hand controls to zoom, reset, orbit automatically, or hide labels.
- The lower-left button pauses/resumes city life. Reduced-motion preferences start the animation paused.
- With the scene focused, arrow keys move the view, `+` / `-` zoom, `Home` resets, and `Space` pauses. `Escape` exits a landmark view.
- Look closely at the riverside hotpot table, rooftop court, washing lines, roof cat, and bicycle. Click the hotpot for a small discovery.

The imagined layout brings together Hongya Cave, the Liziba monorail, a Qiansimen-inspired bridge, the Raffles City conservatory, and the Yangtze cableway. It is an artistic miniature, not a geographic map.

All buildings, roofs, terrain, boats, bridge cables, foliage, vehicles, and people are generated in code. Signs and the contact shadow use code-drawn canvases. There are no downloaded scene assets, image textures, models, or runtime network requests. A small, locally bundled Noto Serif SC font subset ensures Chinese labels display on systems without Chinese fonts; its Open Font License is included. Dependencies are installed locally. No audio is included.

## Checks

```bash
npm run build
npm test
```

The browser smoke check starts and stops its own local Vite server on port 5189. It verifies actual WebGL rendering, animation state, all tour stops, camera interaction, both lighting modes, mobile layout, keyboard controls, and the absence of external runtime requests or browser errors. It saves desktop and mobile screenshots under `tests/`.

If Chromium is not installed, run `PLAYWRIGHT_BROWSERS_PATH=./.playwright-browsers npx playwright install chromium` first. The standard Playwright Linux system dependencies may also be needed on a minimal Linux system.
