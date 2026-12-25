# 南北阁 · The Miniature Chinese World

An interactive, fully procedural 3D tabletop diorama inspired by traditional Chinese garden aesthetics. Built with Three.js and Vite — no external models, image textures, or visual assets. Every pavilion, roof tile, koi, lantern, tree, boat, and inhabitant is generated in code.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. For a production build: `npm run build && npm run preview`.

## What's inside

- **Architecture**: a two-tier *Hall of Listening Rain*, a three-tier *Moon-Gazing Pagoda*, a waterside *Lotus Breeze Pavilion*, a circular moon-gate courtyard, a stone arch bridge, a nine-turn red bridge, cottages, a tea stall, a dock, a turning waterwheel, stone lanterns, and festive lantern strings — all with sweeping upturned eaves (飞檐), dougong brackets, lattice screens, and hanging silk lanterns.
- **Nature**: bonsai pines with layered needle pads, weeping willows, plum blossoms, bamboo groves, porous scholar rocks (太湖石), lotus pads and blossoms, reeds and cattails, shoreline pebbles, mossy grass, drifting clouds, and low mist.
- **Living world**: three animated boats (a canopied pleasure boat, a fishing sampan with a cormorant, and a quiet skiff), 16 swimming koi, red-crowned cranes, ~40 tiny inhabitants who walk, sit at tea, fish, practice tai chi, sweep, carry parasols, and hold lanterns, plus drifting petals, fireflies, and floating lotus lanterns.
- **Atmosphere**: custom depth-aware rippling water shader, procedural tile/wood/stone/silk textures, bloom post-processing, and four smoothly interpolated lighting moods — Dawn, Day, Golden Hour, and Night.
- **Interaction**: orbit / pan / zoom, five curated camera views, clickable landmarks with captions and camera focus, a *Sky Lanterns* release button, procedural pentatonic ambient sound (guqin-like plucks + water), and pause control.

## Controls

| Action | Input |
| --- | --- |
| Orbit | Left-drag |
| Zoom | Scroll / pinch |
| Pan | Right-drag |
| Explore a landmark | Hover / click a glowing hotspot |
| Release sky lanterns | **Sky Lanterns** button |
| Ambient sound | **Sound** button |
| Pause animation | **Pause** button |

---

Crafted by **南北阁 (Nanbeige)** — a tiny world on a table, alive with quiet magic.
