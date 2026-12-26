# The Miniature Chinese World

A living 3D garden by 南北阁 (Nanbeige, South & North Pavilion). Explore three miniature islands with tiled pavilions, a timber tea landing, a koi pond, and a canal.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For a production build, run `npm run build`. Use `npm run preview` to serve that build locally.

The garden requires a browser with WebGL 2. The application serves its geometry, shaders, and fonts locally.

## Explore

- Drag to orbit and right-drag or Shift-drag to pan. Scroll to zoom.
- On touchscreens, drag with one finger to orbit, drag with two fingers to pan, and pinch to zoom.
- Focus the garden canvas to use the arrow keys. Hold Shift to pan, use **+** or **−** to zoom, and press Escape to return to the overview.
- Pick a landmark from the garden labels or the bottom toolbar. Try **Feed the koi** by the pond and **Moonlight** to see the lanterns and fireflies.

The scene is built from procedural Three.js geometry. A distance field generated from the island outlines colors the shallow water. Boats, foot traffic, koi, and floating petals animate in real time.
