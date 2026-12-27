# The Miniature American City

**New Orleans, Louisiana** is the first city in Pocket Atlas. Explore Jackson Square, St. Louis Cathedral, the Pontalba galleries, and a compact stretch of the Mississippi riverfront. Its architecture, local lettering, plants, people, vehicles, and water are all drawn or modeled in code.

## Open the city

Open **dist/index.html** in a current browser with WebGL 2 support. This portable edition embeds its renderer, geometry, fonts, and styles in one file and runs offline.

## Run the source

With Node.js 22.12 or later installed, run the following commands in this directory.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. To regenerate the portable edition, run `npm run build`.

## Explore

- Drag to orbit. Hold Shift while dragging, use the right mouse button, or slide with two fingers to pan.
- Scroll or pinch to zoom. With the canvas focused, use the arrow keys to orbit, + and − to zoom, and Home to restore the opening view.
- Select a numbered pin or landmark card for a closer view. The camera can follow the steamboat or streetcar until you move it yourself.
- Switch between daylight, golden hour, and night. The waterfront lamps and cathedral uplights come on after dark.
- Open the steamboat or streetcar card to try its whistle or bell. These mechanical signals use the browser's audio synthesizer.
- Use the pause control to freeze city life while you explore. The model starts paused when your device requests reduced motion.
