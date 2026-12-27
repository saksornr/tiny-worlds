# Chongqing in Miniature

An interactive, procedural 3D diorama inspired by Chongqing's layered hillside streets, Hongyadong, the Yangtze cableway and its elevated rail. Built with Three.js and Vite; the geometry, colors and signs are generated in the browser, with no downloaded models or image textures.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in a WebGL-capable browser. Drag to orbit, scroll to zoom, and right-drag to pan. On touch screens, drag to orbit and pinch to zoom. Use the top-right button to switch the light, the arrows on the field-notes card to explore places, and Reset View to return to the starting angle.

To create a production build, run `npm run build`; `npm run preview` serves that build locally.
