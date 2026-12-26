import * as THREE from 'three';
import { attachWindowShader } from './shaders.js';
import { hash2 } from './noise.js';

export const palette = {
  wallA: 0xcbb79a,
  wallB: 0xb7c0c4,
  wallC: 0xd9cfc0,
  wallD: 0x8f9aa3,
  wallE: 0xc47a5a,
  wallF: 0xe8e0d2,
  concrete: 0x8d8680,
  roofTile: 0x3d3a38,
  wood: 0x6a3b24,
  woodDark: 0x3d2418,
  lantern: 0xd4452f,
  gold: 0xd4a24a,
  taxi: 0xf0c419,
  rail: 0x2f8f6b,
  river: 0x1c3d4a,
  foliage: 0x3f6b3a,
  foliageDark: 0x2c4d2c,
  stone: 0x7a746c,
  brick: 0x8a4b3a,
};

export function lambert(color, extras = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: extras.roughness ?? 0.78,
    metalness: extras.metalness ?? 0.04,
    emissive: extras.emissive ?? 0x000000,
    emissiveIntensity: extras.emissiveIntensity ?? 0,
    transparent: extras.transparent ?? false,
    opacity: extras.opacity ?? 1,
    side: extras.side ?? THREE.FrontSide,
    flatShading: extras.flatShading ?? false,
    vertexColors: extras.vertexColors ?? false,
  });
}

export function makeWindowMaterial(color, shared) {
  const mat = lambert(color, { roughness: 0.7 });
  attachWindowShader(mat, shared);
  return mat;
}

export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 10) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function sph(r, mat, x = 0, y = 0, z = 0, seg = 10) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, seg, seg), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function makeCanvasTexture(draw, size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function woodTexture() {
  return makeCanvasTexture((ctx, size) => {
    ctx.fillStyle = '#6a4328';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 90; i += 1) {
      const y = (i / 90) * size;
      ctx.strokeStyle = `rgba(${70 + (i % 7) * 8}, ${40 + (i % 5) * 6}, 22, ${0.18 + (i % 4) * 0.05})`;
      ctx.lineWidth = 2 + (i % 5);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= size; x += 16) {
        ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 6);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 40; i += 1) {
      ctx.fillStyle = `rgba(40, 22, 12, ${0.05 + hash2(i, 3) * 0.08})`;
      ctx.beginPath();
      ctx.ellipse(hash2(i, 1) * size, hash2(i, 2) * size, 18, 8, hash2(i, 4), 0, Math.PI * 2);
      ctx.fill();
    }
  }, 1024);
}

export function plaqueTexture() {
  return makeCanvasTexture((ctx, size) => {
    ctx.fillStyle = '#b8893d';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = '#6d4a16';
    ctx.lineWidth = 18;
    ctx.strokeRect(16, 16, size - 32, size - 32);
    ctx.fillStyle = '#3a240c';
    ctx.textAlign = 'center';
    ctx.font = 'bold 150px "Noto Serif SC", serif';
    ctx.fillText('重庆', size / 2, size * 0.48);
    ctx.font = '48px "Palatino Linotype", serif';
    ctx.fillText('CHONGQING', size / 2, size * 0.66);
    ctx.font = '28px "Noto Serif SC", serif';
    ctx.fillText('山城微型宇宙', size / 2, size * 0.8);
  }, 512);
}

export function signTexture(text, bg = '#b42318', fg = '#ffe9b0') {
  return makeCanvasTexture((ctx, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = fg;
    ctx.lineWidth = 16;
    ctx.strokeRect(18, 18, size - 36, size - 36);
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `bold ${text.length > 3 ? 92 : 140}px "Noto Serif SC", serif`;
    ctx.fillText(text, size / 2, size / 2 + 8);
  }, 256);
}

export function makeSign(text, w, h, bg, fg) {
  const mat = new THREE.MeshStandardMaterial({
    map: signTexture(text, bg, fg),
    roughness: 0.55,
    metalness: 0.1,
    emissive: 0x331108,
    emissiveIntensity: 0.22,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.castShadow = true;
  return mesh;
}

export function makeLantern(scale = 1) {
  const g = new THREE.Group();
  const paper = lambert(palette.lantern, {
    roughness: 0.45,
    emissive: 0xff4a22,
    emissiveIntensity: 0.85,
  });
  const gold = lambert(palette.gold, { roughness: 0.35, metalness: 0.6 });
  g.add(cyl(0.07 * scale, 0.07 * scale, 0.06 * scale, gold, 0, 0.16 * scale, 0, 8));
  const body = sph(0.13 * scale, paper, 0, 0, 0, 10);
  body.scale.set(1, 1.25, 1);
  g.add(body);
  g.add(cyl(0.05 * scale, 0.07 * scale, 0.05 * scale, gold, 0, -0.16 * scale, 0, 8));
  g.add(cyl(0.008 * scale, 0.008 * scale, 0.16 * scale, gold, 0, -0.26 * scale, 0, 6));
  g.userData.paper = paper;
  return g;
}

export function makePitchedRoof(w, d, mat) {
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.72, 0.38, 4), mat);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
  roof.castShadow = true;
  roof.receiveShadow = true;
  return roof;
}

export function makeTree(variant = 0) {
  const g = new THREE.Group();
  const trunkMat = lambert(0x5a3a24, { roughness: 0.9 });
  const leaf = lambert(variant % 2 ? palette.foliage : palette.foliageDark, {
    roughness: 0.85,
    flatShading: true,
  });
  const leafLite = lambert(variant % 3 ? 0x4d7a42 : 0x355c32, {
    roughness: 0.82,
    flatShading: true,
  });
  const h = 0.78 + (variant % 5) * 0.14;
  g.add(cyl(0.05, 0.09, h, trunkMat, 0, h / 2, 0, 6));
  const canopy = sph(0.42 + (variant % 3) * 0.07, leaf, 0, h + 0.2, 0, 7);
  canopy.scale.set(1.2, 0.92, 1.12);
  g.add(canopy);
  g.add(sph(0.26, leafLite, 0.2, h + 0.1, 0.06, 6));
  g.add(sph(0.22, leaf, -0.16, h + 0.16, -0.08, 6));
  g.userData.sway = 0.4 + (variant % 7) * 0.05;
  g.userData.phase = variant * 0.7;
  return g;
}

function sailEdges(w, h, t) {
  const hw = w * 0.5;
  const u = Math.min(1, Math.max(0, t));
  const belly = Math.sin(Math.PI * Math.pow(u, 0.7));
  const crown = 1 - Math.max(0, (u - 0.82) / 0.18) ** 1.05 * 0.34;
  const foot = 0.58 + 0.42 * Math.min(1, u / 0.16);
  const scale = (0.46 + belly * 0.7) * crown * foot;
  const lean = Math.sin(u * Math.PI) * w * 0.14 + (u - 0.46) * w * 0.1;
  const left = -hw * scale * 1.22 + lean;
  const right = hw * scale * 0.86 + lean;
  return { left, right, width: right - left, cx: (left + right) * 0.5 };
}

function sailRing(w, d, h, t) {
  const edge = sailEdges(w, h, t);
  const depth = d * (0.4 + 0.36 * Math.sin(Math.PI * Math.min(1, t * 1.04)));
  return { cx: edge.cx, hw: edge.width * 0.5, hd: depth * 0.5, y: t * h, width: edge.width, depth };
}

export function makeSailTower(w, d, h, mat) {
  const g = new THREE.Group();
  const rings = 36;
  const radial = 28;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= rings; iy += 1) {
    const t = iy / rings;
    const ring = sailRing(w, d, h, t);
    for (let ia = 0; ia <= radial; ia += 1) {
      const a = (ia / radial) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = Math.sign(ca) * Math.abs(ca) ** 0.72;
      const pz = Math.sign(sa) * Math.abs(sa) ** 0.72;
      positions.push(ring.cx + px * ring.hw, ring.y, pz * ring.hd);
      uvs.push(ia / radial, t);
    }
  }

  const stride = radial + 1;
  for (let iy = 0; iy < rings; iy += 1) {
    for (let ia = 0; ia < radial; ia += 1) {
      const a = iy * stride + ia;
      const b = a + stride;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);

  const floors = Math.max(18, Math.round(h / 0.42));
  const band = lambert(0xd8f6ff, { metalness: 0.55, roughness: 0.1, transparent: true, opacity: 0.72 });
  const glow = lambert(0x9fe4f4, {
    metalness: 0.22,
    roughness: 0.18,
    emissive: 0x4ec4de,
    emissiveIntensity: 0.95,
    transparent: true,
    opacity: 0.58,
  });
  const mullion = lambert(0xf4fdff, { metalness: 0.48, roughness: 0.12, transparent: true, opacity: 0.55 });
  for (let i = 1; i < floors; i += 1) {
    const t = i / floors;
    const ring = sailRing(w, d, h, t);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(1, 0.014, 5, 28), band);
    hoop.rotation.x = Math.PI / 2;
    hoop.scale.set(ring.hw * 1.04, ring.hd * 1.04, 1);
    hoop.position.set(ring.cx, ring.y, 0);
    g.add(hoop);
    if (i % 2 === 0) {
      g.add(box(ring.width * 0.5, 0.055, 0.035, glow, ring.cx, ring.y + 0.07, ring.hd * 0.99));
      g.add(box(ring.width * 0.5, 0.055, 0.035, glow, ring.cx, ring.y + 0.07, -ring.hd * 0.99));
    }
  }
  for (let m = -2; m <= 2; m += 1) {
    const pts = [];
    for (let k = 0; k <= 16; k += 1) {
      const t = k / 16;
      const ring = sailRing(w, d, h, t);
      pts.push(new THREE.Vector3(ring.cx + (m / 2.4) * ring.hw, ring.y, ring.hd * 0.99));
    }
    const rib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, 0.012, 4, false), mullion);
    g.add(rib);
  }

  const crown = sailRing(w, d, h, 1);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(crown.hw * 0.9, crown.hw * 0.96, 0.12, 20), lambert(0xf4fdff, { metalness: 0.58, roughness: 0.08 }));
  cap.scale.z = crown.hd / Math.max(crown.hw, 0.01);
  cap.position.set(crown.cx, h + 0.05, 0);
  cap.castShadow = true;
  g.add(cap);
  g.userData.sailWidth = sailRing(w, d, h, 0.46).width;
  return g;
}

export function makeCrystalBridge(len, depth, height) {
  const g = new THREE.Group();
  const glass = lambert(0x7fe4f6, {
    roughness: 0.05,
    metalness: 0.42,
    transparent: true,
    opacity: 0.78,
    emissive: 0x3ec8e0,
    emissiveIntensity: 1.15,
  });
  const frame = lambert(0xe8fbff, { metalness: 0.68, roughness: 0.08 });
  const deck = lambert(0x5eb8cc, { metalness: 0.4, roughness: 0.16, transparent: true, opacity: 0.94 });
  const warm = lambert(0xffe2a8, { emissive: 0xffc878, emissiveIntensity: 1.05, transparent: true, opacity: 0.62 });
  g.add(box(len, 0.22, depth, deck, 0, 0.04, 0));
  g.add(box(len - 0.1, height * 0.58, depth * 0.92, glass, 0, height * 0.36, 0));
  g.add(box(len * 0.78, 0.1, depth * 0.48, warm, 0, height * 0.24, 0));
  const roof = new THREE.Mesh(
    new THREE.CylinderGeometry(depth * 0.58, depth * 0.58, len + 0.42, 36, 1, false, 0, Math.PI),
    glass,
  );
  roof.rotation.z = Math.PI / 2;
  roof.position.y = height * 0.58;
  roof.castShadow = true;
  g.add(roof);
  g.add(box(len + 0.48, 0.14, depth + 0.34, frame, 0, height * 0.78, 0));
  g.add(box(len + 0.28, 0.1, 0.14, frame, 0, 0.16, depth * 0.56));
  g.add(box(len + 0.28, 0.1, 0.14, frame, 0, 0.16, -depth * 0.56));
  const ribs = 20;
  for (let i = 0; i <= ribs; i += 1) {
    const x = -len / 2 + (i / ribs) * len;
    g.add(box(0.06, height * 0.9, 0.06, frame, x, height * 0.46, depth * 0.56));
    g.add(box(0.06, height * 0.9, 0.06, frame, x, height * 0.46, -depth * 0.56));
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(depth * 0.58, 0.032, 6, 22, Math.PI), frame);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.set(x, height * 0.58, 0);
    g.add(hoop);
  }
  g.add(box(0.28, height * 1.02, depth * 1.12, lambert(0x9ad8e8, { metalness: 0.5, roughness: 0.12 }), -len / 2, height * 0.48, 0));
  g.add(box(0.28, height * 1.02, depth * 1.12, lambert(0x9ad8e8, { metalness: 0.5, roughness: 0.12 }), len / 2, height * 0.48, 0));
  const sign = makeSign('水晶连廊', Math.min(2.8, len * 0.3), 0.42, '#123848', '#e8fbff');
  sign.position.set(0, height * 0.4, depth * 0.58);
  g.add(sign);
  return g;
}

export function makeHongyaBay(w, d, wallColor) {
  const g = new THREE.Group();
  const wood = lambert(0x6a3d22, { roughness: 0.68 });
  const woodLite = lambert(0x8a5530, { roughness: 0.62 });
  const wall = lambert(wallColor, { roughness: 0.6 });
  const tile = lambert(0x2a2420, { roughness: 0.5 });
  const red = lambert(0xc4452d, { roughness: 0.44 });
  const glow = lambert(0xffd089, { emissive: 0xff9a3c, emissiveIntensity: 1.25 });
  [[-w * 0.36, -d * 0.28], [w * 0.36, -d * 0.28], [-w * 0.36, d * 0.3], [w * 0.36, d * 0.3]].forEach(([x, z]) => {
    g.add(cyl(0.038, 0.05, 0.42, wood, x, 0.21, z, 6));
  });
  g.add(box(w * 1.08, 0.07, d * 1.08, wood, 0, 0.44, 0));
  g.add(box(w * 0.94, 0.52, d * 0.86, wall, 0, 0.74, -0.02));
  g.add(box(w * 0.08, 0.52, d * 0.88, woodLite, -w * 0.45, 0.74, 0));
  g.add(box(w * 0.08, 0.52, d * 0.88, woodLite, w * 0.45, 0.74, 0));
  g.add(box(w * 1.16, 0.05, 0.36, woodLite, 0, 0.5, d * 0.58));
  g.add(box(w * 1.16, 0.12, 0.035, red, 0, 0.6, d * 0.74));
  g.add(box(0.035, 0.16, 0.035, wood, -w * 0.5, 0.6, d * 0.74));
  g.add(box(0.035, 0.16, 0.035, wood, w * 0.5, 0.6, d * 0.74));
  g.add(box(w * 0.22, 0.2, 0.035, glow, -w * 0.2, 0.78, d * 0.44));
  g.add(box(w * 0.22, 0.2, 0.035, glow, w * 0.2, 0.78, d * 0.44));
  g.add(box(w * 0.16, 0.3, 0.035, wood, 0, 0.68, d * 0.45));
  const roof = makePitchedRoof(w + 0.34, d + 0.38, tile);
  roof.scale.y = 0.92;
  roof.position.y = 1.16;
  g.add(roof);
  g.add(box(w + 0.4, 0.05, 0.22, tile, 0, 1.0, d * 0.56));
  const eaveL = box(0.26, 0.055, 0.22, tile, -w * 0.6, 1.1, d * 0.56);
  const eaveR = box(0.26, 0.055, 0.22, tile, w * 0.6, 1.1, d * 0.56);
  eaveL.rotation.z = 0.62;
  eaveR.rotation.z = -0.62;
  g.add(eaveL, eaveR);
  return g;
}

export function makeHillHouse(shared, color, floors = 3) {
  const g = new THREE.Group();
  const wall = makeWindowMaterial(color, shared);
  const wood = lambert(0x6a3b24, { roughness: 0.7 });
  const tile = lambert(0x2c2926, { roughness: 0.62 });
  const h = 0.42 * floors;
  g.add(box(0.92, h, 0.78, wall, 0, h / 2, 0));
  g.add(box(0.98, 0.05, 0.18, wood, 0, h * 0.55, 0.46));
  g.add(box(0.22, 0.18, 0.04, lambert(0xffc27a, { emissive: 0xff9a3c, emissiveIntensity: 0.35 }), 0, h * 0.58, 0.4));
  const roof = makePitchedRoof(1.08, 0.92, tile);
  roof.position.y = h + 0.18;
  g.add(roof);
  g.add(box(1.12, 0.05, 0.16, tile, 0, h + 0.08, 0.42));
  const eaveL = box(0.16, 0.05, 0.16, tile, -0.52, h + 0.16, 0.4);
  const eaveR = box(0.16, 0.05, 0.16, tile, 0.52, h + 0.16, 0.4);
  eaveL.rotation.z = 0.4;
  eaveR.rotation.z = -0.4;
  g.add(eaveL, eaveR);
  return g;
}

export function makeMidrise(shared, color, h) {
  const g = new THREE.Group();
  const wall = makeWindowMaterial(color, shared);
  g.add(box(0.78, h, 0.7, wall, 0, h / 2, 0));
  g.add(box(0.84, 0.08, 0.76, lambert(palette.roofTile, { roughness: 0.7 }), 0, h + 0.04, 0));
  g.add(cyl(0.1, 0.1, 0.16, lambert(0xc5ced4, { metalness: 0.25, roughness: 0.4 }), 0.18, h + 0.16, 0.12, 8));
  if (h > 2.2) {
    const ac = makeAC();
    ac.position.set(0.28, h * 0.55, 0.38);
    g.add(ac);
  }
  return g;
}

export function makePerson({ shirt = 0x3d5a80, pants = 0x2b2b2b, skin = 0xe0b089, scale = 1 } = {}) {
  const g = new THREE.Group();
  const skinM = lambert(skin, { roughness: 0.7 });
  const shirtM = lambert(shirt, { roughness: 0.75 });
  const pantsM = lambert(pants, { roughness: 0.8 });
  const shoeM = lambert(0x1a1a1a, { roughness: 0.6 });

  const hips = new THREE.Group();
  hips.position.y = 0.28 * scale;
  g.add(hips);

  const torso = box(0.16 * scale, 0.22 * scale, 0.1 * scale, shirtM, 0, 0.14 * scale, 0);
  hips.add(torso);
  const head = sph(0.075 * scale, skinM, 0, 0.32 * scale, 0, 8);
  hips.add(head);
  const hair = sph(0.078 * scale, lambert(0x1c140f, { roughness: 0.9 }), 0, 0.345 * scale, -0.01 * scale, 8);
  hair.scale.set(1, 0.7, 1.05);
  hips.add(hair);

  const armL = new THREE.Group();
  const armR = new THREE.Group();
  armL.position.set(-0.11 * scale, 0.22 * scale, 0);
  armR.position.set(0.11 * scale, 0.22 * scale, 0);
  armL.add(box(0.045 * scale, 0.18 * scale, 0.045 * scale, shirtM, 0, -0.09 * scale, 0));
  armR.add(box(0.045 * scale, 0.18 * scale, 0.045 * scale, shirtM, 0, -0.09 * scale, 0));
  hips.add(armL, armR);

  const legL = new THREE.Group();
  const legR = new THREE.Group();
  legL.position.set(-0.045 * scale, 0, 0);
  legR.position.set(0.045 * scale, 0, 0);
  legL.add(box(0.05 * scale, 0.2 * scale, 0.05 * scale, pantsM, 0, -0.1 * scale, 0));
  legR.add(box(0.05 * scale, 0.2 * scale, 0.05 * scale, pantsM, 0, -0.1 * scale, 0));
  legL.add(box(0.055 * scale, 0.03 * scale, 0.08 * scale, shoeM, 0, -0.21 * scale, 0.01 * scale));
  legR.add(box(0.055 * scale, 0.03 * scale, 0.08 * scale, shoeM, 0, -0.21 * scale, 0.01 * scale));
  hips.add(legL, legR);

  g.userData = { hips, armL, armR, legL, legR, scale };
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return g;
}

export function poseWalk(person, t, speed = 6) {
  const s = Math.sin(t * speed);
  const { armL, armR, legL, legR, hips } = person.userData;
  legL.rotation.x = s * 0.55;
  legR.rotation.x = -s * 0.55;
  armL.rotation.x = -s * 0.45;
  armR.rotation.x = s * 0.45;
  hips.position.y = 0.28 * person.userData.scale + Math.abs(s) * 0.015;
}

export function poseSit(person) {
  const { armL, armR, legL, legR, hips } = person.userData;
  hips.position.y = 0.2 * person.userData.scale;
  legL.rotation.x = -1.15;
  legR.rotation.x = -1.15;
  armL.rotation.x = -0.6;
  armR.rotation.x = -0.6;
}

export function poseIdle(person, t) {
  const { armL, armR, hips } = person.userData;
  armL.rotation.x = Math.sin(t * 1.4) * 0.08;
  armR.rotation.x = Math.sin(t * 1.4 + 1) * 0.08;
  hips.rotation.y = Math.sin(t * 0.6) * 0.08;
}

export function makeTaxi() {
  const g = new THREE.Group();
  const yellow = lambert(palette.taxi, { roughness: 0.38, metalness: 0.22 });
  const dark = lambert(0x1c1c1c, { roughness: 0.5 });
  const glass = lambert(0x8fb4c9, { roughness: 0.15, metalness: 0.4, transparent: true, opacity: 0.75 });
  g.add(box(0.78, 0.24, 0.38, yellow, 0, 0.2, 0));
  g.add(box(0.42, 0.18, 0.34, yellow, -0.02, 0.4, 0));
  g.add(box(0.38, 0.12, 0.35, glass, -0.02, 0.42, 0));
  g.add(box(0.14, 0.06, 0.2, lambert(0x1a1a1a, { emissive: 0xf2d36b, emissiveIntensity: 0.7 }), 0.02, 0.52, 0));
  g.add(box(0.08, 0.04, 0.36, lambert(0x1f7a3a), 0, 0.33, 0));
  const wheelM = dark;
  [[-0.24, 0.21], [0.24, 0.21], [-0.24, -0.21], [0.24, -0.21]].forEach(([x, z]) => {
    const w = cyl(0.085, 0.085, 0.06, wheelM, x, 0.08, z, 10);
    w.rotation.x = Math.PI / 2;
    g.add(w);
  });
  g.add(box(0.04, 0.06, 0.3, lambert(0xfff2c2, { emissive: 0xffe6a0, emissiveIntensity: 0.7 }), 0.39, 0.2, 0));
  g.add(box(0.03, 0.05, 0.28, lambert(0xaa2218, { emissive: 0x88110c, emissiveIntensity: 0.35 }), -0.39, 0.2, 0));
  return g;
}

export function makeBus() {
  const g = new THREE.Group();
  const body = lambert(0xdfe7ea, { roughness: 0.45 });
  const stripe = lambert(0xc4452d, { roughness: 0.5 });
  g.add(box(1.35, 0.42, 0.42, body, 0, 0.34, 0));
  g.add(box(1.36, 0.08, 0.43, stripe, 0, 0.28, 0));
  g.add(box(1.1, 0.16, 0.43, lambert(0x7ea0b5, { roughness: 0.2, metalness: 0.3 }), 0, 0.42, 0));
  [[-0.42, 0.22], [0.42, 0.22], [-0.42, -0.22], [0.42, -0.22]].forEach(([x, z]) => {
    const w = cyl(0.1, 0.1, 0.07, lambert(0x1a1a1a), x, 0.1, z, 10);
    w.rotation.x = Math.PI / 2;
    g.add(w);
  });
  return g;
}

export function makeBoat() {
  const g = new THREE.Group();
  const hull = lambert(0xf2efe6, { roughness: 0.5 });
  const trim = lambert(0x1f4e79, { roughness: 0.45 });
  const deck = box(1.6, 0.16, 0.48, hull, 0, 0.12, 0);
  g.add(deck);
  g.add(box(1.2, 0.22, 0.4, trim, -0.05, 0.3, 0));
  g.add(box(0.5, 0.16, 0.32, lambert(0x9ec3d6, { roughness: 0.2 }), 0.15, 0.46, 0));
  g.add(cyl(0.03, 0.03, 0.4, lambert(0xdddddd), -0.5, 0.5, 0, 6));
  return g;
}

export function makeGondola() {
  const g = new THREE.Group();
  const red = lambert(0xc4332a, { roughness: 0.36, metalness: 0.2 });
  const glass = lambert(0x9ec3d6, { roughness: 0.14, metalness: 0.35, transparent: true, opacity: 0.72 });
  g.add(box(0.86, 0.54, 0.58, red, 0, 0, 0));
  g.add(box(0.7, 0.26, 0.59, glass, 0, 0.08, 0));
  g.add(box(0.88, 0.24, 0.12, glass, 0, 0.08, 0.24));
  g.add(box(0.88, 0.24, 0.12, glass, 0, 0.08, -0.24));
  g.add(box(0.92, 0.08, 0.62, lambert(0x8d1d16), 0, 0.3, 0));
  g.add(box(0.68, 0.06, 0.46, lambert(0x6a1612), 0, -0.29, 0));
  g.add(cyl(0.022, 0.022, 0.5, lambert(0x888888, { metalness: 0.65 }), 0, 0.56, 0, 6));
  g.add(box(0.24, 0.07, 0.12, lambert(0x777777, { metalness: 0.6 }), 0, 0.82, 0));
  g.add(box(0.14, 0.05, 0.52, lambert(0xf0d27a, { metalness: 0.4 }), 0, -0.32, 0));
  g.add(box(0.14, 0.07, 0.1, lambert(0xffe2a8, { emissive: 0xffcc77, emissiveIntensity: 0.55 }), 0.38, 0.02, 0));
  g.add(box(0.08, 0.08, 0.08, lambert(0xffe2a8, { emissive: 0xffcc77, emissiveIntensity: 0.4 }), -0.28, 0.02, 0.18));
  return g;
}

export function makeClockFace(radius = 0.52) {
  const g = new THREE.Group();
  const rim = lambert(0x2a2218, { roughness: 0.4, metalness: 0.28 });
  const face = lambert(0xf7f1e4, { roughness: 0.32, emissive: 0xf0e6c8, emissiveIntensity: 0.38 });
  const brass = lambert(palette.gold, { metalness: 0.62, roughness: 0.28 });
  const hand = lambert(0x1c1610, { roughness: 0.4 });
  const rimMesh = cyl(radius * 1.1, radius * 1.1, 0.08, rim, 0, 0, 0, 24);
  rimMesh.rotation.x = Math.PI / 2;
  const faceMesh = cyl(radius, radius, 0.09, face, 0, 0, 0.01, 24);
  faceMesh.rotation.x = Math.PI / 2;
  const bezel = cyl(radius * 1.16, radius * 1.16, 0.04, brass, 0, 0, -0.03, 24);
  bezel.rotation.x = Math.PI / 2;
  g.add(bezel, rimMesh, faceMesh);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const tick = box(
      i % 3 === 0 ? 0.055 : 0.032,
      radius * (i % 3 === 0 ? 0.2 : 0.13),
      0.03,
      hand,
      Math.sin(a) * radius * 0.76,
      Math.cos(a) * radius * 0.76,
      0.07,
    );
    tick.rotation.z = -a;
    g.add(tick);
  }
  const hour = box(0.055, radius * 0.42, 0.03, hand, 0, radius * 0.14, 0.08);
  const minute = box(0.038, radius * 0.62, 0.03, hand, 0, radius * 0.22, 0.085);
  hour.rotation.z = -0.7;
  minute.rotation.z = 0.45;
  g.add(hour, minute);
  g.add(sph(0.05, brass, 0, 0, 0.1, 8));
  return g;
}

export function makeTrainCar(color = palette.rail) {
  const g = new THREE.Group();
  const body = lambert(0xf7f4ee, { roughness: 0.28, metalness: 0.22 });
  const stripe = lambert(color, { roughness: 0.34, metalness: 0.16 });
  const glass = lambert(0x7eb8cc, { roughness: 0.12, metalness: 0.42, transparent: true, opacity: 0.82 });
  g.add(box(1.72, 0.4, 0.42, body, 0, 0.3, 0));
  g.add(box(1.74, 0.1, 0.43, stripe, 0, 0.17, 0));
  g.add(box(1.42, 0.16, 0.43, glass, 0, 0.34, 0));
  g.add(box(1.72, 0.06, 0.44, lambert(0x2a2e32), 0, 0.11, 0));
  g.add(box(0.18, 0.24, 0.3, lambert(0xffe7a8, { emissive: 0xffd27a, emissiveIntensity: 0.7 }), 0.84, 0.3, 0));
  g.add(box(0.18, 0.24, 0.3, lambert(0xffe7a8, { emissive: 0xffd27a, emissiveIntensity: 0.45 }), -0.84, 0.3, 0));
  g.add(box(0.26, 0.08, 0.2, lambert(0x1f7a52, { emissive: 0x1d5a40, emissiveIntensity: 0.35 }), 0, 0.52, 0));
  g.add(box(0.12, 0.1, 0.12, lambert(0x222222), 0.34, 0.05, 0));
  g.add(box(0.12, 0.1, 0.12, lambert(0x222222), -0.34, 0.05, 0));
  g.add(cyl(0.08, 0.08, 0.46, lambert(0x1a1a1a), 0.42, 0.08, 0, 8).rotateX(Math.PI / 2));
  return g;
}

export function makeBangbang() {
  const g = makePerson({ shirt: 0x5a4636, pants: 0x2a241c, scale: 1.45 });
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.92, 6),
    new THREE.MeshStandardMaterial({ color: 0x6a4a2a }),
  );
  pole.rotation.z = Math.PI / 2;
  pole.position.set(0, 0.5, 0.14);
  g.add(pole);
  const basketL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.08, 0.12, 8),
    new THREE.MeshStandardMaterial({ color: 0x8d6a3a }),
  );
  basketL.position.set(-0.38, 0.38, 0.14);
  g.add(basketL);
  const basketR = basketL.clone();
  basketR.position.x = 0.38;
  g.add(basketR);
  return g;
}

export function makeAC() {
  return box(0.16, 0.1, 0.08, lambert(0xd8dde0, { roughness: 0.4, metalness: 0.3 }));
}

export function makeLamp() {
  const g = new THREE.Group();
  g.add(cyl(0.025, 0.03, 0.7, lambert(0x2c2c2c, { metalness: 0.4 }), 0, 0.35, 0, 6));
  const bulb = sph(0.06, lambert(0xffe2a8, { emissive: 0xffcc77, emissiveIntensity: 1.15 }), 0, 0.74, 0, 8);
  g.add(bulb);
  g.userData.bulb = bulb;
  return g;
}
