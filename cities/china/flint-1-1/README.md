# The Miniature Chinese City

An interactive 3D diorama of **Zhujiajiao** (朱家角), a canal town in Zhejiang, China.
Everything is generated procedurally with Three.js (no external models or textures).

## Run

Serve the project root with any static file server, e.g.:

    python3 -m http.server 8000

Then open http://localhost:8000/

Dependencies (three.js) are installed in `node_modules`; the page uses an
import map so no bundler is needed.

## Files

- `index.html` – page, import map, UI overlay
- `style.css` – UI styling
- `main.js` – renderer, camera controls (orbit / pan / zoom), day-night lighting
- `world.js` – all procedural geometry: streets, canal with animated water,
  stone arch bridges, pagoda, temple, teahouse, market stalls, benches,
  trees, boats, bicycles, walking/sitting/serving inhabitants, a spinning top,
  text signs, clouds, firefly particles, stars, moon and lanterns

## Features

- Orbit / pan / zoom (drag, scroll, right-drag)
- Golden-hour day cycle with a night mode toggle (windows glow, stars, moon)
- Moving water, swaying trees, drifting clouds, fireflies, boats and bicycles
- Tiny inhabitants that walk, sit on benches, serve at the teahouse, and play
  with a spinning top
