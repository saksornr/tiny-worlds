# The Miniature American City — Savannah, Georgia

A living, handcrafted 3D diorama of **Savannah, Georgia**, built entirely with procedural geometry and code in Three.js. No downloaded models, image textures, or external visual assets are used — even the shop signs and nameplates are drawn onto canvas at runtime.

## Why Savannah?

Savannah's unmistakable character translates beautifully to a tabletop miniature: moss-draped live oaks, the famous Forsyth Park fountain, a grid of leafy historic squares, pastel townhouses with shutters and stoops, red-brick River Street and Factor's Walk, the gold dome of City Hall, and the twin spires of the Cathedral Basilica of St. John the Baptist. Warm golden southern light, the Savannah River, and a slow, friendly pace make it feel like a tiny world that has come to life on a table.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

For a production build:

```bash
npm run build
npm run preview
```

## Explore

- **Drag** to orbit · **Scroll** to zoom · **Right-drag** to pan
- **Golden Hour / Evening** buttons smoothly transition the whole city: sky, sunlight, reflections, glowing windows, gas lanterns, stars, and fireflies
- **Views** buttons (or keys **1–4**) fly the camera to Overview, Forsyth Park, River Street, and the Historic District
- Hover-free, self-explanatory UI shows which neighborhood you are looking at and how many locals and vehicles are moving

## What's inside

- **Landmarks:** Forsyth Fountain with animated water jets, City Hall's gold dome and clock tower, the Cathedral's twin spires and rose window, River Street's brick warehouses, arches and iron promenade, a park bandstand/gazebo, and a historic square with its own fountain
- **Architecture:** dozens of procedurally built townhouses and shops with shutters, stoops, cornices, chimneys, striped awnings, hand-lettered signs, glowing windows, and cross-barred glass
- **Nature:** live oaks with wide canopies and hundreds of individually swaying Spanish moss strands (instanced), palmettos, shrubs, flowers, drifting clouds, circling birds, warm pollen, and fireflies
- **Life:** horse-drawn carriage tour trotting around the park, a DOT-style trolley, cars, trucks, riverboats, 22 animated inhabitants walking, sitting, standing, picnicking, and a saxophonist with drifting musical notes
- **Little surprises:** sidewalk cafés with striped umbrellas, bicycles, benches, gas lamps, street signs, fire hydrants, barrels and crates on the wharf, a dog, a picnic blanket, a birdhouse, and a "Historic Savannah" banner
- **Performance:** shared material cache, a single instanced mesh for all swaying moss, and material-batched static geometry keep the scene smooth (~570 draw calls instead of ~6,200)
