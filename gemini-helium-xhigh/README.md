# 南北阁 · The Miniature Chinese World

An interactive, fully procedural 3D miniature Chinese garden diorama built by **南北阁 (Nanbeige)** using Three.js, TypeScript, Vite, custom GLSL shaders, procedural Canvas2D textures, and Web Audio synthesis — zero external 3D models, images, or audio files.

## Highlights

- **Handcrafted Rosewood & Brass Plinth** — Multi-tiered circular diorama tray with Huiwen (`回纹`) brass fretwork, four scroll feet, and an engraved front nameplate reading `南北阁 · NANBEIGE`.
- **North & South Pavilions (`北阁` & `南阁`)** — Octagonal double-eaved North Pavilion with upturned jade glazed roofs (`飞檐翘角`), dougong brackets, gilded plaques, lattice windows (`花格窗`), ink-wash folding screen, and guqin desk; paired across the canal with the hexagonal waterside South Pavilion featuring curved benches (`美人靠`) and a steaming celadon tea set.
- **Iconic Bridges & Architecture** — Soaring white-marble Moon Bridge (`玉带桥`) with smooth extruded arch fascia, red-lacquered East Arch Bridge (`朱栏拱桥`), Nine-Turn Zigzag Bridge (`九曲桥`) crossing the lotus koi cove, Jiangnan garden wall with circular Moon Gate (`月亮门`), covered Tea Corridor (`长廊`), hilltop 5-tier stone pagoda, timber boat dock, bronze incense burner, and stone Weiqi/Go courtyard.
- **Custom GLSL Water & Waterfall** — Baked SDF depth field driving shallow-to-deep absorption, shoreline lapping foam, animated riverbed caustics, sun/moon specular glints, lantern reflections, dynamic boat V-wakes, interactive click ripples, a multi-tier cascading waterfall with rising mist, and a turning wooden waterwheel.
- **Living Miniature World** — Three moving vessels (ornate `画舫` pleasure boat, `乌篷船` bamboo-awning sampan, and floating lotus lantern skiff), 22 undulating koi fish that steer inside the canal and swim toward your clicks, 24 animated Hanfu inhabitants (strollers with oiled-paper parasols and glowing lanterns, Go players, guqin musician, balcony scholar waving a fan, tea drinkers, koi feeders, synchronized Tai Chi practitioners, dock ferryman, waterfall painter, and courtyard sweeper), soaring and wading cranes, butterflies, falling blossom petals, drifting incense/tea wisps, golden fireflies, floating river lanterns, and rising Kongming wishing sky lanterns.
- **Four Lighting Moods & Soundscape** — Smooth transitions between **Morning Mist (`晨雾`)**, **Daylight (`晴昼`)**, **Golden Hour (`暮金`)**, and **Lantern Night (`灯夜`)**, paired with an optional procedural Web Audio brook, bamboo breeze, and Chinese pentatonic wind-chime soundscape.

## Run Locally

```bash
npm install
npm run dev
```

Or build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Controls

- **Orbit / Zoom / Pan**: Left-drag to orbit · Scroll to zoom · Right-drag to pan
- **Click Water**: Create a ripple ring and attract nearby koi fish
- **Click Pavilions / Pagoda / `放灯 Lantern`**: Release wishing Kongming sky lanterns
- **Click Boats**: Pulse lantern glow, wake ripple, and sound a soft boat bell
- **Keys**: `1–4` switch lighting moods · `L` release lanterns · `Space` toggle auto-orbit · `H` hide/show UI
