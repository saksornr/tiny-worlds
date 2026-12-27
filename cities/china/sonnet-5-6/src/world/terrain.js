// The ground board itself: painted streets, carved river bed, the mountain, the strata on the
// sides of the diorama, its wooden plinth, and the tea table it all sits on.
import * as THREE from 'three';
import { rng, fbm, smooth } from '../util/rng.js';
import { Builder } from '../util/geo.js';
import { patch } from '../gfx/materials.js';
import { paintGround, woodTexture, plaqueTexture, fanTexture } from '../util/textures.js';
import { HW, HD, BASE_Y, WATER_Y, heightAt, waterSDF, mountainHeight, TEA, LAOZI } from './layout.js';

export const TABLE_Y = BASE_Y - 3.6;

export function buildGround() {
  const nx = 360, nz = 280;
  const pos = new Float32Array((nx + 1) * (nz + 1) * 3);
  const col = new Float32Array((nx + 1) * (nz + 1) * 3);
  const mix = new Float32Array((nx + 1) * (nz + 1));
  const uv = new Float32Array((nx + 1) * (nz + 1) * 2);
  const c = new THREE.Color();
  const cForest = [new THREE.Color('#4f7442'), new THREE.Color('#628449'), new THREE.Color('#3f6339'), new THREE.Color('#728d4c')];
  const cRock = new THREE.Color('#a39a86');
  const cTea = new THREE.Color('#7d9a48');
  const cSoil = new THREE.Color('#a3754c');
  const cBed = new THREE.Color('#55634c');
  let k = 0;
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++, k++) {
      const x = -HW + (i / nx) * HW * 2;
      const z = -HD + (j / nz) * HD * 2;
      const h = heightAt(x, z);
      pos.set([x, h, z], k * 3);
      uv.set([(x + HW) / (HW * 2), 1 - (z + HD) / (HD * 2)], k * 2);
      const slope = Math.hypot(heightAt(x + 0.4, z) - heightAt(x - 0.4, z), heightAt(x, z + 0.4) - heightAt(x, z - 0.4)) / 0.8;
      const m = smooth(0.12, 1.1, mountainHeight(x, z));
      const n = fbm(x * 0.13, z * 0.13);
      c.copy(cForest[Math.min(3, Math.floor(fbm(x * 0.21 + 5, z * 0.21) * 4.4))]);
      if (n > 0.6) c.lerp(cForest[3], 0.5);
      c.lerp(cRock, smooth(0.85, 1.6, slope));
      if (x > TEA.x0 + 2 && x < TEA.x1 - 2 && z < TEA.z1) c.lerp(slope > 0.6 ? cSoil : cTea, 0.85);
      if (Math.hypot(x - LAOZI.x, z - LAOZI.z) < 8 && h > 4) c.lerp(new THREE.Color('#b7ab8c'), 0.7 * smooth(8, 5.5, Math.hypot(x - LAOZI.x, z - LAOZI.z)));
      let mm = m;
      if (waterSDF(x, z) < 0) {
        c.copy(cBed);
        mm = 1;
      }
      col.set([c.r, c.g, c.b], k * 3);
      mix[k] = mm;
    }
  }
  const idx = new Uint32Array(nx * nz * 6);
  let t = 0;
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e = d + 1;
      idx.set([a, d, b, b, d, e], t);
      t += 6;
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aMix', new THREE.BufferAttribute(mix, 1));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();

  const mat = patch(new THREE.MeshStandardMaterial({ map: paintGround(), roughness: 0.95 }));
  const inner = mat.onBeforeCompile;
  mat.userData.key += '|terrain';
  mat.onBeforeCompile = (sh) => {
    inner(sh);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aMix; attribute vec3 color; varying float vMix; varying vec3 vTint;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMix = aMix; vTint = color;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vMix; varying vec3 vTint;')
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        float detail = mqNoise(vWPos.xz*2.6 + vWPos.y*1.3)*0.5 + mqNoise(vWPos.xz*0.8 + vWPos.y*3.0)*0.5;
        diffuseColor.rgb = mix(diffuseColor.rgb, vTint * (0.72 + 0.56*detail), vMix);
        diffuseColor.rgb *= 0.93 + 0.14*mqNoise(vWPos.xz*5.0);`,
      );
  };
  const mesh = new THREE.Mesh(g, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

/** cross-section of earth around the edge of the board + a glassy slice of river */
export function buildSides(materials) {
  const b = new Builder();
  const strata = [
    [0, 0.45, '#6b8a44'], [0.45, 1.6, '#8a5f3c'], [1.6, 3.2, '#a8774a'], [3.2, 4.6, '#76604c'], [4.6, 6.2, '#8d8274'], [6.2, 9, '#5f574e'],
  ];
  const glass = [];
  const edge = (from, to, out) => {
    const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const n = Math.ceil(len / 0.8);
    const P = (i) => [from[0] + ((to[0] - from[0]) * i) / n, from[1] + ((to[1] - from[1]) * i) / n];
    for (let i = 0; i < n; i++) {
      const [ax, az] = P(i), [cx, cz] = P(i + 1);
      const ha = heightAt(ax, az), hc = heightAt(cx, cz);
      const wet = waterSDF((ax + cx) / 2, (az + cz) / 2) < 0;
      let da = 0, dc = 0;
      for (const [s0, s1, color] of strata) {
        const top = (h, s) => Math.max(BASE_Y, h - s - (s ? fbm(ax * 0.15 + s, az * 0.15) * 0.7 : 0));
        const a0 = top(ha, s0), c0 = top(hc, s0);
        let a1 = top(ha, s1), c1 = top(hc, s1);
        if (s1 >= 9) a1 = c1 = BASE_Y;
        if (a0 <= BASE_Y && c0 <= BASE_Y) continue;
        // strata follow the surface; mountains show more rock underneath
        b.quad([ax, a0, az], [cx, c0, cz], [cx, c1, cz], [ax, a1, az], wet && !s0 ? '#6c6a55' : color);
        da = a1;
        dc = c1;
      }
      if (da > BASE_Y || dc > BASE_Y) b.quad([ax, da, az], [cx, dc, cz], [cx, BASE_Y, cz], [ax, BASE_Y, az], '#5f574e');
      if (wet) {
        const o = [out[0] * 0.04, out[1] * 0.04];
        glass.push(ax + o[0], WATER_Y, az + o[1], cx + o[0], WATER_Y, cz + o[1], cx + o[0], hc, cz + o[1],
          ax + o[0], WATER_Y, az + o[1], cx + o[0], hc, cz + o[1], ax + o[0], ha, az + o[1]);
      }
    }
  };
  // counter-clockwise seen from above, so the faces point outwards
  edge([-HW, HD], [HW, HD], [0, 1]);
  edge([HW, HD], [HW, -HD], [1, 0]);
  edge([HW, -HD], [-HW, -HD], [0, -1]);
  edge([-HW, -HD], [-HW, HD], [-1, 0]);
  // little fossils and pebbles in the strata
  for (let i = 0; i < 700; i++) {
    const front = rng() < 0.5;
    const x = front ? rng.range(-HW, HW) : rng() < 0.5 ? -HW : HW;
    const z = front ? (rng() < 0.7 ? HD : -HD) : rng.range(-HD, HD);
    const h = heightAt(x * 0.999, z * 0.999);
    b.ico(rng.range(0.1, 0.34), x, rng.range(BASE_Y + 0.3, h - 0.8), z, rng.pick(['#b8ab94', '#6d6258', '#c9b48a', '#4f4a44']), { sy: 0.7 });
  }
  const group = b.build(materials, { cast: false });
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.Float32BufferAttribute(glass, 3));
  const gm = new THREE.MeshBasicMaterial({ color: '#3d93a3', transparent: true, opacity: 0.52, side: THREE.DoubleSide, depthWrite: false });
  const slice = new THREE.Mesh(gg, gm);
  slice.name = 'waterSlice';
  group.add(slice);
  group.userData.glass = gm;
  return group;
}

export function buildPlinthAndTable(materials) {
  const group = new THREE.Group();
  // lacquered plinth with a brass trim
  const b = new Builder();
  const W = HW + 3.4, D = HD + 3.4;
  const lip = (y, h, grow, color, bkt) => {
    b.box((W + grow) * 2, h, 4.2, 0, y, D + grow - 2.1, color, { b: bkt, j: 0.01 });
    b.box((W + grow) * 2, h, 4.2, 0, y, -D - grow + 2.1, color, { b: bkt, j: 0.01 });
    b.box(4.2, h, (D + grow - 4.2) * 2, W + grow - 2.1, y, 0, color, { b: bkt, j: 0.01 });
    b.box(4.2, h, (D + grow - 4.2) * 2, -W - grow + 2.1, y, 0, color, { b: bkt, j: 0.01 });
  };
  b.box(W * 2 - 2, 3.2, D * 2 - 2, 0, BASE_Y - 1.65, 0, '#3a1d12', { b: 'gloss', j: 0.01 });
  lip(BASE_Y - 1.8, 3.1, 0, '#4a2416', 'gloss');
  lip(BASE_Y - 3.35, 0.5, 0.7, '#2e150c', 'gloss');
  lip(BASE_Y - 0.14, 0.28, 0.12, '#c59a45', 'metal');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.cyl(1, 1.2, 0.5, 14, sx * (W - 4), TABLE_Y + 0.25, sz * (D - 4), '#2a1209', { b: 'gloss' });
  group.add(b.build(materials));

  const plaqueMat = new THREE.MeshStandardMaterial({ map: plaqueTexture(), roughness: 0.32, metalness: 0.55 });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(27, 5.06), plaqueMat);
  plaque.position.set(0, BASE_Y - 1.2, D + 0.78);
  plaque.rotation.x = -0.07;
  group.add(plaque);

  // the table
  const wood = woodTexture();
  wood.repeat.set(5, 5);
  const tm = new THREE.MeshStandardMaterial({ map: wood, roughness: 0.55, color: '#e6d6c6', emissiveMap: wood, emissive: '#2a1a12' });
  const table = new THREE.Mesh(new THREE.CircleGeometry(470, 72), tm);
  table.rotation.x = -Math.PI / 2;
  table.position.y = TABLE_Y;
  table.receiveShadow = true;
  group.add(table);
  return group;
}

/** giant things on the table that remind you how small the city is */
export function buildTableThings(materials) {
  const b = new Builder();
  const lathe = (pts, x, y, z, color, o = {}) => {
    const g = new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), o.seg || 48);
    b.geo(g, new THREE.Matrix4().makeTranslation(x, y, z), color, { b: 'gloss', j: 0.004, ...o });
  };
  const Y = TABLE_Y;
  // a cup of 铁观音 Tieguanyin, still warm
  const tea = { x: -124, z: 42 };
  lathe([[0, 0], [11.5, 0], [16, 0.8], [17, 1.6], [16.4, 1.8], [11, 1], [0, 1]], tea.x, Y, tea.z, '#e9ece4');
  lathe([[0, 1], [5.5, 1], [6, 2], [9.8, 6], [11.2, 13], [11.5, 13.4], [10.7, 13.5], [9.3, 7], [5.6, 2.8], [0, 2.6]], tea.x, Y, tea.z, '#f2f4ee');
  lathe([[9.75, 5.9], [10.1, 6.9], [10.0, 7]], tea.x, Y, tea.z, '#2b5a9a');
  lathe([[10.95, 11.6], [11.2, 12.4]], tea.x, Y, tea.z, '#2b5a9a');
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * 6.283;
    b.torus(0.9, 0.2, tea.x + Math.cos(a) * 10.55, Y + 9.3 + (i % 2), tea.z + Math.sin(a) * 10.55, '#2b5a9a', { ry: -a + Math.PI / 2, b: 'gloss' });
  }
  b.cyl(10.1, 10.1, 0.2, 48, tea.x, Y + 10.6, tea.z, '#b98a22', { b: 'gloss' });
  b.sphere(1.3, tea.x + 3, Y + 10.6, tea.z - 2, '#58702a', { sy: 0.06, sx: 1.9, b: 'gloss', ry: 0.7 });

  // Zisha clay teapot
  const pot = { x: -127, z: -22 };
  const clay = '#8d3f27';
  lathe([[0, 0], [8, 0], [8.6, 1], [13, 5], [13.4, 10], [11, 14.5], [6, 16.4], [5.8, 16.6], [0, 16.6]], pot.x, Y, pot.z, clay);
  lathe([[5.8, 16.4], [6, 17.2], [3, 18.6], [1.4, 18.9], [1.2, 19.8], [2, 21], [1.2, 22], [0, 22.2]], pot.x, Y, pot.z, '#7c3521');
  let prev = [pot.x + 10, Y + 7, pot.z + 4];
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    const p = [pot.x + 10 + t * 11, Y + 7 + Math.pow(t, 1.6) * 9, pot.z + 4 + t * 4.4];
    b.rod(prev, p, 2.6 - t * 1.6, clay, { seg: 12, b: 'gloss', j: 0.004, rt: 2.45 - t * 1.6 });
    prev = p;
  }
  b.torus(6, 1.2, pot.x - 12.6, Y + 9.5, pot.z - 4.8, clay, { b: 'gloss', ry: -0.37, ts: 30, rs: 10, j: 0.004 });

  // the model-maker's brush, paints and tweezers
  b.rod([28, Y + 1.5, 100], [88, Y + 1.5, 84], 1.35, '#8a4f22', { seg: 14, b: 'gloss' });
  b.rod([88, Y + 1.5, 84], [95, Y + 1.5, 82.1], 1.7, '#c7ccd0', { seg: 14, b: 'metal' });
  b.rod([95, Y + 1.5, 82.1], [108, Y + 0.7, 78.6], 1.8, '#2b1c12', { seg: 14, rt: 0.12 });
  const paints = ['#b5472f', '#2f7b6e', '#e0a92f', '#2b5a9a', '#efe6d2'];
  paints.forEach((col, i) => {
    const x = 118 + (i % 2) * 13, z = -10 + i * 11.5;
    lathe([[0, 0], [5, 0], [5.3, 0.6], [5.3, 6.5], [4.4, 7.4], [4.4, 8]], x, Y, z, '#cfdbe0');
    b.cyl(4.2, 4.2, 0.3, 24, x, Y + 7.3, z, col, { b: 'gloss' });
    b.cyl(5.35, 5.35, 2.6, 24, x, Y + 3.2, z, col, { b: 'gloss', open: true });
  });
  b.rod([-70, Y + 0.6, 96], [-34, Y + 1.8, 90], 0.45, '#b9bfc4', { seg: 8, b: 'metal' });
  b.rod([-70, Y + 0.6, 96], [-34, Y + 0.6, 94.5], 0.45, '#b9bfc4', { seg: 8, b: 'metal' });

  // magnifying glass
  b.torus(13, 1.1, 118, Y + 1.2, -58, '#b88f3a', { rx: Math.PI / 2, b: 'metal', ts: 48, rs: 10 });
  b.rod([127, Y + 1.2, -48.5], [147, Y + 1.2, -27], 2.1, '#3a1d10', { seg: 14, b: 'gloss' });

  // a seal and its cinnabar paste
  b.box(8, 14, 8, -100, Y + 7, 86, '#d8c8a8', { b: 'gloss', ry: 0.4 });
  stoneSeal(b, -100, Y + 15.6, 86);
  lathe([[0, 0], [8, 0], [8.4, 3], [7, 3.4], [6.6, 2.4], [0, 2.4]], -80, Y, 96, '#e9ece4');
  b.cyl(6.5, 6.5, 0.4, 32, -80, Y + 2.6, 96, '#c32217', { b: 'gloss' });

  // coral blossoms that have drifted off the edge of the world
  for (let i = 0; i < 90; i++) {
    const a = rng() * 6.283, rr = rng.range(1.04, 1.42);
    const x = Math.cos(a) * HW * rr + rng.range(-8, 8), z = Math.sin(a) * HD * rr + rng.range(-8, 8);
    if (Math.abs(x) < HW + 6 && Math.abs(z) < HD + 6) continue;
    b.sphere(rng.range(0.9, 1.7), x, Y + 0.25, z, rng.pick(['#e0301c', '#f0481f', '#c42416']), { sx: 1.7, sy: 0.16, sz: 0.5, ry: rng() * 3, ws: 8, hs: 5 });
  }
  const group = b.build(materials);

  // an open folding fan
  const fan = new THREE.Mesh(new THREE.RingGeometry(12, 42, 40, 1, Math.PI * 0.08, Math.PI * 0.84), null);
  const uv = fan.geometry.attributes.uv, p = fan.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 84 + 0.5, p.getY(i) / 42);
  fan.material = new THREE.MeshStandardMaterial({ map: fanTexture(), roughness: 0.85, side: THREE.DoubleSide });
  fan.rotation.set(-Math.PI / 2, 0, -0.35);
  fan.position.set(46, Y + 0.45, -106);
  fan.receiveShadow = true;
  group.add(fan);
  const ribs = new Builder();
  ribs.push(46, Y + 0.7, -106, -0.35);
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * (0.08 + (0.84 * i) / 12);
    ribs.rod([0, 0, 0], [Math.cos(a) * 42.5, 0, -Math.sin(a) * 42.5], 0.45, '#6e4322', { seg: 5, b: 'gloss' });
  }
  ribs.sphere(1.2, 0, 0.3, 0, '#c59a45', { b: 'metal' });
  ribs.pop();
  group.add(ribs.build(materials));
  group.userData.teaSteam = new THREE.Vector3(tea.x, Y + 11.2, tea.z);
  group.userData.tea = tea;
  return group;
}

function stoneSeal(b, x, y, z) {
  b.sphere(2.3, x, y, z, '#b9a47f', { b: 'gloss', sy: 0.8 });
  b.sphere(1.3, x + 1, y + 1.8, z, '#a8926c', { b: 'gloss' });
  b.cone(0.5, 1.2, x + 1.5, y + 3, z - 0.6, '#a8926c', { b: 'gloss' });
  b.cone(0.5, 1.2, x + 1.5, y + 3, z + 0.6, '#a8926c', { b: 'gloss' });
  b.box(8.1, 0.6, 8.1, x, y - 8.3, z, '#c32217', { ry: 0.4, b: 'gloss' });
}
