# 山城 · 重庆 — The Miniature Chinese City

An interactive, fully procedural 3D diorama of **Chongqing** (重庆), the "Mountain City" — built as a tiny handcrafted world sitting on a round tabletop plinth. Everything you see is generated in code at runtime with Three.js: no downloaded models, no image textures, no external visual assets.

**Three lighting moods** — 晨雾 Dawn · 黄昏 Dusk · 夜色 Night — each with its own sky, fog, lights, water reflection, glow, particles and ambient audio.

## Run it locally

```bash
npm install
npm run dev        # Vite dev server (default http://localhost:5173)
# or
npm run build      # production bundle → dist/
npm run preview    # serve the production build (default http://localhost:4173)
```

Requirements: a modern browser with WebGL 2 (Chrome, Edge, Firefox, Safari) and Node 20+.

## The city

Chongqing was chosen because its geography is already a miniature-maker's dream: a steep peninsula wedged between two rivers, layered vertical streets, stilted houses on cliffs, and a skyline that climbs instead of spreading out. The diorama sits on a lacquered wooden table with a gold-ringed rim and a carved 重庆 plaque — the whole city behaves like a living model on a table.

### Landmarks & things to find

| # | Landmark | What is there |
|---|----------|---------------|
| 1 | **全景** Overview | The whole tabletop city: peninsula, two rivers, bridges, south bank |
| 2 | **洪崖洞** Hongya Cave | Eleven storeys of golden stilted houses clinging to the cliff, lanterns swaying, diners on the balconies, glowing 洪崖洞 / 重庆 signs |
| 3 | **李子坝** Liziba Monorail | A light-rail train that drives straight through a residential tower and out the other side, with station signs, stairways and passing traffic |
| 4 | **长江索道** Yangtze Cableway | Two red cabins gliding on moving cables across the river between cliff and hillside stations |
| 5 | **来福士** Raffles City · Chaotianmen | Curved glass towers at the river confluence joined by the Crystal skybridge |
| 6 | **解放碑** Liberation Monument | The octagonal clock tower on its stone plaza above the grand stairway |
| 7 | **九宫格火锅** Nine-Grid Hotpot | A giant bubbling nine-cell hotpot on the Nanshan terrace, with diners, stools, chopsticks, wispy steam and splashes — click it (or the chip) to make it boil over |
| 8 | **南山** Nanshan Hill | A forested lookout crowned by a pagoda, pavilions, benches and visitors |
| 9 | **两江大桥** The City of Bridges | Cable-stayed and red arch bridges carrying tiny buses and taxis across the rivers |
| — | *Secret spot* | A stilted teahouse on the south bank is not in the chip bar. Click it in the scene to discover it. |

Also look for: the cruise boats, floating lotus river lanterns, sky lanterns rising over the water, the little food stalls and signs (重庆小面, 酸辣粉, 山城老火锅 …), street lamps, railings, benches, bollards, potted plants, stairs up the cliff, and dozens of tiny residents.

### Living world

- **Moods** — three lighting and atmosphere presets, each with its own palette, fog, sky gradient, exposure, bloom, water reflection, glow intensities, audio mix and ambient particles:
  - **晨雾 Dawn** — cool blue-grey mist, soft low light, mist rolling over the rivers.
  - **黄昏 Dusk** (default) — warm golden-hour haze and glowing windows.
  - **夜色 Night** — deep navy sky with stars, neon signs, lanterns, fireflies and **automatic fireworks**.
- **Vehicles** — 16 taxis/cars, 5 buses (including the iconic yellow Chongqing taxi), 3 cruise boats on looping river routes, the Liziba monorail shuttle, and cableway cabins, all moving along their own paths with headlights/taillights at night.
- **Inhabitants** — 70+ animated tiny people rendered with instanced meshes: walking, strolling in pairs, sitting at the hotpot and teahouse, gathering at lookouts, fishing on the bank.
- **Environment** — animated water shader with reflections of the city lights, drifting boats and lanterns, swaying trees and bamboo, fireflies, a mist layer, steam particles over the hotpot, and day/night window lighting.
- **Surprises**
  - **Double-click the sky** anywhere to burst a firework exactly where you pointed.
  - Click the **hotpot** (landmark or the pot itself) to make the broth roll and splash.
  - Press **F** or the 放烟花 button for a full barrage.
  - Find the hidden **teahouse**.
  - Click any landmark to fly there and read its story card (with a "Did you know" fact).

## Controls

| Action | Input |
|--------|-------|
| Orbit | Left-drag (or one-finger drag on touch) |
| Zoom | Mouse wheel / pinch |
| Pan | Right-drag (or two-finger drag) |
| Open a landmark | Click it in the scene, or tap its chip in the bottom tour bar |
| Close card / stop flight | `Esc` or the ✕ button on the card |
| Change mood | Buttons top-right: 晨雾 / 黄昏 / 夜色, or keys `1` / `2` / `3` |
| Fireworks | 放烟花 button or `F`; double-click the sky for a single burst |
| Auto-orbit | Circular arrow button |
| Ambient audio | Speaker button (Web Audio is synthesised live — river, wind, bells, fireworks; off by default) |

The bottom tour bar is horizontally scrollable (mouse wheel or drag) when the window is narrower than the full row of chips. The layout adapts down to phone widths and pulls the camera back on portrait screens.

## How it is built

Everything is vanilla JavaScript ES modules with Three.js; Vite only bundles and serves. The only third-party assets are the bundled fonts (`@fontsource/ma-shan-zheng` brush lettering and `@fontsource/noto-serif-sc` serif text), shipped locally.

```
index.html              HUD skeleton: brand, mood switch, buttons, info card, tour chips, loader
src/
  main.js               Bootstrap, renderer + post-processing, camera flights, raycasting, input, window.__CQ debug handle
  config.js             Landmark table (copy + cameras), mood presets (lighting/fog/sky/water/glow/audio targets), camera + glyph constants
  mood.js               Mood manager: smooth-transitions numerics, regenerates fog/lighting/env, drives emissive/glow registries
  layout.js             Site footprints + exclusion rectangles used by procedural placement
  terrain.js            Tabletop plinth, peninsula heightfield, river carving, cliff strata, stairs, ground colours
  water.js              River surface: custom shader with distortion, multi-tap planar-style reflection tint, ripples, shore fade
  sky.js                Sky dome shader (gradient, sun glow, stars), sun/moon light, drifting clouds
  buildings.js          Procedural high-rise generator (massing, window grids, roofs, night emissive) + the neon/shop sign system (canvas-textured glyph meshes)
  landmark-hongya.js    Hongya Cave stilt-house stack, lanterns, balconies, signs, cliff stairs
  landmark-liziba.js    Liziba tower, through-track, monorail train, station, plaza
  landmark-core.js      Raffles City + Crystal skybridge, Liberation Monument, Nanshan pagoda, teahouse
  landmark-river.js     Yangtze cableway (towers, cables, cabins) and the three bridges (cable-stayed, red arch, deck lamps)
  landmarks.js          Registers every landmark builder
  hotpot.js             Nine-grid hotpot: pot, broth cells, ingredients, bubbles, diners, stools, interaction state
  nature.js             Instanced trees (round canopy, pine, bamboo), bushes, flowers; wind sway
  vehicles.js           Cars, taxis, buses, boats, monorail + route system (curve-following, traffic spacing)
  people.js             Instanced animated residents with walk cycles, idle, sit and gather behaviours
  props.js              Street furniture: lamps, railings, signs, benches, stalls, pots, bollards, planters
  effects.js            Glow point sprites, mist planes, hotpot steam cloud (single Points draw), sky lanterns, fireworks, fireflies
  audio.js              Procedural Web Audio soundscape (river noise, wind, drone, pentatonic bells, firework booms)
  ui.js                 HUD bindings: chips, info card, tooltip, toast, keyboard, mood/orbit/sound buttons
  utils.js              Deterministic RNG, geometry helpers, canvas-text sign textures, curve helpers
  style.css             HUD styling, glass panels, responsive breakpoints, reduced-motion support
```

### Rendering notes

- **Post-processing chain**: `RenderPass → UnrealBloomPass → OutputPass → GradePass` (custom full-screen pass adding vignette, fine grain and a gentle contrast curve in display space).
- **Instancing** keeps draw calls low: trees, people, lamps, railings, windows and fireworks particles are instanced or merged; the hotpot steam is one `THREE.Points` draw call.
- **Fog / sky / water** are custom GLSL shaders driven by the mood manager; signs are textured from in-memory `<canvas>` glyphs using the bundled Chinese fonts.
- **No network** is used at runtime; all geometry, textures and audio are created locally.

### Development / debugging

- `npm run dev` serves the app with hot reload.
- In the browser console `window.__CQ` exposes the app context (`camera`, `controls`, `selectLandmark(id, { instant: true })`, `mood.setMode(mood, { instant: true })`, `ctx.effects.fireworks.launch(n)`, `ctx.pickables`, `ctx.mood`, `audio`, `ui`, …) for inspection and automated testing.
- The project was verified with Playwright (Chromium) across desktop and mobile viewports, covering boot, fonts, no console errors, picking, info cards, flights, moods, fireworks, audio toggle, keyboard shortcuts, chip scrolling and layout overflow.

## Credits

- [Three.js](https://threejs.org/) — WebGL engine (MIT)
- [Vite](https://vite.dev/) — dev server and bundler (MIT)
- Fonts: *Ma Shan Zheng* and *Noto Serif SC* via `@fontsource` (SIL Open Font License 1.1)
- All models, shaders, sounds and copy in this project are original and generated procedurally.
