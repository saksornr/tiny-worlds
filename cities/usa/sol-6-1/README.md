# Little Big Easy

**The Miniature American City — New Orleans, Louisiana**

An interactive, entirely procedural Three.js diorama. Pastel galleries surround a miniature St. Louis Cathedral and Jackson Square; green streetcars circle the Quarter, a paddle steamer cruises the river, and fifty tiny residents bring the streets to life.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev -- --port 5191
```

Open **http://localhost:5191**. Dependencies are installed in this project. Once installed, the experience needs no remote assets, APIs, or internet connection.

```bash
npm run build
npm run preview -- --port 5191
```

The production application is generated in `dist/`.

## Explore

- **Orbit:** drag with the left mouse button, or use one finger.
- **Pan:** right drag, or drag with two fingers.
- **Zoom:** scroll, middle drag, or pinch.
- **Discover:** select a floating landmark marker or open **Little discoveries**.
- **Take a little tour:** visit all five landmarks with smooth camera transitions; interact with the scene to stop the tour.
- **The light:** choose afternoon, golden hour, or blue hour. Windows and lanterns illuminate as evening arrives.
- **Slow orbit:** the circular arrows gently turn the camera.
- **Pause:** pause and resume the city's animations with the pause button or Space.
- **Home:** reset the view using the home button or R.
- **Postcard:** the camera button downloads a PNG of your current view.

The information button includes the controls and a note about the city's interpretation. Reduced-motion preferences start city animation paused. All interface controls are keyboard accessible.

## Little details to find

Iron gallery railings and flower boxes; hand-lettered café signs; shuttered windows; a brass quartet with floating notes; an artist's easel; market crates of produce; coffee cups and beignets; laundry on a line; tiny hats; a dog on the levee; riverfront benches; a fragment of steel river bridge; the cathedral's clock and crosses; mooring bollards; drifting gulls; and evening fireflies.

## Implementation

- `src/city.js` constructs the entire world from primitive and custom geometry. Static details are merged into vertex-colored meshes, river highlights use instancing, vehicles follow a closed spline, people have articulated limbs, and water uses a small procedural shader modification.
- `src/main.js` manages the renderer, shadows, restrained bloom, orbit controls, camera flights, five discoveries, lighting transitions, responsive framing, and PNG export.
- `src/math.js` contains deterministic random generation, interpolation, and landmark content.
- `src/style.css` provides the responsive editorial interface.

All signs and clock faces use locally generated canvas textures. There are **no external visual assets, photographs, downloaded models, image files, audio, fonts, or CDN requests**. The city is an artistic compression inspired by New Orleans, rather than a geographically accurate street map. Streetcar and riverboat routes are composed for this miniature.

## Browser verification

The included browser test checks actual WebGL rendering, animation and pause behavior, all three lighting moods, discovery cards and tours, pointer orbit/pan/zoom, camera reset, PNG export, the about dialog, and the mobile layout. It collects browser errors and exports a real PNG postcard. The production smoke test below saves overview and mobile screenshots in `tests/`.

```bash
PLAYWRIGHT_BROWSERS_PATH=.browser-cache npx playwright install chromium
npm test
```

On this host, missing browser system libraries were downloaded and extracted **inside this project** into `.browser-libs/`; the test loads those local libraries automatically. Other Linux hosts may need the standard Playwright browser system dependencies. Normal use in your browser does not require Playwright or these test-only libraries.

No commits, pushes, or deployments are needed to run the project.

A separate production smoke test verifies the built bundle, reduced-motion behavior, and portrait/landscape layout, and saves the final overview and mobile screenshots:

```bash
npm run build
npm run test:production
```
