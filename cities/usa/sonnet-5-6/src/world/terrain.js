import * as THREE from 'three';
import { BOARD, GROUND, heightAt, shoreZ, hillZ, creekDistance } from './layout.js';
import { noise2, fbm, clamp, smooth, makeRand } from '../core/util.js';
import { groundMat, staticMat } from '../core/materials.js';
import { Builder } from '../core/builder.js';
import { canvasTexture, SERIF } from '../core/textures.js';

const col = (hex) => new THREE.Color(hex);
const C = {
  seaSand: col('#8b8566'), seaDeep: col('#33505a'), seaRock: col('#4d5a55'),
  shore: col('#57534a'), gravel: col('#8d877b'), gravel2: col('#9a9284'),
  grass: col('#5b7a3c'), grass2: col('#6f8c44'), forest: col('#39552f'), forest2: col('#2f4a2e'),
  rock: col('#77736b'), rock2: col('#5f5d58'), moss: col('#5d6d3b'),
  alpine: col('#8a9a60'), snow: col('#eef3f7'), river: col('#6d6a5e'),
};

export function buildTerrain() {
  const nx = 208, nz = 172;
  const w = BOARD.x1 - BOARD.x0, d = BOARD.z1 - BOARD.z0;
  const hs = new Float32Array((nx + 1) * (nz + 1));
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      hs[j * (nx + 1) + i] = heightAt(BOARD.x0 + (i / nx) * w, BOARD.z0 + (j / nz) * d);
    }
  }
  const pos = [], colors = [];
  const tmp = new THREE.Color();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), n = new THREE.Vector3();

  const faceColor = () => {
    const x = (a.x + b.x + c.x) / 3, y = (a.y + b.y + c.y) / 3, z = (a.z + b.z + c.z) / 3;
    e1.subVectors(b, a);
    e2.subVectors(c, a);
    n.crossVectors(e1, e2).normalize();
    const v = noise2(x * 0.23, z * 0.23);
    const v2 = fbm(x * 0.06 + 3, z * 0.06);
    const creek = creekDistance(x, z);
    if (y < -0.3) {
      tmp.copy(C.seaSand).lerp(C.seaDeep, smooth(1, 11, -y));
      if (v > 0.62) tmp.lerp(C.seaRock, 0.6);
    } else if (creek.d < 3.6 && z < 6 && creek.level > -1 && y < creek.level + 1.6) {
      tmp.copy(C.river).lerp(C.rock2, v);
    } else if (y < 1.7 && shoreZ(x) - z < 2.4) {
      tmp.copy(C.shore).lerp(C.rock2, v);
    } else if (y < GROUND + 0.25 && z > hillZ(x) - 0.5 && x > -106 && x < 62) {
      tmp.copy(C.gravel).lerp(C.gravel2, v);
    } else if (n.y < 0.62) {
      tmp.copy(C.rock).lerp(C.rock2, v);
      if (v2 > 0.5 && y < 30) tmp.lerp(C.moss, 0.7);
    } else if (y > 36 + v * 8) {
      tmp.copy(C.snow);
    } else if (y > 28) {
      tmp.copy(C.alpine).lerp(C.rock, smooth(0.45, 0.65, v2));
    } else if (y < 3.2) {
      tmp.copy(C.grass).lerp(C.grass2, v);
    } else {
      tmp.copy(C.forest).lerp(C.forest2, v).lerp(C.grass, smooth(0.52, 0.7, v2));
    }
    const jitter = 0.94 + noise2(x * 1.7, z * 1.7) * 0.12;
    return tmp.multiplyScalar(jitter);
  };

  const vert = (i, j, out) => out.set(BOARD.x0 + (i / nx) * w, hs[j * (nx + 1) + i], BOARD.z0 + (j / nz) * d);
  const emit = () => {
    const color = faceColor();
    for (const p of [a, b, c]) {
      pos.push(p.x, p.y, p.z);
      colors.push(color.r, color.g, color.b);
    }
  };
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      // alternate diagonals for a less mechanical facet pattern
      if ((i + j) % 2) {
        vert(i, j, a); vert(i, j + 1, b); vert(i + 1, j, c); emit();
        vert(i + 1, j, a); vert(i, j + 1, b); vert(i + 1, j + 1, c); emit();
      } else {
        vert(i, j, a); vert(i, j + 1, b); vert(i + 1, j + 1, c); emit();
        vert(i, j, a); vert(i + 1, j + 1, b); vert(i + 1, j, c); emit();
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, groundMat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

/** The cut faces of the diorama block: soil and rock strata. */
export function buildSkirt() {
  const bands = [
    [0.0, '#5a4633'], [1.4, '#7a5e42'], [4.5, '#8d7458'], [8, '#66594c'],
    [12, '#7d6a55'], [16.5, '#4f463e'], [21, '#5e5248'], [99, '#3f3832'],
  ];
  const pos = [], colors = [];
  const c = new THREE.Color();
  const quad = (p0, p1, p2, p3, color) => {
    for (const p of [p0, p1, p2, p0, p2, p3]) {
      pos.push(...p);
      colors.push(color.r, color.g, color.b);
    }
  };
  const edge = (ax, az, bx, bz, steps) => {
    for (let i = 0; i < steps; i++) {
      const x0 = ax + ((bx - ax) * i) / steps, z0 = az + ((bz - az) * i) / steps;
      const x1 = ax + ((bx - ax) * (i + 1)) / steps, z1 = az + ((bz - az) * (i + 1)) / steps;
      const h0 = heightAt(x0, z0), h1 = heightAt(x1, z1);
      // strata follow a gentle wave so they read like real geology
      let prev0 = h0, prev1 = h1;
      for (let k = 0; k < bands.length; k++) {
        const wob0 = (noise2(x0 * 0.05 + k * 9, z0 * 0.05) - 0.5) * 3;
        const wob1 = (noise2(x1 * 0.05 + k * 9, z1 * 0.05) - 0.5) * 3;
        const depth = bands[k + 1] ? bands[k + 1][0] : 99;
        const y0 = clamp(Math.max(h0, 1) - depth + wob0, BOARD.base, prev0);
        const y1 = clamp(Math.max(h1, 1) - depth + wob1, BOARD.base, prev1);
        c.set(bands[k][1]).multiplyScalar(0.92 + noise2(x0 * 0.8, k * 3.7) * 0.16);
        quad([x0, y0, z0], [x1, y1, z1], [x1, prev1, z1], [x0, prev0, z0], c);
        prev0 = y0;
        prev1 = y1;
      }
    }
  };
  edge(BOARD.x0, BOARD.z1, BOARD.x1, BOARD.z1, 208); // front
  edge(BOARD.x1, BOARD.z1, BOARD.x1, BOARD.z0, 172); // right
  edge(BOARD.x1, BOARD.z0, BOARD.x0, BOARD.z0, 208); // back
  edge(BOARD.x0, BOARD.z0, BOARD.x0, BOARD.z1, 172); // left
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, staticMat);
}

/** Walnut frame, brass nameplate, the maker's table and the things left on it. */
export function buildTable() {
  const group = new THREE.Group();
  const rand = makeRand(99);
  const b = new Builder();
  const W = BOARD.x1 - BOARD.x0, D = BOARD.z1 - BOARD.z0;
  const base = BOARD.base;
  // plinth: two stepped walnut slabs
  b.box(0, base - 3.2, 0, W + 4, 3.2, D + 4, '#4a2e1f');
  b.box(0, base - 5.2, 0, W + 9, 2, D + 9, '#3a2318');
  // brass corner caps
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      b.box(sx * (W / 2 + 1.2), base - 3.25, sz * (D / 2 + 1.2), 4, 3.35, 4, '#b8903f');
    }
  }
  const tableY = base - 5.2;

  // --- things the model-maker left behind --------------------------------
  // coffee mug
  const mx = 138, mz = 52;
  b.cyl(mx, tableY, mz, 10, 9, 22, '#c7462f', 24);
  b.cyl(mx, tableY + 21.2, mz, 9, 9, 1, '#3b2012', 24);
  b.cyl(mx, tableY + 9, mz, 9.72, 9.62, 4.5, '#f2e8d5', 24);
  for (let i = 0; i <= 8; i++) {
    const a0 = -Math.PI / 2 + (i / 8) * Math.PI, a1 = -Math.PI / 2 + ((i + 1) / 8) * Math.PI;
    if (i === 8) break;
    b.beam([mx + 9 + Math.cos(a0) * 7, tableY + 11 + Math.sin(a0) * 7, mz],
      [mx + 9 + Math.cos(a1) * 7, tableY + 11 + Math.sin(a1) * 7, mz], 2.4, '#c7462f');
  }
  // paint pots
  [['#2f6d8c', -142, 40], ['#d9a62e', -132, 56], ['#3f7a48', -146, 62]].forEach(([c, x, z]) => {
    b.cyl(x, tableY, z, 5, 5, 8, '#cfd6d8', 16);
    b.cyl(x, tableY + 8, z, 5.3, 5.3, 1.4, '#9aa3a6', 16);
    b.cyl(x, tableY + 2, z, 5.08, 5.08, 4, c, 16);
  });
  // paint brush
  b.beam([-150, tableY + 1.4, 20], [-122, tableY + 1.4, -18], 2.2, '#c89257');
  b.beam([-122, tableY + 1.4, -18], [-118.5, tableY + 1.4, -22.8], 2.6, '#c6cbce');
  b.beam([-118.5, tableY + 1.4, -22.8], [-115.6, tableY + 1.4, -26.7], 2.0, '#2f6d8c');
  // tweezers
  b.beam([128, tableY + 0.6, -10], [152, tableY + 0.6, -46], 1.1, '#b9c0c4');
  b.beam([133, tableY + 0.6, -8], [152, tableY + 0.6, -46], 1.1, '#aab1b5');
  // spare model trees not yet glued down
  for (let i = 0; i < 7; i++) {
    const x = 126 + rand.range(-4, 26), z = 8 + rand.range(-8, 22), ang = rand.range(0, 6.28);
    const dx = Math.cos(ang), dz = Math.sin(ang);
    b.beam([x, tableY + 1.6, z], [x + dx * 2, tableY + 1.6, z + dz * 2], 0.7, '#6b4a30');
    for (let k = 0; k < 4; k++) {
      const s = 3.4 - k * 0.7;
      b.beam([x + dx * (2 + k * 1.8), tableY + 1.6, z + dz * (2 + k * 1.8)],
        [x + dx * (3.8 + k * 1.8), tableY + 1.6, z + dz * (3.8 + k * 1.8)], s, '#2f5236');
    }
  }
  // glue bottle
  b.cyl(-134, tableY, -55, 4.5, 4.5, 12, '#f1f1ea', 14);
  b.cyl(-134, tableY + 12, -55, 1, 2.4, 6, '#e8782c', 10);
  // pencil
  b.beam([-40, tableY + 1.3, 118], [44, tableY + 1.3, 126], 2.4, '#e8b32f');
  b.beam([44, tableY + 1.3, 126], [50, tableY + 1.3, 126.6], 1.6, '#e3c79a');
  b.beam([50, tableY + 1.3, 126.6], [52, tableY + 1.3, 126.8], 0.6, '#333333');
  b.beam([-40, tableY + 1.3, 118], [-45, tableY + 1.3, 117.5], 2.5, '#e58b8b');
  const props = b.mesh(staticMat);
  group.add(props);

  // wooden table top, painted on a canvas
  const wood = canvasTexture(1024, 1024, (g, w, h) => {
    g.fillStyle = '#7d5434';
    g.fillRect(0, 0, w, h);
    const r = makeRand(5);
    const plank = h / 9;
    for (let p = 0; p < 9; p++) {
      g.fillStyle = `hsl(${24 + r.range(-3, 3)}, ${38 + r.range(-6, 6)}%, ${33 + r.range(-5, 5)}%)`;
      g.fillRect(0, p * plank, w, plank);
      for (let i = 0; i < 90; i++) {
        g.strokeStyle = `rgba(${r.chance(0.5) ? '40,20,8' : '190,140,95'},${r.range(0.05, 0.22)})`;
        g.lineWidth = r.range(0.6, 2.6);
        const y = p * plank + r() * plank, x = r() * w, len = r.range(60, 420);
        g.beginPath();
        g.moveTo(x, y);
        g.bezierCurveTo(x + len * 0.3, y + r.range(-5, 5), x + len * 0.6, y + r.range(-5, 5), x + len, y + r.range(-3, 3));
        g.stroke();
      }
      g.fillStyle = 'rgba(25,12,5,0.55)';
      g.fillRect(0, p * plank, w, 3);
      g.fillRect(r() * w, p * plank, 3, plank);
    }
  });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
  wood.repeat.set(2.4, 2.4);
  const fade = canvasTexture(256, 256, (g) => {
    const r = g.createRadialGradient(128, 128, 60, 128, 128, 128);
    r.addColorStop(0, '#fff');
    r.addColorStop(1, '#000');
    g.fillStyle = r;
    g.fillRect(0, 0, 256, 256);
  }, { srgb: false });
  const table = new THREE.Mesh(
    new THREE.CircleGeometry(330, 72),
    new THREE.MeshStandardMaterial({ map: wood, alphaMap: fade, transparent: true, roughness: 0.62 })
  );
  table.rotation.x = -Math.PI / 2;
  table.position.y = tableY - 0.02;
  table.receiveShadow = true;
  group.add(table);

  // engraved brass plaque on the front of the plinth
  const plaque = canvasTexture(1024, 120, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#a9812f');
    grd.addColorStop(0.45, '#ecd486');
    grd.addColorStop(1, '#9a7328');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#4a3511';
    g.lineWidth = 4;
    g.strokeRect(9, 9, w - 18, h - 18);
    g.fillStyle = '#33240a';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `700 56px ${SERIF}`;
    g.fillText('KETCHIKAN, ALASKA', w / 2, 47);
    g.font = `italic 27px ${SERIF}`;
    g.fillText('Alaska’s First City  ·  The Salmon Capital of the World  ·  55°20′ N  131°39′ W', w / 2, 92);
  });
  const pm = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 6.3),
    new THREE.MeshStandardMaterial({ map: plaque, roughness: 0.35, metalness: 0.45 })
  );
  pm.position.set(0, base - 1.6, D / 2 + 2.06);
  group.add(pm);

  // steam from the mug
  group.userData.mug = new THREE.Vector3(mx, tableY + 23, mz);
  return group;
}
