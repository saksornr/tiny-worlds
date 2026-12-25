# The Miniature Chinese World

> **Run note:** Astra 6.3, xhigh effort, ~24 minutes.

南北阁 (Nanbeige) - South and North Pavilion

Open **index.html** directly in a WebGL 2 browser. The page works offline and contains the full garden, the rendering engine, and its license. It makes no requests for models, images, fonts, sound files, or scripts. Hardware acceleration is recommended.

## Exploring

| Action | Mouse | Touch |
| --- | --- | --- |
| Orbit | Left drag | Drag |
| Pan | Right drag | Two-finger drag |
| Zoom | Wheel or trackpad | Pinch |
| Feed the koi | Click open water | Tap open water |
| Release a paper lantern | Click the sky in Moonlight | Tap the sky in Moonlight |

The lower ribbon moves the camera between five views. Boat Ride follows the covered boat. Drag to take over the camera angle during the trip. The compass returns to the overview. Choose Daylight, Golden hour or Moonlight from the lower-left menu.

Use **1** through **5** for the views, **R** to reset, **M** for the synthesized water and plucked strings, **P** to save a clean PNG postcard, and **F** for full screen on supported browsers. Sound starts muted.

## Development

Use Node.js 20 or later. To serve the included file, run `npm start` in this directory and visit http://127.0.0.1:4173. The server uses only Node's standard library.

To edit and rebuild the single file, run `npm ci` once, edit the files in `src`, and run `npm run build`. Only development requires downloaded dependencies.

- `geometry.js` builds colored mesh batches in local coordinate frames.
- `architecture.js` generates the curved tiled roofs, brackets, railings, lanterns and bridges. The bridge functions also define the walkers' paths.
- `garden.js` lays out the islands, rocks, foliage and lotus beds from a reproducible seed.
- `light.js` bakes vertex occlusion and a depth map. `cache.js` reuses static color and depth on recognized software renderers when the camera is still.
- `water.js` draws the mirrored scene, wakes, waterfall, fireflies, birds and petals. `sky.js` paints the distant mountains and paper grain.
- `life.js` animates inhabitants, boats and fish. `wishes.js` handles floating lanterns. `sound.js` synthesizes the ambient track.
- `main.js`, `shell.html` and `style.css` provide the camera, controls and export.

## Tests

Run `npm test` after installing dependencies and building. The smoke test uses Google Chrome or a Chromium executable specified by the CHROME_PATH environment variable. WebGL 2 needs to be available. Run `node tests/route.mjs` for the browser-independent boat clearance check.

The simulation is stylized. The lighting uses fixed sun geometry with three color and intensity settings. Reflections contain the garden architecture and plants, with animated distortion and wakes. On systems that emulate graphics on the CPU, moving the camera can be slower and foliage motion pauses while the static geometry is cached.
