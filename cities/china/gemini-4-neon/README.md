# 重庆 · Chongqing — The Miniature Chinese City

An interactive 3D handcrafted tabletop diorama of **Chongqing (重庆)** — China's "8D Mountain City" — built procedurally with Three.js, custom GLSL shaders, procedural CanvasTextures, and Web Audio synthesis. Everything runs 100% locally in the browser with zero external visual or audio assets.

## Run Locally

```bash
npm install
npm run dev
```

Or build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Highlights Inside the Miniature World

- **Two-River Confluence (`waterSystem.ts`)**: Custom GLSL water shader blending the jade-emerald **Jialing River (嘉陵江)** and warm silt-amber **Yangtze River (长江)** into an animated "Yuanyang Hotpot" swirl off Chaotianmen prow, complete with dusk/night reflections, shoreline foam, randomized rain ripples, and translucent museum-resin cutaway edges on a walnut-and-brass diorama plinth.
- **Hongyadong (`hongyadong.ts`)**: Multi-tiered stilted Bayu *Diaojiaolou* complex cascading down the cliff between the 1st-floor riverside road and 11th-floor Cangbai upper avenue, featuring upturned curved clay roofs, sleek golden LED eave trim, swaying crimson lanterns, and an animated cliffside waterfall.
- **Liziba Monorail (`lizibaMonorail.ts`)**: A 15-story hillside residential tower with a hollowed 6th–8th floor station tunnel and an articulated 4-car green-and-yellow CRT Line 2 straddle monorail gliding along curved concrete viaduct piers directly through the building, pausing inside while tiny tourists flash cameras from the viewing deck below.
- **Qiansimen Bridge (`qiansimenBridge.ts`)**: Single spindle-pylon cable-stayed double-deck bridge with vermilion steel trusses spanning the Jialing River straight into a carved hillside tunnel portal.
- **Chaotianmen & Raffles City (`rafflesCity.ts`)**: Stepped granite confluence plaza crowned by six curved silver-glass sail towers and the glowing horizontal **Crystal** skybridge.
- **Old Quarter & Everyday Chongqing Life (`oldQuarter.ts`, `inhabitants.ts`, `vegetation.ts`)**: Jiefangbei clock monument, steep zigzagging Shancheng stone staircases, mossy retaining walls, gnarled **Huangjue Banyan trees**, swaying drying laundry, **Nine-Grid Hotpot** tables with rising steam and red/blue plastic stools, a **Xiaomian** noodle stall, **Mahjong** players under a banyan tree, **Bangbang** shoulder-pole porters climbing the stairs, and Tai Chi fan exercisers.
- **Yangtze River Cableway & 8D Roads (`yangtzeCableway.ts`, `mountainRoads.ts`, `vehicles.ts`)**: Twin sagging catenary cables carrying two swaying red-and-cream aerial tramway cabins across the Yangtze, a sculpted spiral hillside overpass with bright yellow Chongqing taxis ("Yellow Ferraris"), an illuminated golden palace two-river cruise ship, river ferries, and a cargo barge.
- **Interactive Controls & Surprises (`skyAndLighting.ts`, `atmosphere.ts`, `soundscape.ts`, `hud.ts`)**: Smooth orbit/pan/zoom, 7 guided camera viewpoints, 4 lighting moods (**Misty Dawn**, **Mountain Day**, **Golden Dusk**, **Neon Night**) plus continuous 24h time scrubber, **Clear / Mist / Rain** weather toggles, clickable 3D landmarks with cultural cards & interactive triggers (lantern glow, camera flashes, stoking hotpot steam, following the cableway cabin, releasing floating **Kongming Sky Lanterns**), and an optional pure Web Audio API ambient soundscape.
