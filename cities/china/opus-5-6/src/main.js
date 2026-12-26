import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import '@fontsource/yuji-boku/400.css';
import '@fontsource/lxgw-wenkai-tc/400.css';
import '@fontsource/alegreya/400.css';
import '@fontsource/alegreya/500.css';
import '@fontsource/alegreya/400-italic.css';
import '@fontsource/alegreya-sans/400.css';
import '@fontsource/alegreya-sans/500.css';
import './style.css';
import { Post } from './core/post.js';
import { U, LampMap } from './core/materials.js';
import { Signs, loadFonts } from './core/signs.js';
import { Skyline } from './core/skyline.js';
import { mulberry, clamp, lerp, smooth, ease, TAU } from './core/util.js';
import { height, A as TA, B as TB } from './world/layout.js';
import { buildTerrain } from './world/terrain.js';
import { River } from './world/water.js';
import { buildTable, TABLE_Y } from './world/table.js';
import { buildBridge, FLOAT0, FLOAT1 } from './world/bridge.js';
import { buildWest } from './world/west.js';
import { buildStreet } from './world/street.js';
import { buildTemples } from './world/temples.js';
import { buildRoads, eastX } from './world/roads.js';
import { buildFlora } from './world/flora.js';
import { Sky, arcPoint, sunK, moonK, DAWN, DUSK } from './world/sky.js';
import { buildTown } from './life/town.js';
import { buildVehicles } from './life/vehicles.js';
import { buildBoats } from './life/boats.js';
import { buildFauna } from './life/fauna.js';
import { buildFx } from './fx/particles.js';
import { TeaPour } from './fx/pour.js';
import { Sound } from './audio.js';
import { buildUI } from './ui/ui.js';
import { PLACES, LINES, ANY } from './ui/content.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test');
const canvas = document.getElementById('view');
const veil = document.createElement('div');
veil.id = 'veil'; veil.innerHTML = '<div><div class="cup"></div><p>Warming the cups</p></div>'; document.body.append(veil);
const progress = (k) => { veil.querySelector('.cup').style.setProperty('--k', k); return new Promise((r) => (TEST ? r() : requestAnimationFrame(() => setTimeout(r, 0)))); };

function fail(msg) { veil.classList.remove('off'); veil.innerHTML = `<p style="max-width:26em">${msg}</p>`; }

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); } catch { fail('This miniature needs WebGL 2. Please turn on hardware acceleration in your browser settings, or try another browser.'); }

async function boot() {
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 1.5, 1300), post = new Post(renderer);
  const t0 = performance.now();
  await progress(0.08); await loadFonts();
  const W = { scene, r: mulberry(7), signs: new Signs(), smoke: [], banyans: [], stats: {}, picks: [], eastX, pick(m, id) { this.picks.push(m); m.userData.pick = id; } };
  const lampMap = new LampMap((x, z) => Math.max(0, height(x, z)));
  W.lamp = (x, z, r, c, p) => lampMap.add(x, z, r, c, p);
  W.river = new River(renderer, scene); buildTerrain(scene); await progress(0.25);
  W.table = buildTable(scene); W.bridge = buildBridge(W); buildWest(W); await progress(0.42);
  buildStreet(W); await progress(0.56);
  buildTemples(W); buildRoads(W); await progress(0.68);
  buildFlora(W); await progress(0.8);
  const town = buildTown(W), cars = buildVehicles(W, town); cars.seat();
  const boats = buildBoats(W, town), fauna = buildFauna(W, town); town.P.build();
  const skyline = new Skyline(scene, W.trees);
  scene.add(W.signs.mesh()); lampMap.build();
  const fx = buildFx(W), sky = new Sky(renderer, scene); W.sky = sky; sky.back = W.table.back; W.pick(W.table.pot.children[0], 'pot');
  const snd = new Sound(), pour = new TeaPour(W, snd);
  await progress(0.92);

  // --- state ------------------------------------------------------------------------------
  const S = { hour: +(Q.get('h') ?? 16.35), playing: !Q.has('hold'), rain: 0, rainT: 0, night: 0, lit: fx.lit.value, show: 0, showOn: null, glide: null };
  W.bridge.want = S.hour >= 17.5 || S.hour < 9.8; if (W.bridge.want) W.bridge.open = W.bridge.target = 1;
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.065, minDistance: 7, maxDistance: 330, minPolarAngle: 0.12, maxPolarAngle: 1.5, rotateSpeed: 0.55, zoomSpeed: 0.8, panSpeed: 0.9, zoomToCursor: true, screenSpacePanning: false });
  const HOME = { p: [70, 62, 136], t: [-3, 1, 1] };
  let aspectK = 1; const homeP = () => { const v = new THREE.Vector3(...HOME.p), t = new THREE.Vector3(...HOME.t); return v.sub(t).multiplyScalar(aspectK).add(t); };

  // --- camera flights -----------------------------------------------------------------------
  let flight = null, follow = null, idle = 0;
  const fly = (p, t, dur = 2.6) => { follow = null; flight = { p0: camera.position.clone(), t0: controls.target.clone(), p1: new THREE.Vector3(...p), t1: new THREE.Vector3(...t), k: 0, dur }; };
  const api = {
    go(id) { const p = PLACES.find((q) => q.id === id); if (!p) return; const n = id === 'table' ? 1 : Math.max(1, Math.min(1.5, aspectK)); const t = new THREE.Vector3(...p.tgt), c = new THREE.Vector3(...p.cam).sub(t).multiplyScalar(n).add(t); fly(c.toArray(), p.tgt); info(p); },
    home() { fly(homeP().toArray(), HOME.t, 3); ui.card(null); ui.active('home'); },
    release() { follow = null; ui.active(null); },
    setHour(h) { S.hour = h; S.glide = null; auto(h); }, togglePlay() { S.playing = !S.playing; }, glideHour(h) { S.glide = h; },
    oxHint() { if (fauna.oxState === 'home') { api.go('bridge'); return; } ui.card({ zh: '鉎牛', en: 'The ox that ran off', text: 'Two iron oxen were cast to calm the river. In 1842 a flood took one from the east pier and nobody saw it again. A flood carries things downstream. Look where the river slows, at the far end of a quiet island.' }, 0); },
    act(id) {
      if (id === 'bridge') toggleBridge(); else if (id === 'tea') { if (pour.start()) { const far = controls.target.distanceTo(new THREE.Vector3(...HOME.t)) < 60; ui.card({ zh: '功夫茶', en: 'Guan Gong patrols the city', text: 'The pot circles so that every cup is equally strong. The final drops are shared one by one: “Han Xin musters the troops”.' }, 14); if (far || true) fly([205, 88, 222], [46, 4, 26], 3); } }
      else if (id === 'rain') { S.rainT = S.rainT ? 0 : 1; ui.on('rain', S.rainT); } else if (id === 'lamps') { boats.release(); snd.gong(523, 0.07, 2.5); if (S.night < 0.5 && S.glide == null) S.glide = 19.6; ui.card({ zh: '放河燈', en: 'River lanterns', text: 'Each lantern carries one wish down the Han River. They look best after dark, so the evening has been hurried along.' }, 9); }
      else if (id === 'show') { S.showOn = !(S.showOn ?? S.show > 0.5); if (S.showOn && S.night < 0.6) S.glide = 20.2; } else if (id === 'sound') { ui.on('sound', snd.toggle()); } else if (id === 'photo') postcard();
    },
  };
  const ui = buildUI(api);
  const info = (p) => { ui.active(p.id); ui.card({ zh: p.zh, en: p.en, text: p.text, ...(p.id === 'bridge' ? { action: W.bridge.want ? 'Close the bridge' : 'Open the bridge', onAction: () => { toggleBridge(); info(p); } } : p.id === 'table' ? { action: 'Pour a round', onAction: () => api.act('tea') } : {}) }); };
  function setBridge(v) { if (W.bridge.want === v) return; W.bridge.want = v; snd.gong(v ? 262 : 196, 0.14, 4); ui.label('bridge', v ? 'Close bridge' : 'Open bridge'); ui.on('bridge', v); if (!v && boats.inGap) ui.card({ zh: '稍候', en: 'One moment', text: 'Somebody is still sailing through. The boats will tie up again as soon as the gap is clear.' }, 7); }
  function toggleBridge() { setBridge(!W.bridge.want); }
  let lastH = S.hour; function auto(h) { if (lastH < 17.5 && h >= 17.5 && h < 18.5) setBridge(true); else if (lastH < 9.8 && h >= 9.8 && h < 11) setBridge(false); lastH = h; }
  ui.label('bridge', W.bridge.want ? 'Close bridge' : 'Open bridge'); ui.on('bridge', W.bridge.want);

  // --- picking ---------------------------------------------------------------------------------
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), v3 = new THREE.Vector3(); ray.layers.enableAll();
  const aim = (e) => { mouse.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); ray.setFromCamera(mouse, camera); };
  // Nearest small moving thing to the ray, measured in screen terms so that tiny people stay clickable
  function nearLife() {
    let best = null, bd = 1; const o = ray.ray.origin, d = ray.ray.direction, tryIt = (x, y, z, rad, obj) => { v3.set(x - o.x, y - o.y, z - o.z); const along = v3.dot(d); if (along < 1) return; const dist = Math.sqrt(Math.max(0, v3.lengthSq() - along * along)), R = Math.max(rad, along * 0.0052), k = dist / R; if (k < 1 && k + along * 0.002 < bd) { bd = k + along * 0.002; best = { ...obj, along }; } };
    for (const v of cars.list) tryIt(v.x, v.y + 0.5, v.z, v.len * 0.45, { v, name: v.name });
    for (const h of town.P.all) { if (!h.name) continue; town.P.worldPos(h, v3); const { x, y, z } = v3; tryIt(x, y + 0.6, z, 0.55, { h, name: h.name }); }
    for (const b of boats.list) tryIt(b.x, 0.6, b.z, b.L * 0.4, { b, name: b.name });
    const c = fauna.croc.position; if (fauna.crocState === 'lurk') tryIt(c.x, 0.2, c.z, 1.6, { croc: true, name: '…is that a log?' });
    if (fauna.oxState === 'lost') { const q = fauna.ox.position; tryIt(q.x, q.y + 0.4, q.z, 1.1, { ox: true, name: 'Something iron, something with horns' }); }
    return best;
  }
  const orbHit = () => { for (const [o, r, id] of [[sky.sunOrb, 9, 'sun'], [sky.moonOrb, 8, 'moon']]) if (o.visible && ray.ray.distanceToPoint(o.position) < r) return id; return null; };
  function clickAt(e) {
    aim(e); const life = nearLife(), hit = ray.intersectObjects(W.picks, false)[0];
    if (life && (!hit || hit.distance > life.along - 2.5)) return meet(life);
    if (!hit) return; const id = hit.object.userData.pick;
    if (id === 'pot') return api.act('tea'); if (id === 'ox') return fauna.oxState === 'lost' ? meet({ ox: true }) : api.oxHint(); if (id === 'croc') return meet({ croc: true });
    if (id === 'pontoon') return info(PLACES[0]); let best = null, bd = 1e9; for (const p of PLACES) { const d = Math.hypot(hit.point.x - p.at[0], hit.point.z - p.at[2]) / p.r; if (p.id === 'bridge' ? Math.abs(hit.point.z) < 5 && hit.point.x > -30 && hit.point.x < 72 : d < 1) { const q = p.id === 'bridge' ? 0.5 : d; if (q < bd) { bd = q; best = p; } } } if (best) info(best); else ui.card(null);
  }
  function meet(o) {
    if (o.ox) { fauna.oxState = 'fly'; fauna.oxT = 0; snd.splash(0.8); snd.gong(147, 0.2, 5); ui.card({ zh: '鉎牛', en: 'You found the iron ox', text: 'Since 1842 it has lain on the islet, up to its ears in sand. Mind your head, it is going home.' }, 12); fly([52, 24, 62], [27, 5, 16], 2.4); return; }
    if (o.croc) { if (fauna.crocState !== 'lurk') return; fauna.crocState = 'read'; fauna.crocT = 0; { const c = fauna.crocP, s = Math.sin(c.ry), k = Math.cos(c.ry); fly([c.x + s * 9.6 - k * 6.4, 5.2, c.z + k * 9.6 + s * 6.4], [c.x + s * 1.7, 0.5, c.z + k * 1.7], 1.8); } snd.gong(180, 0.16, 4); ui.card({ zh: '祭鱷魚文', en: 'Han Yu’s letter to the crocodiles', text: '“You have three days to take your ugly kind to the sea. If three days are not enough, five. If five are not enough, seven.” It seems this one never got the letter. He is reading it now.' }, 14); return; }
    const pick = (n) => { const l = LINES[n] || ANY; return l[Math.floor(Math.random() * l.length)]; };
    follow = { o, off: null, name: o.name }; const pos = followPos(follow), dist = o.b ? 24 : o.v ? 15 : 10.5, dir = new THREE.Vector3().copy(skyline.view(pos, camera.position.clone().sub(controls.target), dist)); flight = { p0: camera.position.clone(), t0: controls.target.clone(), p1: null, t1: null, k: 0, dur: 1.9, dir, dist, follow };
    ui.active(null); ui.card({ kind: 'speech', en: o.name, text: pick(o.name) }); snd.gong(660, 0.04, 1);
  }
  const fp = new THREE.Vector3(); function followPos(f) { const { h, v, b } = f.o; if (h) { town.P.worldPos(h, fp); fp.y += 0.8; } else if (v) fp.set(v.x, v.y + 0.7, v.z); else fp.set(b.x, 1, b.z); return fp; }

  // --- pointer ------------------------------------------------------------------------------------
  let down = null, orb = null, hoverT = 0, lastMove = null;
  canvas.addEventListener('pointerdown', (e) => { idle = 0; down = { x: e.clientX, y: e.clientY, t: performance.now() }; aim(e); orb = e.button === 0 ? orbHit() : null; if (orb) { controls.enabled = false; S.glide = null; canvas.setPointerCapture(e.pointerId); } else if (flight && !flight.follow) flight = null; canvas.classList.add('grab'); ui.hideHint(); }, true);
  canvas.addEventListener('pointermove', (e) => {
    lastMove = e; if (!orb) return; aim(e); let bk = 0, bd = 1e9; const p = new THREE.Vector3(); for (let i = 0; i <= 120; i++) { const k = i / 120; arcPoint(k, p); const d = ray.ray.distanceToPoint(p); if (d < bd) { bd = d; bk = k; } }
    const day = DUSK - DAWN; let h = orb === 'sun' ? DAWN + bk * day : (DUSK + bk * (24 - day)) % 24; if (orb === 'sun' && bk > 0.995) orb = 'moon'; else if (orb === 'moon' && bk > 0.995) orb = 'sun'; S.hour = clamp(h, 0, 23.99); auto(S.hour);
  });
  addEventListener('pointerup', (e) => { canvas.classList.remove('grab'); if (orb) { orb = null; controls.enabled = true; down = null; return; } if (down && e.target === canvas && e.button === 0 && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 5 && performance.now() - down.t < 450) clickAt(e); down = null; });
  controls.addEventListener('start', () => { idle = 0; }); canvas.addEventListener('wheel', () => { idle = 0; ui.hideHint(); if (flight && !flight.follow) flight = null; controls.zoomToCursor = !follow; }, { passive: true });
  canvas.addEventListener('pointerleave', () => { lastMove = null; ui.tip(null); });
  addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'INPUT') return; const k = e.key.toLowerCase(), m = { b: 'bridge', t: 'tea', r: 'rain', l: 'lamps', g: 'show', m: 'sound', p: 'photo' }[k]; idle = 0; if (m) api.act(m); else if (k === 'h') ui.toggle(); else if (k === 'escape') { ui.card(null); api.release(); } else if (k === ' ') { if (e.target.tagName !== 'BUTTON') { e.preventDefault(); api.togglePlay(); } } else if (k === 'home' || k === '0') api.home(); });

  // --- quality ------------------------------------------------------------------------------------------
  const LV = [{ d: 2, s: 4, ao: 1, dof: 1, r: 1, sh: 4096, every: 1 }, { d: 1.5, s: 4, ao: 1, dof: 1, r: 0.8, sh: 4096, every: 1 }, { d: 1.15, s: 4, ao: 1, dof: 1, r: 0.6, sh: 2048, every: 2 }, { d: 1, s: 2, ao: 0, dof: 1, r: 0.5, sh: 2048, every: 2 }, { d: 0.75, s: 2, ao: 0, dof: 0, r: 0.35, sh: 1024, every: 3 }];
  let lv = clamp(+(Q.get('q') ?? 1), 0, 4), L = LV[lv];
  const resize = () => {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio * (L.d < 1 ? L.d : 1), L.d); renderer.setSize(Math.round(w * d), Math.round(h * d), false); camera.aspect = w / h; aspectK = clamp(1.72 / camera.aspect, 1, 1.85); controls.maxDistance = 330 * Math.max(1, aspectK * 0.8); camera.updateProjectionMatrix();
    Object.assign(post.opt, { ao: !!L.ao, dof: !!L.dof, samples: L.s }); post.setSize(Math.round(w * d), Math.round(h * d)); W.river.rt.setSize(Math.round(Math.min(1280, w * d) * L.r), Math.round(Math.min(800, h * d) * L.r));
    if (sky.sun.shadow.mapSize.x !== L.sh) { sky.sun.shadow.mapSize.set(L.sh, L.sh); sky.sun.shadow.map?.dispose(); sky.sun.shadow.map = null; }
  };
  addEventListener('resize', resize); resize();
  let acc = 0, fr = 0, warm = 0; const judge = (dt) => { if (Q.has('q') || TEST || document.hidden) return; warm += dt; if (warm < 5) return; acc += dt; if (++fr < 70) return; const ms = (acc / fr) * 1000; acc = fr = 0; if (ms > 27 && lv < 4) { L = LV[++lv]; warm = 2.5; resize(); } else if (ms < 9 && lv > 0 && devicePixelRatio > L.d && !judge.up) { judge.up = true; L = LV[--lv]; warm = 2; resize(); } };

  // --- postcard ------------------------------------------------------------------------------------------
  function postcard() {
    render(0); const c = document.createElement('canvas'), w = 1800, iw = w - 120, ih = Math.round(iw * 0.6), h = ih + 250, g = c.getContext('2d'); c.width = w; c.height = h; g.fillStyle = '#f3e8cf'; g.fillRect(0, 0, w, h);
    const sw = canvas.width, sh = canvas.height, ar = iw / ih, cw = Math.min(sw, sh * ar), ch = cw / ar; g.drawImage(canvas, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 60, 60, iw, ih);
    g.fillStyle = '#2a1a14'; g.font = '92px "Yuji Boku",serif'; g.textBaseline = 'middle'; g.fillText('潮州', 64, ih + 156); g.font = '500 50px "Alegreya",serif'; g.fillText('Chaozhou', 290, ih + 134); g.font = 'italic 33px "Alegreya",serif'; g.fillText('a small city on a tea tray', 290, ih + 186);
    g.fillStyle = '#a82a1c'; g.fillRect(w - 174, ih + 98, 112, 112); g.fillStyle = '#f6e6c4'; g.font = '46px "Yuji Boku",serif'; g.textAlign = 'center'; g.fillText('食茶', w - 118, ih + 156);
    c.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'chaozhou-postcard.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
    ui.card({ zh: '影', en: 'Postcard saved', text: 'It is in your downloads folder.' }, 4); W.lastPostcard = c;
  }
  fauna.onOxHome = () => { snd.gong(110, 0.24, 6); ui.oxFound(); boats.release(); ui.card({ zh: '成雙', en: 'Two oxen again', text: 'The east pier has its guardian back, and the old rhyme needs a new last line. The town is floating lanterns to celebrate.' }, 14); };

  // --- loop ------------------------------------------------------------------------------------------------
  let t = 0, last = performance.now(), n = 0; const start = { p: new THREE.Vector3(150, 120, 262), t: new THREE.Vector3(6, 0, 12) }; const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches; let intro = TEST || CALM ? 1 : 0; const near = { drum: 0, crowd: 0 }, lit = new THREE.Color();
  function step(dt) {
    t += dt; U.uTime.value = t;
    if (S.glide != null) { let d = S.glide - S.hour; if (d < 0) d += 24; if (d < 0.02) S.glide = null; else { const b = S.hour; S.hour = (S.hour + Math.min(d, dt * Math.max(0.5, Math.min(3.6, d * 1.3)))) % 24; auto(S.hour); } }
    else if (S.playing && intro >= 1 && !orb) { const nightish = S.hour > 21.5 || S.hour < 4.6; S.hour = (S.hour + dt * (nightish ? 0.13 : 0.05)) % 24; auto(S.hour); }
    S.rain += (S.rainT - S.rain) * Math.min(1, dt * 0.7); if (S.rain < 0.004 && !S.rainT) S.rain = 0;
    sky.rain = S.rain; U.uWet.value += (S.rain - U.uWet.value) * Math.min(1, dt * (S.rainT ? 0.6 : 0.16)); fx.rain.value = S.rain; fx.rainMesh.visible = S.rain > 0.01; W.river.mat.uniforms.uRain.value = S.rain; U.uWind.value = 1 + S.rain * 1.3;
    const c = sky.sample(S.hour); S.night = c.n; const autoShow = S.hour > 19.8 && S.hour < 21.2; if (S.showOn === false && !autoShow) S.showOn = null; const want = S.showOn ?? autoShow; S.show += ((want && S.night > 0.5 ? 1 : 0) - S.show) * Math.min(1, dt * 0.9); U.uShow.value = S.show; if (n % 12 === 0) ui.on('show', want && S.night > 0.5);
    pour.update(dt, t); sky.extraMist = pour.mist; sky.update(S.hour, post, W.river);
    lit.copy(sky.cur.sun).multiplyScalar(0.2 * sky.sun.intensity).add(sky.cur.sky.clone().multiplyScalar(0.55 * sky.cur.ap)); S.lit.copy(lit);
    // bridge: wait for people and boats to be clear
    const Br = W.bridge; if (Br.want) { if (town.bridgeClear()) Br.target = 1; Br.closing = false; } else { Br.closing = true; Br.target = boats.inGap ? 1 : 0; } Br.update(t, dt);
    town.update(t, dt, S); cars.update(t, dt, S); boats.update(t, dt, S); fauna.update(t, dt, S);
  }
  let lastT = 0;
  function render() {
    const fdt = Math.min(0.2, t - lastT); lastT = t;
    renderer.info.reset(); if (n % L.every === 0) renderer.shadowMap.needsUpdate = true;
    const dist = camera.position.distanceTo(controls.target); post.focus += (dist - post.focus) * (1 - Math.exp(-fdt * 9)); post.aperture = lerp(0.95, 0.62, smooth(20, 160, dist));
    if (n % (L.every > 1 ? 2 : 1) === 0) { const s = sky.dome.material.uniforms.uStars; s.value = 0; W.river.updateReflection(camera, HID); s.value = 1; }
    post.render(scene, camera, t % 61);
  }
  const HID = [];
  function cam(dt) {
    if (intro < 1) { intro = Math.min(1, intro + dt / 6.5); U.uGrow.value = smooth(0.02, 0.8, intro) * 1; const e = ease(intro); camera.position.lerpVectors(start.p.clone().multiplyScalar(aspectK), homeP(), e); controls.target.lerpVectors(start.t, new THREE.Vector3(...HOME.t), e); if (intro >= 1) { U.uGrow.value = 1; setTimeout(ui.hideHint, 9000); } }
    if (flight) {
      flight.k = Math.min(1, flight.k + dt / flight.dur); const e = ease(flight.k); if (flight.follow) { const p = followPos(flight.follow); flight.t1 = p.clone(); flight.p1 = p.clone().addScaledVector(flight.dir, flight.dist); }
      camera.position.lerpVectors(flight.p0, flight.p1, e); if (!flight.follow) camera.position.y += Math.sin(e * Math.PI) * Math.min(14, flight.p0.distanceTo(flight.p1) * 0.1); controls.target.lerpVectors(flight.t0, flight.t1, e); if (flight.k >= 1) { if (flight.follow === follow && follow) follow.prev = followPos(follow).clone(); flight = null; }
    } else if (follow) { const p = followPos(follow); if (follow.prev) { const d = p.clone().sub(follow.prev); camera.position.add(d); controls.target.add(d); }
      (follow.prev ??= new THREE.Vector3()).copy(p);
      // if a roof or a tree slides in between, find a new angle, but never while the visitor is steering
      const v = camera.position.clone().sub(p), dist = v.length(); v.divideScalar(dist); follow.hid = idle > 3 && dist < 40 && skyline.blocked(p, v, dist) > 0.3 ? (follow.hid || 0) + dt : 0;
      if (follow.hid > 1.4) { follow.hid = 0; const dir = new THREE.Vector3().copy(skyline.view(p, v, dist)); if (dir.angleTo(v) > 0.2) flight = { p0: camera.position.clone(), t0: controls.target.clone(), k: 0, dur: 2.2, dir, dist, follow }; } }
    idle += dt; controls.autoRotate = idle > 40 && !follow && !flight && !TEST; controls.autoRotateSpeed = 0.22;
    controls.update(dt);
    // stay above ground and near the table
    const T = controls.target; T.x = clamp(T.x, -150, 160); T.z = clamp(T.z, -120, 140); T.y = clamp(T.y, TABLE_Y, 60);
    const g = Math.hypot(camera.position.x / TA, camera.position.z / TB) < 0.99 ? Math.max(0.6, height(camera.position.x, camera.position.z)) + 1.4 : TABLE_Y + 3; if (camera.position.y < g) camera.position.y = g;
  }
  const frame = () => {
    const now = performance.now(), raw = (now - last) / 1000, dt = Math.min(0.05, raw); last = now; n++;
    cam(dt); step(dt); render(); judge(Math.min(0.3, raw)); ui.time(S.hour, S.playing);
    if (snd.on) { const d = camera.position.distanceTo(new THREE.Vector3(-49.6, 2, 0)), e = Math.abs(controls.target.x + 60); near.drum = clamp(1.15 - d / 75); near.crowd = clamp(1 - e / 60) * clamp(1.3 - controls.getDistance() / 120); snd.update(S, near); }
    if (now - hoverT > 110 && lastMove && !down) { hoverT = now; aim(lastMove); const o = orbHit(), q = o ? null : nearLife(); canvas.classList.toggle('hot', !!(o || q)); ui.tip(o ? 'Drag me to change the hour' : q ? q.name : null, lastMove.clientX, lastMove.clientY); }
    window.__frames = (window.__frames || 0) + 1; requestAnimationFrame(frame);
  };
  if (TEST || CALM) { U.uGrow.value = 1; camera.position.copy(homeP()); controls.target.set(...HOME.t); if (TEST) S.playing = false; else setTimeout(ui.hideHint, 12000); }
  else { camera.position.copy(start.p); controls.target.copy(start.t); }
  if (TEST || Q.has('debug')) window.__w = { PLACES, W, S, THREE, camera, controls, scene, renderer, sky, post, U, town, cars, boats, fauna, pour, api, ui, setBridge, meet, cam, skyline, get lv() { return lv; }, sim(sec) { for (let i = 0; i < sec * 30; i++) step(1 / 30); }, set h(v) { S.hour = v; lastH = v; }, get h() { return S.hour; }, clickAt };
  // draw once behind the veil so that shaders are ready before the curtain lifts
  step(0.016); render(); await progress(1); console.log('built in', Math.round(performance.now() - t0), 'ms');
  last = performance.now(); frame(); setTimeout(() => { veil.classList.add('off'); }, TEST ? 0 : 250); setTimeout(() => veil.remove(), 1800);
}
if (renderer) boot().catch((e) => { console.error(e); fail('Something went wrong while building the city. Please reload the page.'); });
