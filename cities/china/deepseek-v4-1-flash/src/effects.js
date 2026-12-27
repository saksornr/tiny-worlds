/* ------------------------------------------------------------------ */
/*  Effects — lantern-glow halos, river mist, steam, sky lanterns,     */
/*  fireflies and a full particle fireworks show                        */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { WORLD } from './config.js';
import { TAU, lerp, clamp, mulberry32, makePuffTexture } from './utils.js';

/* ================================================================== */
/*  A. Glow halos for every registered lamp / buoy / lotus             */
/* ================================================================== */

const GLOW_VERT = /* glsl */ `
uniform float uTime;
uniform float uLamp;
uniform float uLotus;
uniform float uPixelScale;
attribute vec3 aColor;
attribute float aSize;
attribute float aPhase;
attribute float aMode;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float alpha;
  if (aMode < 0.5) {
    alpha = uLamp * (0.8 + 0.2 * sin(uTime * 2.1 + aPhase));
  } else if (aMode < 1.5) {
    float blink = smoothstep(0.25, 0.5, fract(uTime * 0.62 + aPhase * 0.13));
    alpha = uLamp * (0.12 + 0.88 * blink);
  } else {
    alpha = uLotus * (0.72 + 0.28 * sin(uTime * 1.55 + aPhase));
  }
  vColor = aColor;
  vAlpha = alpha;
  gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.6), 1.0, 120.0);
}
`;

const GLOW_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float d = length(p);
  if (d > 1.0) discard;
  float core = smoothstep(1.0, 0.0, d);
  float a = pow(core, 3.0);
  float hot = pow(core, 8.0) * 0.55;
  vec3 col = vColor * (a * 1.0 + hot) * vAlpha;
  gl_FragColor = vec4(col, 1.0);
}
`;

function makeGlowSystem(ctx) {
  const list = ctx.glows || [];
  const n = list.length;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const size = new Float32Array(n);
  const phase = new Float32Array(n);
  const mode = new Float32Array(n);
  let seed = 1337;
  for (let i = 0; i < n; i++) {
    const g = list[i];
    pos[i * 3] = g.x; pos[i * 3 + 1] = g.y; pos[i * 3 + 2] = g.z;
    col[i * 3] = g.color[0]; col[i * 3 + 1] = g.color[1]; col[i * 3 + 2] = g.color[2];
    seed = (seed * 16807) % 2147483647;
    size[i] = g.size * (0.62 + (seed / 2147483647) * 0.4);
    phase[i] = g.phase ?? 0;
    mode[i] = g.mode === 'blink' ? 1 : g.mode === 'lotus' ? 2 : 0;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  geo.setAttribute('aMode', new THREE.BufferAttribute(mode, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 40);
  const uniforms = {
    uTime: { value: 0 },
    uLamp: { value: 0.7 },
    uLotus: { value: 0.5 },
    uPixelScale: { value: 800 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: GLOW_VERT,
    fragmentShader: GLOW_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 6;
  points.name = 'glow-halos';
  return { points, uniforms, count: n };
}

/* ================================================================== */
/*  B. River mist puffs                                                */
/* ================================================================== */

function makeMist(ctx, rng) {
  const tex = makePuffTexture(128, 7);
  const count = 28;
  const items = [];
  const zones = [
    { x: [-9.5, 4.5], z: [-5.6, -3.2], y: [0.55, 1.45], n: 8 },   // Jialing channel
    { x: [-9.5, 5.0], z: [3.6, 6.4], y: [0.5, 1.35], n: 7 },     // Yangtze channel
    { x: [5.6, 10.6], z: [-3.0, 6.5], y: [0.55, 1.9], n: 5 },    // east basin
    { x: [-11.0, -7.4], z: [-4.2, 4.6], y: [0.6, 1.8], n: 4 },   // west end
    { x: [4.6, 10.2], z: [6.8, 11.8], y: [2.5, 4.6], n: 2 },     // Nanshan hill
    { x: [-9.0, 1.4], z: [-11.8, -8.0], y: [1.6, 3.2], n: 2 },   // north hill
  ];
  const group = new THREE.Group();
  group.name = 'mist';
  for (const z of zones) {
    for (let k = 0; k < z.n; k++) {
      const mat = new THREE.SpriteMaterial({
        map: tex, transparent: true, depthWrite: false, opacity: 0,
        color: 0xffffff, blending: THREE.NormalBlending, rotation: rng() * TAU,
      });
      const sp = new THREE.Sprite(mat);
      const p = {
        sprite: sp, mat,
        x: lerp(z.x[0], z.x[1], rng()), z: lerp(z.z[0], z.z[1], rng()),
        baseX: 0, baseZ: 0,
        y: lerp(z.y[0], z.y[1], rng()),
        drift: 0.05 + rng() * 0.13, amp: 0.3 + rng() * 0.6, phase: rng() * TAU,
        size: 3.2 + rng() * 3.2, base: 0.1 + rng() * 0.11, rotSpeed: (rng() - 0.5) * 0.05,
        x0: z.x[0] - 1.2, x1: z.x[1] + 1.2, span: z.x[1] - z.x[0] + 2.4,
      };
      items.push(p);
      sp.position.set(p.x, p.y, p.z);
      sp.scale.setScalar(p.size);
      sp.renderOrder = 8;
      group.add(sp);
    }
  }
  const colTmp = new THREE.Color();
  const WHITE = new THREE.Color('#ffffff');
  function update(t, mood) {
    const mist = mood.n.mist;
    colTmp.copy(mood.c.cloudColor).lerp(WHITE, 0.5);
    for (const p of items) {
      const x = p.x0 + ((((p.x - p.x0) + p.drift * t) % p.span) + p.span) % p.span;
      const z = p.z + Math.sin(t * 0.11 + p.phase) * p.amp;
      const wrapFade = Math.min(1, (x - p.x0) / 1.0, (p.x1 - x) / 1.0);
      p.sprite.position.set(x, p.y + Math.sin(t * 0.17 + p.phase * 1.7) * 0.16, z);
      p.mat.opacity = p.base * mist * Math.max(0, wrapFade) * (0.8 + 0.2 * Math.sin(t * 0.23 + p.phase));
      p.mat.color.copy(colTmp);
      p.mat.rotation += p.rotSpeed * 0.016;
    }
  }
  return { group, update };
}

/* ================================================================== */
/*  C. Steam & splash bursts                                           */
/* ================================================================== */

const STEAM_VERT = /* glsl */ `
uniform float uPixelScale;
attribute float aSize;
attribute float aOpacity;
attribute vec3 aTint;
varying float vAlpha;
varying vec3 vTint;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  vAlpha = aOpacity;
  vTint = aTint;
  gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.5), 1.0, 420.0);
}
`;

const STEAM_FRAG = /* glsl */ `
uniform sampler2D uMap;
varying float vAlpha;
varying vec3 vTint;
void main() {
  vec4 t = texture2D(uMap, gl_PointCoord);
  float a = t.a * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vTint, a);
}
`;

function makeSteam(ctx, rng) {
  const T = ctx.terrain;
  const group = new THREE.Group();
  group.name = 'steam';
  const pot = SITES.hotpot;
  const hs = pot.scale || 0.9;
  const emitters = [];

  // giant hotpot: rolling steam above the broth
  emitters.push({
    x: pot.x, z: pot.z, y: pot.y + 0.78 * hs, r: 0.46 * hs, rise: 0.5, spread: 0.03,
    rate: 24, life: 2.6, size0: 0.32, size1: 1.3, opacity: 0.125, tint: [1.0, 0.87, 0.74],
    vx: 0.03, vz: -0.02, key: 'hotpot',
  });
  // teahouse kettle chimney
  const th = SITES.teahouse;
  emitters.push({
    x: th.x + 0.22, z: th.z - 0.08, y: th.y + 0.92, r: 0.03, rise: 0.34, spread: 0.012,
    rate: 7, life: 2.0, size0: 0.1, size1: 0.5, opacity: 0.17, tint: [1.0, 0.95, 0.9], vx: 0.05, vz: 0.02,
  });
  // Hongya Cave kitchen vents
  for (const [x, z, y] of [[1.2, 2.55, 2.55], [1.85, 2.2, 2.95], [1.45, 1.85, 3.3], [0.95, 2.3, 2.2]]) {
    emitters.push({
      x, z, y, r: 0.05, rise: 0.3, spread: 0.018, rate: 5, life: 2.2,
      size0: 0.12, size1: 0.62, opacity: 0.12, tint: [1.0, 0.84, 0.68], vx: 0.05, vz: -0.02,
    });
  }
  // north-bank market stalls
  for (const x of [-4.2, -2.95, -0.75, 0.82, 2.42]) {
    const e1 = T.polyZExtentAtX(T.polys.north[1], x);
    const e0 = T.polyZExtentAtX(T.polys.north[0], x);
    if (!e1 || !e0) continue;
    const zc = e1[1] + 0.1;
    emitters.push({
      x, z: zc + 0.1, y: 0.45 + 0.47, r: 0.12, rise: 0.3, spread: 0.025,
      rate: 6, life: 1.9, size0: 0.12, size1: 0.56, opacity: 0.14, tint: [1.0, 0.92, 0.8], vx: 0.04, vz: 0.03,
    });
  }
  // a few snacks at the hotpot terrace
  emitters.push({
    x: pot.x - 0.55, z: pot.z + 0.3, y: pot.y + 0.62, r: 0.1, rise: 0.3, spread: 0.02,
    rate: 5, life: 1.8, size0: 0.1, size1: 0.5, opacity: 0.11, tint: [1.0, 0.86, 0.7], vx: 0.02, vz: -0.02,
  });

  // one point-sprite draw call for every wisp of steam
  const particles = [];
  for (const e of emitters) {
    const n = Math.max(3, Math.ceil(e.rate * e.life * 1.2));
    for (let i = 0; i < n; i++) particles.push({ emitter: e });
  }
  const total = particles.length;
  const pos = new Float32Array(total * 3);
  const aSize = new Float32Array(total);
  const aOpacity = new Float32Array(total);
  const aTint = new Float32Array(total * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));
  geo.setAttribute('aOpacity', new THREE.BufferAttribute(aOpacity, 1));
  geo.setAttribute('aTint', new THREE.BufferAttribute(aTint, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 4, 0), 30);
  const uniforms = { uMap: { value: makePuffTexture(96, 31) }, uPixelScale: { value: 800 } };
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: STEAM_VERT, fragmentShader: STEAM_FRAG,
    transparent: true, depthWrite: false, blending: THREE.NormalBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 7;
  group.add(points);

  particles.forEach((p, i) => {
    p.i = i;
    p.seed = rng();
    p.x = 0; p.y = -100; p.z = 0; p.vx = 0; p.vy = 0; p.vz = 0;
    p.life = 0; p.maxLife = 1; p.delay = 0;
    resetSteamParticle(p, true);
    p.life = rng() * p.maxLife;
    advanceSteam(p, p.life, 0); // pre-roll so plumes exist on the first frame
    writeSteam(p, 0);
  });

  function resetSteamParticle(p, mid = false) {
    const e = p.emitter;
    const a = rng() * TAU, rr = Math.sqrt(rng()) * e.r;
    p.x = e.x + Math.cos(a) * rr;
    p.z = e.z + Math.sin(a) * rr;
    p.y = e.y + rng() * 0.08;
    p.vx = e.vx + (rng() - 0.5) * e.spread * 2.4 + Math.cos(a) * 0.035;
    p.vz = e.vz + (rng() - 0.5) * e.spread * 2.4 + Math.sin(a) * 0.035;
    p.vy = e.rise * (0.8 + rng() * 0.45);
    p.vx += (rng() - 0.5) * 0.03;
    p.vz += (rng() - 0.5) * 0.03;
    p.maxLife = e.life * (0.72 + rng() * 0.55);
    if (!mid) p.life = p.maxLife;
    p.delay = 0;
  }
  function advanceSteam(p, seconds, boost) {
    p.x += p.vx * seconds * (1 + boost);
    p.z += p.vz * seconds * (1 + boost);
    p.y += p.vy * seconds * (1 + boost * 1.1);
  }
  function writeSteam(p, t) {
    const e = p.emitter;
    const i = p.i;
    const u = clamp(1 - p.life / p.maxLife, 0, 1);
    const fadeIn = Math.min(1, u / 0.18);
    const fadeOut = 1 - Math.pow(u, 2.2);
    pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
    aSize[i] = lerp(e.size0, e.size1, Math.pow(u, 0.8)) * (0.82 + 0.36 * p.seed);
    const edge = 1 - 0.55 * u; // thin out as it rises
    aOpacity[i] = p.life > 0 ? e.opacity * fadeIn * fadeOut * edge * (0.8 + 0.2 * Math.sin(t * 1.3 + p.seed * 20)) : 0;
    aTint[i * 3] = e.tint[0]; aTint[i * 3 + 1] = e.tint[1]; aTint[i * 3 + 2] = e.tint[2];
  }

  // --- splash burst pool (short-lived sprites when the hotpot is clicked) ---
  const splashTex = makePuffTexture(96, 57);
  const splashPool = [];
  for (let i = 0; i < 22; i++) {
    const sm = new THREE.SpriteMaterial({
      map: splashTex, transparent: true, depthWrite: false, opacity: 0, color: '#ffe9cf', rotation: rng() * TAU,
    });
    const sp = new THREE.Sprite(sm);
    sp.visible = false;
    sp.renderOrder = 9;
    group.add(sp);
    splashPool.push({ sprite: sp, mat: sm, life: 0, maxLife: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, size0: 0.2, size1: 1.0, rotSpeed: 1 });
  }
  let splashTimer = 0;
  let splashStrength = 0;
  function splash(x = pot.x, y = pot.y + 1.0, z = pot.z, strength = 1) {
    splashTimer = 1.9;
    splashStrength = Math.max(splashStrength, strength);
    let spawned = 0;
    for (const p of splashPool) {
      if (p.life > 0) continue;
      const a = rng() * TAU, r = rng() * 0.34;
      p.x = x + Math.cos(a) * r * 0.6; p.z = z + Math.sin(a) * r * 0.6; p.y = y - 0.12 + rng() * 0.2;
      const out = 0.3 + rng() * 0.55;
      p.vx = Math.cos(a) * out + 0.06; p.vz = Math.sin(a) * out;
      p.vy = (0.68 + rng() * 0.85) * (0.8 + 0.2 * strength);
      p.maxLife = 0.9 + rng() * 0.8;
      p.life = p.maxLife;
      p.size0 = 0.2 + rng() * 0.18; p.size1 = 0.95 + rng() * 0.7;
      p.rotSpeed = (rng() - 0.5) * 1.6;
      p.sprite.visible = true;
      if (++spawned >= 20) break;
    }
  }
  if (ctx.hotpot) {
    ctx.hotpot.onSplash = () => splash(pot.x, pot.y + 1.0, pot.z, 1);
  }

  function update(t, dt, mood) {
    const boost = clamp(splashTimer, 0, 1);
    for (const p of particles) {
      if (p.delay > 0) {
        p.delay -= dt;
        aOpacity[p.i] = 0;
        if (p.delay <= 0) { resetSteamParticle(p); }
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        aOpacity[p.i] = 0;
        p.delay = rng() * 0.22;
        continue;
      }
      const isPot = p.emitter.key === 'hotpot';
      advanceSteam(p, dt, isPot ? boost : 0);
      writeSteam(p, t);
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aSize.needsUpdate = true;
    geo.attributes.aOpacity.needsUpdate = true;
    geo.attributes.aTint.needsUpdate = true;

    if (splashTimer > 0) splashTimer -= dt;
    for (const p of splashPool) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) { p.sprite.visible = false; p.mat.opacity = 0; continue; }
      p.vy -= 0.35 * dt;
      const drag = Math.exp(-1.7 * dt);
      p.vx *= drag; p.vz *= drag;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const u = 1 - p.life / p.maxLife;
      p.sprite.position.set(p.x, p.y, p.z);
      p.sprite.scale.setScalar(lerp(p.size0, p.size1, Math.pow(u, 0.7)));
      p.mat.rotation += p.rotSpeed * dt;
      p.mat.opacity = 0.2 * Math.min(1, u / 0.1) * Math.pow(1 - u, 1.4);
    }
  }
  return { group, update, splash, uniforms, count: total };
}

/* ================================================================== */
/*  D. Sky lanterns (孔明灯)                                           */
/* ================================================================== */

function makeSkyLanterns(ctx, rng) {
  const count = 28;
  const geo = new THREE.CylinderGeometry(0.062, 0.04, 0.13, 7, 1, false);
  const mat = new THREE.MeshBasicMaterial({ color: '#ffb055', toneMapped: false, transparent: true, opacity: 1 });
  ctx.mood.registerSign(mat, { day: 0.55, night: 2.0 });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  mesh.name = 'sky-lanterns';
  mesh.renderOrder = 5;
  const items = [];
  const palette = ['#ffb055', '#ffcf7a', '#ff8f4a', '#ffdca0', '#ff9f5e'];
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const a = rng() * TAU;
    const r = 2.6 + rng() * 8.2;
    const it = {
      x: Math.cos(a) * r, z: Math.sin(a) * r,
      y0: 1.0 + rng() * 5.5, y: 0,
      speed: 0.16 + rng() * 0.2, top: 9.2 + rng() * 2.6, bottom: 0.8 + rng() * 1.2,
      amp: 0.25 + rng() * 0.5, phase: rng() * TAU, sway: 0.12 + rng() * 0.18,
      scale: 0.95 + rng() * 0.55, spin: rng() * TAU, driftX: (rng() - 0.5) * 0.16, driftZ: (rng() - 0.5) * 0.12,
    };
    it.y = it.bottom + ((it.y0 - it.bottom + it.speed * 20) % (it.top - it.bottom));
    items.push(it);
    mesh.setColorAt(i, c.set(palette[Math.floor(rng() * palette.length)]));
  }
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  const dummy = new THREE.Object3D();
  const group = new THREE.Group();
  group.name = 'sky-lantern-group';
  group.add(mesh);
  function update(t, dt, mood) {
    const vis = clamp(mood.n.skyLantern, 0, 1);
    mesh.visible = vis > 0.02;
    if (!mesh.visible) return;
    mat.opacity = Math.pow(vis, 0.7);
    for (let i = 0; i < count; i++) {
      const it = items[i];
      it.y += it.speed * dt * (0.7 + 0.5 * vis);
      if (it.y > it.top) {
        it.y = it.bottom;
      }
      const span = it.top - it.bottom;
      const edge = Math.min(1, (it.y - it.bottom) / 0.9, (it.top - it.y) / 1.1);
      const x = it.x + it.driftX * (it.y - it.y0) + Math.sin(t * 0.37 + it.phase) * it.sway;
      const z = it.z + it.driftZ * (it.y - it.y0) + Math.cos(t * 0.3 + it.phase * 1.3) * it.sway * 0.8;
      dummy.position.set(x, it.y + Math.sin(t * 1.1 + it.phase) * 0.04, z);
      dummy.rotation.set(Math.sin(t * 0.8 + it.phase) * 0.1, it.spin + t * 0.25, Math.cos(t * 0.7 + it.phase) * 0.1);
      dummy.scale.setScalar(it.scale * (0.35 + 0.65 * edge) * (0.7 + 0.3 * vis));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { group, update };
}

/* ================================================================== */
/*  E. Fireworks                                                        */
/* ================================================================== */

const FW_VERT = /* glsl */ `
uniform float uPixelScale;
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  vColor = aColor;
  vAlpha = aAlpha;
  gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.6), 1.0, 260.0);
}
`;
const FW_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float d = length(p);
  if (d > 1.0) discard;
  float core = smoothstep(1.0, 0.0, d);
  float a = pow(core, 2.0) * vAlpha;
  float hot = pow(core, 8.0) * vAlpha;
  gl_FragColor = vec4(vColor * a * 2.2 + vec3(1.0, 0.94, 0.85) * hot * 0.9, 1.0);
}
`;

function makeFireworks(ctx, rng, pixelScaleRef) {
  const MAX = 2600;
  const pos = new Float32Array(MAX * 3);
  const col = new Float32Array(MAX * 3);
  const size = new Float32Array(MAX);
  const alpha = new Float32Array(MAX);
  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage);
  const colAttr = new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage);
  const sizeAttr = new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage);
  const alphaAttr = new THREE.BufferAttribute(alpha, 1).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', posAttr);
  geo.setAttribute('aColor', colAttr);
  geo.setAttribute('aSize', sizeAttr);
  geo.setAttribute('aAlpha', alphaAttr);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 5, 0), 40);
  geo.setDrawRange(0, 0);
  const uniforms = { uPixelScale: pixelScaleRef };
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: FW_VERT, fragmentShader: FW_FRAG,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 12;
  points.name = 'fireworks';
  const group = new THREE.Group();
  group.name = 'fireworks-group';
  group.add(points);

  const PALETTES = [
    ['#ffd27a', '#ff7a4a', '#fff1c4'],
    ['#ff5d6c', '#ffb46b', '#ffe4c9'],
    ['#6be8ff', '#7d9bff', '#f2fbff'],
    ['#8dffc1', '#e6ff8f', '#fffedb'],
    ['#c79bff', '#ff8fc7', '#fff0ff'],
    ['#ffcf6b', '#ffcf6b', '#ff5b4a'],
    ['#ff9f5e', '#6be8ff', '#fff4dc'],
    ['#f7e08a', '#ff8f6b', '#ffb3d1'],
  ];
  const tmpCol = new THREE.Color();
  const particles = []; // {x,y,z,vx,vy,vz,life,maxLife,r,g,b,size,kind,drag,grav,twinkle,phase,fadeIn,trailTimer,trailCol}
  const rockets = []; // pending rocket spawns {delay,x,z,vx,vz,speed,palette,type}
  const bursts = []; // queued secondary bursts {delay,x,y,z,palette,type,scale}

  function colorOf(i, p) {
    tmpCol.set(PALETTES[p.palette % PALETTES.length][i]);
    return tmpCol;
  }

  function spawnRocket(x, z, { delay = 0, palette = null, type = 'peony', speed = 4.2 + rng() * 1.2, driftX = (rng() - 0.5) * 0.9, driftZ = (rng() - 0.5) * 0.6 } = {}) {
    if (rockets.length > 24) return;
    rockets.push({ delay, x, z, vx: driftX, vz: driftZ, speed, palette: palette ?? Math.floor(rng() * PALETTES.length), type });
  }

  function createRocket(r) {
    if (particles.length > MAX - 240) return;
    const c = colorOf(2, r);
    const tilt = 0.62 + rng() * 0.3; // how straight up
    particles.push({
      x: r.x, y: 2.7 + rng() * 0.7, z: r.z,
      vx: r.vx * (1 - tilt), vy: r.speed * tilt + rng() * 0.45, vz: r.vz * (1 - tilt),
      life: 0.92 + rng() * 0.3, maxLife: 1.1,
      r: c.r * 1.2, g: c.g * 1.1, b: c.b * 0.9,
      size: 0.24, kind: 1, drag: 0.18, grav: 0.9, twinkle: 0, phase: rng() * TAU, fadeIn: 1, palette: r.palette, type: r.type, trail: 0,
    });
  }

  function burstAt(x, y, z, { palette = null, type = 'random', scale = 1, count = null, sound = false } = {}) {
    const pal = palette ?? Math.floor(rng() * PALETTES.length);
    let kind = type;
    if (kind === 'random') kind = ['peony', 'peony', 'ring', 'chrys', 'willow', 'double', 'palm'][Math.floor(rng() * 7)];
    const c1 = PALETTES[pal % PALETTES.length];
    const c2 = PALETTES[(pal + 3 + Math.floor(rng() * 2)) % PALETTES.length];
    const add = (vx, vy, vz, life, size, hex, twinkle, drag, grav) => {
      if (particles.length >= MAX) return;
      tmpCol.set(hex);
      particles.push({
        x, y, z, vx, vy, vz, life: life * (0.8 + rng() * 0.35), maxLife: life,
        r: tmpCol.r, g: tmpCol.g, b: tmpCol.b, size, kind: 2, drag, grav,
        twinkle, phase: rng() * TAU, fadeIn: 0.06, palette: pal, type: kind,
      });
    };
    const randDir = () => {
      const u = rng() * 2 - 1, th = rng() * TAU;
      const s = Math.sqrt(1 - u * u);
      return [Math.cos(th) * s, u, Math.sin(th) * s];
    };
    if (kind === 'ring') {
      const n = Math.round((count ?? 96) * scale);
      // tilted ring basis
      const tilt = rng() * TAU, ax = Math.cos(tilt) * 0.55, az = Math.sin(tilt) * 0.55;
      const ux = 1, uy = ax, uz = az;
      const len = Math.hypot(ux, uy, uz);
      const bx = -uy / len, by = ux / len, bz = 0;
      const nx = ux / len, ny = uy / len, nz = uz / len;
      // second basis vector = cross(n, b)
      const cx = ny * bz - nz * by, cy = nz * bx - nx * bz, cz = nx * by - ny * bx;
      const speed = (2.35 + rng() * 0.55) * scale;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + (rng() - 0.5) * 0.05;
        const jitter = 0.9 + rng() * 0.16;
        const dx = (bx * Math.cos(a) + cx * Math.sin(a)) * jitter;
        const dy = (by * Math.cos(a) + cy * Math.sin(a)) * jitter;
        const dz = (bz * Math.cos(a) + cz * Math.sin(a)) * jitter;
        add(dx * speed, dy * speed, dz * speed, 1.55 + rng() * 0.4, 0.19 + rng() * 0.07, i % 5 === 0 ? c2[1] : c1[i % c1.length], 0.35, 1.05, 0.82);
      }
      // sparkle core
      for (let i = 0; i < Math.round(34 * scale); i++) {
        const d = randDir();
        const s = 0.4 + rng() * 0.7;
        add(d[0] * s, d[1] * s, d[2] * s, 0.9 + rng() * 0.4, 0.16, '#fff6e0', 0.2, 1.8, 0.7);
      }
    } else if (kind === 'double') {
      const n1 = Math.round(70 * scale), n2 = Math.round(78 * scale);
      const s1 = (1.25 + rng() * 0.2) * scale, s2 = (2.35 + rng() * 0.35) * scale;
      for (let i = 0; i < n1; i++) { const d = randDir(); add(d[0] * s1, d[1] * s1, d[2] * s1, 1.2 + rng() * 0.3, 0.17, c2[i % c2.length], 0.25, 1.7, 0.95); }
      for (let i = 0; i < n2; i++) { const d = randDir(); add(d[0] * s2, d[1] * s2, d[2] * s2, 1.65 + rng() * 0.35, 0.18 + rng() * 0.05, c1[i % c1.length], 0.45, 1.3, 0.95); }
    } else if (kind === 'willow') {
      const n = Math.round((count ?? 110) * scale);
      for (let i = 0; i < n; i++) {
        const d = randDir();
        const s = (1.5 + rng() * 1.1) * scale;
        add(d[0] * s, Math.abs(d[1]) * s * 0.85 + 0.3, d[2] * s, 2.2 + rng() * 0.7, 0.18 + rng() * 0.06, rng() < 0.75 ? c1[0] : c2[0], 0.1, 1.5, 1.15);
      }
    } else if (kind === 'palm' || kind === 'chrys') {
      const arms = kind === 'palm' ? 9 + Math.floor(rng() * 5) : 0;
      if (arms) {
        for (let a = 0; a < arms; a++) {
          const d = randDir();
          const s = (2.3 + rng() * 0.5) * scale;
          for (let k = 0; k < 16; k++) {
            const j = 0.55 + rng() * 0.45;
            add(d[0] * s * j + (rng() - 0.5) * 0.22, d[1] * s * j + (rng() - 0.5) * 0.22, d[2] * s * j + (rng() - 0.5) * 0.22,
              1.45 + rng() * 0.55, 0.2 + rng() * 0.06, c1[a % c1.length], 0.3, 1.25, 1.0);
          }
        }
      } else {
        const n = Math.round((count ?? 150) * scale);
        for (let i = 0; i < n; i++) {
          const d = randDir();
          const s = (1.0 + rng() * 2.0) * scale;
          add(d[0] * s, d[1] * s, d[2] * s, 1.55 + rng() * 0.55, 0.17 + rng() * 0.06, c1[i % c1.length], 0.5, 1.55, 1.05);
        }
      }
    } else {
      const n = Math.round((count ?? 150) * scale);
      for (let i = 0; i < n; i++) {
        const d = randDir();
        const s = (1.8 + rng() * 1.35) * scale;
        add(d[0] * s, d[1] * s, d[2] * s, 1.25 + rng() * 0.5, 0.17 + rng() * 0.07, c1[i % c1.length], 0.4, 1.45, 0.95);
      }
    }
    if (sound && ctx.audio && ctx.audio.boom) ctx.audio.boom();
  }

  function burstRocket(r, x, y, z) {
    burstAt(x, y, z, { palette: r.palette, type: r.type, sound: true });
    // occasional secondary salute
    if (rng() < 0.36) {
      bursts.push({
        delay: 0.22 + rng() * 0.25,
        x: x + (rng() - 0.5) * 2.2, y: y + 0.3 + rng() * 0.5, z: z + (rng() - 0.5) * 2.2,
        palette: Math.floor(rng() * PALETTES.length), type: rng() < 0.5 ? 'ring' : 'peony', scale: 0.62,
      });
    }
  }

  /** queue up to n rockets for the button / spacebar */
  let autoTimer = 2.4;
  function launch(n = 4) {
    const N = Math.min(7, n);
    for (let i = 0; i < N; i++) {
      spawnRocket(-4.6 + rng() * 9.2, -3.6 + rng() * 7.2, { delay: i * 0.16 + rng() * 0.1 });
    }
  }

  let booted = false;
  function update(t, dt) {
    const night = clamp(ctx.mood.n.night, 0, 1);
    const skyL = clamp(ctx.mood.n.skyLantern ?? 0, 0, 1);
    // auto show: only once night has truly fallen
    autoTimer -= dt;
    if (autoTimer <= 0) {
      autoTimer = 3.2 + rng() * 3.4;
      const roll = rng();
      if (night > 0.9) {
        if (roll < 0.28) launch(3);
        else spawnRocket(-4.6 + rng() * 9.2, -3.6 + rng() * 7.2, { delay: 0, palette: Math.floor(rng() * PALETTES.length), type: 'random' });
      } else if (skyL > 0.45 && roll < 0.45) {
        spawnRocket(-3.6 + rng() * 7.2, -3.0 + rng() * 6.0, { delay: 0, palette: 0, type: 'peony', speed: 4.6 });
      }
    }
    if (!booted && night > 0.95) {
      booted = true;
      autoTimer = 1.4;
      launch(2);
    }

    // pending rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.delay -= dt;
      if (r.delay <= 0) { rockets.splice(i, 1); createRocket(r); }
    }
    // queued sub-bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.delay -= dt;
      if (b.delay <= 0) {
        bursts.splice(i, 1);
        burstAt(b.x, b.y, b.z, { palette: b.palette, type: b.type, scale: b.scale, sound: true });
      }
    }
    // integrate
    w = 0;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        if (p.kind === 1) burstRocket(p, p.x, p.y, p.z);
        particles.splice(i, 1);
      }
    }
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const drag = Math.exp(-p.drag * dt);
      p.vx *= drag; p.vz *= drag; p.vy = p.vy * drag - p.grav * dt;
      // gentle flutter for falling sparks
      if (p.kind === 2 && p.vy < 0.4) {
        p.vx += Math.sin(t * 3.1 + p.phase) * 0.25 * dt;
        p.vz += Math.cos(t * 2.7 + p.phase) * 0.25 * dt;
      }
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const u = clamp(p.life / p.maxLife, 0, 1);
      let a;
      if (p.kind === 1) {
        a = 1.0;
        // rocket trail sparks
        p.trail -= dt;
        if (p.trail <= 0 && w < MAX - 160) {
          p.trail = 0.016;
          writeParticle(p.x + (rng() - 0.5) * 0.05, p.y - 0.05, p.z + (rng() - 0.5) * 0.05,
            p.r * 0.9, p.g * 0.75, p.b * 0.5, 0.11 + rng() * 0.05, 0.35 * (0.6 + rng() * 0.5));
        }
      } else {
        a = Math.pow(u, 0.55) * Math.min(1, (1 - u) / p.fadeIn + 0.35);
        if (p.twinkle > 0) {
          const tw = 0.62 + 0.38 * Math.sin(t * 38 + p.phase * 7 + p.life * 30);
          a *= 1 - p.twinkle * (1 - tw) * (u < 0.75 ? 0.55 : 1);
        }
      }
      writeParticle(p.x, p.y, p.z, p.r, p.g, p.b, p.size * (p.kind === 1 ? 1 : 0.7 + 0.45 * Math.sin(u * Math.PI * 0.85)), a);
    }
    geo.setDrawRange(0, w);
    posAttr.needsUpdate = true; colAttr.needsUpdate = true; sizeAttr.needsUpdate = true; alphaAttr.needsUpdate = true;
    points.visible = w > 0;
  }

  function writeParticle(x, y, z, r, g, b, sz, a) {
    const i = w;
    if (i >= MAX) return;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
    size[i] = sz; alpha[i] = a;
    w++;
  }
  let w = 0;

  return {
    group, points, launch, burstAt,
    update,
    get active() { return particles.length; },
    autoShow() { booted = false; autoTimer = 0.8; },
  };
}

/* ================================================================== */
/*  F. Fireflies                                                        */
/* ================================================================== */

const FF_VERT = /* glsl */ `
uniform float uTime;
uniform float uFirefly;
uniform float uPixelScale;
attribute vec3 aColor;
attribute float aPhase;
attribute vec3 aAnchor;
attribute float aSize;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float t = uTime * 0.55 + aPhase;
  vec3 p = position;
  p.x += sin(t * 1.3 + aPhase * 2.0) * 0.38 + sin(t * 0.47) * 0.22;
  p.z += cos(t * 1.07 + aPhase * 1.4) * 0.38;
  p.y += sin(t * 1.9 + aAnchor.x * 3.0) * 0.16 + cos(t * 0.6 + aPhase) * 0.1;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float pulse = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(t * 3.6 + aPhase * 5.0), 2.2);
  vColor = aColor;
  vAlpha = uFirefly * pulse;
  gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.6), 1.0, 64.0);
}
`;
const FF_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float d = length(p);
  if (d > 1.0) discard;
  float core = smoothstep(1.0, 0.0, d);
  float a = pow(core, 2.2) * vAlpha;
  gl_FragColor = vec4(vColor * (a * 2.6) + vec3(1.0, 1.0, 0.7) * pow(core, 9.0) * vAlpha, 1.0);
}
`;

function makeFireflies(ctx, rng, pixelScaleRef) {
  const T = ctx.terrain;
  const list = [];
  let tries = 0;
  while (list.length < 84 && tries < 2600) {
    tries++;
    // bias toward green slopes and shore edges
    const a = rng() * TAU, r = 2.4 + Math.sqrt(rng()) * 8.6;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const info = T.infoAt(x, z);
    let y;
    if (info.inside) {
      if (info.y > 3.3) continue;
      y = info.y + 0.25 + rng() * 0.85;
    } else {
      // over the water only near the banks
      let near = false;
      for (const [dx, dz] of [[0.55, 0], [-0.55, 0], [0, 0.55], [0, -0.55], [0.4, 0.4], [-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4]]) {
        if (T.infoAt(x + dx, z + dz).inside) { near = true; break; }
      }
      if (!near) continue;
      y = 0.45 + rng() * 0.7;
    }
    // skip deep inside building volumes
    let inB = false;
    for (const b of ctx.buildings.buildings) if (Math.hypot(x - b.x, z - b.z) < b.r * 0.8) { inB = true; break; }
    if (inB) continue;
    list.push({ x, y, z, phase: rng() * TAU, size: 0.11 + rng() * 0.07, col: rng() < 0.72 ? [0.75, 1.0, 0.32] : [1.0, 0.86, 0.35] });
  }
  const n = list.length;
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), anchor = new Float32Array(n * 3), phase = new Float32Array(n), size = new Float32Array(n);
  list.forEach((f, i) => {
    pos[i * 3] = f.x; pos[i * 3 + 1] = f.y; pos[i * 3 + 2] = f.z;
    col[i * 3] = f.col[0]; col[i * 3 + 1] = f.col[1]; col[i * 3 + 2] = f.col[2];
    anchor[i * 3] = f.x; anchor[i * 3 + 1] = f.y; anchor[i * 3 + 2] = f.z;
    phase[i] = f.phase; size[i] = f.size;
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aAnchor', new THREE.BufferAttribute(anchor, 3));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 40);
  const uniforms = { uTime: { value: 0 }, uFirefly: { value: 0 }, uPixelScale: pixelScaleRef };
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: FF_VERT, fragmentShader: FF_FRAG,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 10;
  points.name = 'fireflies';
  return { points, uniforms, update(t, mood) { uniforms.uTime.value = t; uniforms.uFirefly.value = clamp(mood.n.firefly, 0, 1); } };
}

/* ================================================================== */
/*  createEffects                                                       */
/* ================================================================== */

export function createEffects(ctx) {
  const rng = mulberry32(60606);
  const group = new THREE.Group();
  group.name = 'effects';
  const pixelScale = { value: 800 };

  const glow = makeGlowSystem(ctx);
  const mist = makeMist(ctx, rng);
  const steam = makeSteam(ctx, rng);
  const skyLanterns = makeSkyLanterns(ctx, rng);
  const fireworks = makeFireworks(ctx, rng, pixelScale);
  const fireflies = makeFireflies(ctx, rng, pixelScale);

  group.add(glow.points, mist.group, steam.group, skyLanterns.group, fireworks.group, fireflies.points);
  ctx.scene.add(group);

  function updatePixelScale() {
    const h = ctx.renderer.domElement.height;
    const p = ctx.camera.projectionMatrix.elements[5];
    pixelScale.value = h * 0.5 * p;
  }

  return {
    group,
    glow,
    mist,
    steam,
    skyLanterns,
    fireworks,
    fireflies,
    splash(x, y, z, strength = 1) { steam.splash(x, y, z, strength); },
    update(t, dt) {
      updatePixelScale();
      const mood = ctx.mood;
      glow.uniforms.uTime.value = t;
      glow.uniforms.uLamp.value = clamp(mood.n.lampGlow, 0, 1.2);
      glow.uniforms.uLotus.value = clamp(mood.n.lotus, 0, 1.2);
      glow.uniforms.uPixelScale.value = pixelScale.value;
      mist.update(t, mood);
      steam.uniforms.uPixelScale.value = pixelScale.value;
      steam.update(t, dt, mood);
      skyLanterns.update(t, dt, mood);
      fireworks.update(t, dt);
      fireflies.update(t, mood);
      fireflies.uniforms.uPixelScale.value = pixelScale.value;
      group.visible = true;
    },
  };
}
