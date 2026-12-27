# Little Chongqing

A living, procedural 3D portrait of Chongqing: Hongya's lantern-lit timber terraces, a monorail through Liziba, the red Chaotianmen bridge, Chaotianmen's skyline, and a cableway over a jade river.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, usually **http://localhost:5173**. Node.js 20.19+ or 22.12+ is required by Vite. The application uses WebGL and benefits from hardware acceleration.

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. The app requires no API keys, remote images, fonts, models, or runtime network services. After installing dependencies, it works entirely locally.

## Explore

- Drag to orbit; scroll or pinch to zoom.
- Right-drag or drag with two fingers to pan.
- Select a numbered landmark to move closer and read its story.
- Take the five-stop guided tour, or switch between daylight, golden hour, and blue hour.
- Pause the miniature, reset the camera, or open the information panel.
- With the canvas focused, use arrow keys to orbit, `+` / `-` to zoom, and `Home` to reset.

The city contains 72 animated inhabitants, yellow taxis, a city bus, ferries, a barge, two monorail trains, passing cable cars, swifts, moving water, rooftop gardens, a hidden panda, a cat, street-food stalls, laundry, mahjong tables, and a small waterfall. Geometry is generated in JavaScript, batched with instancing and merged meshes. All sign textures are drawn locally with Canvas. The scene is an artistic, geographically compressed interpretation, not a scale-accurate map.

## Local verification

Install a project-local Chromium for Playwright, start the dev server, then run:

```sh
PLAYWRIGHT_BROWSERS_PATH="$PWD/.browser-cache" npx playwright install chromium
npm run dev
# In another terminal:
PLAYWRIGHT_BROWSERS_PATH="$PWD/.browser-cache" npm test
```

The smoke check verifies WebGL rendering, all lighting modes, landmark navigation, pause/resume, guided touring, orbit and zoom controls, the information dialog, and a mobile viewport. It saves screenshots under `test-results/`. Override the test URL with `CITY_URL` if using a different port.
