# 微缩中华 · The Miniature Chinese World

> **Run note:** Sonnet 5.6, xhigh effort, ~34 minutes.

*by 南北阁 (Nanbeige)*

A living penjing landscape on a scholar's desk. A celadon tray holds karst
mountains, a waterfall, a water town, a three-storey pavilion, a pagoda, a lake
with a hexagonal pavilion, a walled garden with a koi pond, rice terraces and a
bamboo grove. Villagers walk, sit, fish, sweep and practise tai chi. Sampans
scull down the canal, a dragon boat races to its drum, cranes circle the peaks,
and at dusk the lanterns come on.

Everything is generated in code with three.js: the terrain, the roofs, the
people, the water shader, the sky, the music. There are no model files,
textures or audio samples.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

You can also build a single self-contained file that opens straight from disk
(double-click it, no server needed):

```bash
npm run build      # → dist/index.html
```

The page loads two Google Fonts (Ma Shan Zheng and Cormorant Garamond) for the
calligraphy. Offline it falls back to the system's Kai or Song fonts.

## What you can do

| | |
|---|---|
| Drag / one finger | Orbit |
| Scroll / pinch | Zoom |
| Right-drag / two fingers | Pan |
| Tap the water | Scatter koi food: the koi gather and nibble |
| Tap a villager | Meet them (name, pinyin, what they're up to), then follow them |
| Tap a boat, or press **Ride** | Ride along on a sampan or the dragon boat |
| **Tour** | Cinematic flight through nine viewpoints |
| **Festival** | Lantern Festival: sky lanterns and fireworks over the lake |
| **Sound** | Live-synthesised guzheng, stream, wind, birds, crickets, temple bell, dragon drum |
| Time slider | Scrub the day; the readout shows the traditional 十二时辰 double-hour |
| Space / T / H | Pause time / start the tour / hide the controls |

Four creatures are hidden in the world. The **觅** counter tracks how many you
have found.

## Inside

| File | What it builds |
|---|---|
| `src/layout.js` | The map: peaks, river, lake, pond, landmarks, the walking graph |
| `src/terrain.js` | Height function, terrain mesh, stepped paddies, tray, rosewood desk, water depth/flow texture |
| `src/water.js` | Flow-mapped water shader (depth tint, fresnel, sun and lantern glints, foam, ripple rings) and the waterfall |
| `src/architecture.js` | Procedural curved roofs with upturned eaves, the Nanbei Pavilion, pagoda, pavilions, bridges, garden walls with moon gate, paifang, water-town houses with horse-head gables, stalls |
| `src/vegetation.js` | Bonsai pines, willows, plum blossom, maples, bamboo, grass, rice, reeds, lotus, Taihu rocks (instanced) |
| `src/life.js` | Instanced villagers posed every frame (walkers on a path graph plus 15 activities), boats, koi, cranes, ducks, hidden creatures, kite |
| `src/effects.js` | Clouds, mist, petals, fireflies, sky and river lanterns, steam, incense, butterflies, fireworks |
| `src/sky.js` | Sun/moon cycle, a backdrop painted like a landscape scroll, stars, shooting stars, fog, environment lighting |
| `src/post.js` | Depth-of-field focused on the orbit target (the tilt-shift miniature look), bloom, ACES tone mapping, grade, vignette |
| `src/audio.js` | Karplus–Strong guzheng improvising in the gong pentatonic mode, plus ambience |
| `src/props.js` | Teacup, brush on a mountain rest, ink stone, rice paper with Meng Haoran's 《春晓》 and a 南北阁 seal |
| `src/ui.js`, `index.html` | Overlay UI |

Almost every static mesh shares one material, extended with three extra
vertex attributes: `sway` (wind), `glow` (lanterns and windows at night) and
`position.y < 0` (underwater caustics). That keeps the whole world to around
200 draw calls. Resolution adapts on slower devices.

`tools/shot.mjs` and `tools/interact.mjs` render screenshots in headless
Chrome for testing; they expect Playwright and Chrome to be installed.
