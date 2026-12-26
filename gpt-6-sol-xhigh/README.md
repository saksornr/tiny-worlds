# 南北阁 — The Miniature Chinese World

A small living Chinese garden built entirely with procedural Three.js geometry. Wander between the South and North pavilions, follow the canal, watch boats and koi, and switch between golden hour and lantern night.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build`.

## Explore

- Drag to orbit, right drag to pan, and scroll or pinch to zoom.
- Select a landmark in the right navigation or click a pavilion or bridge in the scene.
- Use **Lantern night** to change the lighting mood.

The pavilions, curved bridge, water, fish, boats, trees, bamboo, people, lanterns, stones, paths, and clouds are all generated in code. The local Noto Serif SC package supplies the Chinese interface glyphs; no model or image assets are loaded by the scene.

![Overview of the miniature world](artifacts/overview.png)
