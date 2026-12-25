# The Miniature Chinese World

An interactive 3D miniature diorama of a Chinese garden, built with
[Three.js](https://threejs.org/) (installed locally in `node_modules`).
Everything is procedural — no downloaded models and no external image
assets; all textures (wood, stone, roof tiles, sails, lantern paper) are
generated in code with `<canvas>`.

## Run it

Any static file server works. The included one:

```bash
node server.mjs
# then open http://localhost:8123/
```

(Or simply open `index.html` — the import map resolves `/node_modules/...`
paths, so a server is required for ES modules.)

## Controls

- Drag to orbit, scroll to zoom, right-drag to pan.
- **Lighting** button: cycle Day → Golden Hour → Night (also auto-cycles every 20 s when "Auto-cycle: on").
- **Auto-orbit** and **Reset view** buttons.
- **How to play** shows a short help overlay.

## What's in the scene

- Three Chinese pavilions (gabled roofs, upturned eaves, doors, windows,
  hanging lanterns, incense smoke).
- Two koi ponds (shader water with animated shimmer + expanding ripples),
  stepping stones and rock islands, with koi fish and moving boats.
- A canal with an arched stone bridge and a boat travelling along it.
- Stone paths, a rock garden, bamboo grove, pine/round "bonsai" trees.
- Tiny inhabitants: walkers, a gatherer, a tai-chi practitioner, a lantern
  bearer, a sitter.
- Moving clouds, birds, drifting fireflies (points), stars at night.
- Day / golden hour / night lighting moods.

## Files

- `index.html` — page shell, import map, UI overlay.
- `src/main.js` — renderer, camera, controls, animation loop, UI wiring.
- `src/world.js` — scene assembly, moods, movers (boats, koi, figures, trees).
- `src/geo.js` — primitives, pavilions, stone path ribbons, arch bridge, rocks.
- `src/living.js` — tiny people, boats, koi, trees, bamboo.
- `src/fx.js` — lanterns, birds, clouds, incense, fireflies.
- `src/water.js` — water shader material and ripple rings.
- `src/textures.js` — procedural canvas textures.
- `src/util.js` — small math/random helpers.
- `server.mjs` — minimal static file server.
