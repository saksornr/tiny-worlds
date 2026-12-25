// The Miniature Chinese World — 南北阁, the South and North Pavilions.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Builder } from './core/builder.js';
import { craft, paintGlow, U } from './core/materials.js';
import { Sky, studio } from './core/sky.js';
import { Lens } from './core/post.js';
import { clamp, lerp, damp, smooth } from './core/util.js';
import { NORTH, SOUTH, TEA, GATE, DOCK, GROUND, R, height, shore } from './world/layout.js';
import { northPavilion, southPavilion, teaPavilion, paifang, moonGate, hermitage } from './world/architecture.js';
import { buildBridges } from './world/bridges.js';
import { buildGround, buildRocks, buildWaterfall, summit } from './world/nature.js';
import { plant, lotuses, growLeaves } from './world/flora.js';
import { buildWater } from './world/water.js';
import { buildTray, buildTable, buildDeskThings } from './world/desk.js';
import { placeProps, hangLanterns, lanternGeometry, lanternMaterial, flagMesh } from './world/props.js';
import { People, settle } from './life/people.js';
import { Boats } from './life/boats.js';
import { Koi, Wildlife } from './life/creatures.js';
import { Dragon } from './life/dragon.js';
import { Weather } from './life/weather.js';
import { Sound } from './audio.js';
import { UI } from './ui.js';
import { today } from './almanac.js';

const V3 = THREE.Vector3, ui = new UI(), canvas = document.getElementById('world');
const coarse = matchMedia('(pointer: coarse)').matches, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const breathe = () => new Promise((r) => setTimeout(r, 0));

async function begin() {
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); } catch { ui.fail(); return; }
  renderer.toneMapping = THREE.NoToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; renderer.info.autoReset = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 0.4, 420); camera.layers.enable(2);
  const step = async (p, text) => { ui.progress(p, text); await breathe(); };

  await step(0.06, 'Setting the tray on the table'); scene.environment = studio(renderer); const sky = new Sky(scene, { shadow: 2048 });
  const ctx = { lanterns: [], glows: [], boatLamps: [], marks: {} };
  scene.add(...buildTray(), buildTable(sky.mist), buildDeskThings());
  await step(0.16, 'Shaping the islands'); scene.add(buildGround()); const garden = new Builder(); buildRocks(garden);
  await step(0.34, 'Raising the pavilions'); northPavilion(garden, ctx, NORTH.x, NORTH.z, GROUND); southPavilion(garden, ctx, SOUTH.x, SOUTH.z, GROUND); teaPavilion(garden, ctx, TEA.x, TEA.z, GROUND);
  const hut = summit(2); hermitage(garden, ctx, hut.x, hut.z, hut.y - 0.02); paifang(garden, ctx, DOCK.x, 15.2, Math.max(0.2, height(DOCK.x, 15.2))); moonGate(garden, GATE.x, GATE.z, GROUND, Math.atan2(-0.8, 0.6)); buildBridges(garden, ctx);
  await step(0.5, 'Hanging the lanterns'); placeProps(garden, ctx); Wildlife.still(garden, ctx);
  await step(0.58, 'Planting pine, plum and bamboo'); plant(garden, ctx); lotuses(); scene.add(growLeaves(coarse ? 0.72 : 1));
  const g = new THREE.Mesh(garden.build(), craft()); g.castShadow = g.receiveShadow = true; g.name = 'garden'; scene.add(g);
  await step(0.76, 'Filling the lake'); const water = buildWater(renderer); scene.add(water.mesh); const fall = buildWaterfall(); fall.renderOrder = 3; scene.add(fall); const flag = flagMesh(); flag.position.copy(ctx.marks.flag); scene.add(flag);
  scene.add(hangLanterns(ctx)); paintGlow(ctx.glows);
  await step(0.86, 'Waking the residents'); const town = new People(scene); settle(town, ctx); const boats = new Boats(scene, town, ctx, water); town.finish();
  const bl = new THREE.InstancedMesh(lanternGeometry(), craft({ key: 'boat-lamp', steady: true }), ctx.boatLamps.length); bl.frustumCulled = false; scene.add(bl);
  const koi = new Koi(scene, water), wild = new Wildlife(scene, water, ctx), dragon = new Dragon(scene, water, ctx), weather = new Weather(scene, ctx, water, coarse ? 0.7 : 1), sound = new Sound();
  weather.onBoom = () => sound.boom();
  await step(0.95, 'Polishing the lens'); const lens = new Lens(renderer, { samples: 4, aoTaps: coarse ? 8 : 12, dofTaps: coarse ? 18 : 28 });

  // Camera ------------------------------------------------------------------------
  const ctl = new OrbitControls(camera, canvas); ctl.enableDamping = true; ctl.dampingFactor = 0.06; ctl.screenSpacePanning = false; ctl.minDistance = 4.2; ctl.maxDistance = 96; ctl.minPolarAngle = 0.12; ctl.maxPolarAngle = 1.5; ctl.zoomSpeed = 0.8; ctl.rotateSpeed = 0.62; ctl.panSpeed = 0.9; ctl.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }; ctl.listenToKeyEvents(canvas);
  const view = { w: 1, h: 1, q: 1, tall: false }, budget = coarse ? 1.25e6 : 2.6e6;
  const home = () => { const a = view.w / view.h, k = clamp(1.62 / a, 1.0, 2.15); return { p: new V3(19.5, 20.5, 40).multiplyScalar(k > 1 ? lerp(1, k, 0.52) : k), t: new V3(-0.6, a < 0.8 ? 0.6 : 0.4, a < 0.8 ? 0.2 : 0.4) }; };
  function resize() {
    view.w = innerWidth; view.h = innerHeight; const a = view.w / view.h; camera.aspect = a; camera.fov = a < 0.8 ? 40 : a < 1.2 ? 35 : 31;
    // Centre the garden in the space above the handscroll
    const dock = document.body.classList.contains('rolled') ? 0 : 160; camera.setViewOffset(view.w, view.h, 0, Math.round(Math.min(view.h * 0.12, dock * (a < 0.9 ? 0.46 : 0.26))), view.w, view.h); camera.updateProjectionMatrix();
    const s = Math.min(devicePixelRatio || 1, 2, Math.sqrt(budget / (view.w * view.h))) * view.q; const w = Math.round(view.w * s), h = Math.round(view.h * s); renderer.setSize(w, h, false); lens.size(w, h); water.resize(w * 0.5, h * 0.5); weather.wu.uPx.value = h * 1.3;
  }
  resize(); addEventListener('resize', resize); canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ui.caption('The picture went dark', 'Your device paused the graphics. Reload the page to bring the garden back.'); });
  const start = home(); camera.position.copy(start.p); ctl.target.copy(start.t); ctl.update();

  // Gentle flights, following, and the guided stroll ----------------------------------
  let flight = null, follow = null, stroll = null, focus = start.p.distanceTo(start.t), flow = !still, held = 0, frame = 0, time = 0, fade = 1; const tmp = new V3(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new V3(0, 1, 0), -0.6), waterPlane = new THREE.Plane(new V3(0, 1, 0), 0);
  const fly = (p, t, dur = 2.4) => { flight = { p0: camera.position.clone(), t0: ctl.target.clone(), p, t, k: 0, dur }; };
  const shots = [
    { a: [[24, 13, 30], [0, 1, 1]], b: [[13, 10, 32], [-1, 1.2, 0]], n: 'The Miniature Chinese World', d: 'A tray garden on a scholar’s table, with two pavilions answering each other across the water.' },
    { a: [[9.5, 1.6, 1.8], [-1.4, 1.3, -0.2]], b: [[4.2, 1.1, 2.4], [-1.6, 1.5, 0.0]], n: 'Moon Bridge', d: 'The arch and its reflection close into a full moon.' },
    { a: [[5.6, 3.0, 1.2], [4.8, 4.2, -9.8]], b: [[9.6, 4.6, 0.4], [4.8, 4.6, -9.8]], n: 'North Pavilion', d: 'North belongs to water, so its roofs are glazed blue-black.' },
    { a: [[-12.6, 2.6, -2.2], [-7.6, 2.7, 8]], b: [[-5.6, 3.3, -2.6], [-7.2, 2.7, 8]], n: 'South Pavilion', d: 'South belongs to fire, so its roofs are glazed amber.' },
    { a: [[1.2, 2.9, 13.6], [1.9, 0.0, 10.4]], b: [[2.2, 1.9, 12.9], [1.7, 0.0, 10.3]], n: 'The koi pond', d: 'Tap the water and the koi will come to see what you dropped.' },
    { a: [[7.4, 2.2, 12.6], [12.6, 1.4, 6.4]], b: [[7.9, 1.7, 10.4], [13, 1.5, 6.3]], n: 'Tea isle', d: 'A zigzag bridge keeps bad spirits out, and slows down everyone’s tea.' },
    { a: [[-1.5, 2.8, -2.2], [-7.4, 2.6, -10.6]], b: [[-3.0, 2.0, -3.6], [-6.8, 2.3, -10.4]], n: 'Blue-green mountains', d: 'Painted in malachite and azurite, the way court artists did a thousand years ago.' },
    { a: [[-4.8, 1.5, 21.4], [-2, 1.6, 13]], b: [[-0.6, 1.3, 20.6], [-2, 1.9, 12]], n: 'The landing', d: 'Every visitor arrives by boat and walks in under the gate.' },
  ];
  const setStroll = (on) => { stroll = on ? { i: -1, t: 99 } : null; ui.stroll(on); if (on) { follow = null; flight = null; } else { ui.caption(null); fade = 1; } };
  const stopAll = () => { if (stroll) setStroll(false); flight = null; };
  ctl.addEventListener('start', () => { stopAll(); held = 6; });

  // Tapping things ----------------------------------------------------------------
  const world = { north: ['North Pavilion', 'North belongs to water in the five elements, so its roofs are glazed blue-black.'], south: ['South Pavilion', 'South belongs to fire, so its roofs are glazed amber. It has faced the tower since the tray was made.'], tea: ['Tea isle', 'Three friends, one pot, no hurry.'] };
  const balls = [['north', new V3(NORTH.x, 4.6, NORTH.z), 3.2], ['north', new V3(NORTH.x, 8.2, NORTH.z), 2.2], ['south', new V3(SOUTH.x - 1.4, 2.9, SOUTH.z), 2.7], ['south', new V3(SOUTH.x + 1.4, 2.9, SOUTH.z), 2.7], ['tea', new V3(TEA.x, 2.6, TEA.z), 1.9]];
  const secrets = [['panda', 'A panda, well hidden', 'It believes that nobody can see it. Please do not say anything.', 0.6], ['cat', 'The garden cat', 'Owns the wall, the garden and the table.', 0.35], ['turtle', 'An old turtle', 'Was here before the pavilions.', 0.35], ['wheel', 'Bamboo waterwheel', 'Lifts the stream a cupful at a time.', 0.8]];
  const wakeDragon = () => { if (dragon.wake()) { sound.bell(73, 0.45); ui.caption('The dragon of the pool', 'You touched its pearl. It will fly once around the garden to fetch it back.', 9); if (!still) fly(home().p.clone().multiplyScalar(0.92), new V3(-0.5, 3.2, -1), 3.4); } };
  const festival = () => { if (sky.hour < 19.6 && sky.hour > 4.2) { shift = { from: sky.hour, to: 20.7, k: 0 }; } setTimeout(() => { weather.festival(); sound.bell(98); }, 1400); ui.caption('Lantern festival', 'Sky lanterns carry wishes up. Fireworks answer.', 8); if (!still) { const h = home(); fly(h.p.clone().setY(h.p.y * 0.5).multiplyScalar(0.94), new V3(-0.5, view.w < view.h ? 6.5 : 4.6, -2), 4); } };
  let shift = null, down = null;
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now(), many: down && performance.now() - down.t < 200 }; });
  canvas.addEventListener('pointerup', (e) => { if (!down || down.many || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 9 || performance.now() - down.t > 420) return; tap(e.clientX, e.clientY); });
  const screen = (p) => { tmp.copy(p).project(camera); return tmp.z > 1 ? null : [(tmp.x * 0.5 + 0.5) * view.w, (0.5 - tmp.y * 0.5) * view.h]; };
  const size = (p, s) => (s / (camera.position.distanceTo(p) * Math.tan((camera.fov * Math.PI) / 360) * 2)) * view.h;
  function tap(x, y) {
    let best = null, bd = 1e9; for (const p of town.list) { const s = screen(p.pos); if (!s) continue; const d = Math.hypot(s[0] - x, s[1] - y), tol = clamp(size(p.pos, 0.55), 9, 60); if (d < tol && d < bd) { bd = d; best = p; } }
    const pearl = screen(dragon.pearl.position); if (!dragon.on && pearl && Math.hypot(pearl[0] - x, pearl[1] - y) < Math.max(20, size(dragon.pearl.position, 0.4))) { wakeDragon(); return; }
    for (const [k, n, d, r] of secrets) { const s = screen(ctx.marks[k]); if (s && Math.hypot(s[0] - x, s[1] - y) < clamp(size(ctx.marks[k], r), 10, 90) && camera.position.distanceTo(ctx.marks[k]) < 34) { ui.caption(n, d, 7); return; } }
    if (best) { sound.on && sound.pluck(8 + ((Math.random() * 5) | 0), sound.a.currentTime, 0.3); if (sky.mood.night > 0.6) weather.release(1, [best.pos.x, best.pos.z, 0.15, best.pos.y - 0.2]); ui.caption(best.name, best.does, 0, () => { setStroll(false); follow = best; const d = camera.position.clone().sub(ctl.target).normalize(); d.y = clamp(d.y, 0.22, 0.6); fly(best.pos.clone().addScaledVector(d.normalize(), best.parent ? 8 : 6), best.pos.clone(), 2.2); ui.following(best.name, best.does, () => { follow = null; ui.caption(null); const h = home(); fly(h.p, h.t, 2.6); }); }); return; }
    ndc.set((x / view.w) * 2 - 1, 1 - (y / view.h) * 2); ray.setFromCamera(ndc, camera); let hit = null, hd = 1e9; for (const [k, c, r] of balls) { const p = ray.ray.intersectSphere(new THREE.Sphere(c, r), tmp); if (p) { const d = p.distanceTo(camera.position); if (d < hd) { hd = d; hit = k; } } }
    const w = ray.ray.intersectPlane(waterPlane, new V3()); if (w && Math.hypot(w.x, w.z) < R && w.distanceTo(camera.position) < hd && shore(w.x, w.z) > 0.02) { water.ring(w.x, w.z, 1.1); koi.feed(w.x, w.z); sound.drop(); return; } if (hit) { ui.caption(...world[hit], 7); return; } ui.caption(null);
  }

  // Controls ------------------------------------------------------------------------
  ui.bind({
    rolled: resize, season: (s) => { sky.set(s); sound.bell(147, 0.18); }, hour: (h) => { sky.hour = h; shift = null; }, flow: () => (flow = !flow), festival, stroll: () => setStroll(!stroll), sound: () => sound.toggle(), dragon: wakeDragon,
    home: () => { stopAll(); follow = null; ui.caption(null); const h = home(); fly(h.p, h.t, 2.2); },
  }); ui.season(sky.season); ui.flow(flow);

  // The clock -----------------------------------------------------------------------
  const boat = new THREE.Matrix4(), lift = new THREE.Matrix4(), ease = (k) => k * k * (3 - 2 * k), cam = { p: new V3(), t: new V3() };
  function tick(dt) {
    time += dt; frame++; U.uTime.value = time; U.uWind.value = 0.85 + 0.45 * Math.sin(time * 0.21) * Math.sin(time * 0.077);
    if (shift) { shift.k = Math.min(1, shift.k + dt / 3.2); sky.hour = lerp(shift.from, shift.to, ease(shift.k)); if (shift.k >= 1) shift = null; } else if (flow) sky.hour = (sky.hour + dt * (sky.hour > 17 && sky.hour < 20.6 ? 0.034 : 0.05)) % 24;
    sky.flash = weather.flash * 0.9; const m = sky.update(dt); ui.hour(sky.hour);
    const wu = water.uniforms; wu.uDeep.value.copy(m.deep); wu.uShallow.value.copy(m.shallow); wu.uSkyLow.value.copy(m.horizon); wu.uSkyHigh.value.copy(m.zenith); scene.environmentIntensity = m.env; tmp.set(0, 0, 0); light.copy(m.c3).multiplyScalar(0.62).add(sun.copy(sky.sun.color).multiplyScalar(sky.sun.intensity * 0.16)); fall.material.uniforms.uAmb.value.copy(light);
    boats.update(dt); town.update(time, dt, m.night); ctx.boatLamps.forEach((l, i) => { lift.makeScale(0.55, 0.55, 0.55).setPosition(l.x, l.y, l.z); bl.setMatrixAt(i, boat.multiplyMatrices(l.g.matrixWorld, lift)); }); bl.instanceMatrix.needsUpdate = true;
    koi.update(dt, time); wild.update(dt, time, m, sky.season); dragon.update(dt, time); weather.update(dt, time, m, sky.season, light); sound.update();
    // camera
    if (stroll) { stroll.t += dt / 8.5; if (stroll.t >= 1) { stroll.i = (stroll.i + 1) % shots.length; stroll.t = 0; const s = shots[stroll.i]; ui.caption(s.n, s.d); } const s = shots[stroll.i], k = stroll.t, tall = view.w < view.h ? 1.25 : 1; cam.p.fromArray(s.a[0]).lerp(tmp.fromArray(s.b[0]), k); cam.t.fromArray(s.a[1]).lerp(tmp.fromArray(s.b[1]), k); camera.position.copy(cam.t).add(tmp.copy(cam.p).sub(cam.t).multiplyScalar(tall)); ctl.target.copy(cam.t); fade = Math.min(smooth(0, 0.07, k), 1 - smooth(0.94, 1, k)); }
    else if (flight) { flight.k = Math.min(1, flight.k + dt / flight.dur); const k = ease(flight.k); if (follow) { flight.p.add(tmp.copy(follow.pos).sub(flight.t)); flight.t.copy(follow.pos); } camera.position.lerpVectors(flight.p0, flight.p, k); ctl.target.lerpVectors(flight.t0, flight.t, k); if (flight.k >= 1) flight = null; }
    else if (follow) { tmp.copy(follow.pos).sub(ctl.target).multiplyScalar(1 - Math.exp(-dt * 5)); ctl.target.add(tmp); camera.position.add(tmp); }
    if (!follow) { const t = ctl.target, d = Math.hypot(t.x, t.z), cl = stroll || flight ? 99 : 15; if (d > cl) { tmp.set((t.x * cl) / d - t.x, 0, (t.z * cl) / d - t.z); t.add(tmp); camera.position.add(tmp); } if (!stroll && !flight) { const y = clamp(t.y, 0.2, 6); camera.position.y += y - t.y; t.y = y; } }
    held -= dt; ctl.autoRotate = !still && !stroll && !flight && !follow && held < 0; ctl.autoRotateSpeed = 0.16; if (!stroll && !flight) ctl.update(dt); else camera.lookAt(ctl.target);
    // keep the lens out of hillsides and roofs
    const floor = Math.hypot(camera.position.x, camera.position.z) < R ? Math.max(0.35, height(camera.position.x, camera.position.z) + 0.35) : -2.5; if (camera.position.y < floor) camera.position.y = floor; camera.updateMatrixWorld();
    // focus where the eye rests: the garden under the centre of the frame
    ray.setFromCamera(ndc.set(0, -0.04 - camera.projectionMatrix.elements[9]), camera); const gp = ray.ray.intersectPlane(plane, tmp), td = camera.position.distanceTo(ctl.target); let f = gp ? gp.distanceTo(camera.position) : td; f = clamp(f, td * 0.8, td * 1.12); focus = damp(focus, f, 6, dt);
  }
  const light = new THREE.Color(), sun = new THREE.Color(); let mirrorEvery = coarse ? 2 : 1, shadowEvery = coarse ? 2 : 1;
  function draw() {
    const m = sky.mood, o = lens.mOut.uniforms; renderer.info.reset(); // On phones the shadow map and the mirror take turns, one per frame
    renderer.shadowMap.needsUpdate = frame < 3 || frame % shadowEvery === 0; if (frame < 3 || frame % mirrorEvery === mirrorEvery - 1) water.reflect(scene, camera);
    lens.u.uBlur.value = lerp(0.62, 0.36, smooth(8, 42, focus)); sky.dome.material.uniforms.uBase.value = -Math.sin(Math.atan2(Math.max(0.5, camera.position.y + 4.4), 88)); o.uExp.value = m.exposure; o.uNight.value = m.night; o.uBloom.value = 0.16 + 0.2 * m.lamp; o.uFade.value = fade; o.uTint.value.set({ spring: '#fff9f8', summer: '#fbfff8', autumn: '#fff8ee', winter: '#f4f8ff' }[sky.season]); lens.render(scene, camera, focus, time);
  }
  // Keep it smooth on modest hardware by trading resolution, then shadow detail
  const pace = { n: 0, sum: 0, level: 0 }; const adapt = (ms) => { if (ms > 250) return; pace.n++; pace.sum += ms; if (pace.n < 48) return; const avg = pace.sum / pace.n; pace.n = pace.sum = 0; if (avg > 27 && pace.level < 6) { pace.level++; const l = pace.level; if (l <= 3) view.q = [1, 0.84, 0.7, 0.58][l]; else if (l === 4) lens.o.ao = false; else if (l === 5) { mirrorEvery = 3; shadowEvery = 3; } else view.q = 0.48; resize(); } };
  const W = (window.__world = { tick, draw, resize, sky, camera, ctl, dragon, weather, festival, wakeDragon, setStroll, tap, renderer, lens, town, boats, water, koi, view, ctx, scene, home, stop: (f, u) => { flight = null; follow = null; ctl.target.set(...u); camera.position.set(...f); focus = camera.position.distanceTo(ctl.target); held = 999; }, get state() { return { follow, stroll, flight, flow, time, level: pace.level }; } });
  tick(0.016); draw(); tick(0.016); draw(); await step(1, 'Ready'); ui.ready();
  if (!still && !window.__hold) { const h = home(); camera.position.set(7.5, 2.4, 8.5); ctl.target.set(-1.2, 1.3, 0.2); fly(h.p, h.t, 6.5); }
  const feast = today(); if (feast) setTimeout(() => { if (stroll || follow) return; ui.caption(feast.name, feast.text, 0, () => { ui.caption(null); if (feast.festival) festival(); else { sky.set(feast.season); ui.season(feast.season); shift = { from: sky.hour, to: feast.hour, k: 0 }; sound.bell(147, 0.18); } }, feast.label); }, still ? 800 : 7200);
  let last = performance.now(); if (!window.__hold) renderer.setAnimationLoop((now) => { const ms = now - last; last = now; tick(Math.min(0.05, ms / 1000)); draw(); adapt(ms); });
}
begin().catch((e) => { console.error(e); ui.fail(); });
