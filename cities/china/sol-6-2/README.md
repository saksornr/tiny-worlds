# The Miniature Chinese City · Chongqing

A browser diorama of Chongqing's river confluence and hillside streets. The model compresses the city to put Hongyadong, Liziba Station, the Qiansimen Bridge, and Chaotianmen within a single orbit.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in a browser with WebGL 2. To try the production build, run `npm run build` followed by `npm run preview`.

## Explore

- Drag to orbit, right-drag to pan, or scroll to zoom. On touchscreens, drag with one finger to orbit and use two fingers to pan or pinch.
- Choose a landmark on the model or in the list to fly to it. The crosshair restores the overview.
- With the diorama focused, use the arrow keys to pan, plus and minus to zoom, and Home to reset.
- Switch between day, dusk, and night. Pause and resume the city with the motion button. Motion starts paused if the browser requests reduced motion.

The scene geometry, shop signs, moving water, and boat wakes are generated in code. The app loads its fonts and scripts locally after installation.
