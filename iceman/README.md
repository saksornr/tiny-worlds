# 南北阁 · The Miniature Chinese World

A small, living 3D diorama inspired by traditional Chinese garden aesthetics, built with procedural geometry and Three.js.

## What it is

This project renders an interactive miniature world in the browser: pavilions, a koi pond, curved bridges, bamboo, blossom trees, stone lanterns, drifting petals, moving boats, and tiny animated villagers going about their day.

Everything in the scene is generated from code (primitives and custom geometry/shaders). No external 3D models or texture images are required.

## Features

- **Procedural miniature world** — a handcrafted-feeling diorama assembled from code.
- **Living details** — koi swim, boats drift, villagers walk/sweep/chat/rest, birds circle overhead, clouds drift, petals fall, lanterns flicker.
- **Interactive camera** — orbit, pan, and zoom with mouse/touch (OrbitControls).
- **Time of day** — toggle between Golden Hour, Daylight, and Night moods.
- **Auto tour** — a gentle camera orbit for hands-free viewing.
- **Runs locally** — just install and start the dev server.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Controls

- **Drag**: orbit
- **Scroll / pinch**: zoom
- **Right-drag / two-finger drag**: pan
- **Golden Hour / Daylight / Night button**: cycle the lighting mood
- **Auto Tour**: toggle a slow camera orbit

## Notes

- Built with [Vite](https://vitejs.dev/) and [Three.js](https://threejs.org/).
- The name *南北阁* ("South-North Pavilion") is a small nod to a place where views meet.

