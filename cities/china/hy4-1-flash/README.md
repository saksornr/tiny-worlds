# 重庆 · The Miniature Mountain City

An interactive, fully procedural 3D miniature of **Chongqing (重庆)** — the "8D Mountain City" — resting on a brass-trimmed tabletop plinth in the mist of the Jialing River at blue hour.

Everything in the scene (terrain, architecture, water shader, signage, trees, vehicles, inhabitants, lighting, sky, and particles) is generated in code. No downloaded models, image textures, or external assets are used.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (default `http://localhost:5173`).

To build a static production bundle:

```bash
npm run build
npm run preview
```

## What's inside the miniature

- **洪崖洞 Hongyadong** — a nine-tier cascade of timber stilt houses with upturned tiled eaves, red lanterns, skybridges, and warm golden light reflected in the river
- **李子坝 Liziba** — Chongqing Line 2 straddle-beam monorail passing straight through a residential tower, with a platform full of waiting commuters
- **千厮门大桥 Qiansimen Bridge** — cable-stayed bridge framing Hongyadong, with glowing LED rails and moving traffic
- **长江索道 Yangtze River Cableway** — red gondolas gliding between cliff and river terminals
- **解放碑 Jiefangbei** — the clocked liberation monument in a lamp-lit circular square surrounded by neon towers
- **十八梯 Shibati** — steep stone mountain stairways linking old teahouses, market stalls, and lantern-lit alley houses
- **老火锅街 Hotpot Lane** — steaming copper pots, red stools, striped awnings and seated diners
- **The living city** — 148 animated tiny inhabitants (walking, sitting, doing tai chi, taking photos, fishing), yellow Chongqing taxis, buses, cruise boats, sampans, circling birds, swaying banyans (黄桷树) with aerial roots, drifting river mist, steam, fireflies, and rising sky lanterns

## Controls

| Action | Control |
| --- | --- |
| Orbit / pan / zoom | Left-drag / right-drag / scroll |
| Jump to landmark | Bottom view bar or keys `1`–`8` |
| Time of day | Top-right slider or presets; `T` for auto-cycle |
| Auto-orbit | `Space` |
| Landmark labels | `L` |
| Sky lanterns | `K` |
| Hide HUD | `H` |
| Click a floating label | Read landmark notes and fly closer |

## Technical notes

Built with Three.js + Vite. Static geometry is batched by material after construction (thousands of handcrafted details collapse into ~110 draw calls), while animated objects remain independent. Lighting, fog, sky gradient, window emissive maps, neon glow, and water reflections are all driven by a single interpolated time-of-day system with procedural bloom.
