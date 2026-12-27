# The Miniature American City: Ketchikan, Alaska

A living diorama of Ketchikan on a hobbyist's workbench. A rainforest town squeezed
between a mountain and the Tongass Narrows, where half of downtown stands on pilings,
salmon run under the boardwalk, floatplanes commute, and the rain has its own gauge.

Everything is generated in code with Three.js. There are no model files, image
textures or audio files.

## Run it

Needs Node 20.19+ (or 22.12+) and a browser with WebGL 2.

```sh
npm install
npm run dev       # development server at http://127.0.0.1:5173 (or the next free port it prints)
```

Or build once and open the result, no server needed:

```sh
npm run build     # writes dist/index.html, a single self-contained file
```

Double-click `dist/index.html`. `npm run preview` serves the same build at
http://127.0.0.1:4173.

## Controls

| Do this | To |
| --- | --- |
| Drag / right-drag / scroll | Orbit, pan, zoom (touch: one finger, two fingers, pinch) |
| Double-click | Lean in on a spot |
| Click a floatplane or the bus | Ride along (dragging hops you off) |
| Click the cruise ship | Make it say hello |
| Click open water | Skip a stone |
| `1` to `9` | Jump between viewpoints |
| `N` | Next time of day |
| `R` | Next weather |
| `F` | Ride a floatplane |
| `L` | Place names |
| `T` | Tilt-shift blur |
| `H` | Hide the interface |
| `Space` | Pause the town |

The dock at the bottom has a time slider, moods from misty dawn to aurora night,
three kinds of weather, a grand tour, a day cycle, sound and a snapshot button.

## What is in the box

- **Places:** Creek Street, the Welcome Arch, Thomas Basin, the Front Street tunnel,
  Married Man's Falls, the hilltop lodge and its tram, a totem pole, St John's church,
  the lumberjack show, the salmon cannery, the cruise berth and hillside houses
  reached by wooden stairs.
- **Life:** townsfolk who stroll, sit, chat, fish, take photos, carve and busk (and
  put up umbrellas when it rains), traffic and a horse trolley, floatplanes, a ferry,
  trollers and kayaks.
- **Wildlife:** salmon leaping up the creek, a black bear, bald eagles, ravens, gulls,
  a humpback, orcas and, in the cut side of the block, what lives under the channel.
- **Sky and weather:** golden hour, night with lit windows and aurora, drizzle and
  downpour with puddles and a rising rain gauge, and a rainbow afterwards.
- **Field journal:** ten things to find. Find them all for fireworks.

This is a condensed, playful miniature, not a survey map. Distances are squeezed, the
cruise ship *Northern Aurora* is made up, and a few residents may not be on the census.

## How it is put together

| Path | Contents |
| --- | --- |
| `src/main.js` | App setup, cameras, input, the field journal and the frame loop |
| `src/core/` | Geometry builder, materials, canvas-painted signs, helpers |
| `src/world/` | Terrain, the workbench, town, trees and water |
| `src/life/` | People, vehicles, boats, aircraft, wildlife, animated props |
| `src/fx/` | Sky, weather, particles, bloom and tilt-shift |
| `src/ui/` | Interface and the synthesized soundscape |

Static scenery is merged into a few vertex-coloured meshes, and trees, people and
salmon are instanced. On a slow machine the app lowers its own render quality.

URL options help with screenshots and testing:
`?hour=23.4&weather=drizzle&view=creek&quality=high&still`. `view` is one of
`overview`, `creek`, `arch`, `harbor`, `falls`, `cruise`, `tunnel`, `east`, `below`;
`weather` is `clear`, `drizzle` or `downpour`; `still` skips the intro fly-in.
