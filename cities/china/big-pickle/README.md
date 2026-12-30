# The Miniature Chinese City — Guilin (桂林)

An interactive 3D miniature diorama of **Guilin, Guangxi, China**, built with Three.js and Vite.

## What’s inside

- **Guilin landmarks**: Sun & Moon Twin Pagodas (Riyue Shuangta), a miniature Elephant Trunk Hill (Xiangbishan) with its water-moon arch, and a stone arch bridge over the Li River.
- **Living town**: old-town shops and houses inspired by Guilin's riverside streets, with lanterns, awnings, benches, street lamps, stone lions, and a vendor cart.
- **Nature**: signature karst limestone peaks, bamboo groves, osmanthus trees (Guilin's city flower), bushes, and a winding Li River.
- **Motion**: bamboo rafts and a small boat on the river, a tour bus/e-scooters/delivery trike on the road, walking/sitting/dancing tiny inhabitants, birds, drifting clouds, mist, swaying plants, and shimmering water.
- **Atmosphere**: Day / Golden Hour / Night toggle (changes lighting, fog, lantern/window glow, and night fireflies).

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

## Controls

- **Drag**: orbit
- **Scroll**: zoom
- **Right-drag**: pan
- **View button**: cycle scenic camera viewpoints
- **Day/Golden Hour/Night button**: change time of day

## Notes

- All geometry is procedurally generated in code (no external 3D models or image textures).
- The project runs entirely locally in the browser.
