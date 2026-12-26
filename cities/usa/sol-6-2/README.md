# The Miniature American City

Explore a procedural miniature of San Francisco, from the Presidio and the Golden Gate Bridge to Telegraph Hill, the waterfront, and Alcatraz. The street grid and bay are compressed for the diorama. The models, surfaces, signs, and animations are built in code.

## Run locally

Requires Node.js 20.19 or later and a browser with WebGL 2.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For a production build, run `npm run build` and serve it locally with `npm run preview`.

Drag to orbit, right-drag to pan, and scroll to zoom. On touchscreens, drag with one finger to orbit and use two fingers to pan or pinch. With the scene focused, the arrow keys orbit, plus and minus zoom, and Home resets the view. Select a landmark to fly there. The bottom controls change the lighting and pause or resume movement. Movement starts paused when the browser requests reduced motion.
