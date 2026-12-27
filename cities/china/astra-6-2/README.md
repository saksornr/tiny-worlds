# Pocket Atlas · Suzhou

An interactive, code-built edition of **The Miniature Chinese City**. Explore Tiger Hill Pagoda, a canal neighborhood and a moon-gate garden in a single handcrafted diorama inspired by Suzhou, Jiangsu. Their arrangement is composed for the miniature.

![The Suzhou miniature in daylight](preview.png)

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm start
```

Open the local address printed by Vite. The app serves its JavaScript, geometry, fonts and illustrations locally. It requires a browser with WebGL 2.

```sh
npm run build
npm run preview
```

## Controls

- Drag to orbit. Right-drag to pan. Scroll or pinch to zoom. On touchscreens, pan with two fingers.
- Select a viewpoint card or numbered pin to visit a landmark. The frame button or H restores the overview.
- Use the light selector for daylight, golden hour and lantern night. The pin button toggles landmark markers.
- In the canal quarter, select **Follow a sculling boat** to travel along the water.
- Enable Sound for synthesized canal ambience and bird calls.
- Focus the scene and use the arrow keys to orbit. Plus and minus adjust zoom.

Built with Three.js and Vite. All architecture, inhabitants, plant life, boats, water, drawings and ambient sounds are generated in code. DM Sans, DM Serif Display, IBM Plex Mono and Noto Serif SC are bundled locally via Fontsource.
