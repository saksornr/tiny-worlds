# The Miniature American City

An interactive 3D miniature diorama of **Santa Fe, New Mexico**,
built entirely with procedural code (no external 3D assets or textures).

## Run it

Any static file server works. For example:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

Dependencies (`three`) are installed locally in `node_modules`.

## Files

- `index.html` — page shell, import map, UI overlay
- `style.css` — overlay styling
- `main.js` — the whole scene: ground, streets, adobe buildings, palace,
  cathedral, plaza fountain, benches, lamp posts, signs (canvas-generated),
  river, mesas, trees/bushes/cacti, cars, walking inhabitants, clouds,
  day/night (golden hour / night) lighting, sky dome with stars

## Interaction

- Drag to orbit, scroll to zoom, right-drag to pan
- Button (top-right) toggles between golden hour and night

Everything (geometry, colors, signs, water, animation) is generated in code.
