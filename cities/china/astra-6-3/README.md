# The Miniature Chinese City · Chongqing 重庆

Open **[dist/index.html](dist/index.html)** in a WebGL 2 browser. The portable edition contains all of the code, fonts and artwork and runs offline. You can copy that one file to another computer.

## Explore

The city compresses different parts of Chongqing onto a single riverbank. Follow a monorail through Liziba, find the lanterns on the timber balconies at Hongyadong, or watch the ferry pass the hot-pot tables. The ginger cat on the corner of the pier has the best seat.

| Action | Mouse or keyboard | Touch |
| --- | --- | --- |
| Orbit | Drag | Drag one finger |
| Pan | Right-drag | Drag two fingers |
| Zoom | Wheel or + and − | Pinch |
| Select a view | Open the bottom menu or press ← and → | Tap the view name or arrows |
| Daylight, golden hour, night | 1, 2, 3 | Tap the sky controls |
| Pause or resume the world | Space when the scene has focus | Tap pause or play |
| Return to the opening view | R | Tap the compass or fit button |

## Develop

With Node.js 22.12 or later, run `npm ci` and `npm run dev`. Open the local address printed by Vite. Run `npm run build` to regenerate the single-file edition.

For the offline browser test, install Playwright's Chromium with `npx playwright install chromium --only-shell` if needed, then run `npm test`. The test builds the project, opens the result directly from disk with networking disabled, and checks animation, the view selector, lighting and the mobile layout.

## How it works

Three.js draws an orthographic model. The street follows a shared curve that also drives the traffic and pedestrian routes. The roofs use four curved surfaces with raised corners, and the buildings, boats, trees, figures and bridge are generated in JavaScript. Canvas creates signs, shadows and lamp glows. A reflected camera and a ripple shader give the river its changing highlights.

The renderer keeps a color and depth image of the stationary architecture and redraws it when the camera or lighting changes. This lets small animated objects disappear behind the buildings correctly while the camera is still. For software WebGL it temporarily reduces detail during navigation.

DM Sans, Fraunces and Noto Sans SC are bundled through Fontsource. The standalone HTML includes the font and Three.js license notices.
