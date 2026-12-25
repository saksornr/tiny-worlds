# The Miniature Chinese World — 微型中国世界

南北阁 (Nanbeige) · A living, handcrafted miniature world in a browser.

A fully procedural, asset-free interactive 3D diorama inspired by traditional Chinese garden aesthetics. Build, light, and animate everything in code — no downloaded models, textures, or pictures.

## What's in the scene

- **Pavilion** — the central landmark: an octagonal stone platform, pillars, veranda railings, and three tiers of curved-eave tiled roofs with corner-curling geometry and a finial.
- **Koi pond** — rippling shader water with a stone coping edge, lotus blossoms, and orange koi swimming in loops.
- **Canal** — a winding stone-banked river with flowing water and little boats that follow its course, bobbing gently.
- **Moon bridge** — a arched stone bridge across the pond with railings.
- **Rock garden** — scholar stones on a raked gravel courtyard, with a lone pine.
- **Bamboo grove, scattered trees, bonsai tables** — swaying in the breeze.
- **Lanterns** — red paper lanterns along paths and under the eaves, plus stone lanterns; they glow brighter as night falls.
- **Inhabitants** — tiny villagers walking the paths, sitting on benches, or gathering in small groups, with animated walk cycles.
- **Environment** — drifting clouds, falling petals, fireflies, stars, sun and moon sprites.
- **Day/night cycle** — an 80-second cycle from dawn to night: sunlight warms and cools, fog shifts, lanterns light up, stars appear.

## Interaction

- Drag to orbit • Scroll to zoom • Right-drag to pan
- Buttons: pause/resume the clock, toggle auto-orbit, adjust time speed
- A clock in the corner shows the current time of day

## Running locally

Everything is static — no build step, no install.

```bash
# Option 1: just open the file
open index.html   # macOS
# or double-click index.html in your file explorer

# Option 2: serve with Python (recommended for correct module loading)
python3 -m http.server 5174
# then open http://127.0.0.1:5174/index.html
```

## Project layout

```
index.html          # entry page + UI overlay + import map
css/style.css       # glassmorphism panel, clock, hints
js/three.module.js  # Three.js r158 (vendored)
js/OrbitControls.js # Three.js camera controls (vendored)
js/app.js           # the entire world: scene, geometry, shaders, animation
README.md
```

## Technical notes

- Three.js r158, ES modules with an import map; all libraries vendored under `js/`.
- All geometry is generated in code: `ConeGeometry`-based roofs with displaced corner vertices (curved eaves), `CatmullRomCurve3` canal, shader-material water with vertex displacement, instanced-style particle systems (fireflies, petals, stars).
- Procedural canvas textures for the sun and moon sprites.
- Directional sun/moon lights with shadows, hemisphere light, animated fog and clear color for the day/night mood.
- OrbitControls with damping for camera exploration.

Created by 南北阁 (Nanbeige).