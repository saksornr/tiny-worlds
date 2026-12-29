---
title: Nanbeige4.3 3B Creativity Test
emoji: 🏮
colorFrom: red
colorTo: green
sdk: static
app_file: index.html
license: mit
models:
  - Nanbeige/Nanbeige4.3-3B
short_description: One prompt, many AI-built miniature Chinese worlds
---

# The Miniature Chinese World

Every model gets the same prompt. There are three, and the switch at the top right moves between them:

- **Garden**: one [miniature Chinese world](prompt.txt).
- **China** and **USA**: a miniature city in [China](prompt-china.txt) or the [USA](prompt-usa.txt). The prompt names no city, so the model picks one.

The homepage zooms through the results in steps:

1. **Models** uses the same responsive grid for Garden, China and USA. Scroll to see more models.
2. **Previews** shows six at a time (2 rows, 3 columns) and scrolls to the rest. Rest the pointer on one to run it in place. Models that didn’t finish are listed at the end.
3. **World** opens one world. Its name is a menu of every model. The arrow keys move between models and Escape steps back.
4. **Compare** asks for two worlds and runs them side by side. Phones show one at a time, with a switch. The address can be shared, for example `#opus5-6+sonnet5-6`. Only worlds from the same prompt can be compared.

Inside a world, the switch opens the same model's world for the other prompt.

## Deployment build

Vercel runs `node tools/build-site.mjs` and serves only `gallery-dist/`. Run the same command locally and preview with `python3 -m http.server 8000 --directory gallery-dist`. The output directory is recreated on each build.

For a batch, add all submissions locally, verify the packaged gallery, then push once. Place new standalone runtime files under `worlds/<id>/` before using `--static`. Keep the original projects under `cities/`. Missing manifest entry points fail the build.

The deployment omits source maps, unused Three.js examples and duplicate WOFF fallbacks where WOFF2 is available. If the Grok 4.7 Chongqing text changes, regenerate its deployment font using `python3 tools/subset-chongqing.py` with fontTools installed and commit the updated subset. The original font stays in the model's build.

## Add a model

Put the build in its own folder here, then run

```sh
cd tools && npm install && npx playwright-core install chromium && cd ..   # first time only
node tools/add-model.mjs my-model --name "My Model 1.0" --logo claude --via "Claude Code" --effort xhigh --minutes 30
```

This compiles the build if it needs it (into `worlds/`), takes its picture (plus responsive AVIF/WebP variants, a home icon, a tiny wallpaper thumbnail, and an inline blur placeholder), and adds it to `models.json`. The model's own folder is not changed. Run it again to update an entry.

- `--set usa --city "Savannah"` (or `--set china`) adds a city world. Give it an id of its own, such as `--id usa-my-model`.
- `--logo` is the name of an SVG in `gallery/logos/`. Without one, the first letter is used.
- `--wait 40` gives slow opening animations time to finish before the picture.
- `--still` asks for reduced motion, which makes some worlds skip their intro.
- `--click "#start"` presses a start button before the picture.
- `--static` publishes the folder's `index.html` as it is, without compiling.
- `--poster-only` retakes the picture and regenerates its variants.
- `--regen-posters` regenerates all variants and blur placeholders from the existing `gallery/posters/*.jpg` files.
- `--unfinished --note "Why"` lists a model that produced no working world.

Order, names and notes can be edited by hand in `models.json`.

## How the entries were made

| Entry | How it was made |
| --- | --- |
| Nanbeige4.3-3B | Claude Code 2.1.337 used a local llama.cpp b13132 endpoint on one NVIDIA H100 80 GB HBM3. Inference used the publisher’s BF16 GGUF conversion, the model’s tool-calling chat template, and a 65,536-token context for the initial build. The repair run used a 131,072-token context and non-thinking mode. |
| GPT-6.2 Astra | A Codex session using `gpt-6.2-astra` delegated the garden implementation to one subagent using the same model. |
| Opus 5.6 (`opus5-6/`) | Opus 5.6 with xhigh effort (~58 minutes). Saved in `opus5-6/`. |
| Sonnet 5.6 (`sonnet5-6/`) | Sonnet 5.6 with xhigh effort (~34 minutes). Saved in `sonnet5-6/`. |
| Astra 6.3 (`astra6-3/`) | Astra 6.3 with xhigh effort (~24 minutes). Saved in `astra6-3/`. |

The other entries, with their provider and approximate run time, are in `models.json`. Those delegated runs happened in parallel, so their times are only a rough guide. Published copies in `worlds/` had file paths adjusted so they run from any address; no scene code was changed. Flint is published uncompiled because bundling breaks it. Nemotron 3.5 Super VL (`pathMat is not defined`) and Nemotron 3.5 Lightning (a syntax error) still crash in their own scene code after their file paths are corrected, so they are listed without a world.

The city builds are in `cities/<country>/<model>/`, each with the exact prompt it was given. Every model got that prompt once. DeepSeek hit OpenCode's free usage limit during both city runs: its US city is shown as it stood then, and it was told to continue its Chinese city once the limit reset (83 minutes in total). Gemini 4 Neon's US run ended before a last round of fixes it had planned. Its time leaves out 30 minutes of waiting on its own screenshots.

## The first two entries

The first creative prompt was identical for Nanbeige4.3-3B and GPT-6.2 Astra. After the initial Nanbeige session reached its context limit, Claude Code continued from its generated files with parser and browser diagnostics. The multi-file run still failed to render after those passes. The playable Nanbeige preview uses its authored scene and animation code with integration fixes applied in Codex. These cover invalid JavaScript and geometry buffers, object and shader interfaces, animation wiring, water visibility, camera framing, and responsive controls. Separate single-file export attempts did not supply the displayed scene. The Astra entry was authored and tested through Codex. [Download the original Nanbeige project](runs/nanbeige-original.zip) or [inspect the runtime patch](runs/runtime-fixes.patch). The first comparison page (kept in `gallery/previous/`) and local Three.js packaging were assembled in Codex. The original prompt file’s SHA-256 digest is `8b660e1fe6c389411a72d73358744f956b673743a940999687fc0aeb2e94d0f0`.

The H100 was used during generation. All worlds render on the visitor’s device. [Nanbeige model](https://huggingface.co/Nanbeige/Nanbeige4.3-3B) · [BF16 conversion at the revision used](https://huggingface.co/Nanbeige/Nanbeige4.3-3B-GGUF/tree/fe50591c889c2beeb957f0bc39a9bec23783846f)

## Run locally

Download the Space repository, open a terminal in its root directory and run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the gallery](http://127.0.0.1:8000/) in a browser with WebGL enabled.

## License

The gallery is [MIT licensed](LICENSE). Bundled fonts (SIL Open Font License), Three.js (MIT) and the logo files keep their own licenses, and the logos are trademarks of their owners.
