import '@fontsource/big-shoulders-display/latin-800.css';
import '@fontsource/big-shoulders-display/latin-900.css';
import '@fontsource-variable/overpass';
import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mulberry, clamp, smooth, lerp } from './core/rng.js';
import { Geo } from './core/geo.js';
import { G, cityMaterial } from './core/materials.js';
import { Sky } from './core/sky.js';
import { Water } from './core/water.js';
import { Post } from './core/post.js';
import { bakeField } from './core/field.js';
import { H, HX, HZ, LAKE_X, inBoard } from './core/layout.js';
import { buildRoads, edges, nodes, HALF, LIFT } from './city/roads.js';
import { Signs, Lamps, lampPost } from './city/kit.js';
import { Bridge } from './city/bridge.js';
import { buildCanal } from './city/canal.js';
import { buildDowntown } from './city/downtown.js';
import { buildCanalPark } from './city/canalpark.js';
import { buildHarbor } from './city/harbor.js';
import { buildParkPoint, buildShore, buildHillside } from './city/parkpoint.js';
import { buildTerrain, buildCreek, buildTrees, buildTable, TABLE_Y } from './city/nature.js';
import { Fleet } from './life/ships.js';
import { Traffic, Rail } from './life/traffic.js';
import { People } from './life/people.js';
import { Birds, SmallCraft } from './life/wild.js';
import { Aurora, Clouds, Smoke, Flurry, Beacons, Fireworks, Bentleyville, OreDust, buildFlags } from './life/fx.js';
import { Harbor } from './ui/audio.js';
import { UI, title } from './ui/ui.js';
import { INFO, PLACES } from './ui/places.js';

const Q = new URLSearchParams(location.search), $ = (s) => document.querySelector(s), canvas = $('#stage');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const step = async (msg, k) => { $('#loadmsg').textContent = msg; $('#loadbar').style.width = `${k * 100}%`; await new Promise((r) => setTimeout(r, 16)); };

async function boot() {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); } catch (e) { $('#loadmsg').textContent = 'This needs WebGL 2, which this browser has turned off.'; return; }
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.info.autoReset = false;
  await Promise.all(['800 40px "Big Shoulders Display"', '900 40px "Big Shoulders Display"', '700 20px "Overpass Variable"'].map((f) => document.fonts.load(f, 'DULUTH'))).catch(() => {});

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 0.5, 900); camera.layers.enable(1);
  const sky = new Sky(scene, renderer);
  const ctx = { THREE, scene, sky, r: mulberry(1905), g: {}, signs: new Signs(), lamps: new Lamps(), spots: [], occupied: [], flags: [], lights: [], smoke: [], buoys: [], anim: [], movers: [], picks: [], mats: { city: cityMaterial({ key: 'city', masonry: true }) } };
  for (const k of ['roads', 'canal', 'downtown', 'canalpark', 'harbor', 'parkpoint', 'shore', 'hillside', 'furniture']) ctx.g[k] = new Geo(60000);
  ctx.pick = (id, x, y, z, a, b, c = a) => ctx.picks.push({ id, box: new THREE.Box3(new THREE.Vector3(x - a, y - b, z - c), new THREE.Vector3(x + a, y + b, z + c)) });
  ctx.signsLate = (s, m) => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 96; const x = cv.getContext('2d'); x.fillStyle = '#f6f1e4'; x.font = '900 88px "Big Shoulders Display"'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(s.o.name, 512, 54); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const mt = new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), g = new THREE.PlaneGeometry(4.6, 0.43); for (const k of [1, -1]) { const q = new THREE.Mesh(g, mt); q.position.set(s.o.L / 2 - s.o.B * 0.75 - 2.5, s.o.F * 0.62, k * (s.o.B / 2 + 0.012)); if (k < 0) q.rotation.y = Math.PI; q.receiveShadow = true; m.add(q); } };

  await step('Pouring the lake', 0.08);
  const water = new Water(scene, sky);
  await step('Laying out the streets', 0.18);
  buildRoads(ctx.g.roads); const bridge = new Bridge(ctx); buildCanal(ctx); ctx.pick('bridge', LAKE_X, 8, 19, 2.4, 8, 7);
  await step('Raising the bridge', 0.28);
  buildDowntown(ctx); buildCanalPark(ctx);
  await step('Stacking up downtown', 0.4);
  buildHarbor(ctx); buildParkPoint(ctx); buildShore(ctx); buildHillside(ctx);
  ctx.pick('depot', -33.5, 3.4, -18.2, 4.2, 3.6, 2); ctx.pick('library', -22.4, 3, -18.2, 4.4, 2.2, 1.6); for (const l of ctx.lights) ctx.pick(l.name, l.x, l.y - 1.6, l.z, 1.1, 2.6);
  // streetlights along the avenues and streets
  for (const e of edges) { if (!e.lamps) continue; const L = e.path.length, n = Math.max(1, Math.round((L - 4) / 3.4)); for (let i = 0; i < n; i++) { const p = e.path.at(2.4 + ((i + 0.5) / n) * (L - 4.8)), k = i % 2 ? 1 : -1, o = HALF + 0.2, rx = -p.dz * k, rz = p.dx * k; lampPost(ctx.g.furniture, ctx.lamps, p.x + rx * o, p.z + rz * o, { y: e.y(p.x, p.z) + LIFT + 0.07, h: 1.75, arm: [-rx * 0.5, -rz * 0.5], rad: 3.1, k: 0.66, s: undefined }); } }
  await step('Planting the hillside', 0.54);
  const terrain = buildTerrain(ctx); buildCreek(ctx); const traffic = new Traffic(ctx, bridge), rail = new Rail(ctx); buildTrees(ctx);
  await step('Setting the table', 0.68);
  buildTable(ctx);
  const chunks = Object.values(ctx.g).map((g) => { const m = new THREE.Mesh(g.build(), ctx.mats.city); m.castShadow = m.receiveShadow = true; scene.add(m); return m; }); ctx.g = null;
  scene.add(ctx.signs.build()); buildFlags(ctx); G.uLamps.value = ctx.lamps.texture();
  await step('Waking everyone up', 0.8);
  const people = new People(ctx), dust = new OreDust(ctx), smoke = new Smoke(ctx), fleet = new Fleet(ctx, bridge, water), birds = new Birds(ctx), craft = new SmallCraft(ctx, people, water), aurora = new Aurora(ctx), clouds = new Clouds(ctx), flurry = new Flurry(ctx), beacons = new Beacons(ctx), works = new Fireworks(ctx), bentley = new Bentleyville(ctx);
  const hands = ctx.clocks.map((c) => { const f = new THREE.Group(); f.position.set(c.x, c.y, c.z); f.rotation.y = c.ry; const face = new THREE.Mesh(new THREE.CircleGeometry(c.r, 28), new THREE.MeshStandardMaterial({ color: 0xf6ecd2, emissive: 0xffd58a, emissiveIntensity: 0, roughness: 0.7 })), rim = new THREE.Mesh(new THREE.RingGeometry(c.r * 0.9, c.r * 1.06, 28), new THREE.MeshStandardMaterial({ color: 0x4a2a20 })); rim.position.z = 0.006; const mk = (l, w) => { const g = new THREE.PlaneGeometry(w, l); g.translate(0, l * 0.42, 0); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x17110d })); m.position.z = 0.012; f.add(m); return m; }; f.add(face, rim); for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.035, 0.1), new THREE.MeshBasicMaterial({ color: 0x2a1c14 })), a = (i / 12) * Math.PI * 2; m.position.set(Math.sin(a) * c.r * 0.78, Math.cos(a) * c.r * 0.78, 0.008); m.rotation.z = -a; f.add(m); } scene.add(f); return { h: mk(c.r * 0.6, 0.075), m: mk(c.r * 0.88, 0.05), face }; });
  await step('Baking the shade', 0.9);
  const still = [terrain, ...chunks, bridge.tower]; scene.traverse((o) => { if (o.isInstancedMesh && o.geometry.attributes.aTint && o.castShadow && o.layers.mask === 1 && o.count > 60 && !o.geometry.attributes.aFl) still.push(o); });
  G.uField.value = bakeField(renderer, scene, still);

  const post = new Post(renderer, camera), controls = new OrbitControls(camera, canvas), audio = new Harbor();
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.07, minDistance: 5, maxDistance: 235, maxPolarAngle: 1.535, zoomSpeed: 0.9, panSpeed: 0.9, rotateSpeed: 0.62, zoomToCursor: true, screenSpacePanning: false });
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  const app = {
    scene, camera, renderer, controls, sky, water, bridge, fleet, traffic, people, craft, audio, post, works, aurora, beacons, birds, G, rail, picks: ctx.picks, keys: sky.keys, playing: true, fog: false, touring: false, winter: false, time: 0, speed: 0.04, found: 0, dpr: Math.min(devicePixelRatio || 1, 2), level: 0,
    setHour(h) { sky.hour = h; }, toggleSeason() { this.winter = !this.winter; traffic.setWinter(this.winter); if (this.winter) ui.toast('Winter: Bentleyville is lit, the plows are out, and the surfers have not noticed.', 5); return this.winter; },
    callShip() { const s = fleet.callNext(); if (s) ui.toast(`${title(s.o.name)} is weighing anchor.`); },
    fly(t, c, d = 2.6, done) { const from = { t: controls.target.clone(), c: camera.position.clone() }; this.flight = { from, t: new THREE.Vector3(...t), c: new THREE.Vector3(t[0] + c[0], t[1] + c[1], t[2] + c[2]), d: calm ? 0.01 : d, k: 0, done }; this.chase = null; },
    goto(p, card = true) { this.setTour(false); if (innerWidth <= 720) $('#placesToggle').setAttribute('aria-expanded', 'false'); this.fly(p.t, fit(p.c)); ui.markPlace(p); ui.card(card && p.id !== 'all' ? p.id : null); if (p.id === 'bear') craft.showBear(16); },
    follow(s) { this.setTour(false); ui.card(null); ui.markPlace(null); const a = s.heading + 2.35, d = s.o.L * 1.65; this.fly([s.x, 1.6, s.z], fit([Math.cos(a) * d, d * 0.46, Math.sin(a) * d]), 2.4, () => { this.chase = s; this.cx = s.x; this.cz = s.z; }); },
    setTour(v) { if (v && !this.touring) { this.ti = 0; this.tt = 0; ui.card(null); } this.touring = v; ui.setTour(v); return v; },
  };
  const fit = (c) => { const a = camera.aspect, k = a < 1.25 ? Math.min(2.1, 1.25 / a) : 1; return c.map((v) => v * k); };
  const ui = (app.ui = new UI(app)); fleet.events = (e, s) => { if (e === 'salute') { audio.salute(s.kind); setTimeout(() => audio.salute('bridge'), 6200); if (app.time > 6) ui.toast(`${title(s.o.name)} sounds one long, two short. The bridge answers.`); } }; bridge.onEvent = (e) => { if (e === 'bell') audio.bridgeBell(); };

  // ---- picking ----
  const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(), hit = new THREE.Vector3(), sph = new THREE.Sphere(); let hot = null, down = null;
  const at = (e) => { m2.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); ray.setFromCamera(m2, camera); let best = null, bd = 1e9; const test = (id, d, o) => { if (d < bd) { bd = d; best = { id, ...o }; } };
    for (const p of ctx.picks) if (ray.ray.intersectBox(p.box, hit)) test(p.id, hit.distanceTo(camera.position) + (p.id === 'bridge' ? 5 : 0));
    for (const s of fleet.ships) { const q = Math.min(...[-0.35, 0, 0.35].map((k) => { sph.center.set(s.x + Math.cos(s.heading) * s.o.L * k, 1.5, s.z + Math.sin(s.heading) * s.o.L * k); sph.radius = s.o.B * 1.05; return ray.ray.intersectSphere(sph, hit) ? hit.distanceTo(camera.position) : 1e9; })); if (q < 1e9) test('ship', q, { ship: s, text: title(s.o.name) }); }
    for (const v of ctx.movers) { sph.center.copy(v.o.position); sph.radius = v.r; if (ray.ray.intersectSphere(sph, hit)) test(v.id, hit.distanceTo(camera.position) - 5); }
    for (const g of craft.gems) { if (g.got) continue; sph.center.set(g.x, g.y, g.z); const d = camera.position.distanceTo(sph.center); if (d > 75) continue; sph.radius = Math.max(0.3, d * 0.012); if (ray.ray.intersectSphere(sph, hit)) test('agate', hit.distanceTo(camera.position) - 8, { gem: g, text: 'Something is glinting' }); }
    return best; };
  canvas.addEventListener('pointermove', (e) => { if (down) { canvas.classList.toggle('drag', Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4); return; } if (e.pointerType === 'touch') return; hot = at(e); ui.tip(hot && hot.id, e.clientX, e.clientY, hot && hot.text); canvas.classList.toggle('hot', !!hot); });
  canvas.addEventListener('pointerleave', () => ui.tip(null)); canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; app.flight = null; if (app.touring) app.setTour(false); ui.tip(null); }); canvas.addEventListener('wheel', () => { app.flight = null; if (app.touring) app.setTour(false); }, { passive: true }); addEventListener('pointercancel', () => { down = null; });
  addEventListener('pointerup', (e) => { const d = down; down = null; canvas.classList.remove('drag'); if (!d || e.target !== canvas || Math.hypot(e.clientX - d[0], e.clientY - d[1]) > 6) return; const h = at(e); if (h) act(h); else { ui.card(null); ui.markPlace(null); } });
  const act = (h) => {
    if (h.gem) { h.gem.got = true; h.gem.h.visible = false; app.found++; ui.gems(app.found); audio.chime(); if (app.found === 7) { ui.toast('All seven agates. The city owes you a show.', 6); aurora.boost = 90; if (sky.night < 0.9) app.dusk = true; works.show(46); } else ui.toast(`A Lake Superior agate. ${7 - app.found} still out there.`); return; }
    if (h.ship) { audio.salute(h.ship.kind); app.follow(h.ship); return; }
    ui.card(h.id); if (h.id === 'bridge' && bridge.state === 'down') bridge.request(16); if (h.id === 'south') { app.fog = true; ui.fog.setAttribute('aria-pressed', true); if (audio.live) { audio.blast(audio.ac.currentTime, 2.6, 98, 0.2); } } if (h.id === 'enger') { audio.peaceBell(); beacons.engerBoost = 5; } if (h.id === 'bear') { craft.showBear(9); audio.growl(); } if (h.id === 'cirrus') craft.popChute(); if (h.id === 'loon') audio.loon(); if (h.id === 'arena') works.show(8);
  };

  // ---- sizing and self-tuning quality ----
  const size = () => { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(1); renderer.setSize(Math.round(w * app.dpr), Math.round(h * app.dpr), false); camera.aspect = w / h; camera.fov = w / h < 0.8 ? 44 : 32; camera.updateProjectionMatrix(); post.resize(Math.round(w * app.dpr), Math.round(h * app.dpr)); water.resize(w * app.dpr, h * app.dpr, app.level > 1 ? 0.35 : 0.5); works.u.uPx.value = h * app.dpr / 900; };
  addEventListener('resize', size); size();
  // se / re: redraw shadows / reflections only every nth frame. Both are reprojected, so the lag hides well.
  const LEVELS = [{}, { dpr: 1.5, se: 2 }, { dpr: 1.15, se: 2, re: 2 }, { dpr: 1, shadow: 2048, se: 3, re: 2 }, { dpr: 0.85, shadow: 2048, dof: false, se: 4, re: 3 }, { dpr: 0.7, shadow: 1536, dof: false, samples: 0, se: 6, re: 4 }];
  app.setLevel = (l) => { app.level = l; const L = LEVELS[l]; app.se = L.se || 1; app.re = L.re || 1; app.dpr = Math.min(devicePixelRatio || 1, L.dpr ?? 2); if (L.shadow) sky.setShadowSize(L.shadow); if (L.dof === false) post.dof = false; if (L.samples !== undefined) post.samples = L.samples; size(); };
  if (Q.has('q')) app.setLevel(clamp(+Q.get('q'), 0, 5));

  // ---- camera ----
  const HOME = PLACES[0], start = fit(HOME.c); controls.target.set(...HOME.t); if (calm || Q.has('still')) camera.position.set(HOME.t[0] + start[0], HOME.t[1] + start[1], HOME.t[2] + start[2]); else { camera.position.set(96, 150, 190); app.fly(HOME.t, start, 6.5); app.flight.first = true; }
  const TOUR = [['bridge', [26, 7, 22], [17, 12, 29]], ['canalpark', [25, 9, 20], [16, 15, 25]], ['bear', [-8.2, 3.8, 4.6], [-5.4, 2.6, 3.5]], ['central', [21, 9, 24], [9, 14, 29]], ['leif', [12, 7, 14], [-2, 9, 16]], ['glensheen', [-13, 7, 15], [5, 8, 17]], ['hawk', [-14, 8, 18], [2, 9, 21]], ['enger', [16, 6, 14], [6, 10, 20]], ['oredock', [23, 9, 13], [19, 14, 23]], ['south', [22, 5, 9], [16, 9, 19]], ['beach', [17, 6, 13], [18, 10, 4]], ['all', [40, 46, 108], [-46, 60, 104]]];
  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2), va = new THREE.Vector3();
  function cameraStep(dt) {
    if (app.touring) { const n = TOUR[app.ti % TOUR.length], p = PLACES.find((q) => q.id === n[0]), D = 13; if (app.tt === 0) app.tf = { t: controls.target.clone(), c: camera.position.clone() }; app.tt += dt; const u = app.tt / D, a = fit(n[1]), b = fit(n[2]), w = ease(clamp(app.tt / 4.5)); va.set(p.t[0] + lerp(a[0], b[0], u), p.t[1] + lerp(a[1], b[1], u), p.t[2] + lerp(a[2], b[2], u)); camera.position.lerpVectors(app.tf.c, va, w); camera.position.y += Math.sin(w * Math.PI) * 5; controls.target.lerpVectors(app.tf.t, va.set(...p.t), w); if (n[0] === 'bear' && app.tt > 4 && app.tt - dt <= 4) craft.showBear(8); if (app.tt > D) { app.tt = 0; app.ti++; } } else if (app.flight) { const f = app.flight; f.k = Math.min(1, f.k + dt / f.d); const w = ease(f.k), L = f.from.c.distanceTo(f.c); controls.target.lerpVectors(f.from.t, f.t, w); camera.position.lerpVectors(f.from.c, f.c, w); if (!f.first) camera.position.y += Math.sin(w * Math.PI) * Math.min(16, L * 0.16); if (f.k >= 1) { app.flight = null; if (f.done) f.done(); } } else if (app.chase) { const s = app.chase, dx = s.x - app.cx, dz = s.z - app.cz; controls.target.x += dx; controls.target.z += dz; camera.position.x += dx; camera.position.z += dz; app.cx = s.x; app.cz = s.z; }
    const t = controls.target, lim = (v, a) => clamp(v, -a, a); const ox = lim(t.x, HX + 14) - t.x, oz = lim(t.z, HZ + 14) - t.z, oy = clamp(t.y, -6, 26) - t.y; if (ox || oz || oy) { t.x += ox; t.z += oz; t.y += oy; camera.position.x += ox; camera.position.y += oy; camera.position.z += oz; }
    controls.update(dt); const c = camera.position, floor = inBoard(c.x, c.z, -1) ? Math.max(H(clamp(c.x, -74, 74), clamp(c.z, -54, 54)), 0) + 1.1 : TABLE_Y + 2; if (c.y < floor) { c.y = floor; camera.lookAt(t); }
    app.fz = app.fz ?? 100; app.fz += (c.distanceTo(t) - app.fz) * Math.min(1, dt * 8 + (Q.has('still') ? 1 : 0)); post.focus = app.fz; post.lens = lerp(0.50, 0.34, smooth(14, 130, app.fz)); camera.near = clamp(app.fz * 0.02, 0.15, 2); camera.updateProjectionMatrix();
  }

  // ---- heartbeat ----
  const mist = new THREE.Color(); let slow = 0, frames = 0, warm = 0;
  app.tick = (dt) => {
    const t = (app.time += dt); G.uTime.value = t;
    if (app.playing) sky.hour = (sky.hour + dt * app.speed) % 24; if (app.dusk) { sky.hour = (sky.hour + dt * 2.2) % 24; if (sky.night > 0.95) app.dusk = false; }
    const tw = app.winter ? 1 : 0; G.uSnow.value += clamp(tw - G.uSnow.value, -dt * 0.22, dt * 0.16); G.uLeaf.value += clamp(1 - tw - G.uLeaf.value, -dt * 0.4, dt * 0.25); G.uWind.value = 1 + 0.4 * Math.sin(t * 0.21) + 0.3 * Math.sin(t * 0.53);
    sky.apply(); const night = sky.night, h = sky.hour, dawn = smooth(4.6, 6, h) * smooth(9.2, 7.2, h), want = app.fog ? 1 : dawn * (app.winter ? 0.55 : 0.4); G.uMist.value += (want - G.uMist.value) * Math.min(1, dt * 0.5);
    mist.copy(sky.u.uHor.value).lerp(sky.hemi.color, 0.45); const lum = Math.max(mist.r, mist.g, mist.b); G.uMistColor.value.copy(mist).multiplyScalar(lerp(0.95, 1.6, night) * (lum < 0.05 ? 1.4 : 1)); G.uBridge.value.setHSL(0.58 + 0.03 * Math.sin(t * 0.2), 0.72, 0.6).lerp(new THREE.Color(1, 0.34, 0.12), bridge.closed ? 0.22 : 0);
    bridge.update(dt, t); fleet.update(dt, t); traffic.update(dt, t); rail.update(dt, t, () => audio.whistle()); craft.update(dt, t, fleet, app.winter, night); people.update(dt, t, fleet); birds.update(dt, t, fleet, app.winter, night); if (birds.wait <= 0 && !birds.honked && birds.gx > -50 && !app.winter) { birds.honked = true; audio.geese(); }
    aurora.update(dt, night); clouds.update(dt, t, sky); flurry.update(sky); beacons.update(dt, t, night); works.update(dt, t, (v) => audio.boom(v)); bentley.update(G.uSnow.value); dust.update(rail.dumping, smoke); audio.update(dt, night); for (const f of ctx.anim) f(t);
    for (const c of hands) { c.m.rotation.z = -((h % 1) * Math.PI * 2); c.h.rotation.z = -(((h % 12) / 12) * Math.PI * 2); c.face.material.emissiveIntensity = night * 1.1; }
    if (aurora.power > 0.05) sky.hemi.color.lerp(new THREE.Color(0.16, 0.75, 0.42), aurora.power * 0.16);
  };
  app.draw = () => { camera.updateMatrixWorld(); G.uCam.value.copy(camera.position); sky.dome.position.copy(camera.position); renderer.info.reset(); const fr = (app.frame = (app.frame || 0) + 1), all = app.manual || Q.has('still') || fr < 4; if (all || fr % (app.re || 1) === 0) water.reflect(renderer, scene, camera); G.uCam.value.copy(camera.position); renderer.shadowMap.needsUpdate = all || fr % (app.se || 1) === (app.se > 1 ? 1 : 0); post.render(scene, sky.exposure, sky.night, app.time); };
  let last = performance.now();
  const loop = (now) => { requestAnimationFrame(loop); const raw = (now - last) / 1000; last = now; if (document.hidden || app.manual) return; const dt = clamp(raw, 0, 0.05); /* the first timestamp can predate a slow first draw */ app.tick(dt); cameraStep(dt); ui.update(app.time); app.draw(); app.ms = lerp(app.ms || 16, raw * 1000, 0.05); 
    // Step the quality down when frames run long. One hitch is forgiven; a run of very slow ones is not.
    warm += Math.max(0, raw); if ((++frames > 90 || warm > 6) && !Q.has('q')) { slow = raw > 0.4 ? slow + 14 : raw > 0.026 ? slow + 1 + raw * 10 : Math.max(0, slow - 1.5); if (slow > 55 && app.level < 5) { slow = 0; frames = 20; warm = 3; app.setLevel(Math.min(5, app.level + (raw > 0.09 ? 2 : 1))); } }
  };
  app.cameraStep = cameraStep; app.look = (t, c) => { app.flight = null; app.chase = null; controls.target.set(...t); camera.position.set(t[0] + c[0], t[1] + c[1], t[2] + c[2]); controls.update(); app.fz = undefined; };
  if (Q.has('hour')) sky.hour = +Q.get('hour'); if (Q.has('winter')) { app.toggleSeason(); G.uSnow.value = 1; G.uLeaf.value = 0; $('#season').textContent = 'Autumn'; }
  window.duluth = app;
  await step('Opening the lid', 1); app.tick(0.016); cameraStep(0.016); app.draw(); last = performance.now(); requestAnimationFrame(loop); requestAnimationFrame(() => { $('#lid').classList.add('gone'); setTimeout(() => $('#lid')?.remove(), 1700); });
}
boot().catch((e) => { console.error(e); $('#loadmsg').textContent = 'Something broke while building the city: ' + e.message; });
