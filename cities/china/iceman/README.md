# The Miniature Chinese City — Lijiang (丽江)

An interactive 3D miniature diorama of **Lijiang Old Town (Dayan Ancient Town)** in Yunnan, China, built as a single-page web app with Three.js.

## What's inside

- A hand-composed miniature of Lijiang's old town: canals, stone arch bridges, Naxi wooden houses with grey tiled roofs, red lanterns, and cobblestone lanes.
- Iconic landmarks and local details: the big water wheels, Jade Dragon Snow Mountain (玉龙雪山) on the horizon, a "丽江古城" sign, market stalls, a stone lion, a well, and flower-filled corners.
- Life in motion: tiny animated inhabitants walking, sitting by the canal, taking photos, sweeping, and shopping; ducks paddling in the water; birds circling above; a sightseeing cart looping around the town; drifting blossom petals; swaying willows; spinning water wheels; smoke from a chimney; and a kite in the sky.
- Three lighting moods: **Daylight**, **Golden Hour**, and **Nightfall** (with glowing lanterns and windows).
- Interactive camera: orbit, pan, and zoom, plus an optional gentle auto-tour.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Notes

- The scene is generated procedurally with code (Three.js primitives and custom geometry). No external 3D models or image textures are used.
- The city name is shown both in the UI and on an in-scene sign.
