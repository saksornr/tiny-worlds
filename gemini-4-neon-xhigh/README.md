# 南北阁 · The Miniature Chinese World

An interactive, 100% procedural 3D tabletop diorama inspired by traditional Chinese imperial and Jiangnan scholar-garden aesthetics — built with **Three.js**, **TypeScript**, and **Vite** with zero external 3D models, image textures, or audio files.

## Highlights

- **South & North Pavilions (`南北阁`)**:
  - **North Pavilion (`凌云北阁`)**: A two-story octagonal double-eaved pavilion atop a tiered carved white-marble terrace with upturned flying eaves (`飞檐翘角`), `dougong` brackets, gilded spire finial (`鎏金宝顶`), hanging red silk lanterns, calligraphic plaque, and two scholars playing Weiqi (Go) over tea inside.
  - **South Pavilion (`映月南阁`)**: A waterside Jiangnan teahouse cantilevered on timber pilings over the koi pond with curved Suzhou lakeside seating (`美人靠`), glowing rice-paper lattice screens, a boat pier, and a Guqin musician performing for guests.
- **Handcrafted Miniature Architecture & Landscapes**:
  - Carved rosewood tabletop display plinth (`红木底座`) with antique brass corner mounts, engraved brass nameplate, stratified soil/bedrock cutaway skirts, and translucent jade-water cutaway walls.
  - High-arched **Jade Belt Moon Bridge (`玉带拱桥`)**, **Southern Arch Bridge (`迎春石桥`)**, **Nine-Turn Zigzag Lotus Bridge (`九曲桥`)**, **Circular Moon Gate (`月洞门`)** with Suzhou whitewashed garden walls (`粉墙黛瓦`) & horse-head gables (`马头墙`), **Five-Tier Mountain Pagoda (`玲珑石塔`)**, **Paifang Ceremonial Archway (`牌坊`)**, and a turning **Wooden Waterwheel (`水车`)**.
  - Two-stage animated **Mountain Waterfall (`飞瀑`)** with rising mist plumes, sculpted **Taihu Scholar Rocks (`太湖石`)**, bonsai welcoming pines (`迎客松`), weeping willows (`垂柳`), blossoming peach/plum trees (`桃花/梅花`), swaying emerald bamboo groves (`翠竹林`), and blooming lotus pads (`荷塘`).
- **Living Animated World**:
  - Three handcrafted Jiangnan black-awning sampan boats (`乌篷船`) with animated stern oarsmen sculling smoothly along a closed canal loop beneath both arched stone bridges.
  - 22 swimming colorful Koi fish (`锦鲤`) visible beneath the custom GLSL jade-water shader — **click anywhere on the water** to create ripples and summon nearby Koi!
  - Over 20 tiny animated inhabitants: strolling townsfolk & couples crossing bridges, a lady with a twirling oiled-paper parasol on the zigzag bridge, a Tai Chi master in the raked-sand Zen courtyard, Weiqi scholars, a Guqin player, a lakeside fisherman, a lantern watchman, a landscape painter, playful children, and soaring & perched white cranes (`白鹤`).
- **Atmosphere, Surprises & Procedural Soundscape**:
  - Smooth 24-hour lighting & sky cycle: **Misty Dawn (`晨雾`)**, **Jade Noon (`清昼`)**, **Golden Hour (`暮金`)**, and **Lantern Night (`灯夜`)** with twinkling stars, fireflies, glowing pavilions, and selective bloom.
  - Weather modes: **Drifting Petals (`落花`)**, **Clear Breeze (`清风`)**, and **Misty Jiangnan Rain (`烟雨`)** with water-impact rings.
  - On-demand **Kongming Sky Lanterns (`放天灯`)** and floating **Lotus Water Lanterns (`放河灯`)**.
  - Pure Web Audio API procedural Chinese pentatonic (`宫商角徵羽`) Guzheng & flowing-water ambience.

## Running Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (typically `http://127.0.0.1:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Controls

- **Left-drag**: Orbit around the miniature world
- **Scroll wheel**: Zoom in / out
- **Right-drag**: Pan
- **Click water**: Create ripple rings & attract nearby Koi fish
- **Click pavilions, bridges, courtyard, pagoda, or waterwheel**: Inspect poetic landmark plaques & trigger chimes
- **`H` key**: Toggle UI overlay (Showcase Mode)
