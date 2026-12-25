// Atmosphere: cotton-ball clouds that cast shadows, drifting mist, falling
// petals, fireflies, sky lanterns and river lanterns at night, waterfall
// spray, teacup steam, incense smoke, butterflies and festival fireworks.
import * as THREE from 'three';
import { GeoBag, rng, blob, lerp, clamp, smoothstep, mat, softSprite, TAU } from './util.js';
import { getH, groundY } from './terrain.js';
import { RIVER, LAKE, POOL, PLAZA, ISLAND, BAMBOO, POND, GARDEN, WATERFALL, HERO } from './layout.js';
import { MAT } from './materials.js';
import { addRipple } from './water.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
function comp(m, x, y, z, rx, ry, rz, s) { _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(s, s, s); return m.compose(_p, _q, _s); }

export class Effects {
  constructor(scene, { blossoms = [], quality = 1, teacup = null, incense = null } = {}) {
    this.scene = scene; this.r = rng(4242); this.quality = quality;
    this.teacup = teacup; this.incense = incense;
    this.buildClouds();
    this.buildMist();
    this.buildPetals(blossoms);
    this.buildFireflies();
    this.buildSkyLanterns();
    this.buildRiverLanterns();
    this.buildSpray();
    this.buildButterflies();
    this.buildFireworks();
    this.festival = 0;
  }

  // ---- clouds: little cotton puffs hung over the diorama
  buildClouds() {
    this.cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, emissive: 0xffffff, emissiveIntensity: 0.12, flatShading: false });
    this.clouds = [];
    const r = this.r;
    for (let i = 0; i < 5; i++) {
      const bag = new GeoBag();
      const n = 5 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) {
        const g = blob(r.range(1.2, 2.2), 2, i * 10 + k, 0.18, 1.4, 0.75);
        g.translate((k - n / 2) * r.range(1.2, 1.7), r.range(-0.3, 0.6) + (k % 2) * 0.4, r.range(-0.9, 0.9));
        bag.add(g, 0xffffff);
      }
      const mesh = new THREE.Mesh(bag.build(), this.cloudMat);
      mesh.castShadow = true;
      const c = { mesh, a: (i / 5) * TAU + r.range(-0.3, 0.3), rad: r.range(16, 30), y: r.range(21, 26), speed: r.range(0.008, 0.016), s: r.range(0.5, 0.78), bob: r() * 10 };
      mesh.scale.setScalar(c.s);
      this.clouds.push(c); this.scene.add(mesh);
    }
  }
  // ---- mist sprites around mountain feet and over water
  buildMist() {
    const tex = softSprite('rgba(255,255,255,0.9)', 'rgba(255,255,255,0)', 128);
    this.mistMat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.25, color: 0xffffff, fog: true });
    this.mist = [];
    const spots = [[-18, -11, 3], [-10, -15, 2.8], [-1, -15, 3.5], [8, -16, 3.2], [18, -13, 2.6], [26, -8, 2], [-25, -4, 1.8], [11, 12, 0.6], [6, 15, 0.5], [16, 10, 0.5], [-8, -12, 1.2], [3, -18, 6], [-14, -17, 7], [20, -17, 5.5]];
    for (const [x, z, y] of spots) {
      const s = new THREE.Sprite(this.mistMat.clone());
      const sc = y > 4 ? 9 : 7;
      s.scale.set(sc * 1.6, sc * 0.6, 1);
      s.position.set(x, y + 0.8, z);
      s.userData = { x, z, y, ph: Math.random() * 10, high: y > 4 };
      this.mist.push(s); this.scene.add(s);
    }
  }
  // ---- falling petals
  buildPetals(blossoms) {
    const n = Math.round(220 * this.quality);
    const g = new THREE.PlaneGeometry(0.06, 0.045);
    const bag = new GeoBag(); bag.add(g, 0xf8c0d0);
    this.petalMesh = new THREE.InstancedMesh(bag.build(), MAT.worldDS, n);
    this.petalMesh.frustumCulled = false; this.petalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.petals = [];
    this.blossomSrc = blossoms.length ? blossoms : [{ x: 0, y: 1, z: 0, s: 1 }];
    for (let i = 0; i < n; i++) this.petals.push(this.spawnPetal({}, true));
    this.scene.add(this.petalMesh);
  }
  spawnPetal(p, initial = false) {
    const b = this.r.pick(this.blossomSrc);
    p.x = b.x + this.r.range(-0.8, 0.8); p.z = b.z + this.r.range(-0.8, 0.8);
    p.y = b.y + this.r.range(1.2, 2.2) * b.s;
    if (initial) p.y -= this.r() * 2;
    p.vx = 0; p.vz = 0; p.rot = this.r() * TAU; p.spin = this.r.range(1, 4); p.rest = 0; p.ph = this.r() * 10;
    return p;
  }
  // ---- fireflies
  buildFireflies() {
    const n = Math.round(150 * this.quality);
    const pos = new Float32Array(n * 3), pha = new Float32Array(n);
    this.ff = [];
    const zones = [[BAMBOO.x, BAMBOO.z, 5], [POND.x, POND.z, 4], [-8, -6, 4], [1, 12, 4], [18, 14, 4], [-14, -10, 3]];
    for (let i = 0; i < n; i++) {
      const z = this.r.pick(zones); const a = this.r() * TAU, d = Math.sqrt(this.r()) * z[2];
      const f = { cx: z[0] + Math.cos(a) * d, cz: z[1] + Math.sin(a) * d, ph: this.r() * 100, sp: this.r.range(0.2, 0.6) };
      f.cy = getH(f.cx, f.cz) + this.r.range(0.3, 1.4);
      this.ff.push(f); pha[i] = this.r() * 10;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('phase', new THREE.BufferAttribute(pha, 1));
    this.ffMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uNight: { value: 0 }, uScale: { value: 300 } },
      vertexShader: `attribute float phase; uniform float uTime; uniform float uScale; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          vA = pow(0.5 + 0.5 * sin(uTime * (1.5 + phase * 0.2) + phase * 7.0), 3.0);
          gl_PointSize = uScale * (0.05 + 0.03 * vA) / -mv.z; }`,
      fragmentShader: `uniform float uNight; varying float vA;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vec3(0.85, 1.0, 0.35) * (2.5 + vA * 4.0), a * a * uNight * (0.25 + vA)); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.ffPoints = new THREE.Points(g, this.ffMat);
    this.ffPoints.frustumCulled = false;
    this.scene.add(this.ffPoints);
  }
  // ---- sky lanterns (kongming lanterns) rising at night
  buildSkyLanterns() {
    const n = 26;
    const bag = new GeoBag();
    bag.add(new THREE.CylinderGeometry(0.17, 0.12, 0.34, 10, 1, true).translate(0, 0.17, 0), 0xffb060, { glow: 1 });
    bag.add(new THREE.CircleGeometry(0.17, 10).rotateX(-Math.PI / 2).translate(0, 0.34, 0), 0xffa050, { glow: 0.8 });
    bag.add(new THREE.SphereGeometry(0.035, 6, 5), 0xfff0a0, { glow: 3 });
    this.skyLMesh = new THREE.InstancedMesh(bag.build(), MAT.worldDS, n);
    this.skyLMesh.frustumCulled = false; this.skyLMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.skyL = [];
    for (let i = 0; i < n; i++) this.skyL.push({ active: false, t: 0 });
    this.skyLTimer = 0;
    this.scene.add(this.skyLMesh);
  }
  launchSkyLantern(x, z) {
    const l = this.skyL.find((s) => !s.active);
    if (!l) return;
    l.active = true; l.x = x; l.z = z; l.y = groundY(x, z) + 0.5; l.t = 0; l.vx = this.r.range(-0.15, 0.15); l.vz = this.r.range(-0.2, 0.05); l.ph = this.r() * 10; l.s = this.r.range(0.8, 1.2);
  }
  // ---- river lanterns: paper lotus boats drifting downstream
  buildRiverLanterns() {
    const n = 18;
    const bag = new GeoBag();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; bag.add(new THREE.SphereGeometry(0.06, 5, 4).scale(0.5, 1, 0.3).translate(0, 0.05, 0), 0xf4a0c0, { matrix: mat(Math.cos(a) * 0.07, 0, Math.sin(a) * 0.07, 0.7, a + Math.PI / 2, 0) }); }
    bag.add(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 8).translate(0, 0.05, 0), 0xffd070, { glow: 2.5 });
    bag.add(new THREE.CircleGeometry(0.13, 10).rotateX(-Math.PI / 2), 0x4a8a3a);
    this.rlMesh = new THREE.InstancedMesh(bag.build(), MAT.world, n);
    this.rlMesh.frustumCulled = false; this.rlMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    // Precompute a centreline path from pool to lake.
    const pts = RIVER.map(([x, z]) => new THREE.Vector3(x, 0, z));
    pts.push(new THREE.Vector3(8, 0, 12), new THREE.Vector3(12, 0, 15), new THREE.Vector3(16, 0, 14));
    this.rlCurve = new THREE.CatmullRomCurve3(pts);
    this.rl = [];
    for (let i = 0; i < n; i++) this.rl.push({ u: i / n, off: this.r.range(-0.6, 0.6), ph: this.r() * 10, sp: this.r.range(0.008, 0.012) });
    this.scene.add(this.rlMesh);
  }
  // ---- spray, steam and smoke sprites
  buildSpray() {
    const tex = softSprite('rgba(255,255,255,0.8)', 'rgba(255,255,255,0)', 64);
    this.puffs = [];
    const addPuffs = (n, src, opts) => {
      for (let i = 0; i < n; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0, color: opts.color ?? 0xffffff, fog: true }));
        sp.userData = { src, life: opts.life, t: Math.random() * opts.life, ...opts };
        this.puffs.push(sp); this.scene.add(sp);
      }
    };
    const fall = new THREE.Vector3(WATERFALL.bottom[0], 0.2, POOL.z - POOL.r * 0.5);
    addPuffs(14, fall, { life: 2.6, rise: 0.5, spread: 0.9, size: [0.6, 2.2], op: 0.38 });
    if (this.teacup) addPuffs(16, this.teacup, { life: 6, rise: 1.8, spread: 1.2, size: [1.5, 5.5], op: 0.18, curl: 1 });
    if (this.incense) addPuffs(10, this.incense, { life: 4.5, rise: 0.45, spread: 0.12, size: [0.12, 0.7], op: 0.3, curl: 1, color: 0xdddddd });
  }
  // ---- butterflies
  buildButterflies() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.07, 0, 0.04, 0.06, 0, -0.04], 3));
    g.computeVertexNormals();
    const bag = new GeoBag(); bag.add(g, 0xffffff);
    const wing = bag.build();
    this.bfMesh = new THREE.InstancedMesh(wing, MAT.worldDS, 16);
    this.bfMesh.frustumCulled = false; this.bfMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const cols = [0xf2d24a, 0xf0f0f0, 0xe88a3a, 0x8ab8f0];
    this.bf = [];
    const zones = [[(GARDEN.x0 + GARDEN.x1) / 2, (GARDEN.z0 + GARDEN.z1) / 2], [1.5, 19], [14.5, -6], [-4, 16]];
    for (let i = 0; i < 8; i++) {
      const z = zones[i % zones.length];
      this.bf.push({ cx: z[0] + this.r.range(-2, 2), cz: z[1] + this.r.range(-2, 2), ph: this.r() * 10 });
      const c = new THREE.Color(cols[i % cols.length]);
      this.bfMesh.setColorAt(i * 2, c); this.bfMesh.setColorAt(i * 2 + 1, c);
    }
    this.scene.add(this.bfMesh);
  }
  // ---- fireworks
  buildFireworks() {
    const n = 900;
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), al = new Float32Array(n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('alpha', new THREE.BufferAttribute(al, 1));
    this.fwMat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 300 } },
      vertexShader: `attribute vec3 color; attribute float alpha; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uScale * 0.16 / -mv.z * (0.5 + alpha); }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * 4.0, a * vA); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.fwPoints = new THREE.Points(g, this.fwMat);
    this.fwPoints.frustumCulled = false;
    this.fw = Array.from({ length: n }, () => ({ life: 0 }));
    this.fwShells = [];
    this.scene.add(this.fwPoints);
  }
  launchFirework() {
    const x = LAKE.x + this.r.range(-5, 5), z = LAKE.z + this.r.range(-3, 4);
    this.fwShells.push({ x, z, y: 0.5, vy: this.r.range(10, 13), t: 0, fuse: this.r.range(1.0, 1.4), hue: this.r() });
  }
  burst(x, y, z, hue) {
    const c = new THREE.Color();
    const kind = this.r() < 0.3 ? 'ring' : 'peony';
    let made = 0;
    for (const p of this.fw) {
      if (p.life > 0) continue;
      const u = this.r() * 2 - 1, a = this.r() * TAU, s = Math.sqrt(1 - u * u);
      const sp = kind === 'ring' ? 4.2 : this.r.range(3.0, 4.5);
      p.x = x; p.y = y; p.z = z;
      if (kind === 'ring') { p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp * 0.4; p.vz = Math.sin(a) * sp; }
      else { p.vx = s * Math.cos(a) * sp; p.vy = u * sp; p.vz = s * Math.sin(a) * sp; }
      p.life = this.r.range(1.4, 2.2); p.max = p.life;
      c.setHSL((hue + this.r.range(-0.05, 0.05) + 1) % 1, 0.85, 0.6); p.r = c.r; p.g = c.g; p.b = c.b;
      if (++made > 150) break;
    }
  }

  update(dt, t, world) {
    const night = world.night;
    // clouds
    for (const c of this.clouds) {
      c.a += c.speed * dt;
      c.mesh.position.set(Math.cos(c.a) * c.rad, c.y + Math.sin(t * 0.2 + c.bob) * 0.4, Math.sin(c.a) * c.rad * 0.7 - 3);
      c.mesh.rotation.y = -c.a;
    }
    this.cloudMat.color.copy(world.cloudColor);
    this.cloudMat.emissive.copy(world.cloudColor);
    this.cloudMat.emissiveIntensity = lerp(0.18, 0.05, night);
    // mist: heavier at dawn, dusk and night
    const mistK = 0.12 + 0.28 * world.twilight + 0.12 * night;
    for (const s of this.mist) {
      const u = s.userData;
      s.position.x = u.x + Math.sin(t * 0.05 + u.ph) * 1.5;
      const near = smoothstep(6, 22, s.position.distanceTo(world.camPos));
      s.material.opacity = mistK * near * (u.high ? 0.8 : 1) * (0.7 + 0.3 * Math.sin(t * 0.1 + u.ph));
      s.material.color.copy(world.mistColor);
    }
    // petals
    const wind = world.wind;
    this.petals.forEach((p, i) => {
      if (p.rest > 0) { p.rest -= dt; if (p.rest <= 0) this.spawnPetal(p); }
      else {
        p.vx = lerp(p.vx, 0.25 * wind + Math.sin(t * 0.7 + p.ph) * 0.15, dt);
        p.vz = lerp(p.vz, 0.12 * wind + Math.cos(t * 0.5 + p.ph) * 0.15, dt);
        p.x += p.vx * dt; p.z += p.vz * dt; p.y -= (0.22 + Math.sin(t * 2 + p.ph) * 0.08) * dt;
        p.rot += p.spin * dt;
        const gy = Math.max(groundY(p.x, p.z), 0.005);
        if (p.y <= gy + 0.01) { p.y = gy + 0.01; p.rest = this.r.range(3, 8); if (gy < 0.02) addRipple(p.x, p.z, 0.08, t); }
      }
      comp(_m, p.x, p.y, p.z, p.rest > 0 ? -Math.PI / 2 : p.rot, p.rot * 0.7, p.rest > 0 ? 0 : p.rot * 0.4, 1);
      this.petalMesh.setMatrixAt(i, _m);
    });
    this.petalMesh.instanceMatrix.needsUpdate = true;
    // fireflies
    const ffp = this.ffPoints.geometry.attributes.position.array;
    this.ff.forEach((f, i) => {
      ffp[i * 3] = f.cx + Math.sin(t * f.sp + f.ph) * 0.8 + Math.sin(t * 1.3 * f.sp + f.ph * 2) * 0.3;
      ffp[i * 3 + 1] = f.cy + Math.sin(t * 0.7 * f.sp + f.ph * 3) * 0.35;
      ffp[i * 3 + 2] = f.cz + Math.cos(t * 0.8 * f.sp + f.ph) * 0.8;
    });
    this.ffPoints.geometry.attributes.position.needsUpdate = true;
    this.ffMat.uniforms.uTime.value = t; this.ffMat.uniforms.uNight.value = smoothstep(0.4, 0.9, night);
    this.ffMat.uniforms.uScale.value = world.pointScale; this.fwMat.uniforms.uScale.value = world.pointScale;
    this.ffPoints.visible = night > 0.3;
    // sky lanterns
    this.skyLTimer -= dt;
    const rate = (night > 0.6 ? 0.25 : 0) + this.festival * 2.5;
    if (rate > 0 && this.skyLTimer <= 0) {
      this.skyLTimer = 1 / rate * this.r.range(0.6, 1.4);
      const spots = [[PLAZA.x, PLAZA.z], [ISLAND.x, ISLAND.z], [-0.4, 9], [-11, -4], [HERO.x, HERO.z + 3]];
      const s = this.r.pick(spots);
      this.launchSkyLantern(s[0] + this.r.range(-1.5, 1.5), s[1] + this.r.range(-1, 1));
    }
    this.skyL.forEach((l, i) => {
      if (!l.active) { this.skyLMesh.setMatrixAt(i, ZERO); return; }
      l.t += dt;
      l.y += (0.35 + Math.min(l.t * 0.08, 0.4)) * dt; l.x += (l.vx + 0.1 * wind) * dt; l.z += l.vz * dt;
      const fade = clamp((34 - l.y) / 8, 0, 1);
      if (l.y > 34) l.active = false;
      comp(_m, l.x + Math.sin(t * 0.8 + l.ph) * 0.2, l.y, l.z, Math.sin(t + l.ph) * 0.08, l.ph, 0, l.s * Math.min(1, l.t * 2) * fade);
      this.skyLMesh.setMatrixAt(i, _m);
    });
    this.skyLMesh.instanceMatrix.needsUpdate = true;
    // river lanterns (dusk and night)
    const rlOn = smoothstep(0.25, 0.6, night);
    this.rl.forEach((l, i) => {
      l.u += l.sp * dt * 0.35;
      if (l.u > 1) l.u -= 1;
      if (rlOn <= 0.01) { this.rlMesh.setMatrixAt(i, ZERO); return; }
      const p = this.rlCurve.getPointAt(l.u), tg = this.rlCurve.getTangentAt(l.u);
      const x = p.x - tg.z * l.off + Math.sin(t * 0.5 + l.ph) * 0.1, z = p.z + tg.x * l.off;
      const edge = smoothstep(0, 0.04, l.u) * smoothstep(1, 0.92, l.u);
      comp(_m, x, 0.01 + Math.sin(t * 1.5 + l.ph) * 0.01, z, 0, t * 0.2 + l.ph, 0, rlOn * edge * 1.1);
      this.rlMesh.setMatrixAt(i, _m);
    });
    this.rlMesh.instanceMatrix.needsUpdate = true;
    // puffs
    for (const sp of this.puffs) {
      const u = sp.userData;
      u.t += dt;
      if (u.t > u.life) { u.t = 0; u.ox = (Math.random() - 0.5) * u.spread; u.oz = (Math.random() - 0.5) * u.spread; }
      const k = u.t / u.life;
      const curl = u.curl ? Math.sin(k * 6 + t) * u.spread * 0.6 * k : 0;
      sp.position.set(u.src.x + (u.ox || 0) + curl + wind * k * 0.5, u.src.y + k * u.rise * u.life, u.src.z + (u.oz || 0));
      const s = lerp(u.size[0], u.size[1], k);
      sp.scale.set(s, s, 1);
      sp.material.opacity = u.op * Math.sin(k * Math.PI) * (1 - night * 0.5) * smoothstep(1.5, 6, sp.position.distanceTo(world.camPos));
      sp.material.color.copy(world.mistColor);
    }
    // butterflies (daytime)
    const day = 1 - night;
    this.bf.forEach((b, i) => {
      if (day < 0.3) { this.bfMesh.setMatrixAt(i * 2, ZERO); this.bfMesh.setMatrixAt(i * 2 + 1, ZERO); return; }
      const x = b.cx + Math.sin(t * 0.3 + b.ph) * 1.5 + Math.sin(t * 1.1 + b.ph) * 0.3;
      const z = b.cz + Math.cos(t * 0.27 + b.ph) * 1.5;
      const y = getH(x, z) + 0.5 + Math.sin(t * 2.3 + b.ph) * 0.2;
      const head = Math.atan2(Math.cos(t * 0.3 + b.ph), -Math.sin(t * 0.27 + b.ph));
      const flap = Math.sin(t * 22 + b.ph) * 1.1;
      this.bfMesh.setMatrixAt(i * 2, comp(_m, x, y, z, 0, head, flap, 1.2));
      this.bfMesh.setMatrixAt(i * 2 + 1, comp(_m, x, y, z, 0, head + Math.PI, -flap, 1.2).multiply(new THREE.Matrix4().makeScale(1, 1, -1)));
    });
    this.bfMesh.instanceMatrix.needsUpdate = true;
    // fireworks
    if (this.festival > 0) {
      this.festival = Math.max(0, this.festival - dt / 40);
      if (Math.random() < dt * 1.6) this.launchFirework();
    }
    for (let i = this.fwShells.length - 1; i >= 0; i--) {
      const s = this.fwShells[i];
      s.t += dt; s.y += s.vy * dt; s.vy -= 6 * dt;
      if (s.t > s.fuse) { this.burst(s.x, s.y, s.z, s.hue); world.events.push({ type: 'boom', x: s.x, z: s.z }); this.fwShells.splice(i, 1); }
    }
    const fp = this.fwPoints.geometry.attributes.position.array, fc = this.fwPoints.geometry.attributes.color.array, fa = this.fwPoints.geometry.attributes.alpha.array;
    let any = false;
    this.fw.forEach((p, i) => {
      if (p.life > 0) {
        any = true;
        p.life -= dt; p.vy -= 2.2 * dt; p.vx *= 1 - dt * 0.9; p.vy *= 1 - dt * 0.9; p.vz *= 1 - dt * 0.9;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        fp[i * 3] = p.x; fp[i * 3 + 1] = p.y; fp[i * 3 + 2] = p.z;
        fc[i * 3] = p.r; fc[i * 3 + 1] = p.g; fc[i * 3 + 2] = p.b;
        fa[i] = Math.max(0, p.life / p.max) * (0.6 + 0.4 * Math.sin(t * 30 + i));
      } else fa[i] = 0;
    });
    // shells as bright points too
    this.fwShells.forEach((s, k) => { const i = this.fw.length - 1 - k; fp[i * 3] = s.x; fp[i * 3 + 1] = s.y; fp[i * 3 + 2] = s.z; fc[i * 3] = 1; fc[i * 3 + 1] = 0.8; fc[i * 3 + 2] = 0.5; fa[i] = 1; any = true; });
    this.fwPoints.visible = any;
    if (any) { this.fwPoints.geometry.attributes.position.needsUpdate = true; this.fwPoints.geometry.attributes.color.needsUpdate = true; this.fwPoints.geometry.attributes.alpha.needsUpdate = true; }
  }
  startFestival() {
    this.festival = 1;
    for (let i = 0; i < 8; i++) setTimeout(() => this.launchSkyLantern(PLAZA.x + this.r.range(-3, 3), PLAZA.z + this.r.range(-1.5, 1.5)), i * 300);
    this.launchFirework();
  }
}
