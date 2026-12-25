import * as THREE from 'three';
import { WATER_LEVEL, PLACES, terrainHeight, waterSDF, WORLD_RADIUS } from './layout.js';
import { clamp, lerp, smoothstep, mulberry32, TAU } from './utils.js';
import { makeGlowTexture, makeCloudTexture } from './textures.js';

const V3 = THREE.Vector3;
const _dummy = new THREE.Object3D();
const _col = new THREE.Color();

/* ------------------------------------------------------------------ */
/*  Ambient life: birds, butterflies, fireflies, petals, incense smoke  */
/* ------------------------------------------------------------------ */

export function createAmbient(scene, anchors) {
  const rnd = mulberry32(9817);
  const group = new THREE.Group();
  group.name = 'ambient-life';
  scene.add(group);

  /* ---------------- Birds ---------------- */
  const birds = [];
  {
    const mat = new THREE.MeshStandardMaterial({ color: '#2c2825', roughness: 0.9, metalness: 0 });
    const wingGeoR = new THREE.PlaneGeometry(0.62, 0.2, 2, 1);
    wingGeoR.rotateX(-Math.PI / 2);
    wingGeoR.translate(0.31, 0, 0.0);
    const bodyGeo = new THREE.SphereGeometry(1, 7, 5);
    bodyGeo.scale(0.07, 0.06, 0.22);
    const tailGeo = new THREE.ConeGeometry(0.055, 0.2, 4);
    tailGeo.rotateX(-Math.PI / 2);
    const wingGeo = [wingGeoR, wingGeoR.clone().scale(-1, 1, 1)];

    const addBird = (cx, cz, r, h, speed, phase, size) => {
      const b = new THREE.Group();
      b.scale.setScalar(size);
      b.add(new THREE.Mesh(bodyGeo, mat));
      const tail = new THREE.Mesh(tailGeo, mat);
      tail.position.z = -0.24;
      b.add(tail);
      const wr = new THREE.Mesh(wingGeo[0], mat);
      wr.material.side = THREE.DoubleSide;
      const wl = new THREE.Mesh(wingGeo[1], mat);
      wr.position.y = 0.02; wl.position.y = 0.02;
      b.add(wr, wl);
      group.add(b);
      birds.push({ group: b, wr, wl, cx, cz, r, h, speed, phase, flap: 7.5 + rnd() * 3.2 });
    };
    // Gulls / swallows wheeling around the pagoda and over the pond
    addBird(-1.7, -8.1, 5.6, 12.6, 0.36, 0.2, 1.0);
    addBird(-1.7, -8.1, 6.8, 11.4, -0.29, 2.4, 0.9);
    addBird(-1.7, -8.1, 4.6, 13.6, 0.42, 4.1, 0.82);
    addBird(-3.6, 2.0, 7.4, 8.2, 0.22, 1.1, 0.95);
    addBird(-3.6, 2.0, 8.4, 9.0, -0.19, 3.6, 0.85);
    addBird(-10.2, 10.2, 4.2, 6.4, 0.34, 5.2, 0.8);
    addBird(7.0, 7.4, 5.0, 7.4, -0.26, 0.9, 0.76);
    addBird(8.8, -2.5, 3.8, 6.8, 0.3, 3.0, 0.72);
  }

  /* ---------------- Butterflies ---------------- */
  const butterflies = [];
  {
    const palette = ['#ffd35c', '#ff9fb8', '#fff3da', '#ffb35c', '#a9d6ff', '#ffc0cb', '#ffe08a'];
    const anchorsB = [
      [-7.15, 4.3, WATER_LEVEL + 0.55], [-5.3, 5.5, WATER_LEVEL + 0.6], [-3.8, 5.9, WATER_LEVEL + 0.55],
      [-7.9, 3.4, WATER_LEVEL + 0.5], [-2.2, 5.3, WATER_LEVEL + 0.5],
      [8.9, 10.25, 2.7], [7.3, 11.3, 2.45], [6.0, 8.9, 2.5], [10.4, 9.6, 2.2],
      [0.25, 14.0, 2.4], [12.15, 0.15, 3.1], [-1.2, 13.5, 2.3], [-10.6, 7.4, 2.5], [8.2, -2.4, 4.0],
    ];
    const wingGeoL = new THREE.PlaneGeometry(0.105, 0.15, 1, 1);
    wingGeoL.rotateX(-Math.PI / 2);
    wingGeoL.translate(0.06, 0, 0);
    const wingGeoR = wingGeoL.clone().scale(-1, 1, 1);
    anchorsB.forEach(([cx, cz, y], i) => {
      const color = palette[i % palette.length];
      const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
      const g = new THREE.Group();
      const wl = new THREE.Mesh(wingGeoL, mat);
      const wr = new THREE.Mesh(wingGeoR, mat);
      g.add(wl, wr);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.11, 5), new THREE.MeshBasicMaterial({ color: '#2a231e' }));
      body.rotation.x = Math.PI / 2;
      g.add(body);
      group.add(g);
      butterflies.push({
        group: g, wl, wr, cx, cz, y,
        rx: 0.5 + rnd() * 0.6, rz: 0.45 + rnd() * 0.55, sp: 0.45 + rnd() * 0.5, ph: rnd() * TAU,
        flap: 11 + rnd() * 6, bob: 0.12 + rnd() * 0.16,
      });
    });
  }

  /* ---------------- Fireflies ---------------- */
  let fireflies = null;
  {
    const N = 160;
    const base = new Float32Array(N * 3);
    const pos = new Float32Array(N * 3);
    const meta = [];
    let guard = 0;
    for (let i = 0; i < N;) {
      guard++;
      if (guard > 6000) break;
      const a = rnd() * TAU, r = 4 + Math.sqrt(rnd()) * 12.2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const s = waterSDF(x, z);
      if (s > 0.25) {
        // over water only near lotus pond, not channels
        if (x > 1.5) continue;
      } else if (s < -0.2) {
        // land: avoid high mountain (fireflies like moist low gardens)
        if (terrainHeight(x, z) > 2.7) continue;
      } else continue;
      const gy = s > 0 ? WATER_LEVEL : terrainHeight(x, z);
      base[i * 3] = x; base[i * 3 + 1] = gy + 0.3 + rnd() * 1.15; base[i * 3 + 2] = z;
      pos[i * 3] = x; pos[i * 3 + 1] = base[i * 3 + 1]; pos[i * 3 + 2] = z;
      meta.push({ ph: rnd() * TAU, sp: 0.35 + rnd() * 0.6, amp: 0.3 + rnd() * 0.5, r: 0.2 + rnd() * 0.35 });
      i++;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: makeGlowTexture('rgba(255,252,214,1)', 'rgba(255,200,90,0)'),
      color: '#ffe08a', size: 0.17, sizeAttenuation: true, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.renderOrder = 7;
    pts.name = 'fireflies';
    group.add(pts);
    fireflies = { pts, geo, mat, base, pos, meta, count: meta.length };
  }

  /* ---------------- Drifting blossom & maple petals ---------------- */
  let petals = null;
  {
    const N = 72;
    const list = anchors?.blossom?.length ? anchors.blossom : [{ x: 8.9, z: 10.25, y: 2.6, r: 1.6 }];
    const maples = anchors?.maple?.length ? anchors.maple : [{ x: -8.9, z: -7.4, y: 4.0, r: 1.4 }];
    const geo = new THREE.PlaneGeometry(0.075, 0.048);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
    const mesh = new THREE.InstancedMesh(geo, mat, N);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.renderOrder = 6;
    mesh.name = 'petals';
    group.add(mesh);
    const blossomCols = ['#ffc2d4', '#ffdbe6', '#ffa8c0', '#fff0f4', '#ffb7cc'];
    const mapleCols = ['#e56a35', '#f09340', '#d04b2e', '#f4b356'];
    const items = [];
    for (let i = 0; i < N; i++) {
      const useMaple = i % 4 === 0;
      const anc = useMaple ? maples[Math.floor(rnd() * maples.length)] : list[Math.floor(rnd() * list.length)];
      const isMaple = useMaple;
      const it = {
        anc, isMaple, x: 0, y: 0, z: 0, rx: rnd() * TAU, ry: rnd() * TAU, rz: rnd() * TAU,
        vrx: (rnd() - 0.5) * 3.2, vry: (rnd() - 0.5) * 1.8, vrz: (rnd() - 0.5) * 3.2,
        fall: 0.16 + rnd() * 0.2, drift: 0.18 + rnd() * 0.26, sway: 0.3 + rnd() * 0.45, ph: rnd() * TAU, s: 0.65 + rnd() * 0.75,
      };
      items.push(it);
      _col.set(isMaple ? mapleCols[Math.floor(rnd() * mapleCols.length)] : blossomCols[Math.floor(rnd() * blossomCols.length)]);
      mesh.setColorAt(i, _col);
    }
    mesh.instanceColor.needsUpdate = true;
    const respawn = (it) => {
      const a = rnd() * TAU, r = Math.sqrt(rnd()) * it.anc.r * 1.25;
      it.x = it.anc.x + Math.cos(a) * r;
      it.z = it.anc.z + Math.sin(a) * r;
      it.y = it.anc.y + (rnd() - 0.25) * 0.8;
    };
    for (const it of items) { respawn(it); it.y -= rnd() * 0.9; }
    petals = { mesh, items, count: N, respawn };
  }

  /* ---------------- Incense wisps ---------------- */
  const wisps = [];
  {
    const tex = [makeCloudTexture(31), makeCloudTexture(47)];
    const sources = [
      { x: -1.7, y: 6.6, z: -4.45, n: 3, spread: 0.05, wind: 0.18, scale: 0.5 },
      { x: -8.75, y: 2.15, z: 9.05, n: 2, spread: 0.04, wind: 0.16, scale: 0.46 },
      { x: 7.25, y: 3.0, z: -1.35, n: 2, spread: 0.03, wind: 0.14, scale: 0.4 },
    ];
    for (const src of sources) {
      for (let i = 0; i < src.n; i++) {
        const mat = new THREE.SpriteMaterial({
          map: tex[i % tex.length], color: '#fff6ea', transparent: true, opacity: 0, depthWrite: false, fog: false,
        });
        const sp = new THREE.Sprite(mat);
        sp.position.set(src.x, src.y, src.z);
        group.add(sp);
        wisps.push({
          sprite: sp, mat, src, ph: i / src.n + rnd() * 0.12, speed: 0.16 + rnd() * 0.06,
          sway: 0.06 + rnd() * 0.06, ox: (rnd() - 0.5) * 0.04, oz: (rnd() - 0.5) * 0.04, maxO: 0.2 + rnd() * 0.08,
        });
      }
    }
  }

  /* ---------------- Update ---------------- */
  function update(time, dt, state) {
    // birds
    for (const b of birds) {
      const a = b.phase + time * b.speed;
      const x = b.cx + Math.cos(a) * b.r;
      const z = b.cz + Math.sin(a) * b.r * 0.82;
      const y = b.h + Math.sin(time * 0.55 + b.phase * 2.0) * 0.45;
      b.group.position.set(x, y, z);
      const dir = Math.sign(b.speed);
      b.group.rotation.y = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * 0.82 * dir);
      b.group.rotation.z = -dir * 0.22;
      const f = Math.sin(time * b.flap + b.phase * 3.0);
      b.wr.rotation.z = 0.12 + f * 0.55;
      b.wl.rotation.z = -0.12 - f * 0.55;
    }
    // butterflies (only in daylight; roost gently at night by slowing)
    const dayness = 1 - smoothstep(0.35, 0.95, state.night);
    for (const b of butterflies) {
      const a = time * b.sp + b.ph;
      const x = b.cx + Math.sin(a) * b.rx + Math.sin(a * 2.3 + b.ph) * 0.22;
      const z = b.cz + Math.cos(a * 0.8 + b.ph) * b.rz;
      const y = b.y + Math.sin(time * 2.1 + b.ph) * b.bob + Math.cos(a * 1.7) * 0.14;
      b.group.position.set(x, y, z);
      b.group.rotation.y = a * 0.9 + b.ph;
      const fl = Math.sin(time * b.flap + b.ph) * (0.25 + 0.6 * dayness);
      b.wl.rotation.z = 0.25 + fl;
      b.wr.rotation.z = -0.25 - fl;
      b.group.visible = dayness > 0.05;
    }
    // fireflies
    if (fireflies) {
      const op = clamp(state.fireflies * 1.15, 0, 1) * 0.92;
      fireflies.mat.opacity = op;
      fireflies.pts.visible = op > 0.02;
      if (fireflies.pts.visible) {
        const { base, pos, meta } = fireflies;
        for (let i = 0; i < fireflies.count; i++) {
          const m = meta[i];
          const t = time * m.sp + m.ph;
          pos[i * 3] = base[i * 3] + Math.sin(t) * m.amp + Math.sin(t * 2.3 + m.ph) * m.amp * 0.3;
          pos[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 1.6 + m.ph * 2.0) * 0.22;
          pos[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.8) * m.amp + Math.cos(t * 1.9) * m.amp * 0.25;
        }
        fireflies.geo.attributes.position.needsUpdate = true;
        // twinkle by modulating size subtly
        fireflies.mat.size = 0.16 + Math.sin(time * 2.2) * 0.022;
      }
    }
    // petals
    if (petals) {
      const { items, mesh, respawn } = petals;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const wind = 0.24 + 0.12 * Math.sin(time * 0.3 + it.ph);
        it.x += (wind + Math.sin(time * 1.3 + it.ph) * it.sway * 0.5) * dt;
        it.z += Math.cos(time * 0.9 + it.ph * 1.7) * it.sway * 0.4 * dt;
        it.y -= it.fall * (0.8 + 0.35 * Math.sin(time * 2.0 + it.ph)) * dt;
        it.rx += it.vrx * dt * 0.6; it.ry += it.vry * dt; it.rz += it.vrz * dt * 0.6;
        const ground = waterSDF(it.x, it.z) > 0 ? WATER_LEVEL + 0.02 : terrainHeight(it.x, it.z) + 0.02;
        if (it.y < ground || Math.hypot(it.x, it.z) > WORLD_RADIUS + 0.6) {
          respawn(it);
        }
        _dummy.position.set(it.x, it.y, it.z);
        _dummy.rotation.set(it.rx, it.ry, it.rz);
        _dummy.scale.set(it.s, 1, it.s);
        _dummy.updateMatrix();
        mesh.setMatrixAt(i, _dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    // incense
    for (const w of wisps) {
      const life = ((time * w.speed + w.ph) % 1 + 1) % 1;
      const s = w.src.scale * (0.45 + life * 1.5);
      w.sprite.scale.set(s, s * 1.25, 1);
      w.sprite.position.set(
        w.src.x + w.ox + Math.sin(time * 0.7 + w.ph * 9.0) * w.sway * (0.3 + life) + w.src.wind * life * 1.6,
        w.src.y + life * 1.25,
        w.src.z + w.oz + Math.cos(time * 0.6 + w.ph * 7.0) * w.sway * (0.3 + life),
      );
      w.mat.rotation = 0.4 * life + w.ph * 6.0;
      w.mat.opacity = Math.sin(Math.PI * Math.pow(life, 0.8)) * w.maxO * (0.75 + 0.25 * (1 - state.night * 0.3));
    }
  }

  return { group, birds, butterflies, fireflies, petals, wisps, update };
}

export { V3 };
