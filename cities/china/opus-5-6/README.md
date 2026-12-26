# Chaozhou 潮州, on a tea tray

A living miniature of Chaozhou (Teochew), a river city in eastern Guangdong, built on a gongfu tea tray.
Everything you see is geometry and shader code made at start-up with three.js. There are no models, no image textures and no recordings. It makes no network requests once it is served.

## Run it

```bash
npm install
npm run dev        # then open the address it prints
```

Or build it and serve the result:

```bash
npm run build
npm run preview
```

You need a browser with WebGL 2 and hardware acceleration. The picture quality steps down by itself if the frame rate drops. To fix it by hand, add `?q=0` (best) to `?q=4` (lightest) to the address.

## Look around

| Do this | To |
| --- | --- |
| Drag, right-drag, scroll | Orbit, pan, zoom |
| Click a person, boat or vehicle | Follow them and hear what they have to say |
| Click a landmark, or a name on the right | Visit it |
| Drag the paper sun or moon along its brass arch | Change the hour (the slider works too) |
| `B` | Open or close the Guangji Bridge |
| `T` | Pour a round of tea |
| `R` `L` `G` | Rain, river lanterns, evening light show |
| `M` `P` `H` | Sound, postcard, hide labels |
| `Space` `0` `Esc` | Pause time, whole city, let go |

### Things to find

- One of the two iron oxen is missing. The old rhyme at the lower left is the clue.
- Something in the river above the bridge is not a log.
- Leave the clock running: the boats untie at 17:30 and tie up again at about 09:48.

## What is real

The Guangji Bridge with its 18 boats and 24 piers, the lost ox (1842), Guangji Gate, the arches of Taiping Road, Kaiyuan Temple, the temple of Han Yu, his letter to the crocodiles, Phoenix Mountain tea, Yingge, Teochew opera and kiln-fired porcelain all belong to Chaozhou.

It is a miniature, not a map:

- Distances are squeezed so everything fits on one tray. Phoenix Mountain is really well north of the city, and Phoenix Islet is larger.
- The bridge is shortened, though it keeps all 24 pavilions and 18 boats.
- The names on the 24 pavilion plaques were written from memory and not checked against a source. Treat them as decoration.
- The timetable for the boats is modelled on published opening hours, which change with the season.
- The crocodile, the flying ox and everything people say are invented.

Background reading: [Guangji Bridge](https://en.wikipedia.org/wiki/Guangji_Bridge_(Chaozhou)), [visitor information](https://www.travelchinaguide.com/cityguides/guangdong/chaozhou/guangji-bridge.htm).

## Where things are

```
src/core    geometry builder, shared material, lamp map, signs, camera sight lines, post-processing
src/world   terrain, river, bridge, gate, streets, temples, roads, plants, tea table, sky
src/life    people, town scenes, vehicles, boats, animals
src/fx      steam, rain, fireflies, waterfall, the tea pour
src/ui      labels, cards, words
src/audio.js  river, rain, guzheng, drums and crickets, all synthesised
```

Fonts: Yuji Boku, LXGW WenKai TC, Alegreya and Alegreya Sans, all under the SIL Open Font License, installed through Fontsource.
