import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { createTextures } from './textures.js';
import { createMaterials } from './materials.js';
import {
  createCathedral,
  createSpanishPair,
  createPontalba,
  createCafeDuMonde,
  createJazzClub,
  createCourtyardHouse,
  createShotgunRow,
  createJacksonSquare,
  buildStreetFurniture,
  buildTownBlocks,
  createLuckyDogCart,
  createTarotTable,
  createCrawfishBoil,
  createCeilingFan,
  createTrolleyWire,
  createFlowerCart
} from './architecture.js';
import {
  createPlinth,
  createGround,
  createRiver,
  createVegetation,
  createSky,
  createClouds,
  createParticles
} from './nature.js';
import { populateLife, updateLife } from './life.js';
import { color, lerp, smoothstep, clamp } from './utils.js';

function label(text, y = 2) {
  const el = document.createElement('div');
  el.className = 'label2d';
  el.innerHTML = `<span>${text}</span>`;
  const obj = new CSS2DObject(el);
  obj.position.y = y;
  obj.userData.isLabel = true;
  return obj;
}

export function buildWorld(scene) {
  const tex = createTextures();
  const mats = createMaterials(tex);
  const root = new THREE.Group();
  scene.add(root);

  const sky = createSky();
  scene.add(sky);

  const clouds = createClouds(mats);
  scene.add(clouds);

  root.add(createPlinth(mats, tex));
  root.add(createGround(mats));
  const river = createRiver(mats);
  root.add(river);

  const cathedral = createCathedral(mats, tex);
  cathedral.add(label('St. Louis Cathedral', 18));
  root.add(cathedral);
  root.add(createSpanishPair(mats, -7.4, 'The Cabildo'));
  root.add(createSpanishPair(mats, 7.4, 'The Presbytère'));
  root.add(createPontalba(mats, -13.6, 1));
  root.add(createPontalba(mats, 13.6, -1));

  const square = createJacksonSquare(mats);
  square.add(label('Jackson Square', 3.2));
  root.add(square);

  const cafe = createCafeDuMonde(mats, tex);
  cafe.add(label('Café du Monde', 4.6));
  root.add(cafe);

  const jazz = createJazzClub(mats);
  jazz.add(label('Live Jazz', 6.2));
  root.add(jazz);

  root.add(createCourtyardHouse(mats));
  root.add(createShotgunRow(mats));
  root.add(buildTownBlocks(mats));
  root.add(createLuckyDogCart(mats));
  root.add(createTarotTable(mats));
  root.add(createCrawfishBoil(mats));
  root.add(createTrolleyWire(mats));
  root.add(createFlowerCart(mats));

  const fans = [
    createCeilingFan(mats, -13.2, 3.9, -6),
    createCeilingFan(mats, -13.2, 3.9, 4),
    createCeilingFan(mats, 13.2, 3.9, -4),
    createCeilingFan(mats, -21.5, 4.4, 2.2)
  ];
  fans.forEach((f) => root.add(f));

  const furniture = buildStreetFurniture(mats, tex);
  root.add(furniture.group);

  const veg = createVegetation(mats);
  root.add(veg.group);

  const life = populateLife(mats);
  root.add(life.group);
  life.streetcar.add(label('St. Charles Streetcar', 4.2));
  life.boat.add(label('Steamboat Natchez', 4.8));

  const particles = createParticles(tex);
  scene.add(particles.pollen);
  scene.add(particles.fireflies);
  scene.add(particles.steam);
  scene.add(particles.notes);

  const hemi = new THREE.HemisphereLight(0x9ec9ff, 0x3d2a1a, 0.7);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd4a8, 2.3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 140;
  sun.shadow.camera.left = -48;
  sun.shadow.camera.right = 48;
  sun.shadow.camera.top = 40;
  sun.shadow.camera.bottom = -40;
  sun.shadow.bias = -0.0007;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(0, 0, 0);

  const fill = new THREE.DirectionalLight(0x88aacc, 0.25);
  fill.position.set(-20, 12, -10);
  scene.add(fill);

  const riverFill = new THREE.DirectionalLight(0xffc07a, 0.2);
  riverFill.position.set(0, 4, 40);
  scene.add(riverFill);

  const focuses = {
    cathedral: { pos: new THREE.Vector3(8, 14, 8), target: new THREE.Vector3(0, 6, -16) },
    square: { pos: new THREE.Vector3(12, 10, 16), target: new THREE.Vector3(0, 1, -1) },
    cafe: { pos: new THREE.Vector3(14, 7, 22), target: new THREE.Vector3(6.5, 1.5, 13) },
    jazz: { pos: new THREE.Vector3(-12, 6, 14), target: new THREE.Vector3(-21, 2, 4) },
    river: { pos: new THREE.Vector3(-10, 12, 42), target: new THREE.Vector3(0, 1, 26) },
    streetcar: { pos: new THREE.Vector3(-12, 8, 8), target: new THREE.Vector3(-24, 1.5, 0) },
    overview: { pos: new THREE.Vector3(28, 22, 36), target: new THREE.Vector3(0, 1, 0) }
  };

  return {
    root,
    tex,
    mats,
    sky,
    clouds,
    river,
    veg,
    life,
    particles,
    lamps: furniture.lamps,
    fans,
    lights: { hemi, sun, fill, riverFill },
    focuses,
    paradeBoost: 1
  };
}

export function applyTimeOfDay(world, scene, tod, bloom) {
  const t = clamp(tod, 0, 1);
  const night = Math.max(smoothstep(0.82, 0.95, t), 1 - smoothstep(0.05, 0.18, t));
  const golden = smoothstep(0.62, 0.72, t) * (1 - smoothstep(0.78, 0.88, t));
  const dawn = smoothstep(0.12, 0.22, t) * (1 - smoothstep(0.28, 0.4, t));
  const noon = smoothstep(0.3, 0.45, t) * (1 - smoothstep(0.58, 0.68, t));

  const elev = lerp(-0.05, 0.92, smoothstep(0.05, 0.5, t)) * (1 - smoothstep(0.75, 1.0, t) * 0.85);
  const az = lerp(-0.9, 2.4, t);
  const dist = 55;
  const sun = world.lights.sun;
  sun.position.set(Math.cos(az) * dist, 6 + elev * 48, Math.sin(az) * dist);

  const sunCol = color(0xfff1d0).lerp(color(0xffb978), golden + dawn * 0.7).lerp(color(0xaabbdd), night);
  sun.color.copy(sunCol);
  sun.intensity = lerp(0.08, 2.45, 1 - night) + golden * 0.35;

  world.lights.hemi.color.set(night ? 0x1b2450 : golden ? 0xffc8a0 : 0xa8c8ff);
  world.lights.hemi.groundColor.set(night ? 0x08060a : 0x3d2a1a);
  world.lights.hemi.intensity = lerp(0.22, 0.75, 1 - night);
  world.lights.fill.intensity = lerp(0.05, 0.28, 1 - night);
  world.lights.riverFill.intensity = 0.08 + golden * 0.28;

  const fogCol = color(0x0c1018);
  fogCol.lerp(color(0xffc8a0), golden);
  fogCol.lerp(color(0xc5d4c8), noon);
  fogCol.lerp(color(0xf0c8a8), dawn);
  scene.fog.color.copy(fogCol);
  scene.fog.near = 28 + night * 8;
  scene.fog.far = 95 - night * 10;
  scene.background = fogCol.clone();

  const u = world.sky.userData.uniforms;
  u.uTop.value.set(night ? 0x070b18 : golden ? 0x3a4e82 : 0x5a86c4);
  u.uHorizon.value.set(night ? 0x1a1630 : golden ? 0xf3b36a : 0xdce9f8);
  u.uBottom.value.set(night ? 0x120c18 : golden ? 0xc9895a : 0xb7c9a8);

  world.clouds.children.forEach((c) => {
    c.children.forEach((p) => {
      p.material.opacity = night ? 0.18 : golden ? 0.5 : 0.42;
      p.material.color.set(night ? 0x334466 : golden ? 0xffe0c0 : 0xfff6ea);
    });
  });

  world.mats.setNight(night);
  world.lamps.forEach((lamp) => {
    if (lamp.userData.lampLight) lamp.userData.lampLight.intensity = night * 2.4 + golden * 0.35;
  });

  if (world.river.userData.waterMat) {
    world.river.userData.waterMat.uniforms.uNight.value = night;
    world.river.userData.waterMat.uniforms.uSun.value.copy(sunCol);
  }

  world.particles.fireflies.material.opacity = night * 0.85;
  world.particles.pollen.material.opacity = (1 - night) * 0.45;
  world.particles.steam.material.opacity = 0.35 + (1 - night) * 0.2;

  if (bloom) {
    bloom.strength = 0.18 + night * 0.55 + golden * 0.12;
    bloom.radius = 0.5 + night * 0.2;
  }

  let name = 'Midnight';
  if (t > 0.12 && t <= 0.28) name = 'Dawn over the River';
  else if (t > 0.28 && t <= 0.5) name = 'Quarter Morning';
  else if (t > 0.5 && t <= 0.64) name = 'High Sun';
  else if (t > 0.64 && t <= 0.8) name = 'Golden Hour';
  else if (t > 0.8 && t <= 0.9) name = 'Gaslight Dusk';
  else if (t > 0.9 || t <= 0.12) name = 'Jazz Night';
  return name;
}

export function updateWorld(world, t, dt) {
  if (world.river.userData.waterMat) {
    world.river.userData.waterMat.uniforms.uTime.value = t;
  }

  world.veg.sway.forEach((o, i) => {
    const s = o.userData.sway || 0.2;
    o.rotation.z = Math.sin(t * 0.7 + i) * 0.05 * s;
    o.rotation.x = Math.cos(t * 0.55 + i * 0.3) * 0.03 * s;
  });

  world.root.traverse((o) => {
    if (o.userData && o.userData.sway && o.parent) {
      o.rotation.z = Math.sin(t * 1.4 + o.position.x) * 0.12 * o.userData.sway;
    }
  });

  world.clouds.children.forEach((c) => {
    c.position.x += dt * (c.userData.drift || 0.2);
    if (c.position.x > 55) c.position.x = -55;
  });

  world.fans.forEach((f) => {
    if (f.userData.blades) f.userData.blades.rotation.y = t * 4.5;
  });
  world.lamps.forEach((lamp, i) => {
    lamp.traverse((o) => {
      if (o.material === world.mats.lampGlow) {
        const s = 1 + Math.sin(t * 7 + i * 1.7) * 0.08;
        o.scale.set(s, s, s);
      }
    });
  });

  world.life.paradePath.u = ((world.life.paradePath.u + dt * 0.42 * 0.1 * world.paradeBoost) % 1 + 1) % 1;
  updateLife(world.life, t, dt, world.paradeBoost);

  const ppos = world.particles.pollen.geometry.attributes.position;
  const fpos = world.particles.fireflies.geometry.attributes.position;
  const spos = world.particles.steam.geometry.attributes.position;
  const npos = world.particles.notes.geometry.attributes.position;
  for (let i = 0; i < ppos.count; i++) {
    ppos.array[i * 3] += Math.sin(t * 0.4 + i) * 0.01;
    ppos.array[i * 3 + 1] = 1.5 + (i % 7) + Math.sin(t * 0.6 + i) * 0.8;
    ppos.array[i * 3 + 2] += Math.cos(t * 0.3 + i) * 0.008;
  }
  ppos.needsUpdate = true;
  for (let i = 0; i < fpos.count; i++) {
    const a = t * 0.6 + i;
    fpos.array[i * 3] = Math.sin(a * 0.7 + i) * 18 + (i % 5);
    fpos.array[i * 3 + 1] = 1.2 + Math.abs(Math.sin(a + i)) * 3.5;
    fpos.array[i * 3 + 2] = Math.cos(a * 0.5 + i * 0.3) * 12 - 2;
  }
  fpos.needsUpdate = true;
  for (let i = 0; i < spos.count; i++) {
    spos.array[i * 3] = 5.5 + Math.sin(t + i) * 1.2 + (i % 3) * 0.8;
    spos.array[i * 3 + 1] = 1.4 + ((t * 0.35 + i * 0.08) % 2.2);
    spos.array[i * 3 + 2] = 16.8 + (i % 4) * 0.4;
  }
  spos.needsUpdate = true;
  for (let i = 0; i < npos.count; i++) {
    npos.array[i * 3] = -20.2 + Math.sin(t * 2 + i) * 0.4;
    npos.array[i * 3 + 1] = 2.2 + ((t * 0.5 + i * 0.2) % 2.5);
    npos.array[i * 3 + 2] = 6.4 + Math.cos(t + i) * 0.3;
  }
  npos.needsUpdate = true;
}
