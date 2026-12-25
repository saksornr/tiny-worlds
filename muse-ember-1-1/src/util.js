import * as THREE from 'three';

// ---------- seeded random (deterministic world) ----------
let _s = 1234567;
export function rand() { _s |= 0; _s = (_s + 0x6D2B79F5) | 0; let t = Math.imul(_s ^ (_s >>> 15), 1 | _s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
export const rr = (a, b) => a + rand() * (b - a);
export const pick = (arr) => arr[Math.floor(rand() * arr.length) % arr.length];
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- layout constants ----------
export const GROUND_Y = 1.25;
export const ISLAND_Y = 1.78;
export const WATER_Y = 1.40;

// Closed canal loop (S-curved oval around the central island)
export const CANAL_POINTS = [
  [-12.5, -5.5], [-6, -8.2], [1, -8.4], [8, -6.8], [12.5, -3.8], [13.5, 0.5],
  [11, 4.2], [5.5, 6.6], [-1, 7.2], [-7, 5.8], [-11.5, 2.8], [-13.2, -1.5],
].map(([x, z]) => V3(x, WATER_Y, z));
export const canalCurve = new THREE.CatmullRomCurve3(CANAL_POINTS, true, 'catmullrom', 0.55);
export const pondCenter = V3(11.8, WATER_Y, 0.3);
export function canalWidthAt(p) {
  const d = Math.hypot(p.x - pondCenter.x, p.z - pondCenter.z);
  return 4.0 + Math.exp(-(d * d) / 16) * 2.1;
}

// ---------- procedural canvas textures ----------
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  return t;
}
export const woodTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#8a5a34'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 32) {
    g.fillStyle = `hsl(${26 + rand() * 8},${42 + rand() * 14}%,${30 + rand() * 10}%)`; g.fillRect(0, y, w, 30);
    g.strokeStyle = 'rgba(40,20,6,.55)'; g.beginPath(); g.moveTo(0, y + 31); g.lineTo(w, y + 31); g.stroke();
    g.strokeStyle = 'rgba(60,32,10,.25)';
    for (let i = 0; i < 5; i++) { const yy = y + 4 + rand() * 24; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(w * .3, yy + rr(-3, 3), w * .7, yy + rr(-3, 3), w, yy); g.stroke(); }
  }
}, true);
export const darkWoodTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#5d3a1e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${30 + rand() * 40},${18 + rand() * 22},8,${.15 + rand() * .3})`; const y = rand() * h; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + rr(-4, 4)); g.stroke(); }
}, true);
export const grassTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#6da34c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) {
    g.fillStyle = `hsl(${88 + rand() * 35},${38 + rand() * 30}%,${26 + rand() * 26}%)`;
    g.fillRect(rand() * w, rand() * h, 1.6, 3 + rand() * 4);
  }
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(90,140,60,.16)'; g.beginPath(); g.arc(rand() * w, rand() * h, 10 + rand() * 26, 0, 7); g.fill(); }
}, true);
grassTex.repeat.set(7, 5);
export const sandTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#e6d3a3'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3600; i++) { g.fillStyle = `hsl(${40 + rand() * 14},${30 + rand() * 30}%,${58 + rand() * 26}%)`; g.fillRect(rand() * w, rand() * h, 1.5, 1.5); }
}, true);
sandTex.repeat.set(3, 2);
export const tileTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#75919c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 26) for (let x = -13; x < w + 13; x += 26) {
    g.strokeStyle = 'rgba(30,48,56,.55)'; g.lineWidth = 2.4;
    g.beginPath(); g.arc(x + ((y / 26) % 2) * 13, y + 26, 12, Math.PI, 0); g.stroke();
    g.strokeStyle = 'rgba(215,238,242,.28)'; g.beginPath(); g.arc(x + ((y / 26) % 2) * 13, y + 24, 10, Math.PI, 0); g.stroke();
  }
}, true);
tileTex.repeat.set(4, 2);
export const waterfallTex = canvasTex(128, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = rand() * w; g.strokeStyle = `rgba(225,246,255,${.25 + rand() * .55})`; g.lineWidth = 1 + rand() * 3;
    g.beginPath(); g.moveTo(x, -10); g.bezierCurveTo(x + rr(-6, 6), h * .33, x + rr(-6, 6), h * .66, x + rr(-4, 4), h + 10); g.stroke();
  }
}, true);
export const glowTex = canvasTex(128, 128, (g, w, h) => {
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.35, 'rgba(255,240,200,.55)'); grad.addColorStop(1, 'rgba(255,240,200,0)');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
});
export const rippleTex = canvasTex(256, 64, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.strokeStyle = 'rgba(235,255,250,.8)'; g.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = rand() * w, y = rand() * h, len = 8 + rand() * 22;
    g.beginPath(); g.moveTo(x - len / 2, y); g.quadraticCurveTo(x, y - 3 - rand() * 3, x + len / 2, y); g.stroke();
  }
}, true);
rippleTex.repeat.set(10, 1);

export function plaqueTexture(text, bg = '#274b4a', fg = '#f3d27a') {
  return canvasTex(256, 96, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(7, 7, w - 14, h - 14);
    g.fillStyle = fg; g.font = `700 ${text.length > 2 ? 44 : 56}px "Noto Serif SC","Songti SC","STSong",serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 3);
  });
}

// ---------- materials & mesh helpers ----------
export const std = (color, o = {}) => new THREE.MeshStandardMaterial({
  color, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0.0,
  map: o.map || null, flatShading: !!o.flat,
  emissive: o.emissive || 0x000000, emissiveIntensity: o.ei ?? 1,
  transparent: !!o.transparent, opacity: o.opacity ?? 1,
  side: o.side || THREE.FrontSide,
});
export const MAT = {
  vermilion: std(0xb23a2a, { rough: .55 }),
  vermilionDark: std(0x8f2b1f, { rough: .6 }),
  woodDark: std(0x5d3a1e, { map: darkWoodTex, rough: .8 }),
  woodMid: std(0x8a5a34, { map: woodTex, rough: .8 }),
  woodLight: std(0xc9a06b, { rough: .85 }),
  cream: std(0xf3e6cb, { rough: .9 }),
  white: std(0xf7f2e6, { rough: .9 }),
  tile: std(0xffffff, { map: tileTex, rough: .7 }),
  tileDark: std(0xb9c8cd, { map: tileTex, rough: .75 }),
  stone: std(0x8d8d84, { rough: .95, flat: true }),
  stoneDark: std(0x6f6f66, { rough: .95, flat: true }),
  gold: std(0xd9a72e, { rough: .35, metal: .65, emissive: 0x6b4400, ei: .35 }),
  bronze: std(0x7a5c33, { rough: .45, metal: .6 }),
  trunk: std(0x6b4a2e, { rough: .95 }),
  bamboo: std(0x7fae4e, { rough: .6 }),
  bambooDark: std(0x5d8f3e, { rough: .6 }),
  black: std(0x2b2b2b, { rough: .8 }),
};
export function M(geo, mat, parent, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = cast; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
export function branchBetween(parent, a, b, r1, r2, mat) {
  const dir = V3(b.x - a.x, b.y - a.y, b.z - a.z);
  const len = dir.length();
  const m = M(new THREE.CylinderGeometry(r2, r1, len, 6), mat, parent, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.normalize());
  return m;
}
export function tubeAlong(parent, pts, radius, mat, seg = 24) {
  const curve = new THREE.CatmullRomCurve3(pts);
  return M(new THREE.TubeGeometry(curve, seg, radius, 7, false), mat, parent);
}

// ---------- rocks ----------
export function rockGeo(radius = 1, detail = 1) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = Math.sin(v.x * 12.9 + v.y * 7.7) * 0.5 + Math.sin(v.z * 15.3 + v.x * 5.1) * 0.5;
    const d = 1 + n * 0.16 + (rand() - 0.5) * 0.04;
    // deterministic-ish by direction so shared verts stay together
    v.multiplyScalar(1 + Math.sin(Math.atan2(v.z, v.x) * 3 + v.y * 4) * 0.13 + (d - 1) * 0.4);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}
export function makeRock(parent, x, y, z, s, mat = MAT.stone) {
  const m = M(rockGeo(Math.max(s, .05)), mat, parent, x, y, z);
  m.scale.set(rr(.8, 1.35), rr(.55, 1), rr(.8, 1.25));
  m.rotation.set(rr(-.3, .3), rr(0, 6.28), rr(-.3, .3));
  return m;
}

// ---------- roofs ----------
export function hipRoof(parent, w, h, y, mat = MAT.tile, finial = true) {
  const g = new THREE.Group(); g.position.y = y; parent.add(g);
  const cone = M(new THREE.ConeGeometry(1, h, 4, 1), mat, g, 0, h / 2, 0);
  cone.rotation.y = Math.PI / 4; cone.scale.set(w * 0.78, 1, w * 0.78);
  // upturned corner tips
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const tip = M(new THREE.ConeGeometry(w * 0.09, h * 0.5, 4), mat, g, sx * w * 0.52, h * 0.16, sz * w * 0.52);
    tip.rotation.set(sz * 0.55, Math.PI / 4, -sx * 0.55);
  }
  const slab = M(new THREE.BoxGeometry(w * 1.02, h * 0.09, w * 1.02), MAT.woodDark, g, 0, h * 0.02, 0);
  slab.rotation.y = Math.PI / 4;
  if (finial) {
    M(new THREE.SphereGeometry(w * 0.07, 8, 6), MAT.gold, g, 0, h + w * 0.05, 0);
    M(new THREE.ConeGeometry(w * 0.045, h * 0.34, 6), MAT.gold, g, 0, h + h * 0.2, 0);
  }
  return g;
}
export function curvedRoof(parent, radius, h, y, seg = 6, mat = MAT.tile) {
  const g = new THREE.Group(); g.position.y = y; parent.add(g);
  const pts = [
    new THREE.Vector2(0.02, h), new THREE.Vector2(radius * 0.3, h * 0.88),
    new THREE.Vector2(radius * 0.62, h * 0.55), new THREE.Vector2(radius * 0.9, h * 0.24),
    new THREE.Vector2(radius * 1.04, h * 0.2), new THREE.Vector2(radius * 1.12, h * 0.34),
  ];
  const roof = M(new THREE.LatheGeometry(pts, seg), mat, g, 0, 0, 0);
  roof.material = mat.clone(); roof.material.side = THREE.DoubleSide;
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * Math.PI * 2 + Math.PI / seg;
    const tip = M(new THREE.ConeGeometry(radius * 0.07, h * 0.42, 4), mat, g, Math.cos(a) * radius * 1.08, h * 0.3, Math.sin(a) * radius * 1.08);
    tip.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
  }
  M(new THREE.SphereGeometry(radius * 0.09, 8, 6), MAT.gold, g, 0, h + radius * 0.05, 0);
  return g;
}
export function gableRoof(parent, w, d, h, y, mat = MAT.tile) {
  const g = new THREE.Group(); g.position.y = y; parent.add(g);
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, h); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false });
  geo.translate(0, 0, -d / 2);
  M(geo, mat, g);
  const ridge = M(new THREE.CylinderGeometry(w * 0.045, w * 0.045, d * 1.04, 6), MAT.tileDark, g, 0, h, 0);
  ridge.rotation.x = Math.PI / 2;
  // eave boards
  for (const s of [-1, 1]) {
    const e = M(new THREE.BoxGeometry(0.08, 0.1, d * 1.02), MAT.woodDark, g, s * w * 0.52, 0.02, 0);
    e.rotation.z = -s * 0.35;
  }
  return g;
}

// ---------- ribbon along a curve (canals & paths) ----------
export function ribbonMesh(curve, { segments = 180, widthFn = () => 2, y = 0, closed = true, vRepeat = 1 } = {}) {
  const pts = curve.getSpacedPoints(segments);
  const pos = [], uv = [], idx = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const prev = pts[(i - 1 + n) % n], next = pts[(i + 1) % n];
    let tx = next.x - prev.x, tz = next.z - prev.z;
    const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    const w = widthFn(p, i / n) / 2;
    pos.push(p.x - tz * w, y, p.z + tx * w, p.x + tz * w, y, p.z - tx * w);
    uv.push((i / n) * 24, 0, (i / n) * 24, vRepeat);
    if (i < n - 1 || closed) {
      const a = i * 2, b = i * 2 + 1, c = ((i + 1) % n) * 2, d = c + 1;
      if (closed || i < n - 1) idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// ---------- lanterns ----------
export function glowSprite(parent, x, y, z, scale = 1.8, color = 0xffb45e, opacity = 0.5) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  sp.position.set(x, y, z); sp.scale.set(scale, scale, 1);
  sp.userData.baseOpacity = opacity; sp.userData.baseScale = scale;
  parent.add(sp);
  return sp;
}
export function makeStoneLantern(parent, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  M(new THREE.BoxGeometry(.55, .16, .55), MAT.stoneDark, g, 0, .08, 0);
  M(new THREE.CylinderGeometry(.11, .14, .62, 8), MAT.stone, g, 0, .46, 0);
  M(new THREE.BoxGeometry(.5, .1, .5), MAT.stoneDark, g, 0, .82, 0);
  const coreMat = std(0xffb45e, { emissive: 0xff9a3c, ei: 1.6, rough: .4 });
  M(new THREE.BoxGeometry(.3, .3, .3), coreMat, g, 0, 1.04, 0, false);
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
    M(new THREE.BoxGeometry(.09, .36, .09), MAT.stoneDark, g, sx * .17, 1.04, sz * .17);
  M(new THREE.BoxGeometry(.52, .08, .52), MAT.stoneDark, g, 0, 1.25, 0);
  const roof = M(new THREE.ConeGeometry(.52, .34, 4), MAT.tileDark, g, 0, 1.45, 0);
  roof.rotation.y = Math.PI / 4;
  M(new THREE.SphereGeometry(.09, 8, 6), MAT.stoneDark, g, 0, 1.68, 0);
  const glow = glowSprite(g, 0, 1.04, 0, 1.9, 0xffb45e, .55);
  g.userData = { action: 'lantern', on: true, coreMats: [coreMat], glowSprites: [glow], label: 'Stone lantern' };
  return g;
}
export function makePaperLantern(parent, x, y, z, color = 0xd94f3d, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  const mat = std(color, { emissive: color, ei: .55, rough: .5 });
  const body = M(new THREE.SphereGeometry(.21, 12, 10), mat, g, 0, -.3, 0, false);
  body.scale.set(1, .82, 1);
  for (let i = -1; i <= 1; i++) {
    const ring = M(new THREE.TorusGeometry(.205 * Math.cos(i * .55), .012, 5, 18), MAT.woodDark, g, 0, -.3 + i * .1, 0, false);
    ring.rotation.x = Math.PI / 2;
  }
  M(new THREE.CylinderGeometry(.07, .09, .06, 8), MAT.gold, g, 0, -.13, 0, false);
  M(new THREE.CylinderGeometry(.09, .06, .06, 8), MAT.gold, g, 0, -.47, 0, false);
  const tas = M(new THREE.ConeGeometry(.04, .11, 6), MAT.gold, g, 0, -.55, 0, false);
  tas.rotation.x = Math.PI;
  const glow = glowSprite(g, 0, -.3, 0, 1.15, color === 0xd94f3d ? 0xff8a5e : 0xffd98f, .5);
  g.userData = { action: 'lantern', on: true, coreMats: [mat], glowSprites: [glow], label: 'Paper lantern' };
  return g;
}

// ---------- trees ----------
function canopyBall(parent, x, y, z, r, color, flat = .62) {
  const m = M(new THREE.SphereGeometry(r, 9, 7), std(color, { rough: .95, flat: true }), parent, x, y, z);
  m.scale.set(rr(.9, 1.25), flat * rr(.85, 1.1), rr(.9, 1.25));
  m.rotation.y = rr(0, 3);
  return m;
}
export function makePine(parent, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = rr(0, 6.3); parent.add(g);
  tubeAlong(g, [V3(0, 0, 0), V3(.22, .9, .05), V3(-.12, 1.8, -.08), V3(.14, 2.7, .04)], .15, MAT.trunk, 10);
  const tiers = [[1.15, 1.25], [1.8, 1.05], [2.35, .85], [2.85, .6]];
  tiers.forEach(([ty, len], i) => {
    for (let b = 0; b < 3; b++) {
      const a = (b / 3) * Math.PI * 2 + i * .9;
      const end = V3(Math.cos(a) * len, ty + .18, Math.sin(a) * len);
      branchBetween(g, V3(0, ty, 0), end, .07, .03, MAT.trunk);
      canopyBall(g, end.x, end.y + .16, end.z, len * .52, b % 2 ? 0x3d6b34 : 0x2f5a2c);
      canopyBall(g, end.x * .55, end.y + .3, end.z * .55, len * .38, 0x47763a);
    }
  });
  canopyBall(g, .14, 3.15, .04, .62, 0x2f5a2c);
  return g;
}
export function makeGardenTree(parent, x, y, z, { s = 1, colors = [0x5d8f46, 0x6fa355], trunkH = 1.7 } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = rr(0, 6.3); parent.add(g);
  tubeAlong(g, [V3(0, 0, 0), V3(.18, trunkH * .4, .05), V3(-.22, trunkH * .75, -.06), V3(.05, trunkH, .08)], .13, MAT.trunk, 12);
  const ends = [V3(.55, trunkH + .35, .2), V3(-.6, trunkH + .28, -.15), V3(.05, trunkH + .62, -.3), V3(-.15, trunkH + .5, .45)];
  for (const e of ends) {
    branchBetween(g, V3(.05, trunkH, .08), e, .06, .025, MAT.trunk);
    canopyBall(g, e.x, e.y + .2, e.z, rr(.48, .66), pick(colors), .82);
    canopyBall(g, e.x * .62, e.y + .45, e.z * .62, rr(.34, .46), pick(colors), .85);
    canopyBall(g, e.x * 1.05, e.y + .05, e.z * 1.05, rr(.3, .4), pick(colors), .8);
  }
  return g;
}
export function makeWillow(parent, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  tubeAlong(g, [V3(0, 0, 0), V3(.3, .8, .1), V3(.55, 1.6, .15)], .2, MAT.trunk, 10);
  canopyBall(g, .6, 2.1, .15, 1.05, 0x7fae56, .8);
  canopyBall(g, .2, 1.95, -.3, .8, 0x8fbc62, .8);
  const strands = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + rr(-.15, .15);
    const px = .55 + Math.cos(a) * rr(.5, 1.0), pz = .15 + Math.sin(a) * rr(.5, 1.0);
    const pivot = new THREE.Group(); pivot.position.set(px, 2.15, pz); pivot.rotation.set(rr(-.16, .16), 0, rr(-.16, .16)); g.add(pivot);
    const len = rr(1.3, 2.1);
    const seg = M(new THREE.CylinderGeometry(.016, .008, len, 4), std(pick([0x86b45c, 0x74a84e, 0x9cc46e]), { rough: .9 }), pivot, 0, -len / 2, 0, false);
    seg.castShadow = false;
    strands.push(pivot);
  }
  g.userData.strands = strands;
  return g;
}
export function makeBamboo(parent, x, y, z, h = 3.4) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rr(0, 6.3); parent.add(g);
  const lean = rr(-.07, .07);
  const segs = 5, sh = h / segs;
  for (let i = 0; i < segs; i++) {
    const mat = i % 2 ? MAT.bambooDark : MAT.bamboo;
    const segm = M(new THREE.CylinderGeometry(.055 - i * .004, .065 - i * .004, sh, 7), mat, g, lean * i * sh * .5, sh * (i + .5), 0);
    segm.rotation.z = -lean;
    M(new THREE.CylinderGeometry(.075 - i * .004, .075 - i * .004, .04, 7), std(0xd9c98a, { rough: .8 }), g, lean * i * sh * .5, sh * (i + 1), 0, false).rotation.z = -lean;
  }
  for (let i = 0; i < 12; i++) {
    const a = rr(0, 6.3), ly = h * rr(.4, 1.0);
    const leaf = M(new THREE.SphereGeometry(.3, 6, 4), std(pick([0x5d9440, 0x6fa355, 0x4c8438]), { rough: .9, flat: true }), g, Math.cos(a) * .26, ly, Math.sin(a) * .26, false);
    leaf.scale.set(1.7, .12, .42);
    leaf.rotation.set(rr(-.7, .25), -a, rr(-.3, .3));
  }
  return g;
}
export function makeShrub(parent, x, y, z, s = 1, color = 0x4c7a38) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  canopyBall(g, 0, .32, 0, .5, color, .75);
  canopyBall(g, .32, .26, .14, .36, color, .75);
  canopyBall(g, -.3, .24, -.12, .34, color, .75);
  return g;
}
