import * as THREE from 'three';
import { C, Rng, RIVER_HALF, TOWN_LEN, box, cyl, sph, shadow, roundedRectShape, mat } from './lib.js';
import { skyVert, skyFrag, waterVert, waterFrag } from './shaders.js';
import { plaqueTexture, englishNameTexture } from './textures.js';

export function createTerrain(scene, materials) {
  const { mats, glowSpriteMat } = materials;
  const rng = new Rng(42);
  const group = new THREE.Group();
  group.name = 'terrain';

  const tray = createTray(mats);
  group.add(tray);

  const { ground, street } = createGround(mats, rng);
  group.add(ground, street);

  const water = createWater();
  group.add(water.mesh);

  const hills = createHills(mats, rng);
  group.add(hills);

  const mountains = createMountains(rng);
  group.add(mountains);

  const flora = createFlora(mats, rng);
  group.add(flora.group);
  group.add(createRiverRocks(mats, rng));

  const sky = createSky();
  scene.add(sky.mesh);

  const stars = createStars();
  scene.add(stars.points);

  const moon = createMoon(glowSpriteMat);
  scene.add(moon.group);

  const sun = createSun(glowSpriteMat);
  scene.add(sun.group);

  const clouds = createClouds(rng);
  scene.add(clouds.group);

  scene.add(group);

  return {
    group,
    water,
    sky,
    stars,
    moon,
    sun,
    clouds,
    flora,
    tray,
  };
}

function createTray(mats) {
  const g = new THREE.Group();
  const outer = roundedRectShape(92, 54, 7);
  const inner = roundedRectShape(84, 46, 5, true);
  outer.holes.push(inner);
  const rimGeo = new THREE.ExtrudeGeometry(outer, {
    depth: 1.65,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 2,
    steps: 1,
  });
  rimGeo.rotateX(-Math.PI / 2);
  const rim = shadow(new THREE.Mesh(rimGeo, mats.tray));
  rim.position.y = -0.15;
  g.add(rim);

  const floor = shadow(new THREE.Mesh(
    new THREE.BoxGeometry(84, 0.35, 46),
    mats.woodDark,
  ));
  floor.position.y = -0.28;
  g.add(floor);

  const glaze = shadow(new THREE.Mesh(
    new THREE.BoxGeometry(83.4, 0.08, 45.4),
    mats.celadon,
  ), false, true);
  glaze.position.y = -0.08;
  g.add(glaze);

  for (const [x, z] of [[-38, -20], [38, -20], [-38, 20], [38, 20], [0, -22], [0, 22]]) {
    const foot = cyl(1.1, 1.3, 1.4, 10, mats.brass);
    foot.position.set(x, -1.55, z);
    g.add(foot);
  }

  const plaque = box(10, 0.12, 2.2, mats.brass);
  plaque.position.set(0, 1.42, 24.6);
  plaque.rotation.x = -0.18;
  g.add(plaque);
  const nameBoard = shadow(new THREE.Mesh(
    new THREE.PlaneGeometry(8.5, 1.6),
    new THREE.MeshStandardMaterial({
      map: plaqueTexture(['凤', '凰', '古', '城']),
      roughness: 0.45,
      metalness: 0.15,
    }),
  ), false, true);
  nameBoard.position.set(0, 1.55, 25.15);
  nameBoard.rotation.x = -0.22;
  g.add(nameBoard);
  const enBoard = shadow(new THREE.Mesh(
    new THREE.PlaneGeometry(11, 2.6),
    new THREE.MeshStandardMaterial({ map: englishNameTexture(), roughness: 0.5 }),
  ), false, true);
  enBoard.position.set(0, 0.9, 26.4);
  enBoard.rotation.x = -0.08;
  g.add(enBoard);

  return g;
}

function riverProfile(x) {
  return RIVER_HALF + 0.45 * Math.cos(x * 0.12) + 0.2 * Math.sin(x * 0.31);
}

function createGround(mats, rng) {
  const cols = 140;
  const rows = 80;
  const geo = new THREE.PlaneGeometry(82, 44, cols, rows);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const stone = new THREE.Color(0x6e6a60);
  const sand = new THREE.Color(0x8d7a58);
  const grass = new THREE.Color(0x4e5c38);
  const moss = new THREE.Color(0x3a4a2c);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const rw = riverProfile(x);
    const az = Math.abs(z);
    const dist = az - rw;
    let y = 0;
    if (dist < -0.15) {
      y = -0.55;
      tmp.copy(sand);
    } else if (dist < 1.1) {
      const t = (dist + 0.15) / 1.25;
      y = THREE.MathUtils.smoothstep(0, 1, t) * 0.22;
      tmp.copy(sand).lerp(stone, t);
    } else {
      const hill = Math.max(0, az - 12.5);
      y = 0.22 + Math.pow(hill * 0.18, 1.35);
      y += Math.sin(x * 0.18) * 0.15 * Math.min(1, hill * 0.2);
      y += (rng.next() - 0.5) * 0.04;
      tmp.copy(stone).lerp(grass, THREE.MathUtils.clamp((az - 11) / 6, 0, 1));
      if (az > 16) tmp.lerp(moss, 0.4);
    }
    if (Math.abs(x) > 34) y += (Math.abs(x) - 34) * 0.12;
    pos.setY(i, y);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const ground = shadow(new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: false }),
  ));

  const street = new THREE.Group();
  for (const side of [-1, 1]) {
    const s = shadow(new THREE.Mesh(
      new THREE.BoxGeometry(70, 0.06, 3.6),
      mats.cobble,
    ));
    s.position.set(0, 0.26, side * 7.15);
    street.add(s);
    const inner = shadow(new THREE.Mesh(
      new THREE.BoxGeometry(70, 0.05, 1.5),
      mats.stone,
    ));
    inner.position.set(0, 0.24, side * 5.15);
    street.add(inner);
  }

  return { ground, street };
}

function createWater() {
  const geo = new THREE.PlaneGeometry(78, 10.2, 180, 40);
  geo.rotateX(-Math.PI / 2);
  const lanterns = [];
  for (let i = 0; i < 16; i++) lanterns.push(new THREE.Vector3(0, -10, 0));
  const uniforms = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color(0x081c24) },
    uShallow: { value: new THREE.Color(0x1c5a60) },
    uFoam: { value: new THREE.Color(0xc8d8d0) },
    uSky: { value: new THREE.Color(0xc4785a) },
    uLightDir: { value: new THREE.Vector3(0.55, 0.42, 0.2).normalize() },
    uLanterns: { value: lanterns },
    uLanternCount: { value: 10 },
    uBank: { value: RIVER_HALF },
    uCam: { value: new THREE.Vector3() },
  };
  const matW = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: waterVert,
    fragmentShader: waterFrag,
    transparent: true,
    depthWrite: false,
    toneMapped: true,
  });
  const mesh = new THREE.Mesh(geo, matW);
  mesh.position.y = 0.05;
  mesh.renderOrder = 2;
  mesh.name = 'river';
  return { mesh, uniforms, lanterns };
}

function createRiverRocks(mats, rng) {
  const g = new THREE.Group();
  for (let i = 0; i < 18; i++) {
    const rock = sph(0.18 + rng.range(0, 0.22), 6, mats.stone);
    rock.scale.set(1 + rng.range(0, 0.8), 0.45 + rng.range(0, 0.3), 0.8 + rng.range(0, 0.5));
    rock.position.set(rng.range(-30, 30), 0.04, rng.sign() * (RIVER_HALF - rng.range(0.1, 0.7)));
    rock.rotation.set(rng.range(0, 1), rng.range(0, 3), rng.range(0, 1));
    g.add(rock);
  }
  return g;
}

function createHills(mats, rng) {
  const g = new THREE.Group();
  const spots = [
    [22, 17.5, 7, 5.5],
    [30, 16, 6, 4.2],
    [-26, 17, 6.5, 4.8],
    [-18, -17.5, 7.2, 5],
    [16, -18, 6, 4.5],
    [32, -15.5, 5.5, 3.6],
    [-32, -16, 5.8, 4],
  ];
  for (const [x, z, r, h] of spots) {
    const geo = new THREE.SphereGeometry(1, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const m = shadow(new THREE.Mesh(
      geo,
      mat({ color: varyGreen(rng), roughness: 0.92, flatShading: true }),
    ));
    m.position.set(x, 0.1, z);
    m.scale.set(r, h, r * 0.85);
    g.add(m);
    if (rng.chance(0.7)) {
      const mossCap = sph(0.45, 7, mats.moss);
      mossCap.position.set(x + rng.range(-1, 1), h * 0.55, z);
      mossCap.scale.set(2.2, 0.5, 1.8);
      g.add(mossCap);
    }
  }
  return g;
}

function varyGreen(rng) {
  const c = new THREE.Color(0x4a5c36);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  c.setHSL(hsl.h + rng.range(-0.04, 0.04), hsl.s, hsl.l + rng.range(-0.08, 0.06));
  return c;
}

function createMountains(rng) {
  const g = new THREE.Group();
  const ranges = [
    { z: -38, y: 2, count: 9, scale: 1, color: 0x2a3348, opacity: 1 },
    { z: 40, y: 1.5, count: 8, scale: 0.9, color: 0x243044, opacity: 1 },
    { z: -52, y: 6, count: 7, scale: 1.4, color: 0x1a2238, opacity: 0.85 },
    { z: 54, y: 5, count: 6, scale: 1.3, color: 0x161d30, opacity: 0.75 },
  ];
  for (const range of ranges) {
    for (let i = 0; i < range.count; i++) {
      const x = -48 + i * 14 + rng.range(-4, 4);
      const h = (6 + rng.range(0, 8)) * range.scale;
      const geo = new THREE.ConeGeometry(4.5 * range.scale + rng.range(0, 2), h, 6 + (rng.int(0, 2)), 1);
      const pos = geo.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        pos.setX(v, pos.getX(v) + rng.range(-0.4, 0.4));
        pos.setZ(v, pos.getZ(v) + rng.range(-0.3, 0.3));
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: range.color,
          roughness: 1,
          flatShading: true,
          transparent: range.opacity < 1,
          opacity: range.opacity,
        }),
      );
      m.position.set(x, range.y + h * 0.35, range.z + rng.range(-3, 3));
      m.castShadow = false;
      g.add(m);
    }
  }
  return g;
}

function createFlora(mats, rng) {
  const group = new THREE.Group();
  const sways = [];

  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = -30 + i * 7.4 + rng.range(-1.2, 1.2);
      if (Math.abs(x) < 5) continue;
      const z = side * (5.7 + rng.range(0, 0.4));
      const w = createWillow(mats, rng);
      w.position.set(x, 0.22, z);
      w.scale.setScalar(0.85 + rng.range(0, 0.35));
      group.add(w);
      sways.push(w);
    }
  }

  const peachSpots = [[-22, 12], [18, 13.5], [8, -14], [-8, 14], [26, -13]];
  for (const [x, z] of peachSpots) {
    group.add(createPeach(mats, rng, x, z));
  }

  for (const grove of [[-28, 16], [28, 15], [-24, -16], [20, -16.5], [12, 16]]) {
    group.add(createBamboo(mats, rng, grove[0], grove[1]));
  }

  for (let i = 0; i < 18; i++) {
    const pine = createPine(mats, rng);
    const side = rng.sign();
    pine.position.set(rng.range(-34, 34), 0.8, side * rng.range(15, 20));
    group.add(pine);
  }

  return { group, sways, peachOrigins: peachSpots };
}

function createWillow(mats, rng) {
  const g = new THREE.Group();
  const trunk = cyl(0.09, 0.16, 1.8, 6, mats.woodDark);
  trunk.position.y = 0.9;
  trunk.rotation.z = rng.range(-0.12, 0.12);
  g.add(trunk);
  for (let i = 0; i < 14; i++) {
    const strand = cyl(0.015, 0.03, 1.6 + rng.range(0, 0.6), 4, mats.willow);
    const a = (i / 14) * Math.PI * 2;
    strand.position.set(Math.cos(a) * 0.45, 1.1 + rng.range(0, 0.3), Math.sin(a) * 0.45);
    strand.rotation.z = Math.cos(a) * 0.55;
    strand.rotation.x = Math.sin(a) * 0.55;
    g.add(strand);
    const puff = sph(0.22 + rng.range(0, 0.1), 6, mats.willow);
    puff.position.copy(strand.position);
    puff.position.y -= 0.5;
    puff.scale.set(1, 1.8, 1);
    g.add(puff);
  }
  g.userData.phase = rng.range(0, Math.PI * 2);
  return g;
}

function createPeach(mats, rng, x, z) {
  const g = new THREE.Group();
  const trunk = cyl(0.07, 0.12, 1.3, 6, mats.wood);
  trunk.position.set(x, 0.85, z);
  g.add(trunk);
  for (let i = 0; i < 8; i++) {
    const puff = sph(0.38 + rng.range(0, 0.12), 7, rng.chance(0.3) ? mats.leaf : mats.peach);
    puff.position.set(
      x + rng.range(-0.5, 0.5),
      1.5 + rng.range(0, 0.6),
      z + rng.range(-0.5, 0.5),
    );
    g.add(puff);
  }
  return g;
}

function createBamboo(mats, rng, x, z) {
  const g = new THREE.Group();
  const bambooMat = mat({ color: 0x6d9a44, roughness: 0.55 });
  const nodeMat = mat({ color: 0x3d5a28, roughness: 0.7 });
  for (let i = 0; i < 14; i++) {
    const h = 2.4 + rng.range(0, 2.2);
    const stalk = cyl(0.045, 0.055, h, 5, bambooMat);
    stalk.position.set(x + rng.range(-1.2, 1.2), 0.3 + h / 2, z + rng.range(-1.1, 1.1));
    stalk.rotation.z = rng.range(-0.08, 0.08);
    g.add(stalk);
    for (let n = 1; n < 5; n++) {
      const node = cyl(0.06, 0.06, 0.04, 5, nodeMat);
      node.position.set(stalk.position.x, 0.3 + (h * n) / 5, stalk.position.z);
      g.add(node);
    }
  }
  return g;
}

function createPine(mats, rng) {
  const g = new THREE.Group();
  const h = 2.2 + rng.range(0, 1.4);
  const trunk = cyl(0.06, 0.1, h, 6, mats.woodDark);
  trunk.position.y = h / 2;
  g.add(trunk);
  const layers = 3 + rng.int(0, 2);
  for (let i = 0; i < layers; i++) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.55 - i * 0.1, 0.7, 7),
      mats.leaf,
    );
    cone.position.y = h * 0.4 + i * 0.45;
    shadow(cone);
    g.add(cone);
  }
  return g;
}

function createSky() {
  const uniforms = {
    uZenith: { value: new THREE.Color(0x1a1a40) },
    uHorizon: { value: new THREE.Color(0xc4785a) },
    uNadir: { value: new THREE.Color(0x1a1020) },
    uSunDir: { value: new THREE.Vector3(0.6, 0.22, 0.25).normalize() },
    uSunColor: { value: new THREE.Color(0xffc08a) },
    uSunSize: { value: 0.35 },
    uNight: { value: 0.35 },
    uTime: { value: 0 },
  };
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(180, 32, 24),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      side: THREE.BackSide,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  return { mesh, uniforms };
}

function createStars() {
  const n = 400;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const h = 0.15 + Math.random() * 0.85;
    const r = 70;
    pos[i * 3] = Math.cos(a) * r * Math.sqrt(1 - h * h);
    pos[i * 3 + 1] = 12 + h * 50;
    pos[i * 3 + 2] = Math.sin(a) * r * Math.sqrt(1 - h * h);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xddf0ff,
      size: 0.22,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    }),
  );
  return { points };
}

function createMoon(glowSpriteMat) {
  const group = new THREE.Group();
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xf0e6c8 }),
  );
  group.add(moon);
  const spr = new THREE.Sprite(glowSpriteMat.clone());
  spr.scale.set(10, 10, 1);
  group.add(spr);
  group.position.set(-28, 24, -18);
  return { group };
}

function createSun(glowSpriteMat) {
  const group = new THREE.Group();
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(2.4, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffd19a }),
  );
  group.add(sun);
  const spr = new THREE.Sprite(glowSpriteMat.clone());
  spr.scale.set(16, 16, 1);
  spr.material = glowSpriteMat.clone();
  spr.material.opacity = 0.9;
  group.add(spr);
  group.position.set(36, 10, 12);
  return { group };
}

function createClouds(rng) {
  const group = new THREE.Group();
  const matC = new THREE.MeshStandardMaterial({
    color: 0xc8b8b0,
    transparent: true,
    opacity: 0.22,
    roughness: 1,
    depthWrite: false,
  });
  for (let i = 0; i < 8; i++) {
    const c = new THREE.Group();
    for (let k = 0; k < 5; k++) {
      const p = sph(1.4 + rng.range(0, 1.2), 8, matC);
      p.castShadow = false;
      p.position.set(rng.range(-2.5, 2.5), rng.range(-0.4, 0.5), rng.range(-1.2, 1.2));
      p.scale.set(1.6, 0.55, 1.1);
      c.add(p);
    }
    c.position.set(rng.range(-40, 40), rng.range(16, 26), rng.range(-30, 30));
    c.userData.speed = rng.range(0.15, 0.4) * rng.sign();
    group.add(c);
  }
  return { group };
}

export function updateFlora(flora, t) {
  for (const w of flora.sways) {
    w.rotation.z = Math.sin(t * 0.7 + w.userData.phase) * 0.045;
    w.rotation.x = Math.cos(t * 0.5 + w.userData.phase) * 0.02;
  }
}

export { riverProfile, TOWN_LEN };
