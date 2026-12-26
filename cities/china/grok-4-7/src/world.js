import * as THREE from 'three';
import {
  WATER_Y,
  TABLE_RADIUS,
  WORLD,
  heightAt,
  isLand,
  landSDF,
  peninsulaCenter,
  peninsulaHalfWidth,
  findShore,
  oppositeShore,
  yangtzeWidth,
  jialingWidth,
} from './geo.js';
import { fbm, hash2 } from './noise.js';
import { skyFragment, skyVertex, waterFragment, waterVertex } from './shaders.js';
import {
  box,
  cyl,
  lambert,
  makeAC,
  makeBoat,
  makeBus,
  makeGondola,
  makeLamp,
  makeLantern,
  makePerson,
  makePitchedRoof,
  makeSign,
  makeTaxi,
  makeTrainCar,
  makeTree,
  makeHillHouse,
  makeHongyaBay,
  makeMidrise,
  makeSailTower,
  makeCrystalBridge,
  makeClockFace,
  makeWindowMaterial,
  palette,
  plaqueTexture,
  poseSit,
  sph,
  woodTexture,
} from './kit.js';

function terrainColor(x, z, h) {
  const sdf = landSDF(x, z);
  if (h < WATER_Y + 0.05 || sdf > -0.05) {
    return new THREE.Color(0x3d4a38);
  }
  if (sdf > -1.35) {
    const rock = 0.28 + fbm(x * 1.6, z * 1.6) * 0.12;
    const strata = 0.04 * Math.sin(h * 9.0 + fbm(x, z) * 4.0);
    return new THREE.Color().setHSL(0.08, 0.22, rock + strata);
  }
  if (h > 7.2) return new THREE.Color().setHSL(0.27, 0.3, 0.27);
  const urban = isLand(x, z, 1.4) && Math.abs(z) < 10 && x > -18 && x < 14;
  if (urban) return new THREE.Color().setHSL(0.1, 0.12, 0.4 + fbm(x * 2, z * 2) * 0.05);
  return new THREE.Color().setHSL(0.26, 0.36, 0.25 + fbm(x, z) * 0.08);
}

export function createSharedUniforms() {
  return {
    uNight: { value: 0.22 },
    uTime: { value: 0 },
    uWindowWarm: { value: new THREE.Color(0xffc27a) },
    uFogColor: { value: new THREE.Color(0xc9b39a) },
    uFogDensity: { value: 0.018 },
    uSunDir: { value: new THREE.Vector3(0.45, 0.42, 0.35).normalize() },
    uSunColor: { value: new THREE.Color(0xffc48a) },
  };
}

function buildTerrain() {
  const segs = 220;
  const geo = new THREE.PlaneGeometry(WORLD, WORLD, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = heightAt(x, z);
    pos.setY(i, h);
    const c = terrainColor(x, z, h);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = lambert(0xffffff, { vertexColors: true, roughness: 0.92 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

function buildWater(shared) {
  const geo = new THREE.CircleGeometry(TABLE_RADIUS - 0.55, 96);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: shared.uTime,
      uNight: shared.uNight,
      uSunDir: shared.uSunDir,
      uSunColor: shared.uSunColor,
      uDeep: { value: new THREE.Color(0x1a4a58) },
      uShallow: { value: new THREE.Color(0x3d8a86) },
      uFogColor: shared.uFogColor,
      uFogDensity: shared.uFogDensity,
    },
    vertexShader: waterVertex,
    fragmentShader: waterFragment,
    transparent: true,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = WATER_Y;
  mesh.receiveShadow = true;
  return mesh;
}

function buildSky(shared) {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTop: { value: new THREE.Color(0x6f8fb8) },
      uHorizon: { value: new THREE.Color(0xf0c39a) },
      uBottom: { value: new THREE.Color(0x8a6a52) },
      uSunDir: shared.uSunDir,
      uSunColor: shared.uSunColor,
      uNight: shared.uNight,
      uTime: shared.uTime,
    },
    vertexShader: skyVertex,
    fragmentShader: skyFragment,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 20), mat);
  return mesh;
}

function buildTable() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({
    map: woodTexture(),
    roughness: 0.62,
    metalness: 0.08,
  });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(TABLE_RADIUS + 2.4, TABLE_RADIUS + 2.7, 1.55, 80), wood);
  top.position.y = -1.72;
  top.receiveShadow = true;
  top.castShadow = true;
  g.add(top);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(TABLE_RADIUS + 1.35, 0.42, 12, 90),
    lambert(0x3b2718, { roughness: 0.5, metalness: 0.15 }),
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.92;
  g.add(rim);

  const brass = new THREE.Mesh(
    new THREE.TorusGeometry(TABLE_RADIUS - 0.15, 0.08, 8, 90),
    lambert(palette.gold, { roughness: 0.3, metalness: 0.75 }),
  );
  brass.rotation.x = Math.PI / 2;
  brass.position.y = -0.82;
  g.add(brass);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(78, 48),
    lambert(0x16110e, { roughness: 0.95 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -5.85;
  floor.receiveShadow = true;
  g.add(floor);

  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.08, 1.5),
    new THREE.MeshStandardMaterial({ map: plaqueTexture(), roughness: 0.35, metalness: 0.55 }),
  );
  plaque.position.set(16.5, -1.08, 27.2);
  plaque.rotation.x = -0.55;
  plaque.rotation.y = -0.55;
  g.add(plaque);

  const legMat = lambert(0x2a1b12, { roughness: 0.7 });
  [[-16, -16], [16, -16], [-16, 16], [16, 16]].forEach(([x, z]) => {
    g.add(cyl(0.55, 0.7, 3.2, legMat, x, -4.05, z, 10));
  });
  return g;
}

function addWindowsBuilding(parent, shared, x, z, w, d, h, color, rot = 0) {
  const y = heightAt(x, z);
  if (y < 0.4) return null;
  const mat = makeWindowMaterial(color, shared);
  const mesh = box(w, h, d, mat, 0, h / 2, 0);
  const g = new THREE.Group();
  g.add(mesh);
  if (hash2(x + 4, z) > 0.62) {
    const roof = makePitchedRoof(w + 0.12, d + 0.12, lambert(hash2(x, z + 2) > 0.5 ? 0x6a3a2a : palette.roofTile, { roughness: 0.7 }));
    roof.position.y = h + 0.2;
    g.add(roof);
  } else {
    const roof = box(w + 0.08, 0.08, d + 0.08, lambert(palette.roofTile, { roughness: 0.7 }), 0, h + 0.04, 0);
    g.add(roof);
  }
  if (hash2(x, z) > 0.55) {
    const ac = makeAC();
    ac.position.set(w * 0.35, h * 0.55, d / 2 + 0.05);
    g.add(ac);
  }
  if (hash2(z, x) > 0.72) {
    const laundry = box(0.28, 0.12, 0.02, lambert(hash2(x, 9) > 0.5 ? 0xdfe7ef : 0xc45b4a), 0, h * 0.62, d / 2 + 0.04);
    g.add(laundry);
  }
  g.position.set(x, y, z);
  g.rotation.y = rot;
  parent.add(g);
  return g;
}

function scatterCity(root, shared) {
  const colors = [palette.wallA, palette.wallB, palette.wallC, palette.wallD, palette.wallE, palette.wallF, 0xa8b3a0, 0xc9896a];
  let n = 0;
  for (let x = -18.5; x <= 13.6; x += 1.02) {
    for (let zOff = -7.6; zOff <= 7.6; zOff += 1.02) {
      const z = peninsulaCenter(x) + zOff;
      if (!isLand(x, z, 0.95)) continue;
      if (Math.hypot(x - 11.05, z) < 5.1) continue;
      if (Math.hypot(x - 4.55, z - 3.8) < 5.6) continue;
      if (Math.hypot(x + 2.1, z - 0.3) < 4.8) continue;
      if (Math.hypot(x + 8.4, z + 1.4) < 6.6) continue;
      if (Math.hypot(x + 14.2, z - (findShore(-14.2, 1) - 0.85)) < 3.8) continue;
      if (Math.hypot(x - 15.4, z) < 3.2) continue;
      if (Math.abs(x - 2.4) < 2.4 && z < peninsulaCenter(x) - 0.15 && z > findShore(x, -1) - 0.15) continue;
      if (Math.hypot(x - 4.4, z + 4.3) < 3.1) continue;
      if (Math.abs(zOff) < 0.78) continue;
      if (hash2(x * 3.1, z * 2.7) < 0.1) continue;
      const downtown = Math.abs(x + 1.5) < 5.4;
      const oldTown = (x > 3.4 && zOff > 1.1) || (x > 1.0 && zOff < -1.4);
      const y = heightAt(x, z);
      if (y < 0.45) continue;
      const px = x + (hash2(x, 1) - 0.5) * 0.16;
      const rot = (hash2(x, z) - 0.5) * 0.28;
      if (oldTown) {
        const house = makeHillHouse(shared, colors[n % colors.length], 2 + Math.floor(hash2(x, z) * 3));
        house.position.set(px, y, z);
        house.rotation.y = rot;
        root.add(house);
      } else if (downtown) {
        const h = 2.4 + hash2(x, z) * 3.1;
        addWindowsBuilding(root, shared, px, z, 0.72 + hash2(z, x) * 0.3, 0.66 + hash2(x + 2, z) * 0.24, h, colors[n % colors.length], rot);
      } else {
        const mid = makeMidrise(shared, colors[n % colors.length], 1.7 + hash2(x, z) * 2.6);
        mid.position.set(px, y, z);
        mid.rotation.y = rot;
        root.add(mid);
      }
      if (n % 5 === 0) {
        const neon = makeSign(['小面', '火锅', '抄手', '夜市', '江湖菜'][n % 5], 0.46, 0.2, n % 2 ? '#b42318' : '#1d4a6a', '#ffe9b0');
        neon.position.set(x, y + 0.92, z + (zOff > 0 ? -0.42 : 0.42));
        root.add(neon);
      }
      n += 1;
    }
  }

  for (let x = -17.5; x <= 13.2; x += 1.15) {
    for (const side of [1, -1]) {
      const z = findShore(x, side) - side * 0.42;
      if (!isLand(x, z, 0.25)) continue;
      if (Math.hypot(x - 4.55, z - 3.8) < 5.2) continue;
      if (Math.hypot(x - 11.05, z) < 4.4) continue;
      if (Math.hypot(x + 14.2, z - (findShore(-14.2, 1) - 0.85)) < 3.4) continue;
      if (Math.abs(x - 2.4) < 2.2 && side < 0) continue;
      if (x > 2.8 && x < 6.2 && side < 0) continue;
      const y = heightAt(x, z);
      if (y < 0.7) continue;
      const house = makeHillHouse(shared, colors[(Math.abs(Math.round(x * 3)) + (side > 0 ? 2 : 0)) % colors.length], 2 + Math.floor(hash2(x, z) * 3));
      house.position.set(x, y, z);
      house.rotation.y = side > 0 ? 0.08 : Math.PI + 0.08;
      root.add(house);
    }
  }

  for (let i = 0; i < 120; i += 1) {
    const x = -26 + hash2(i, 2) * 52;
    const z = (hash2(i, 5) > 0.5 ? 1 : -1) * (13.2 + hash2(i, 8) * 13);
    if (!isLand(x, z, 1.1)) continue;
    const y = heightAt(x, z);
    if (hash2(i, 4) > 0.42) {
      const house = makeHillHouse(shared, colors[i % colors.length], 2 + (i % 3));
      house.position.set(x, y, z);
      house.rotation.y = hash2(i, 9) * 0.6;
      root.add(house);
    } else {
      addWindowsBuilding(root, shared, x, z, 0.74, 0.66, 1.2 + hash2(i, 3) * 2.4, colors[i % colors.length], hash2(i, 9) * 0.6);
    }
  }
}

function buildRaffles(root, shared) {
  const g = new THREE.Group();
  const x = 11.05;
  const z = peninsulaCenter(x);
  const y = heightAt(x, z);
  const glass = lambert(0x5ebfd4, {
    roughness: 0.06,
    metalness: 0.66,
    transparent: true,
    opacity: 0.92,
    emissive: 0x1a6a82,
    emissiveIntensity: 0.58,
  });
  const podium = makeWindowMaterial(0x7d8d98, shared);
  g.add(box(10.8, 0.95, 5.35, podium, 0, 0.48, 0));
  g.add(box(10.95, 0.14, 5.5, lambert(0x8aa0ac, { roughness: 0.38 }), 0, 1.0, 0));
  g.add(box(9.8, 0.08, 0.12, lambert(0xd7eef8, { metalness: 0.4, roughness: 0.18 }), 0, 0.72, 2.72));
  const towers = [
    [-4.05, -1.52, 11.4, 1.72, 1.08],
    [-4.05, 1.52, 12.0, 1.72, 1.08],
    [-1.35, -1.58, 12.8, 1.78, 1.12],
    [-1.35, 1.58, 13.5, 1.78, 1.12],
    [1.35, -1.58, 13.1, 1.78, 1.12],
    [1.35, 1.58, 13.8, 1.78, 1.12],
    [4.05, -1.52, 11.6, 1.7, 1.06],
    [4.05, 1.52, 12.3, 1.7, 1.06],
  ];
  let maxTop = 0;
  towers.forEach(([dx, dz, h, w, d]) => {
    const tower = makeSailTower(w, d, h, glass);
    tower.position.set(dx, 1.06, dz);
    tower.rotation.y = dz > 0 ? 0.18 : -0.18;
    g.add(tower);
    maxTop = Math.max(maxTop, 1.06 + h);
  });
  const sky = makeCrystalBridge(9.55, 4.85, 2.35);
  sky.position.set(0.0, maxTop - 0.42, 0);
  g.add(sky);
  const sign = makeSign('来福士', 2.3, 0.56, '#1b3a4a', '#e8f6ff');
  sign.position.set(0, 1.62, 2.62);
  g.add(sign);
  g.position.set(x, y, z);
  root.add(g);
}

function buildHongyadong(root) {
  const g = new THREE.Group();
  const x = 4.55;
  const shore = findShore(x, 1);
  const zTop = shore - 4.15;
  const zBot = shore + 0.12;
  const originZ = (zTop + zBot) * 0.5;
  const y = heightAt(x, originZ);
  const stone = lambert(0x7a7064, { roughness: 0.92 });
  const wood = lambert(0x6a3d22, { roughness: 0.7 });
  const woodLite = lambert(0x8a5530, { roughness: 0.64 });
  const walls = [0xf0d7a4, 0xe4bc7a, 0xd9a05c, 0xedd8b0, 0xc9844e, 0xe8c48a];

  const cliffZ = zTop - originZ - 0.95;
  g.add(box(8.6, 5.2, 1.45, stone, 0, 2.05, cliffZ));
  for (let i = 0; i < 12; i += 1) {
    g.add(box(8.7, 0.08, 1.52, lambert(i % 2 ? 0x6a6156 : 0x8a8074), 0, -0.15 + i * 0.38, cliffZ));
  }

  const lanterns = [];
  const topY = heightAt(x, zTop) + 3.15;
  const botY = Math.max(1.35, heightAt(x, zBot) + 0.22);
  const floors = 11;
  const cols = 7;
  const bayW = 1.08;
  const span = (cols - 1) * bayW;
  for (let floor = 0; floor < floors; floor += 1) {
    const t = floor / (floors - 1);
    const worldZ = zBot + (zTop - zBot) * t;
    const worldY = botY + (topY - botY) * t;
    const fy = worldY - y;
    const fz = worldZ - originZ;
    g.add(box(span + 1.55, 0.1, 1.28, wood, 0, fy + 0.42, fz));
    g.add(box(span + 1.62, 0.05, 0.08, woodLite, 0, fy + 0.58, fz + 0.62));
    for (let c = 0; c < cols; c += 1) {
      const bay = makeHongyaBay(0.98, 1.02, walls[(floor + c) % walls.length]);
      bay.position.set(-span / 2 + c * bayW, fy, fz);
      g.add(bay);
      const bx = -span / 2 + c * bayW;
      const stiltH = 0.7 + (floors - 1 - floor) * 0.18;
      g.add(cyl(0.042, 0.058, stiltH, wood, bx - 0.3, fy - stiltH * 0.28, fz + 0.48, 6));
      g.add(cyl(0.042, 0.058, stiltH, wood, bx + 0.3, fy - stiltH * 0.28, fz + 0.48, 6));
      if (floor < 4) {
        g.add(cyl(0.05, 0.07, stiltH + 0.55, wood, bx, fy - (stiltH + 0.55) * 0.42, fz + 0.18, 6));
      }
    }
    for (let i = 0; i < cols; i += 1) {
      const lantern = makeLantern(0.52 + (i % 3) * 0.03);
      lantern.position.set(-span / 2 + i * bayW, fy + 0.86, fz + 0.82);
      lantern.userData.baseY = lantern.position.y;
      g.add(lantern);
      lanterns.push(lantern);
    }
  }

  const sign = makeSign('洪崖洞', 2.55, 0.72, '#8d1d16', '#ffd98a');
  sign.position.set(0, topY + 1.28 - y, zTop - originZ + 0.2);
  g.add(sign);
  const night = makeSign('十一层吊脚楼', 2.05, 0.38, '#5a1d16', '#ffe2a0');
  night.position.set(0, botY + 0.35 - y, zBot - originZ + 0.78);
  g.add(night);

  g.position.set(x, y, originZ);
  g.rotation.y = 0.04;
  root.add(g);
  return lanterns;
}

function buildJiefangbei(root, shared) {
  const g = new THREE.Group();
  const x = -2.1;
  const z = 0.3;
  const y = heightAt(x, z);
  const stone = lambert(0xd8d0c2, { roughness: 0.48 });
  const stoneDark = lambert(0xc4bbaa, { roughness: 0.52 });
  const gold = lambert(palette.gold, { metalness: 0.65, roughness: 0.28 });
  g.add(cyl(4.55, 4.85, 0.14, lambert(0xd8d0c0, { roughness: 0.7 }), 0, 0.07, 0, 24));
  g.add(cyl(2.55, 2.75, 0.1, lambert(0xcfc6b4, { roughness: 0.65 }), 0, 0.16, 0, 20));
  g.add(cyl(1.92, 2.18, 0.42, stone, 0, 0.38, 0, 8));
  g.add(cyl(1.58, 1.78, 0.38, stoneDark, 0, 0.76, 0, 8));
  g.add(cyl(1.22, 1.38, 6.55, stone, 0, 4.18, 0, 8));
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    g.add(box(0.1, 6.35, 0.1, stoneDark, Math.cos(a) * 1.28, 4.18, Math.sin(a) * 1.28));
  }
  g.add(cyl(1.42, 1.42, 0.22, gold, 0, 7.52, 0, 8));
  g.add(cyl(1.34, 1.28, 1.55, stone, 0, 8.38, 0, 8));
  g.add(cyl(1.46, 1.46, 0.18, gold, 0, 9.22, 0, 8));
  g.add(cyl(0.42, 0.72, 0.85, gold, 0, 9.72, 0, 8));
  g.add(cyl(0.16, 0.28, 0.72, gold, 0, 10.42, 0, 8));
  g.add(sph(0.3, lambert(0xf0d27a, { emissive: 0xd4a24a, emissiveIntensity: 0.8, metalness: 0.5 }), 0, 10.92, 0, 10));
  [
    [1.38, 0, Math.PI / 2],
    [-1.38, 0, -Math.PI / 2],
    [0, 1.38, 0],
    [0, -1.38, Math.PI],
  ].forEach(([dx, dz, rot]) => {
    const face = makeClockFace(0.72);
    face.position.set(dx, 8.38, dz);
    face.rotation.y = rot;
    g.add(face);
  });
  const sign = makeSign('解放碑', 1.55, 0.42, '#7a1d16', '#ffe2a0');
  sign.position.set(0, 5.55, 1.42);
  g.add(sign);

  const glass = makeWindowMaterial(0x8aa4b4, shared);
  [[3.8, -3.5, 3.5], [4.6, 0.2, 3.7], [-3.4, 3.7, 3.3], [3.9, 3.6, 3.6]].forEach(([dx, dz, h]) => {
    g.add(box(1.15, h, 1.05, glass, dx, h / 2, dz));
    g.add(box(1.22, 0.08, 1.12, lambert(0x4d5962), dx, h + 0.04, dz));
  });

  g.position.set(x, y, z);
  root.add(g);
}

function buildGreatHall(root) {
  const g = new THREE.Group();
  const x = -8.4;
  const z = -1.4;
  const y = heightAt(x, z);
  const wall = lambert(0xe6d6b4, { roughness: 0.6 });
  const red = lambert(0x9a2e24, { roughness: 0.52 });
  const green = lambert(0x2f8a52, { roughness: 0.34, metalness: 0.2 });
  const gold = lambert(palette.gold, { metalness: 0.55, roughness: 0.3 });
  const tile = lambert(0x246b40, { roughness: 0.4 });
  g.add(cyl(4.6, 4.9, 0.16, lambert(0xcfc3ae), 0, 0.08, 0, 32));
  g.add(cyl(3.15, 3.35, 0.28, lambert(0xcfc3ae), 0, 0.28, 0, 28));
  g.add(cyl(2.55, 2.7, 0.22, lambert(0xd8ccb6), 0, 0.52, 0, 28));
  g.add(box(5.6, 1.15, 3.7, wall, 0, 0.92, 0));
  g.add(box(1.85, 1.45, 2.55, wall, -3.55, 1.08, 0));
  g.add(box(1.85, 1.45, 2.55, wall, 3.55, 1.08, 0));
  g.add(box(2.25, 0.1, 2.95, green, -3.55, 1.86, 0));
  g.add(box(2.25, 0.1, 2.95, green, 3.55, 1.86, 0));
  g.add(box(1.85, 0.28, 2.45, tile, -3.55, 2.04, 0));
  g.add(box(1.85, 0.28, 2.45, tile, 3.55, 2.04, 0));
  g.add(box(2.35, 0.06, 0.22, green, -3.55, 1.98, 1.42));
  g.add(box(2.35, 0.06, 0.22, green, 3.55, 1.98, 1.42));
  g.add(cyl(1.72, 1.88, 1.55, lambert(0xc44538, { roughness: 0.5 }), 0, 2.12, 0, 28));
  g.add(cyl(1.95, 1.95, 0.12, gold, 0, 2.92, 0, 28));
  for (let i = 0; i < 28; i += 1) {
    const a = (i / 28) * Math.PI * 2;
    const cx = Math.cos(a) * 1.92;
    const cz = Math.sin(a) * 1.92;
    g.add(cyl(0.13, 0.15, 1.58, red, cx, 2.12, cz, 10));
    g.add(cyl(0.16, 0.12, 0.12, gold, cx, 2.94, cz, 8));
  }
  g.add(cyl(1.62, 1.82, 0.28, green, 0, 3.12, 0, 28));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.82, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), green);
  dome.position.y = 3.26;
  dome.castShadow = true;
  dome.receiveShadow = true;
  g.add(dome);
  for (let i = 0; i < 7; i += 1) {
    const ringR = Math.cos((i / 7) * Math.PI * 0.48) * 1.82;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(Math.max(0.28, ringR), 0.034, 6, 36), tile);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 3.26 + Math.sin((i / 7) * Math.PI * 0.48) * 1.82;
    g.add(ring);
  }
  for (let i = 0; i < 18; i += 1) {
    const a = (i / 18) * Math.PI * 2;
    const pts = [];
    for (let k = 0; k <= 12; k += 1) {
      const p = (k / 12) * Math.PI * 0.5;
      pts.push(new THREE.Vector3(Math.cos(a) * Math.sin(p) * 1.84, 3.26 + Math.cos(p) * 1.84, Math.sin(a) * Math.sin(p) * 1.84));
    }
    const rib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.038, 5, false), gold);
    rib.castShadow = true;
    g.add(rib);
  }
  g.add(cyl(0.46, 0.58, 0.3, green, 0, 5.12, 0, 12));
  g.add(cyl(0.08, 0.1, 0.62, gold, 0, 5.54, 0, 8));
  g.add(sph(0.16, lambert(palette.gold, { metalness: 0.7, emissive: 0xd4a24a, emissiveIntensity: 0.35 }), 0, 5.92, 0, 8));
  [-3.55, 3.55].forEach((wx) => {
    for (let i = 0; i < 5; i += 1) {
      g.add(cyl(0.08, 0.09, 1.15, red, wx - 0.7 + i * 0.35, 1.05, 1.22, 8));
    }
    const wingRoof = makePitchedRoof(2.45, 3.05, green);
    wingRoof.position.set(wx, 2.22, 0);
    g.add(wingRoof);
  });
  g.add(box(0.7, 0.85, 0.08, red, 0, 0.95, 1.88));
  for (let i = 0; i < 12; i += 1) {
    g.add(box(5.4 - i * 0.18, 0.1, 0.36, lambert(0xb7aa98), 0, 0.1 + i * 0.1, 2.55 + i * 0.2));
  }
  const sign = makeSign('人民大礼堂', 1.7, 0.38, '#1f4a32', '#e7f6d8');
  sign.position.set(0, 1.58, 1.95);
  g.add(sign);
  g.position.set(x, y, z);
  root.add(g);
}

function buildLiziba(root, shared) {
  const g = new THREE.Group();
  const x = -14.2;
  const z = findShore(x, 1) - 0.85;
  const y = heightAt(x, z);
  const wall = makeWindowMaterial(0xe4d8c4, shared);
  const holeY = 2.85;
  g.add(box(1.7, 7.15, 2.55, wall, -2.45, 3.58, 0));
  g.add(box(1.7, 7.15, 2.55, wall, 2.45, 3.58, 0));
  g.add(box(6.6, 1.95, 2.55, wall, 0, 6.05, 0));
  g.add(box(6.6, 1.5, 2.55, wall, 0, 0.75, 0));
  for (let i = 0; i < 6; i += 1) {
    const by = 1.55 + i * 0.82;
    if (Math.abs(by - holeY) < 1.15) continue;
    g.add(box(0.42, 0.08, 0.55, lambert(0xcfc6b4), -3.28, by, 0.85));
    g.add(box(0.42, 0.08, 0.55, lambert(0xcfc6b4), 3.28, by, 0.85));
    g.add(box(0.08, 0.28, 0.55, lambert(0x8a8478), -3.46, by + 0.16, 0.85));
    g.add(box(0.08, 0.28, 0.55, lambert(0x8a8478), 3.46, by + 0.16, 0.85));
  }
  g.add(box(3.35, 0.12, 2.95, lambert(0x8a8478), 0, holeY - 1.12, 0));
  g.add(box(3.35, 0.12, 0.12, lambert(0x5a534c), 0, holeY + 1.22, 1.3));
  g.add(box(3.35, 0.12, 0.12, lambert(0x5a534c), 0, holeY + 1.22, -1.3));
  g.add(box(3.45, 0.08, 0.9, lambert(0x6a7076, { metalness: 0.35 }), 0, holeY - 0.92, 0));
  g.add(box(3.05, 0.06, 0.68, lambert(0xcfc6b4), 0, holeY - 1.04, 1.58));
  g.add(box(6.25, 0.14, 2.55, lambert(0x3d3a38), 0, 7.02, 0));
  g.add(box(2.15, 0.12, 0.92, lambert(0x2f8f6b, { emissive: 0x1d5a40, emissiveIntensity: 0.55 }), 0, holeY + 1.14, 1.34));
  g.add(box(0.18, 0.18, 0.18, lambert(0xffe2a8, { emissive: 0xffcc77, emissiveIntensity: 0.9 }), -1.15, holeY, 1.28));
  g.add(box(0.18, 0.18, 0.18, lambert(0xffe2a8, { emissive: 0xffcc77, emissiveIntensity: 0.9 }), 1.15, holeY, 1.28));
  g.add(box(2.55, 0.08, 1.2, lambert(0xcfc6b4), 0, 0.12, 2.12));
  g.add(box(2.65, 0.06, 0.08, lambert(0x6d7278, { metalness: 0.4 }), 0, 0.42, 2.62));
  g.add(box(0.08, 0.42, 0.08, lambert(0x6d7278), -1.2, 0.28, 2.62));
  g.add(box(0.08, 0.42, 0.08, lambert(0x6d7278), 1.2, 0.28, 2.62));
  const sign = makeSign('李子坝', 1.85, 0.46, '#1d5a40', '#eafff2');
  sign.position.set(0, 7.28, 1.28);
  g.add(sign);
  const station = makeSign('轻轨穿楼', 1.45, 0.34, '#1f4a38', '#d8ffe8');
  station.position.set(0, holeY + 1.28, 1.28);
  g.add(station);
  g.position.set(x, y, z);
  root.add(g);
  return { x, y: y + holeY, z };
}

function buildCableway(root) {
  const g = new THREE.Group();
  const x = 2.2;
  const zA = findShore(x, -1) + 0.9;
  const zB = oppositeShore(x, -1) - 0.9;
  const yA = heightAt(x, zA) + 0.2;
  const yB = heightAt(x, zB) + 0.2;
  const steel = lambert(0x6d7278, { metalness: 0.55, roughness: 0.35 });
  g.add(box(1.45, 1.7, 1.25, lambert(0xcfc6b8), x, yA + 0.85, zA));
  g.add(box(1.45, 1.7, 1.25, lambert(0xcfc6b8), x, yB + 0.85, zB));
  g.add(box(1.55, 0.12, 1.35, lambert(0x8d1d16), x, yA + 1.76, zA));
  g.add(box(1.55, 0.12, 1.35, lambert(0x8d1d16), x, yB + 1.76, zB));
  g.add(cyl(0.12, 0.16, 6.6, steel, x, yA + 3.4, zA, 8));
  g.add(cyl(0.12, 0.16, 6.8, steel, x, yB + 3.5, zB, 8));
  g.add(box(1.05, 0.16, 0.28, steel, x, yA + 6.75, zA));
  g.add(box(1.05, 0.16, 0.28, steel, x, yB + 6.95, zB));
  g.add(box(0.14, 1.2, 0.14, steel, x - 0.32, yA + 6.2, zA));
  g.add(box(0.14, 1.2, 0.14, steel, x + 0.32, yA + 6.2, zA));
  g.add(box(0.14, 1.2, 0.14, steel, x - 0.32, yB + 6.3, zB));
  g.add(box(0.14, 1.2, 0.14, steel, x + 0.32, yB + 6.3, zB));

  const cableMat = lambert(0x1a1a1a, { metalness: 0.78, roughness: 0.22 });
  const p0 = new THREE.Vector3(x, yA + 6.65, zA);
  const p1 = new THREE.Vector3(x, yB + 6.85, zB);
  const mid = p0.clone().lerp(p1, 0.5);
  mid.y -= 1.35;
  const curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.085, 8, false), cableMat);
  g.add(tube);
  const tube2 = new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(
        p0.clone().add(new THREE.Vector3(0.34, 0, 0)),
        mid.clone().add(new THREE.Vector3(0.34, 0, 0)),
        p1.clone().add(new THREE.Vector3(0.34, 0, 0)),
      ),
      64,
      0.078,
      8,
      false,
    ),
    cableMat,
  );
  g.add(tube2);

  const sign = makeSign('长江索道', 1.4, 0.36, '#8d1d16', '#ffe2a0');
  sign.position.set(x, yA + 2.15, zA + 0.75);
  g.add(sign);
  root.add(g);
  return { curve, gondolas: [] };
}

function buildBridges(root) {
  const steel = lambert(0x8b9096, { metalness: 0.45, roughness: 0.4 });
  const deck = lambert(0x4d5258, { roughness: 0.7 });

  function span(x, z0, z1, y, name) {
    const g = new THREE.Group();
    const len = Math.abs(z1 - z0);
    const mid = (z0 + z1) / 2;
    g.add(box(0.7, 0.1, len, deck, x, y, mid));
    g.add(box(0.08, 0.45, len, steel, x - 0.32, y + 0.22, mid));
    g.add(box(0.08, 0.45, len, steel, x + 0.32, y + 0.22, mid));
    const pillars = 4;
    for (let i = 1; i < pillars; i += 1) {
      const z = z0 + ((z1 - z0) * i) / pillars;
      g.add(cyl(0.08, 0.1, y - WATER_Y, steel, x, (y + WATER_Y) / 2, z, 8));
    }
    if (name) {
      const sign = makeSign(name, 0.9, 0.24, '#243848', '#e8f0f4');
      sign.position.set(x, y + 0.7, mid);
      g.add(sign);
    }
    root.add(g);
  }

  const x1 = 4.8;
  span(x1, findShore(x1, 1) - 0.15, oppositeShore(x1, 1) + 0.2, 1.55, '千厮门');
  const x2 = -6.5;
  span(x2, findShore(x2, -1) + 0.15, oppositeShore(x2, -1) - 0.2, 1.7, null);
  span(9.6, findShore(9.6, -1) + 0.15, oppositeShore(9.6, -1) - 0.2, 1.5, null);
}

function buildStairs(root) {
  const g = new THREE.Group();
  const x = 2.4;
  const zStart = peninsulaCenter(x) - 0.35;
  const zEnd = findShore(x, -1) + 0.28;
  const stone = lambert(0xc4b8a4, { roughness: 0.86 });
  const riser = lambert(0x6f675c, { roughness: 0.9 });
  const rail = lambert(0x5a4636, { roughness: 0.6 });
  const steps = [];
  const count = 36;
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    const z = zStart + (zEnd - zStart) * t;
    const y = heightAt(x, z);
    const step = box(3.55, 0.22, 0.38, stone, x, y + 0.12, z);
    g.add(step);
    g.add(box(3.58, 0.16, 0.1, riser, x, y + 0.08, z + 0.18));
    g.add(box(3.6, 0.05, 0.08, lambert(0x8a7a62), x, y + 0.24, z + 0.14));
    steps.push(new THREE.Vector3(x, y + 0.28, z));
    if (i % 2 === 0) {
      g.add(box(0.09, 0.72, 0.09, rail, x - 1.52, y + 0.46, z));
      g.add(box(0.09, 0.72, 0.09, rail, x + 1.52, y + 0.46, z));
    }
    if (i % 4 === 0 && y > 1.15) {
      const leftShop = lambert(i % 8 ? 0xc47a5a : 0xd9cfc0);
      const rightShop = lambert(i % 8 ? 0xb7c0c4 : 0xcbb79a);
      g.add(box(0.9, 1.18, 0.72, leftShop, x - 2.28, y + 0.62, z));
      g.add(box(0.9, 1.18, 0.72, rightShop, x + 2.28, y + 0.62, z));
      const roofL = makePitchedRoof(1.02, 0.84, lambert(0x2c2926, { roughness: 0.62 }));
      const roofR = makePitchedRoof(1.02, 0.84, lambert(0x2c2926, { roughness: 0.62 }));
      roofL.position.set(x - 2.28, y + 1.34, z);
      roofR.position.set(x + 2.28, y + 1.34, z);
      g.add(roofL, roofR);
      const shop = makeSign(i % 8 ? '小面' : '火锅', 0.52, 0.2, '#8d1d16', '#ffe2a0');
      shop.position.set(x - 2.28, y + 1.12, z + 0.38);
      g.add(shop);
      const lantern = makeLantern(0.72);
      lantern.position.set(x - 1.55, y + 1.22, z + 0.2);
      lantern.userData.baseY = lantern.position.y;
      g.add(lantern);
    }
  }
  const sign = makeSign('十八梯', 1.45, 0.4, '#5a3a22', '#f0d7ad');
  sign.position.set(x, heightAt(x, zStart) + 1.15, zStart + 0.28);
  g.add(sign);
  const gateL = box(0.18, 1.55, 0.18, lambert(0x6a3b24), x - 1.55, heightAt(x, zStart) + 0.78, zStart);
  const gateR = box(0.18, 1.55, 0.18, lambert(0x6a3b24), x + 1.55, heightAt(x, zStart) + 0.78, zStart);
  g.add(gateL, gateR);
  g.add(box(3.4, 0.14, 0.22, lambert(0x8d1d16), x, heightAt(x, zStart) + 1.58, zStart));
  root.add(g);
  return steps;
}

function buildHotpot(root) {
  const g = new THREE.Group();
  const tables = [];
  const spots = [
    [4.35, findShore(4.35, -1) + 0.72],
    [5.35, findShore(5.35, -1) + 0.82],
    [3.4, findShore(3.4, -1) + 0.78],
  ];
  spots.forEach(([x, z], idx) => {
    const y = heightAt(x, z);
    const t = new THREE.Group();
    t.add(box(2.7, 0.1, 2.7, lambert(0x6a4a2c, { roughness: 0.78 }), 0, 0.05, 0));
    t.add(box(2.85, 0.06, 2.85, lambert(0x4a3020, { roughness: 0.8 }), 0, 0.01, 0));
    t.add(cyl(0.86, 0.9, 0.12, lambert(0x6a3b24), 0, 0.52, 0, 14));
    t.add(cyl(0.08, 0.09, 0.5, lambert(0x3d2418), 0, 0.25, 0, 8));
    t.add(cyl(0.34, 0.36, 0.16, lambert(0x8d1d16, { metalness: 0.4, roughness: 0.35 }), 0, 0.64, 0, 12));
    t.add(cyl(0.24, 0.24, 0.07, lambert(0xc4452d, { emissive: 0xff4a22, emissiveIntensity: 1.05 }), 0, 0.74, 0, 12));
    t.add(cyl(0.08, 0.08, 0.04, lambert(0xf0d27a), 0.18, 0.6, 0.12, 8));
    t.add(cyl(0.08, 0.08, 0.04, lambert(0xf0d27a), -0.16, 0.6, -0.1, 8));
    const steam = [];
    for (let i = 0; i < 12; i += 1) {
      const p = sph(0.16, lambert(0xf7f4ee, { transparent: true, opacity: 0.55 }), (hash2(i, idx) - 0.5) * 0.22, 0.94, (hash2(idx, i) - 0.5) * 0.22, 6);
      t.add(p);
      steam.push(p);
    }
    const diners = [];
    for (let i = 0; i < 5; i += 1) {
      const person = makePerson({
        shirt: [0xc4452d, 0x2f5d8c, 0xe8dcc4, 0x3f6b3a, 0xd4a24a][i],
        scale: 1.52,
      });
      const a = (i / 5) * Math.PI * 2;
      person.position.set(Math.cos(a) * 1.02, 0, Math.sin(a) * 1.02);
      person.lookAt(0, 0, 0);
      poseSit(person);
      t.add(person);
      diners.push(person);
    }
    const stoolM = lambert(0x4a3020);
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      t.add(cyl(0.12, 0.13, 0.28, stoolM, Math.cos(a) * 1.02, 0.14, Math.sin(a) * 1.02, 8));
    }
    t.position.set(x, y, z);
    g.add(t);
    tables.push({ steam, diners, group: t });
  });
  const sign = makeSign('火锅', 1.05, 0.36, '#8d1d16', '#ffe2a0');
  const sx = 4.5;
  const sz = findShore(sx, -1) + 1.85;
  const sy = heightAt(sx, sz);
  g.add(box(2.35, 1.42, 1.5, lambert(0x8a3228), sx, sy + 0.71, sz));
  g.add(box(2.5, 0.12, 1.65, lambert(0x2f2a28), sx, sy + 1.46, sz));
  sign.position.set(sx, sy + 1.74, sz - 0.78);
  for (let i = 0; i < 4; i += 1) {
    const lantern = makeLantern(1.05);
    lantern.position.set(sx - 0.9 + i * 0.6, sy + 1.55, sz + 0.85);
    lantern.userData.baseY = lantern.position.y;
    g.add(lantern);
  }
  g.add(sign);
  root.add(g);
  return tables;
}

function buildChaotianmen(root) {
  const g = new THREE.Group();
  const x = 15.4;
  const z = peninsulaCenter(x);
  const y = heightAt(x, z);
  g.add(box(5.2, 0.18, 4.4, lambert(0xc4b7a4), 0, 0.09, 0));
  g.add(box(4.2, 0.14, 3.55, lambert(0xb7aa98), 0, 0.24, 0));
  g.add(box(3.15, 0.12, 2.65, lambert(0xd0c4b0), 0, 0.38, 0));
  g.add(box(0.38, 3.35, 0.38, lambert(0x9a2e24), -1.22, 2.05, 0));
  g.add(box(0.38, 3.35, 0.38, lambert(0x9a2e24), 1.22, 2.05, 0));
  g.add(box(0.46, 0.16, 0.46, lambert(palette.gold, { metalness: 0.55, roughness: 0.3 }), -1.22, 3.78, 0));
  g.add(box(0.46, 0.16, 0.46, lambert(palette.gold, { metalness: 0.55, roughness: 0.3 }), 1.22, 3.78, 0));
  g.add(box(3.15, 0.28, 0.62, lambert(0xcfc6b4), 0, 3.98, 0));
  g.add(box(3.55, 0.12, 1.15, lambert(0x2f6a42, { roughness: 0.4 }), 0, 4.22, 0));
  g.add(box(3.85, 0.1, 0.28, lambert(0x246b40), 0, 4.18, 0.62));
  g.add(box(3.85, 0.1, 0.28, lambert(0x246b40), 0, 4.18, -0.62));
  g.add(box(0.22, 0.42, 0.22, lambert(0x246b40), -1.82, 4.38, 0.62));
  g.add(box(0.22, 0.42, 0.22, lambert(0x246b40), 1.82, 4.38, 0.62));
  g.add(box(0.22, 0.42, 0.22, lambert(0x246b40), -1.82, 4.38, -0.62));
  g.add(box(0.22, 0.42, 0.22, lambert(0x246b40), 1.82, 4.38, -0.62));
  g.add(box(2.75, 0.16, 0.38, lambert(palette.gold, { metalness: 0.55, roughness: 0.3 }), 0, 4.42, 0));
  g.add(cyl(0.22, 0.3, 0.48, lambert(0xd8d0c2), 0, 4.72, 0, 8));
  g.add(sph(0.22, lambert(palette.gold, { metalness: 0.6, emissive: 0xd4a24a, emissiveIntensity: 0.35 }), 0, 5.08, 0, 8));
  g.add(box(1.55, 0.12, 0.12, lambert(0x8d1d16), 0, 3.55, 0.28));
  for (let i = 0; i < 12; i += 1) {
    g.add(box(2.55 - i * 0.08, 0.08, 0.26, lambert(0x9a9184), 1.05, 0.06 + i * 0.07, 1.7 + i * 0.16));
    g.add(box(2.55 - i * 0.08, 0.08, 0.26, lambert(0x9a9184), -1.05, 0.06 + i * 0.07, 1.7 + i * 0.16));
    g.add(box(2.45 - i * 0.07, 0.08, 0.24, lambert(0x9a9184), 0, 0.05 + i * 0.065, -1.65 - i * 0.15));
    g.add(box(0.24, 0.07, 2.2 - i * 0.06, lambert(0x9a9184), 2.05 + i * 0.14, 0.05 + i * 0.06, 0));
  }
  g.add(box(3.3, 0.08, 0.08, lambert(0x6d7278, { metalness: 0.4 }), 0, 0.55, 1.5));
  g.add(box(3.3, 0.08, 0.08, lambert(0x6d7278, { metalness: 0.4 }), 0, 0.55, -1.5));
  g.add(box(0.08, 0.08, 2.9, lambert(0x6d7278, { metalness: 0.4 }), 1.65, 0.55, 0));
  g.add(box(0.08, 0.08, 2.9, lambert(0x6d7278, { metalness: 0.4 }), -1.65, 0.55, 0));
  const sign = makeSign('朝天门', 1.85, 0.46, '#7a1d16', '#ffe2a0');
  sign.position.set(0, 4.78, 0.42);
  const meet = makeSign('两江交汇', 1.35, 0.32, '#1b3a4a', '#e8f6ff');
  meet.position.set(1.35, 1.22, 0.18);
  g.add(meet);
  g.add(sign);
  g.position.set(x, y, z);
  root.add(g);
}

function buildRoads(root) {
  const asphalt = lambert(0x3a3d40, { roughness: 0.85 });
  const pts = [];
  for (let x = -18; x <= 12.5; x += 0.6) {
    const z = peninsulaCenter(x);
    pts.push(new THREE.Vector3(x, heightAt(x, z) + 0.05, z));
  }
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = pts[i];
    const b = pts[i + 1];
    const mid = a.clone().lerp(b, 0.5);
    const len = a.distanceTo(b);
    const dir = b.clone().sub(a);
    const road = box(0.78, 0.045, len + 0.06, asphalt);
    road.position.copy(mid);
    road.rotation.y = Math.atan2(dir.x, dir.z);
    root.add(road);
  }
  return pts;
}

function scatterNature(root) {
  const trees = [];
  for (let i = 0; i < 120; i += 1) {
    const x = -28 + hash2(i, 11) * 56;
    const z = -28 + hash2(i, 17) * 56;
    if (!isLand(x, z, 0.7)) continue;
    if (Math.abs(z - peninsulaCenter(x)) < peninsulaHalfWidth(Math.min(Math.max(x, -19), 15)) - 1.3 && x > -19 && x < 15) {
      if (hash2(i, 4) > 0.22) continue;
    }
    const tree = makeTree(i);
    const y = heightAt(x, z);
    tree.position.set(x, y, z);
    tree.scale.setScalar(0.85 + hash2(i, 6) * 0.5);
    root.add(tree);
    trees.push(tree);
  }

  for (let i = 0; i < 30; i += 1) {
    const x = -18 + hash2(i, 21) * 30;
    const side = hash2(i, 22) > 0.5 ? 1 : -1;
    const z = findShore(x, side) + side * 0.35;
    if (!isLand(x, z, 0.2) && heightAt(x, z) < 0.3) continue;
    const lamp = makeLamp();
    lamp.position.set(x, Math.max(heightAt(x, z), 0.2), z);
    root.add(lamp);
  }
  return trees;
}

function buildClouds() {
  const g = new THREE.Group();
  const mat = lambert(0xf4efe6, { transparent: true, opacity: 0.38, roughness: 1 });
  const clouds = [];
  for (let i = 0; i < 10; i += 1) {
    const c = new THREE.Group();
    for (let k = 0; k < 4; k += 1) {
      const s = sph(1.1 + hash2(i, k) * 0.8, mat, (k - 1.5) * 0.9, hash2(k, i) * 0.3, (hash2(i, k + 3) - 0.5) * 0.6, 8);
      s.scale.y = 0.45;
      s.castShadow = false;
      c.add(s);
    }
    c.position.set(-20 + i * 5, 27.4 + hash2(i, 2) * 2.2, -16 + hash2(i, 7) * 28);
    g.add(c);
    clouds.push(c);
  }
  return { group: g, clouds };
}

function buildMist() {
  const count = 400;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    pos[i * 3] = (hash2(i, 1) - 0.5) * 50;
    pos[i * 3 + 1] = 1 + hash2(i, 2) * 8;
    pos[i * 3 + 2] = (hash2(i, 3) - 0.5) * 50;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xf0e6d6,
    size: 0.18,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

function buildMonorailPath() {
  const pts = [];
  for (let x = -18; x <= 10; x += 0.8) {
    const z = findShore(x, 1) - 0.85;
    const throughLiziba = Math.abs(x + 14.2) < 1.8;
    const y = throughLiziba
      ? heightAt(-14.2, findShore(-14.2, 1) - 0.85) + 2.85
      : Math.max(heightAt(x, z) + 1.7, 2.55);
    pts.push(new THREE.Vector3(x, y, z));
  }
  for (let x = 10; x >= -18; x -= 0.8) {
    const z = peninsulaCenter(x) + 2.4;
    const y = heightAt(x, z) + 2.45;
    pts.push(new THREE.Vector3(x, y, z));
  }
  return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.15);
}

function buildTrack(root, curve) {
  const mat = lambert(0x7a8288, { metalness: 0.42, roughness: 0.38 });
  const beam = lambert(0x8d949a, { metalness: 0.35, roughness: 0.42 });
  const pts = curve.getSpacedPoints(140);
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = pts[i];
    const b = pts[i + 1];
    const mid = a.clone().lerp(b, 0.5);
    const len = a.distanceTo(b);
    const seg = box(0.26, 0.12, len + 0.03, beam);
    seg.position.copy(mid);
    seg.lookAt(b.x, b.y, b.z);
    root.add(seg);
  }
  const pillars = curve.getSpacedPoints(36);
  pillars.forEach((p) => {
    const ground = heightAt(p.x, p.z);
    const h = Math.max(0.4, p.y - ground);
    root.add(cyl(0.07, 0.09, h, mat, p.x, ground + h / 2, p.z, 6));
  });
}

export function buildWorld(scene, shared) {
  const root = new THREE.Group();
  scene.add(root);

  const sky = buildSky(shared);
  scene.add(sky);
  root.add(buildTable());
  root.add(buildTerrain());
  const water = buildWater(shared);
  root.add(water);

  scatterCity(root, shared);
  buildRaffles(root, shared);
  buildChaotianmen(root);
  const lanterns = buildHongyadong(root);
  buildJiefangbei(root, shared);
  buildGreatHall(root);
  const liziba = buildLiziba(root, shared);
  const cable = buildCableway(root);
  buildBridges(root);
  const stairs = buildStairs(root);
  const hotpot = buildHotpot(root);
  const road = buildRoads(root);
  const trees = scatterNature(root);
  const clouds = buildClouds();
  scene.add(clouds.group);
  const mist = buildMist();
  scene.add(mist);

  const railCurve = buildMonorailPath();
  buildTrack(root, railCurve);

  const extras = { lanterns, liziba, cable, stairs, hotpot, road, trees, clouds, mist, railCurve, water, sky };
  return extras;
}
