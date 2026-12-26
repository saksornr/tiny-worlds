import * as THREE from 'three';
import { Rng, TAU, clamp } from '../core/utils.js';

// Mardi Gras + festive palette (linear-ish bright values; additive blending + bloom do the rest)
const PALETTES = [
  ['#a55cff', '#c08bff', '#f6d06a'], // purple & gold
  ['#3fe39a', '#a6ffd0', '#f2c14e'], // green & gold
  ['#f2c14e', '#ffdf9a', '#b06cff'], // gold & purple
  ['#a55cff', '#3fe39a', '#f2c14e'], // full Mardi Gras
  ['#ff6a6a', '#ffd0a0', '#fff4dc'], // warm coral & cream
  ['#66d9ff', '#c7f2ff', '#b06cff'], // river blue & violet
];

/**
 * GPU-sprite fireworks display.
 * Returns { points, group, burst, launch, show, spill, beads, bubbles, confetti, update, active }.
 */
export function createFireworks(world) {
  const MAX = 5600;
  const rng = new Rng(424242);
  const group = new THREE.Group();
  group.name = 'fireworks';
  world.scene.add(group);

  const pos = new Float32Array(MAX * 3);
  const col = new Float32Array(MAX * 3);
  const siz = new Float32Array(MAX);
  const alp = new Float32Array(MAX);
  // CPU state
  const vel = new Float32Array(MAX * 3);
  const life = new Float32Array(MAX);
  const maxLife = new Float32Array(MAX);
  const drag = new Float32Array(MAX);
  const grav = new Float32Array(MAX);
  const baseSize = new Float32Array(MAX);
  const baseAlp = new Float32Array(MAX);
  const flick = new Float32Array(MAX);
  const flut = new Float32Array(MAX);
  const seed = new Float32Array(MAX);
  const free = new Int32Array(MAX);
  let freeN = MAX;
  for (let i = 0; i < MAX; i++) free[i] = MAX - 1 - i;
  let active = [];
  let alive = 0;
  const tmpColor = new THREE.Color();

  const geo = new THREE.BufferGeometry();
  const pAttr = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage);
  const cAttr = new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage);
  const sAttr = new THREE.BufferAttribute(siz, 1).setUsage(THREE.DynamicDrawUsage);
  const aAttr = new THREE.BufferAttribute(alp, 1).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', pAttr);
  geo.setAttribute('aColor', cAttr);
  geo.setAttribute('aSize', sAttr);
  geo.setAttribute('aAlpha', aAttr);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 4, 0), 60);

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uScale: { value: 420 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aAlpha;
      uniform float uScale;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mv.z);
        gl_PointSize = clamp(aSize * uPixelRatio * uScale / dist, 1.0, 190.0 * uPixelRatio);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.0, d);
        float hot = smoothstep(0.16, 0.0, d);
        float a = core * core * 0.85 + core * 0.25 + hot * 0.9;
        gl_FragColor = vec4(vColor * a * vAlpha, 1.0);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 12;
  points.name = 'fireworkSparks';
  group.add(points);

  // ── particle allocation ──────────────────────────────────────────────────
  function emit(x, y, z, vx, vy, vz, color, size, lifeS, o = {}) {
    if (freeN <= 0) return -1;
    const i = free[--freeN];
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    vel[i * 3] = vx; vel[i * 3 + 1] = vy; vel[i * 3 + 2] = vz;
    col[i * 3] = color.r; col[i * 3 + 1] = color.g; col[i * 3 + 2] = color.b;
    baseSize[i] = size; siz[i] = size;
    baseAlp[i] = o.alpha ?? 1; alp[i] = 0;
    life[i] = lifeS; maxLife[i] = lifeS;
    drag[i] = o.drag ?? 1.4; grav[i] = o.grav ?? 1.6;
    flick[i] = o.flick ?? 0; flut[i] = o.flut ?? 0;
    seed[i] = rng.f() * 100;
    active.push(i);
    alive++;
    return i;
  }

  const C = (hex, mul = 2.4) => new THREE.Color(hex).multiplyScalar(mul);

  /** Main explosion. */
  function burst(x, y, z, o = {}) {
    const type = o.type || 'peony';
    const count = Math.min(o.count ?? (type === 'willow' ? 150 : 120), MAX - alive - 60);
    if (count <= 0) return;
    const pal = o.colors || rng.pick(PALETTES);
    const mul = o.mul ?? 2.5;
    const cols = pal.map((h) => C(h, mul));
    const colAt = (r) => cols[Math.min(cols.length - 1, Math.floor(r * cols.length))];
    const sp = o.speed ?? 3.4;
    const L = o.life ?? 1.8;

    // white core flash
    emit(x, y, z, 0, 0, 0, C('#fff4dc', 3.2), 1.6 + rng.f() * 0.6, 0.2, { drag: 0, grav: 0, alpha: 1 });

    if (type === 'ring') {
      // tilted ring in a random plane
      const e1 = new THREE.Vector3(rng.range(-1, 1), rng.range(-0.4, 0.9), rng.range(-1, 1)).normalize();
      const e2 = new THREE.Vector3(rng.range(-1, 1), rng.range(-0.4, 0.9), rng.range(-1, 1)).cross(e1).normalize();
      const n = o.count ?? 110;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + rng.range(-0.03, 0.03);
        const s = sp * rng.range(0.9, 1.08);
        const dx = (e1.x * Math.cos(a) + e2.x * Math.sin(a)) * s;
        const dy = (e1.y * Math.cos(a) + e2.y * Math.sin(a)) * s;
        const dz = (e1.z * Math.cos(a) + e2.z * Math.sin(a)) * s;
        const dbl = i % 2 === 0;
        emit(x, y, z, dx, dy, dz, colAt(dbl ? 0 : 0.5), rng.range(0.15, 0.21), L * rng.range(0.82, 1.1), { drag: 1.35, grav: 1.35, flick: dbl ? 0 : rng.range(20, 34) });
      }
      for (let i = 0; i < 26; i++) {
        const v = randDir(), s = sp * 0.28 * rng.f();
        emit(x, y, z, v.x * s, v.y * s, v.z * s, cols[cols.length - 1], 0.11, L * 0.7, { drag: 1.8, grav: 1.0, flick: 30 });
      }
      return;
    }

    if (type === 'willow') {
      const n = o.count ?? 150;
      for (let i = 0; i < n; i++) {
        const v = randDir();
        const s = sp * (0.55 + Math.pow(rng.f(), 0.6) * 0.55);
        // bias slightly upward
        v.y = v.y * 0.72 + 0.18;
        emit(x, y, z, v.x * s, v.y * s, v.z * s, colAt(rng.f()), rng.range(0.1, 0.17), L * rng.range(0.78, 1.15), { drag: 2.05, grav: 2.45, flick: 8 + rng.f() * 10, alpha: 0.92 });
      }
      return;
    }

    if (type === 'palm') {
      const arms = o.arms ?? 13;
      for (let a = 0; a < arms; a++) {
        const th = (a / arms) * TAU + rng.range(-0.12, 0.12);
        const up = rng.range(0.35, 1.0);
        const dx = Math.cos(th) * Math.sqrt(Math.max(0, 1 - up * up * 0.72));
        const dy = up;
        const dz = Math.sin(th) * Math.sqrt(Math.max(0, 1 - up * up * 0.72));
        for (let k = 0; k < 7; k++) {
          const s = sp * (0.55 + k * 0.11) * rng.range(0.94, 1.06);
          emit(x, y, z, dx * s, dy * s, dz * s, colAt(k < 5 ? 0.6 : 1), 0.24 - k * 0.016, L * rng.range(0.72, 1.0) * (1 - k * 0.035), { drag: 1.5, grav: 2.0, flick: k > 3 ? 16 : 0, alpha: 0.95 });
        }
        // bright tip
        emit(x + dx * 0.1, y + dy * 0.1, z + dz * 0.1, dx * sp * 1.35, dy * sp * 1.35, dz * sp * 1.35, C('#fff2cc', 2.8), 0.2, L * 0.7, { drag: 1.7, grav: 1.7, flick: 22 });
      }
      return;
    }

    if (type === 'crackle') {
      // dense crackling dahlia: gold core + purple shell with heavy flicker
      const n = o.count ?? 150;
      for (let i = 0; i < n; i++) {
        const v = randDir();
        const outer = i % 3 !== 0;
        const s = sp * (outer ? rng.range(0.82, 1.1) : rng.range(0.45, 0.65));
        emit(x, y, z, v.x * s, v.y * s, v.z * s, colAt(outer ? 0.02 : 0.7), rng.range(0.13, 0.2), L * rng.range(0.8, 1.12), { drag: 1.55, grav: 1.5, flick: 26 + rng.f() * 24, alpha: 0.96 });
      }
      return;
    }

    if (type === 'double') {
      const n1 = Math.floor(count * 0.55), n2 = count - n1;
      for (let i = 0; i < n1; i++) {
        const v = randDir(), s = sp * rng.range(0.86, 1.06);
        emit(x, y, z, v.x * s, v.y * s, v.z * s, colAt(0), rng.range(0.14, 0.2), L * rng.range(0.8, 1.05), { drag: 1.5, grav: 1.5, flick: i % 5 === 0 ? 24 : 0 });
      }
      for (let i = 0; i < n2; i++) {
        const v = randDir(), s = sp * 0.5 * rng.range(0.85, 1.1);
        emit(x, y, z, v.x * s, v.y * s, v.z * s, colAt(1), rng.range(0.14, 0.2), L * rng.range(0.72, 0.96), { drag: 1.7, grav: 1.25, flick: 0 });
      }
      return;
    }

    // peony / chrysanthemum (default)
    for (let i = 0; i < count; i++) {
      const v = randDir();
      // shell-like distribution: more particles on the outer shell
      const rr = Math.pow(rng.f(), 0.42);
      const s = sp * (0.25 + rr * 0.82) * rng.range(0.95, 1.05);
      const c = colAt(rng.f());
      emit(x, y, z, v.x * s, v.y * s, v.z * s, c, rng.range(0.13, 0.2) * (0.8 + rr * 0.3), L * rng.range(0.78, 1.12), { drag: 1.5, grav: 1.5, flick: i % 7 === 0 ? 26 : 0 });
    }
    // a handful of trailing glitter
    for (let i = 0; i < 22; i++) {
      const v = randDir(), s = sp * rng.range(0.2, 0.5);
      emit(x, y, z, v.x * s, v.y * s, v.z * s, C('#fff0c8', 2.6), 0.11, L * rng.range(0.9, 1.3), { drag: 2.2, grav: 1.2, flick: 34 });
    }
  }

  function randDir() {
    const u = rng.f() * 2 - 1, a = rng.f() * TAU;
    const r = Math.sqrt(Math.max(0, 1 - u * u));
    return { x: Math.cos(a) * r, y: u, z: Math.sin(a) * r };
  }

  /** Tiny trail sparks from a point (used by rockets). */
  function spill(x, y, z, colorHex = '#ffd9a0', n = 2) {
    for (let k = 0; k < n; k++) {
      emit(x + rng.range(-0.03, 0.03), y + rng.range(-0.03, 0.03), z + rng.range(-0.03, 0.03), rng.range(-0.35, 0.35), rng.range(-1.1, -0.25), rng.range(-0.35, 0.35), C(colorHex, 2.2), rng.range(0.08, 0.13), rng.range(0.35, 0.7), { drag: 2.2, grav: 0.9, flick: 20, alpha: 0.9 });
    }
  }

  // ── rockets ──────────────────────────────────────────────────────────────
  const rockets = [];
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,230,180,.7)'); g.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();

  const ROCKET_STYLES = [
    { type: 'peony', speed: 3.7, life: 1.9, count: 130 },
    { type: 'ring', speed: 3.4, life: 1.9, count: 115 },
    { type: 'willow', speed: 3.0, life: 2.7, count: 150 },
    { type: 'palm', speed: 4.2, life: 2.0, arms: 13 },
    { type: 'crackle', speed: 3.6, life: 1.9, count: 150 },
    { type: 'double', speed: 3.5, life: 1.9, count: 150 },
    { type: 'peony', speed: 4.4, life: 2.1, count: 150 },
  ];

  function launch(o = {}) {
    const sx = o.x ?? rng.range(-9.5, 9.5);
    const sz = o.z ?? rng.range(8.6, 12.4);
    const sy = o.y ?? -0.32;
    // keep bursts over the river: land bends forward at centre, so clamp target over water front
    const tx = o.tx ?? clamp(sx + rng.range(-1.2, 1.2), -11.5, 11.5);
    const tz = o.tz ?? rng.range(8.2, 12.0);
    const ty = o.ty ?? rng.range(4.6, 8.2);
    const dur = o.dur ?? rng.range(0.85, 1.25);
    const style = { ...rng.pick(ROCKET_STYLES), ...(o.style || {}) };
    const colors = o.colors || rng.pick(PALETTES);
    const matR = new THREE.SpriteMaterial({ map: glowTex, color: 0xfff1d0, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const sp = new THREE.Sprite(matR);
    sp.scale.setScalar(0.34);
    sp.position.set(sx, sy, sz);
    group.add(sp);
    rockets.push({ sp, matR, sx, sy, sz, tx, ty, tz, t: 0, dur, style, colors, px: sx, py: sy, pz: sz, trail: 0 });
  }

  // ── scheduled show ───────────────────────────────────────────────────────
  const scheduled = [];
  function show(n = 8) {
    const now = clock;
    const base = scheduled.length ? Math.max(now, scheduled[scheduled.length - 1].t) + 0.15 : now + 0.05;
    for (let i = 0; i < n; i++) {
      const delay = i * 0.34 + rng.range(0, 0.22);
      const big = i === n - 1 || i === Math.floor(n / 2);
      scheduled.push({
        t: base + delay,
        fn: () => {
          if (big) {
            launch({ style: { type: 'double', speed: 4.2, life: 2.2, count: 200 }, colors: PALETTES[2], ty: rng.range(6.4, 8.0) });
            // fill the sky with a symmetric fan in the final volley
            for (const off of [-4.2, 4.2]) {
              scheduled.push({ t: clock + 0.28, fn: () => launch({ tx: off, tz: rng.range(9.2, 11.2), ty: rng.range(5.6, 7.2), style: { type: rng.chance(0.5) ? 'palm' : 'crackle', speed: 3.8, life: 2.0 }, colors: PALETTES[3] }) });
            }
          } else launch({ colors: i % 2 ? PALETTES[3] : PALETTES[2] });
        },
      });
    }
  }

  /** Little sparkly pop (beads, fairy dust). */
  function beads(x, y, z, palette = PALETTES[3]) {
    const cols = palette.map((h) => C(h, 2.3));
    for (let i = 0; i < 40; i++) {
      const a = rng.f() * TAU, sp = rng.range(0.7, 1.9), up = rng.range(0.6, 2.1);
      emit(x, y, z, Math.cos(a) * sp, up, Math.sin(a) * sp, cols[i % cols.length], rng.range(0.1, 0.16), rng.range(0.9, 1.6), { drag: 1.9, grav: 2.1, flick: 22, alpha: 0.95 });
    }
    emit(x, y, z, 0, 0, 0, C('#fff6e0', 2.6), 0.9, 0.16, { drag: 0, grav: 0 });
  }

  /** Soft bubbles that rise from the bayou. */
  function bubbles(x, y, z, n = 12) {
    for (let i = 0; i < n; i++) {
      const a = rng.f() * TAU, r = rng.range(0.05, 0.32);
      emit(x + Math.cos(a) * r, y + rng.range(0, 0.05), z + Math.sin(a) * r, rng.range(-0.14, 0.14), rng.range(0.3, 0.62), rng.range(-0.14, 0.14), new THREE.Color('#a8f0e4').multiplyScalar(0.9), rng.range(0.06, 0.12), rng.range(1.0, 1.8), { drag: 0.6, grav: -0.25, alpha: 0.55, flick: 0 });
    }
    // a little splash ring
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU, sp = rng.range(0.5, 0.8);
      emit(x, y + 0.02, z, Math.cos(a) * sp, rng.range(0.9, 1.4), Math.sin(a) * sp, new THREE.Color('#d8f4f0').multiplyScalar(1.0), 0.08, rng.range(0.4, 0.7), { drag: 2, grav: 3.2, alpha: 0.7 });
    }
  }

  /** Central flash burst for a click. */
  function sparkle(x, y, z, palette = PALETTES[2]) {
    const cols = palette.map((h) => C(h, 2.5));
    for (let i = 0; i < 46; i++) {
      const v = randDir(), s = rng.range(0.5, 1.5);
      emit(x, y, z, v.x * s, Math.abs(v.y) * s * 0.9 + 0.3, v.z * s, cols[i % cols.length], rng.range(0.09, 0.15), rng.range(0.6, 1.3), { drag: 2.1, grav: 1.2, flick: 26, alpha: 0.95 });
    }
    emit(x, y, z, 0, 0, 0, C('#fff4d8', 2.8), 1.0, 0.2, { drag: 0, grav: 0 });
  }

  let clock = 0;

  function update(dt, time, camera) {
    clock += dt;
    // scheduled launches
    if (scheduled.length) {
      for (let i = scheduled.length - 1; i >= 0; i--) {
        if (clock >= scheduled[i].t) { const fn = scheduled[i].fn; scheduled.splice(i, 1); fn(); }
      }
    }
    // rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.t += dt;
      const k = Math.min(1, r.t / r.dur);
      const e = 1 - Math.pow(1 - k, 2.2);
      const wob = Math.sin(r.t * 9 + i) * 0.1 * (1 - k);
      const nx = r.sx + (r.tx - r.sx) * e + wob;
      const ny = r.sy + (r.ty - r.sy) * (1 - Math.pow(1 - k, 1.6));
      const nz = r.sz + (r.tz - r.sz) * e;
      r.px = nx; r.py = ny; r.pz = nz;
      r.sp.position.set(nx, ny - 0.12, nz);
      r.matR.opacity = 0.85 + 0.15 * Math.sin(r.t * 40);
      r.sp.scale.setScalar(0.32 + 0.08 * Math.sin(r.t * 30));
      r.trail += dt;
      while (r.trail > 0.016) {
        r.trail -= 0.016;
        spill(nx + rng.range(-0.02, 0.02), ny - 0.15, nz, '#ffd596', 1);
      }
      if (k >= 1) {
        group.remove(r.sp); r.matR.dispose();
        rockets.splice(i, 1);
        const st = r.style;
        burst(r.tx, r.ty, r.tz, { ...st, colors: r.colors });
        // a few extra crackles for big airbursts
        burst(r.tx, r.ty, r.tz, { type: 'peony', count: 46, speed: st.speed * 0.42, life: st.life * 0.72, colors: r.colors, mul: 3.0 });
      }
    }
    // particles
    let w = 0;
    for (let n = 0; n < active.length; n++) {
      const i = active[n];
      life[i] -= dt;
      if (life[i] <= 0) {
        alp[i] = 0; siz[i] = 0;
        free[freeN++] = i; alive--;
        continue;
      }
      active[w++] = i;
      const i3 = i * 3;
      const dr = Math.exp(-drag[i] * dt);
      vel[i3] *= dr; vel[i3 + 1] = vel[i3 + 1] * dr - grav[i] * dt; vel[i3 + 2] *= dr;
      if (flut[i] > 0) {
        // confetti flutter: gentle sideways sway
        vel[i3] += Math.sin(time * flut[i] + seed[i]) * 0.9 * dt;
        vel[i3 + 2] += Math.cos(time * flut[i] * 0.8 + seed[i] * 1.3) * 0.7 * dt;
      }
      pos[i3] += vel[i3] * dt; pos[i3 + 1] += vel[i3 + 1] * dt; pos[i3 + 2] += vel[i3 + 2] * dt;
      // don't let sparks sink below the river
      if (pos[i3 + 1] < -0.55) { pos[i3 + 1] = -0.55; vel[i3 + 1] *= -0.15; vel[i3] *= 0.7; vel[i3 + 2] *= 0.7; }
      const t = life[i] / maxLife[i];
      const age = 1 - t;
      let a = baseAlp[i] * Math.min(1, age * 12) * (t < 0.42 ? Math.pow(t / 0.42, 1.35) : 1);
      if (flick[i] > 0) a *= 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(time * flick[i] + seed[i] * 7), 2);
      alp[i] = a;
      siz[i] = baseSize[i] * (0.65 + 0.5 * Math.pow(t, 0.6)) * (flick[i] > 0 ? 0.85 + 0.3 * Math.sin(time * flick[i] * 0.7 + seed[i]) : 1);
    }
    active.length = w;
    if (alive > 0 || update._hadAlive) {
      pAttr.needsUpdate = true; cAttr.needsUpdate = true; sAttr.needsUpdate = true; aAttr.needsUpdate = true;
    }
    update._hadAlive = alive > 0;
  }

  return {
    points, group, burst, launch, show, spill, beads, bubbles, sparkle, update,
    get active() { return alive; },
    get pending() { return rockets.length + scheduled.length; },
  };
}
