// Incense smoke, tea steam, falling coral petals, clouds, rain, fireflies, fireworks,
// sky lanterns, boat wakes, camera flashes, glove puppets and the dragon in the teacup.
import * as THREE from 'three';
import { rng, clamp } from '../util/rng.js';
import { Builder } from '../util/geo.js';
import { softDot } from '../util/textures.js';
import { WATER_Y, waterSDF, heightAt, HW, HD } from '../world/layout.js';

/* ------------------------------------------------- generic soft point cloud */
export class Points {
  constructor(n, { additive = false } = {}) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    this.size = new Float32Array(n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 800 } },
      vertexShader: `attribute vec4 aColor; attribute float aSize; uniform float uScale; varying vec4 vC;
        void main(){ vC = aColor; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv;
        gl_PointSize = aSize * uScale / max(1.0, -mv.z); }`,
      fragmentShader: `varying vec4 vC; void main(){ vec2 p = gl_PointCoord*2.0-1.0; float d = dot(p,p);
        if (d>1.0) discard; float a = (1.0-d); a*=a; gl_FragColor = vec4(vC.rgb, vC.a*a); }`,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mesh = new THREE.Points(g, this.mat);
    this.mesh.frustumCulled = false;
  }
  set(i, x, y, z, size, r, g, b, a) {
    this.pos[i * 3] = x;
    this.pos[i * 3 + 1] = y;
    this.pos[i * 3 + 2] = z;
    this.size[i] = size;
    this.col[i * 4] = r;
    this.col[i * 4 + 1] = g;
    this.col[i * 4 + 2] = b;
    this.col[i * 4 + 3] = a;
  }
  commit() {
    const a = this.mesh.geometry.attributes;
    a.position.needsUpdate = a.aColor.needsUpdate = a.aSize.needsUpdate = true;
  }
}

/* ------------------------------------------------------------- smoke/steam */
export class Smoke {
  constructor(scene, emitters) {
    this.emitters = emitters;
    this.n = 700;
    this.pts = new Points(this.n);
    this.p = Array.from({ length: this.n }, () => ({ life: 0, age: 1 }));
    this.cursor = 0;
    this.acc = emitters.map(() => rng());
    scene.add(this.pts.mesh);
    this.boost = emitters.map(() => 0);
  }
  spawn(x, y, z, size, life = 3.5, rise = 0.75) {
    const q = this.p[this.cursor];
    this.cursor = (this.cursor + 1) % this.n;
    Object.assign(q, { x: x + rng.range(-0.15, 0.15) * size, y, z: z + rng.range(-0.15, 0.15) * size, size, life, age: 0, rise, w: rng() * 6 });
  }
  update(t, dt, light) {
    this.emitters.forEach((e, k) => {
      this.boost[k] = Math.max(0, this.boost[k] - dt);
      this.acc[k] += dt * e.rate * 6 * (this.boost[k] > 0 ? 5 : 1);
      while (this.acc[k] >= 1) {
        this.acc[k] -= 1;
        this.spawn(e.x, e.y, e.z, e.size, e.life ?? rng.range(3, 4.6), e.rise);
      }
    });
    const c = 0.55 + 0.45 * light;
    for (let i = 0; i < this.n; i++) {
      const q = this.p[i];
      if (q.age >= q.life) {
        this.pts.set(i, 0, -100, 0, 0, 0, 0, 0, 0);
        continue;
      }
      q.age += dt;
      q.y += q.rise * dt;
      q.x += (Math.sin(t * 0.9 + q.w + q.y) * 0.25 + 0.3) * dt;
      q.z += Math.cos(t * 0.7 + q.w) * 0.14 * dt;
      const u = q.age / q.life;
      const a = Math.sin(Math.min(1, u * 3.5) * Math.PI * 0.5) * (1 - u) * 0.34;
      this.pts.set(i, q.x, q.y, q.z, q.size * (0.35 + u * 1.5), c, c, c * 1.03, a);
    }
    this.pts.commit();
  }
}

/* --------------------------------------------------------------- petals */
export class Petals {
  constructor(scene, crowns, count = 1100) {
    this.crowns = crowns;
    const g = new THREE.PlaneGeometry(0.22, 0.11, 2, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.abs(p.getX(i)) * 0.4);
    g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.7, emissive: '#4a0802', emissiveIntensity: 0.6 });
    this.mesh = new THREE.InstancedMesh(g, m, count);
    this.mesh.frustumCulled = false;
    const col = new THREE.Color();
    this.p = [];
    for (let i = 0; i < count; i++) {
      this.mesh.setColorAt(i, col.set(rng.pick(['#f0341c', '#ff5126', '#d81f14', '#ff6a3a'])));
      this.p.push(this.make(true));
    }
    scene.add(this.mesh);
    this.d = new THREE.Object3D();
    this.gust = 0;
  }
  make(initial) {
    const c = rng.pick(this.crowns);
    const a = rng() * 6.283, r = Math.sqrt(rng()) * c.r;
    const x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r;
    const ground = Math.max(waterSDF(x, z) < 0 ? WATER_Y : heightAt(x, z), WATER_Y) + 0.06 + rng() * 0.04;
    const q = { x, y: c.y + rng.range(-0.8, 0.6), z, ground, ph: rng() * 6.3, spin: rng.range(1, 3), rest: 0, fall: rng.range(0.35, 0.75) };
    if (initial) {
      q.y = ground + rng() * (q.y - ground);
      if (rng() < 0.45) {
        q.y = ground;
        q.x += rng.range(-1.5, 2.5);
        q.rest = rng.range(2, 30);
        q.ground = Math.max(waterSDF(q.x, q.z) < 0 ? WATER_Y : heightAt(q.x, q.z), WATER_Y) + 0.07;
        q.y = q.ground;
      }
    }
    return q;
  }
  update(t, dt, wind) {
    const d = this.d;
    this.gust = Math.max(0, this.gust - dt);
    const w = (0.35 + 0.25 * Math.sin(t * 0.4)) * wind + this.gust * 1.5;
    for (let i = 0; i < this.p.length; i++) {
      let q = this.p[i];
      if (q.y <= q.ground + 0.01 && q.rest > 0) {
        q.rest -= dt;
        d.position.set(q.x, q.y, q.z);
        d.rotation.set(-Math.PI / 2, 0, q.ph);
        if (q.rest <= 0) q = this.p[i] = this.make(false);
      } else {
        q.y -= q.fall * dt;
        q.x += (w + Math.sin(t * 2 + q.ph) * 0.5) * dt;
        q.z += Math.cos(t * 1.6 + q.ph) * 0.35 * dt;
        if (q.y <= q.ground) {
          q.y = q.ground;
          if (!q.rest) q.rest = rng.range(4, 22);
        }
        d.position.set(q.x, q.y, q.z);
        d.rotation.set(t * q.spin + q.ph, q.ph + t * 0.7, Math.sin(t * 3 + q.ph));
      }
      d.updateMatrix();
      this.mesh.setMatrixAt(i, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* --------------------------------------------------------------- clouds */
export class Clouds {
  constructor(scene) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color('#ffffff') }, uShade: { value: new THREE.Color('#aab4d0') }, uOpacity: { value: 0.75 }, uSun: { value: new THREE.Vector3(0, 1, 0) } },
      vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 wp = modelMatrix*instanceMatrix*vec4(position,1.0);
        vN = normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); vV = cameraPosition - wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }`,
      fragmentShader: `uniform vec3 uColor, uShade, uSun; uniform float uOpacity; varying vec3 vN; varying vec3 vV;
        void main(){ vec3 n = normalize(vN); float f = max(dot(n, normalize(vV)), 0.0);
          float soft = smoothstep(0.05, 0.85, f);
          vec3 c = mix(uShade, uColor, smoothstep(-0.6, 0.8, dot(n, uSun)*0.5 + n.y*0.6));
          float near = smoothstep(14.0, 45.0, length(vV));
          gl_FragColor = vec4(c, soft*uOpacity*near); }`,
      transparent: true,
      depthWrite: false,
    });
    const geo = new THREE.IcosahedronGeometry(1, 3);
    this.clouds = [];
    const spots = [[-70, 25, -56], [-22, 30, -64], [16, 23, -52], [56, 33, -60], [84, 27, -34], [-86, 29, -4], [30, 40, -66], [-48, 19, -60], [70, 22, 44]];
    spots.forEach(([x, y, z], k) => {
      const n = k === 8 ? 8 : 15;
      const m = new THREE.InstancedMesh(geo, this.mat, n);
      const d = new THREE.Object3D();
      const s = k === 7 || k === 8 ? 0.6 : 1;
      for (let i = 0; i < n; i++) {
        const u = (i / (n - 1)) * 2 - 1;
        const r = (1 - Math.abs(u) * 0.6) * rng.range(1.6, 3) * s;
        d.position.set(u * 7 * s + rng.range(-1, 1), rng.range(-0.3, 0.8) * r * 0.5, rng.range(-2.2, 2.2) * s);
        d.scale.set(r, r * 0.66, r);
        d.updateMatrix();
        m.setMatrixAt(i, d.matrix);
      }
      m.position.set(x, y, z);
      m.userData = { speed: rng.range(0.25, 0.6), y };
      m.frustumCulled = false;
      m.renderOrder = 5;
      scene.add(m);
      this.clouds.push(m);
    });
  }
  update(t, dt) {
    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > HW + 22) c.position.x = -HW - 22;
      c.position.y = c.userData.y + Math.sin(t * 0.2 + c.userData.speed * 20) * 0.6;
    }
  }
}

/* ----------------------------------------------------------------- rain */
export class Rain {
  constructor(scene) {
    this.n = 2600;
    this.pos = new Float32Array(this.n * 6);
    this.d = [];
    for (let i = 0; i < this.n; i++) this.d.push([rng.range(-HW, HW), rng.range(0, 45), rng.range(-HD, HD), rng.range(28, 40)]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.LineBasicMaterial({ color: '#cfe0f4', transparent: true, opacity: 0, depthWrite: false });
    this.mesh = new THREE.LineSegments(g, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.amount = 0;
    this.acc = 0;
    scene.add(this.mesh);
  }
  update(t, dt, on, wakes) {
    this.amount = clamp(this.amount + (on ? dt : -dt) * 0.7, 0, 1);
    this.mesh.visible = this.amount > 0.01;
    this.mat.opacity = this.amount * 0.42;
    if (!this.mesh.visible) return;
    for (let i = 0; i < this.n; i++) {
      const d = this.d[i];
      d[1] -= d[3] * dt;
      d[0] += 3 * dt;
      if (d[1] < 0) {
        d[1] += 45;
        d[0] = rng.range(-HW, HW);
      }
      this.pos.set([d[0], d[1], d[2], d[0] - 0.09, d[1] + 1.1, d[2]], i * 6);
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
    this.acc += dt * 60 * this.amount;
    while (this.acc > 1) {
      this.acc -= 1;
      for (let tries = 0; tries < 8; tries++) {
        const x = rng.range(-HW + 1, HW - 1), z = rng.range(-40, HD - 1);
        if (waterSDF(x, z) < -0.5) {
          wakes.spawn(x, WATER_Y + 0.02, z, 0.3);
          break;
        }
      }
    }
  }
}

/* --------------------------------------------------------- ripple rings */
export class Ripples {
  constructor(scene, n = 420) {
    const g = new THREE.RingGeometry(0.82, 1, 24);
    g.rotateX(-Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 1 }), n);
    this.mesh.frustumCulled = false;
    this.n = n;
    this.p = Array.from({ length: n }, () => ({ age: 9, life: 1 }));
    this.cursor = 0;
    this.d = new THREE.Object3D();
    this.col = new THREE.Color();
    for (let i = 0; i < n; i++) {
      this.d.scale.set(0, 0, 0);
      this.d.updateMatrix();
      this.mesh.setMatrixAt(i, this.d.matrix);
      this.mesh.setColorAt(i, this.col.setRGB(0, 0, 0));
    }
    scene.add(this.mesh);
  }
  spawn(x, y, z, s = 1) {
    const q = this.p[this.cursor];
    this.cursor = (this.cursor + 1) % this.n;
    Object.assign(q, { x, y, z, s, age: 0, life: 1.1 + s * 0.9 });
  }
  update(dt, light) {
    for (let i = 0; i < this.n; i++) {
      const q = this.p[i];
      if (q.age >= q.life) continue;
      q.age += dt;
      const u = Math.min(1, q.age / q.life);
      const r = q.s * (0.35 + u * 2.1);
      this.d.position.set(q.x, q.y, q.z);
      this.d.scale.setScalar(u >= 1 ? 0 : r);
      this.d.updateMatrix();
      this.mesh.setMatrixAt(i, this.d.matrix);
      const a = (1 - u) * 0.2 * (0.25 + 0.75 * light);
      this.mesh.setColorAt(i, this.col.setRGB(a, a * 1.05, a * 1.1));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
  }
}

/* -------------------------------------------------------------- fireflies */
export class Fireflies {
  constructor(scene) {
    this.pts = new Points(260, { additive: true });
    this.f = [];
    const spots = [[47, -20, 14], [-66, -10, 8], [-64, -44, 8], [-20, -48, 20], [30, -48, 18], [-46, -31, 6], [59, -29, 8], [-69, 20, 6]];
    for (let i = 0; i < 260; i++) {
      const [x, z, r] = spots[i % spots.length];
      const px = x + rng.range(-r, r), pz = z + rng.range(-r, r) * 0.7;
      this.f.push({ x: px, z: pz, y: Math.max(heightAt(px, pz), 0) + rng.range(0.4, 3), ph: rng() * 20, sp: rng.range(0.4, 1.1) });
    }
    scene.add(this.pts.mesh);
  }
  update(t, night) {
    this.pts.mesh.visible = night > 0.3;
    if (!this.pts.mesh.visible) return;
    this.f.forEach((f, i) => {
      const k = Math.max(0, Math.sin(t * f.sp * 2 + f.ph * 3));
      this.pts.set(
        i,
        f.x + Math.sin(t * f.sp * 0.6 + f.ph) * 1.4,
        f.y + Math.sin(t * f.sp + f.ph * 2) * 0.5,
        f.z + Math.cos(t * f.sp * 0.5 + f.ph) * 1.4,
        0.34, 2.2, 2.6, 0.7, k * night,
      );
    });
    this.pts.commit();
  }
}

/* -------------------------------------------------------------- fireworks */
export class Fireworks {
  constructor(scene, sound) {
    this.n = 4200;
    this.pts = new Points(this.n, { additive: true });
    this.p = Array.from({ length: this.n }, () => ({ age: 9, life: 1 }));
    this.cursor = 0;
    this.rockets = [];
    this.acc = 0;
    this.sound = sound;
    scene.add(this.pts.mesh);
  }
  launch(x = rng.range(-70, 45), z = rng.range(50, 68)) {
    this.rockets.push({ x, z, y: 0, vy: rng.range(24, 31), t: rng.range(0.9, 1.35), color: new THREE.Color().setHSL(rng.pick([0.0, 0.08, 0.13, 0.33, 0.55, 0.85, 0.95]), 0.95, 0.6), ring: rng() < 0.25 });
  }
  emit(x, y, z, vx, vy, vz, c, life, size) {
    const q = this.p[this.cursor];
    this.cursor = (this.cursor + 1) % this.n;
    Object.assign(q, { x, y, z, vx, vy, vz, r: c.r, g: c.g, b: c.b, age: 0, life, size });
  }
  burst(r) {
    const n = 170;
    const gold = new THREE.Color('#ffd27a');
    const tilt = rng.range(-0.7, 0.7);
    for (let i = 0; i < n; i++) {
      let dx, dy, dz;
      if (r.ring) {
        const a = (i / n) * 6.283;
        dx = Math.cos(a);
        dy = Math.sin(a) * Math.cos(tilt);
        dz = Math.sin(a) * Math.sin(tilt);
      } else {
        const u = rng() * 2 - 1, a = rng() * 6.283, k = Math.sqrt(1 - u * u);
        dx = k * Math.cos(a);
        dy = u;
        dz = k * Math.sin(a);
      }
      const sp = r.ring ? 14 : rng.range(7, 16);
      this.emit(r.x, r.y, r.z, dx * sp, dy * sp, dz * sp, i % 6 === 0 ? gold : r.color, rng.range(1.3, 2.4), rng.range(0.45, 0.75));
    }
    this.sound?.boom();
  }
  update(t, dt, on) {
    if (on) {
      this.acc += dt;
      if (this.acc > 0.75) {
        this.acc = rng.range(0, 0.3);
        this.launch();
      }
    }
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.t -= dt;
      r.y += r.vy * dt;
      r.vy -= 9 * dt;
      this.emit(r.x + rng.range(-0.1, 0.1), r.y, r.z, 0, -1, 0, r.color, 0.35, 0.5);
      if (r.t <= 0) {
        this.burst(r);
        this.rockets.splice(i, 1);
      }
    }
    for (let i = 0; i < this.n; i++) {
      const q = this.p[i];
      if (q.age >= q.life) {
        this.pts.set(i, 0, -100, 0, 0, 0, 0, 0, 0);
        continue;
      }
      q.age += dt;
      const drag = Math.exp(-dt * 1.3);
      q.vx *= drag; q.vy = q.vy * drag - 3.2 * dt; q.vz *= drag;
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
      const u = q.age / q.life;
      const a = (1 - u * u) * (u > 0.7 ? 0.6 + 0.4 * Math.sin(t * 40 + i) : 1);
      const grow = Math.min(1, 0.25 + q.age * 2.2); // sparks start as pinpoints, so a fresh burst never whites out
      this.pts.set(i, q.x, q.y, q.z, q.size * grow, q.r * 2, q.g * 2, q.b * 2, a * grow);
    }
    this.pts.commit();
  }
}

/* ------------------------------------------------------- sky lanterns 天灯 */
export class SkyLanterns {
  constructor(scene, n = 90) {
    const g = new THREE.CylinderGeometry(0.55, 0.34, 1.05, 10, 1, true);
    const m = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
    this.mesh = new THREE.InstancedMesh(g, m, n);
    this.mesh.frustumCulled = false;
    this.p = [];
    this.d = new THREE.Object3D();
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      this.p.push({ alive: false, delay: rng.range(0, 30) });
      this.d.scale.setScalar(0);
      this.d.updateMatrix();
      this.mesh.setMatrixAt(i, this.d.matrix);
      c.set(rng.pick(['#ff9a3c', '#ffb250', '#ff7a2a'])).multiplyScalar(2.2);
      this.mesh.setColorAt(i, c);
    }
    scene.add(this.mesh);
  }
  update(t, dt, on) {
    this.p.forEach((q, i) => {
      if (!q.alive) {
        if (!on) return;
        q.delay -= dt;
        if (q.delay > 0) return;
        Object.assign(q, { alive: true, x: rng.range(-70, 45), z: rng.range(34, 39), y: 0.8, vy: rng.range(1.1, 2.1), ph: rng() * 6.3, s: rng.range(0.7, 1.15) });
      }
      q.y += q.vy * dt;
      q.x += Math.sin(t * 0.3 + q.ph) * 0.5 * dt + 0.5 * dt;
      q.z -= (0.5 + Math.cos(t * 0.23 + q.ph) * 0.4) * dt;
      if (q.y > 60) {
        q.alive = false;
        q.delay = rng.range(0, 8);
      }
      this.d.position.set(q.x, q.y, q.z);
      this.d.rotation.set(Math.sin(t + q.ph) * 0.08, q.ph, Math.cos(t * 0.8 + q.ph) * 0.08);
      this.d.scale.setScalar(q.alive ? q.s * Math.min(1, q.y / 3) : 0);
      this.d.updateMatrix();
      this.mesh.setMatrixAt(i, this.d.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* ------------------------------------------------------------ photo flashes */
export class Flashes {
  constructor(scene) {
    const tex = softDot('rgba(255,255,255,1)', 'rgba(190,215,255,0)');
    this.list = Array.from({ length: 8 }, () => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(2.2, 2.2, 2.5), blending: THREE.AdditiveBlending, depthWrite: false }));
      s.visible = false;
      scene.add(s);
      return { s, t: 0 };
    });
    this.i = 0;
  }
  fire(x, y, z) {
    const f = this.list[this.i];
    this.i = (this.i + 1) % this.list.length;
    f.s.position.set(x, y, z);
    f.t = 0.16;
  }
  update(dt) {
    for (const f of this.list) {
      f.t -= dt;
      f.s.visible = f.t > 0;
      if (f.s.visible) f.s.scale.setScalar(0.85 * (f.t / 0.16) + 0.15);
    }
  }
}

/* -------------------------------------------------------------- 掌中木偶 */
export class Puppets {
  constructor(scene, materials, anchor, ry) {
    this.group = new THREE.Group();
    this.group.position.copy(anchor);
    this.group.rotation.y = ry;
    const make = (robe, hat) => {
      const b = new Builder();
      b.cone(0.3, 0.7, 0, 0.35, 0, robe, { seg: 10, b: 'gloss' });
      b.sphere(0.17, 0, 0.78, 0, '#f2cfae', { b: 'gloss' });
      b.sphere(0.02, -0.06, 0.8, 0.16, '#1a100c');
      b.sphere(0.02, 0.06, 0.8, 0.16, '#1a100c');
      b.cyl(0.16, 0.19, 0.12, 8, 0, 0.94, 0, hat, { b: 'metal' });
      b.sphere(0.06, 0, 1.06, 0, '#e8352a', { b: 'gloss' });
      for (const s of [-1, 1]) {
        b.rod([s * 0.12, 0.55, 0], [s * 0.38, 0.5, 0.14], 0.065, robe, { b: 'gloss' });
        b.rod([s * 0.14, 0.98, 0], [s * 0.34, 1.28, -0.05], 0.015, hat, { b: 'metal' });
      }
      b.rod([0.38, 0.5, 0.14], [0.62, 0.9, 0.2], 0.022, '#d8dde2', { b: 'metal' });
      const g = b.build(materials, { cast: false });
      this.group.add(g);
      return g;
    };
    this.a = make('#e0351f', '#e8b92f');
    this.b = make('#1f8a6a', '#d8d8dc');
    scene.add(this.group);
  }
  update(t) {
    const phase = (t * 0.32) % 3;
    const close = phase > 2 ? Math.sin((phase - 2) * Math.PI) : 0;
    const set = (p, side, k) => {
      p.position.set(side * (0.85 - close * 0.45) + Math.sin(t * 1.7 + k) * 0.22, Math.abs(Math.sin(t * 5 + k)) * 0.09 + (close > 0.6 ? 0.18 * Math.abs(Math.sin(t * 11 + k)) : 0), 0);
      p.rotation.set(Math.max(0, Math.sin(t * 0.9 + k * 2) - 0.6) * 0.7, -side * (0.4 + close * 0.9) + Math.sin(t * 1.3 + k) * 0.25, Math.sin(t * 3.1 + k) * 0.14);
    };
    set(this.a, -1, 0);
    set(this.b, 1, 2.1);
  }
}

/* --------------------------------------------------- the dragon in the tea */
export class SteamDragon {
  constructor(scene, origin) {
    this.origin = origin.clone();
    this.N = 420;
    this.extra = 260;
    this.pts = new Points(this.N + this.extra);
    this.pts.mesh.visible = false;
    this.pts.mesh.renderOrder = 8;
    scene.add(this.pts.mesh);
    const o = this.origin;
    this.curve = new THREE.CatmullRomCurve3(
      [o, [o.x + 4, o.y + 12, o.z - 2], [o.x + 22, 26, o.z + 14], [-52, 34, 44], [-8, 26, 28], [36, 34, 34], [68, 38, 0], [32, 40, -34], [-16, 36, -30], [-56, 34, -22], [-84, 40, 6], [-104, 34, 36], [o.x, o.y + 34, o.z], [o.x, o.y + 48, o.z]].map((p) =>
        Array.isArray(p) ? new THREE.Vector3(...p) : p.clone(),
      ),
      false,
      'centripetal',
    );
    this.len = this.curve.getLength();
    this.t = -1;
    this.a = new THREE.Vector3();
    this.tan = new THREE.Vector3();
  }
  start() {
    if (this.t >= 0) return false;
    this.t = 0;
    this.pts.mesh.visible = true;
    return true;
  }
  update(t, dt, light) {
    if (this.t < 0) return;
    this.t += dt;
    const head = this.t * 26; // distance travelled
    const body = 62;
    const c = 0.72 + 0.28 * light;
    const sample = (d, out) => {
      const u = clamp(d / this.len, 0, 1);
      this.curve.getPointAt(u, out);
      this.curve.getTangentAt(u, this.tan);
      const sx = -this.tan.z, sz = this.tan.x;
      const w = Math.sin(d * 0.28 - this.t * 5) * 2.2;
      out.x += sx * w;
      out.z += sz * w;
      out.y += Math.cos(d * 0.23 - this.t * 4) * 1.2;
      return out;
    };
    const fadeOut = clamp((this.len + body - head) / 60, 0, 1);
    for (let i = 0; i < this.N; i++) {
      const f = i / this.N;
      const d = head - f * body;
      if (d < 0 || d > this.len) {
        this.pts.set(i, 0, -100, 0, 0, 0, 0, 0, 0);
        continue;
      }
      sample(d, this.a);
      const girth = f < 0.1 ? 0.7 + f * 3 : 1 - (f - 0.1) * 0.85;
      if (i % 7 === 0) {
        // golden dorsal fins
        this.pts.set(i, this.a.x, this.a.y + 1.45 * girth, this.a.z, 1.25 * girth, 2.1 * c, 1.35 * c, 0.4 * c, 0.95 * fadeOut);
      } else {
        const scale = 1 + 0.3 * Math.sin((head - d) * 2.1); // rings of scales
        const jade = 0.86 + 0.14 * Math.sin((head - d) * 2.1);
        this.pts.set(i, this.a.x, this.a.y, this.a.z, 2.55 * girth * scale, c * jade * 0.88, c * jade, c * jade * 0.95, (0.6 - f * 0.3) * fadeOut);
      }
    }
    let k = this.N;
    const end = this.N + this.extra;
    const gold = [2.3 * c, 1.45 * c, 0.4 * c];
    const white = [c, c, c];
    const dirAt = (d, fwd, side) => {
      const h = sample(clamp(d, 0, this.len), new THREE.Vector3());
      const back = sample(clamp(d - 3, 0, this.len), new THREE.Vector3());
      fwd.copy(h).sub(back).normalize();
      side.set(-fwd.z, 0, fwd.x).normalize();
      return h;
    };
    const f = new THREE.Vector3(), side = new THREE.Vector3();
    const put = (o, fw, up, sd, size, col, a) => {
      if (k < end) this.pts.set(k++, o.x + f.x * fw + side.x * sd, o.y + f.y * fw + up, o.z + f.z * fw + side.z * sd, size, col[0], col[1], col[2], a * fadeOut);
    };
    // two pairs of clawed legs, paddling through the air
    [0.2, 0.6].forEach((at, n) => {
      const d = head - at * body;
      if (d < 0 || d > this.len) return;
      const o = dirAt(d, f, side);
      for (const sgn of [-1, 1]) {
        const swing = Math.sin(this.t * 7 + n * 2 + sgn) * 0.9;
        for (let j = 1; j <= 7; j++) {
          const u = j / 7;
          put(o, swing * u * u, -u * 2.6, sgn * (0.9 + u * 2), 1.25 - u * 0.45, white, 0.8);
        }
        for (const claw of [-0.6, 0, 0.6]) put(o, swing + 0.7, -3.1, sgn * (2.9 + claw), 0.55, gold, 1);
      }
    });
    // flame-shaped tail tuft
    const tail = head - body;
    if (tail > 0 && tail < this.len) {
      const o = dirAt(tail, f, side);
      for (let j = 0; j < 7; j++)
        for (let q = 1; q <= 4; q++) put(o, -q * 0.9, Math.sin(j + this.t * 6) * q * 0.35, (j - 3) * q * 0.3, 1.2 - q * 0.2, gold, 0.8);
    }
    // head: snout, jaw, red eyes, antlers, mane and whiskers
    const o = dirAt(clamp(head, 0, this.len), f, side);
    const S = 1.55;
    const hp = (fw, up, sd, size, col, a) => put(o, fw * S, up * S, sd * S, size * S, col, a);
    for (let j = 0; j < 22; j++) {
      const a = (j / 22) * Math.PI * 2;
      const wave = Math.sin(t * 9 + j * 1.7) * 0.25;
      hp(-1.3 - (j % 3) * 0.55, Math.sin(a) * 1.5 + wave, Math.cos(a) * 1.5, 1.15, gold, 0.75);
    }
    hp(0, 0, 0, 3.5, white, 0.95);
    hp(1.2, 0.05, 0, 2.6, white, 0.95);
    hp(2.3, -0.05, 0, 1.9, white, 0.95);
    hp(3.0, 0.15, 0, 1.0, gold, 1);
    hp(1.3, -1.0, 0, 1.3, white, 0.9);
    hp(2.2, -1.15, 0, 0.9, white, 0.9);
    hp(3.6 + Math.sin(t * 3) * 0.3, -0.7, 0, 0.9, [2.6 * c, 0.9 * c, 0.5 * c], 1); // the pearl
    for (const sgn of [-1, 1]) {
      hp(1.0, 0.85, sgn * 0.75, 0.95, [1.9, 0.14, 0.08], 1);
      for (let i = 1; i < 10; i++) hp(0.3 - i * 0.45, 1.0 + i * 0.36, sgn * (0.7 + i * 0.16), 0.75 - i * 0.04, gold, 1);
      for (let i = 1; i < 4; i++) hp(-1.0 - i * 0.3, 2.1 + i * 0.5, sgn * (1.2 + i * 0.02), 0.45, gold, 1);
      for (let i = 1; i < 14; i++) hp(2.7 - i * 0.45, -0.2 + Math.sin(t * 6 + i * 0.55) * i * 0.08, sgn * (0.6 + i * 0.27), 0.55 - i * 0.025, gold, 0.9);
    }
    while (k < end) this.pts.set(k++, 0, -100, 0, 0, 0, 0, 0, 0);
    this.pts.commit();
    if (head > this.len + body) {
      this.t = -1;
      this.pts.mesh.visible = false;
    }
  }
}
