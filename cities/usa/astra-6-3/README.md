# The Miniature American City — San Francisco

Open **San-Francisco.html** in a WebGL 2 browser. Everything is embedded, including the renderer and two typefaces. A GPU is recommended for smooth animation.

## Explore

Drag to orbit, right-drag or Shift-drag to pan, and scroll to zoom around the pointer. On touchscreens, drag with one finger or use two fingers to pan and pinch.

Click a landmark from the overview, open the place menu, or use the two chevrons to travel. Try the cable car ride, watch the sea lions at the wharf, then switch to night to see the bridge lights. The speaker enables locally synthesized waves, bells, and a foghorn.

Arrow keys orbit, Shift and arrow keys pan, plus and minus zoom, Home returns to the overview, and Space pauses or resumes motion. The city starts paused when the browser requests reduced motion.

## Development

Use Node.js with npm. From the project directory, run the following commands.

```sh
npm ci
npm start
```

Open [the local app](http://127.0.0.1:3000). Use `npm start -- --port 4321` to choose a different port. Run `npm run build` to refresh the portable HTML after editing.

The geographical layout and scale are deliberately compressed. The scene uses instanced Three.js geometry, generated signs, procedural water, and depth-based focus. The only runtime dependencies are Three.js, Fraunces, and DM Sans. Their licenses are embedded in the portable page.
