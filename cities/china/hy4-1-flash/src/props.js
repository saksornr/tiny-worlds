import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rand, pick, addBox, addCyl, addSphere, shoreZ, groundAt, TIER_HEIGHTS, TIER_OFFSETS } from './utils.js';

// -----------------------------------------------------------------------------
// Chongqing's city tree: 黄桷树 (banyan) with sprawling canopy & aerial roots
// -----------------------------------------------------------------------------
function makeBanyan(ctx, x, y, z, scale = 1) {
  const { M } = ctx;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.userData.dynamic = true;
  const trunkH = rand(2.2, 3.6) * scale;
  const leanX = rand(-0.35, 0.35), leanZ = rand(-0.35, 0.35);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * scale, 0.3 * scale, trunkH, 7), M.bark);
  trunk.position.set(0, trunkH / 2, 0);
  trunk.rotation.set(leanZ * 0.4, 0, -leanX * 0.4);
  trunk.castShadow = true;
  g.add(trunk);

  const canopyGeos = [];
  const palette = [M.leaf1.color, M.leaf2.color, M.leaf3.color, M.leaf4.color];
  const blobs = 7 + Math.floor(rand(0, 5));
  for (let i = 0; i < blobs; i++) {
    const r = rand(0.75, 1.45) * scale;
    const geo = new THREE.IcosahedronGeometry(r, 1);
    const col = pick(palette).clone().offsetHSL(rand(-0.02, 0.02), rand(-0.05, 0.05), rand(-0.05, 0.05));
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let k = 0; k < colors.length; k += 3) { colors[k] = col.r; colors[k + 1] = col.g; colors[k + 2] = col.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const a = i / blobs * Math.PI * 2 + rand(-0.4, 0.4);
    const dist = rand(0.2, 1.5) * scale;
    geo.translate(Math.cos(a) * dist + leanX, trunkH + rand(-0.2, 0.9) * scale, Math.sin(a) * dist + leanZ);
    canopyGeos.push(geo);
  }
  const canopy = new THREE.Mesh(mergeGeometries(canopyGeos, false), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.92, flatShading: true,
  }));
  canopy.castShadow = true; canopy.receiveShadow = true;
  g.add(canopy);

  // hanging aerial roots (signature of old Chongqing banyans)
  const roots = 3 + Math.floor(rand(0, 4));
  for (let i = 0; i < roots; i++) {
    const a = rand(0, Math.PI * 2), rr = rand(0.7, 1.5) * scale;
    const len = rand(0.9, 2.4) * scale;
    addCyl(g, 0.022 * scale, 0.03 * scale, len, M.bark,
      Math.cos(a) * rr, trunkH - len / 2 + 0.2 * scale, Math.sin(a) * rr, 4, { cast: false });
  }
  ctx.scene.add(g);
  ctx.swayers.push({ g, phase: rand(0, 6.28), amp: rand(0.012, 0.032), speed: rand(0.5, 1.1) });
  return g;
}

function makeBamboo(ctx, x, y, z, scale = 1) {
  const { M } = ctx;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.userData.dynamic = true;
  const stalks = 5 + Math.floor(rand(0, 5));
  for (let i = 0; i < stalks; i++) {
    const h = rand(2.4, 4.2) * scale;
    const ox = rand(-0.5, 0.5) * scale, oz = rand(-0.5, 0.5) * scale;
    const tilt = rand(-0.09, 0.09);
    addCyl(g, 0.045 * scale, 0.06 * scale, h, M.bamboo, ox, h / 2, oz, 5, { rot: [tilt, 0, tilt * 0.6] });
    for (let k = 1; k < 5; k++) {
      const ly = h * k / 5;
      addSphere(g, rand(0.22, 0.38) * scale, pick([M.leaf2, M.leaf4]), ox + tilt * ly, ly, oz, 5).scale.set(1.6, 0.3, 0.6);
    }
  }
  ctx.scene.add(g);
  ctx.swayers.push({ g, phase: rand(0, 6.28), amp: rand(0.025, 0.05), speed: rand(0.9, 1.5) });
}

function makeStreetLamp(ctx, x, y, z, tall = true) {
  const { M } = ctx;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const h = tall ? 2.6 : 1.8;
  addCyl(g, 0.045, 0.07, h, M.iron, 0, h / 2, 0, 6, { cast: false });
  addBox(g, 0.6, 0.06, 0.06, M.iron, 0.28, h, 0, { cast: false });
  addSphere(g, 0.15, M.lampGlow, 0.55, h - 0.06, 0, 7);
  ctx.scene.add(g);
}

function makeBench(ctx, x, y, z, rotY = 0) {
  const { M } = ctx;
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rotY;
  addBox(g, 1.5, 0.09, 0.42, M.timber, 0, 0.42, 0);
  addBox(g, 1.5, 0.36, 0.07, M.timber, 0, 0.68, -0.2);
  for (const s of [-0.58, 0.58]) addBox(g, 0.08, 0.42, 0.36, M.iron, s, 0.21, 0, { cast: false });
  ctx.scene.add(g);
}

function makeLanternString(ctx, x0, y0, z0, x1, y1, z1, count = 6, sag = 0.55) {
  const { M } = ctx;
  const p0 = new THREE.Vector3(x0, y0, z0), p1 = new THREE.Vector3(x1, y1, z1);
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const p = p0.clone().lerp(p1, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    pts.push(p);
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.014, 4, false), M.iron);
  ctx.scene.add(wire);
  for (let i = 1; i <= count; i++) {
    const p = curve.getPointAt(i / (count + 1));
    addCyl(ctx.scene, 0.015, 0.015, 0.18, M.iron, p.x, p.y - 0.09, p.z, 4, { cast: false });
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), rand() < 0.3 ? M.lanternGold : M.lantern);
    l.scale.set(1, 1.2, 1);
    l.position.set(p.x, p.y - 0.32, p.z);
    ctx.scene.add(l);
  }
}

function makePowerLine(ctx, a, b, sag = 0.7) {
  const { M } = ctx;
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const p = a.clone().lerp(b, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    pts.push(p);
  }
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.016, 3, false), M.darkMetal);
  ctx.scene.add(wire);
}

function makeScooter(ctx, x, y, z, rotY = 0) {
  const { M } = ctx;
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rotY;
  const col = pick([M.carRed, M.carBlue, M.carWhite, M.taxiYellow]);
  addBox(g, 0.85, 0.18, 0.3, col, 0, 0.34, 0);
  addCyl(g, 0.22, 0.22, 0.12, M.darkMetal, -0.38, 0.22, 0, 8, { rot: [Math.PI / 2, 0, 0] });
  addCyl(g, 0.22, 0.22, 0.12, M.darkMetal, 0.38, 0.22, 0, 8, { rot: [Math.PI / 2, 0, 0] });
  addBox(g, 0.14, 0.52, 0.12, M.iron, 0.3, 0.62, 0, { rot: [0, 0, -0.2] });
  addBox(g, 0.42, 0.07, 0.26, M.darkMetal, -0.12, 0.6, 0);
  ctx.scene.add(g);
}

function makeCat(ctx, x, y, z) {
  const { M } = ctx;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const fur = new THREE.MeshStandardMaterial({ color: '#d68c42', roughness: 0.95 });
  addSphere(g, 0.14, fur, 0, 0.12, 0, 7).scale.set(1.6, 0.85, 0.9);
  addSphere(g, 0.11, fur, -0.2, 0.2, 0, 7);
  addCyl(g, 0.025, 0.025, 0.22, fur, -0.2, 0.34, -0.08, 5, { rot: [0, 0, -0.2] });
  addCyl(g, 0.025, 0.025, 0.22, fur, -0.2, 0.34, 0.08, 5, { rot: [0, 0, -0.2] });
  addCyl(g, 0.035, 0.02, 0.36, fur, 0.2, 0.16, 0.1, 5, { rot: [0.9, 0, 0] });
  ctx.scene.add(g);
}

// -----------------------------------------------------------------------------
// Particle systems: steam, fireflies, birds
// -----------------------------------------------------------------------------
function createParticles(ctx) {
  const { M } = ctx;
  const steamGroup = new THREE.Group();
  steamGroup.userData.dynamic = true;
  ctx.scene.add(steamGroup);
  const puffs = [];
  const sources = ctx.steamSources || [];
  for (let i = 0; i < 70; i++) {
    const src = sources.length ? sources[i % sources.length] : new THREE.Vector3(rand(-10, 10), 5, 10);
    const s = new THREE.Sprite(M.steam.clone());
    const sc = rand(0.35, 0.85);
    s.scale.set(sc, sc, 1);
    s.material.opacity = rand(0.12, 0.3);
    steamGroup.add(s);
    puffs.push({ s, src, t: rand(0, 1), speed: rand(0.18, 0.42), ox: rand(-0.12, 0.12), oz: rand(-0.12, 0.12), phase: rand(0, 6.28) });
  }

  // Warm drifting embers / fireflies around Hongyadong & lantern streets
  const sparkMat = new THREE.SpriteMaterial({
    map: M.softDisc.map, color: '#ffc878', transparent: true, opacity: 0.75,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const sparkGroup = new THREE.Group();
  sparkGroup.userData.dynamic = true;
  ctx.scene.add(sparkGroup);
  const sparks = [];
  for (let i = 0; i < 105; i++) {
    const s = new THREE.Sprite(sparkMat.clone());
    const sc = rand(0.12, 0.32);
    s.scale.set(sc, sc, 1);
    sparkGroup.add(s);
    sparks.push({
      s, x: rand(-24, 30), y: rand(3, 22), z: shoreZ(rand(-24, 30)) + rand(-8, 3),
      vy: rand(0.12, 0.45), phase: rand(0, 6.28), drift: rand(-0.2, 0.2),
    });
  }

  // Circling birds above the river
  const birdGroup = new THREE.Group();
  birdGroup.userData.dynamic = true;
  ctx.scene.add(birdGroup);
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: '#364052', side: THREE.DoubleSide });
  // tapered wing shape
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.05, -0.34, 0, -0.03, -0.1, 0, -0.1], 3));
  wingGeo.computeVertexNormals();
  const bodyGeo = new THREE.SphereGeometry(0.045, 5, 4);
  for (let i = 0; i < 8; i++) {
    const b = new THREE.Group();
    const lw = new THREE.Mesh(wingGeo, birdMat);
    const rw = new THREE.Mesh(wingGeo, birdMat);
    rw.scale.x = -1;
    const body = new THREE.Mesh(bodyGeo, birdMat);
    b.add(lw); b.add(rw); b.add(body);
    birdGroup.add(b);
    birds.push({ b, lw, rw, r: rand(8, 24), a: rand(0, 6.28), speed: rand(0.14, 0.26), y: rand(16, 26), phase: rand(0, 6.28), cx: rand(-8, 8), cz: rand(14, 28) });
  }

  ctx.updatables.push((dt, t, night) => {
    for (const p of puffs) {
      p.t += dt * p.speed;
      if (p.t > 1) { p.t = 0; p.src = sources.length ? pick(sources) : p.src; }
      p.s.position.set(
        p.src.x + p.ox * p.t * 4 + Math.sin(t * 1.1 + p.phase) * 0.18,
        p.src.y + p.t * 2.7,
        p.src.z + p.oz * p.t * 4
      );
      p.s.material.opacity = Math.sin(p.t * Math.PI) * 0.28;
      const sc = 0.3 + p.t * 0.9;
      p.s.scale.set(sc, sc, 1);
    }
    for (const sp of sparks) {
      sp.y += sp.vy * dt;
      sp.x += (sp.drift + Math.sin(t * 0.8 + sp.phase) * 0.15) * dt;
      if (sp.y > 25) { sp.y = rand(2.5, 7); sp.x = rand(-20, 26); sp.z = shoreZ(sp.x) + rand(-6, 3); }
      sp.s.position.set(sp.x, sp.y, sp.z);
      sp.s.material.opacity = (0.25 + 0.55 * Math.abs(Math.sin(t * 2.2 + sp.phase))) * night;
    }
    sparkGroup.visible = night > 0.2;
    for (const bd of birds) {
      bd.a += bd.speed * dt;
      bd.b.position.set(bd.cx + Math.cos(bd.a) * bd.r, bd.y + Math.sin(t * 0.4 + bd.phase) * 0.8, bd.cz + Math.sin(bd.a) * bd.r * 0.65);
      bd.b.rotation.y = -bd.a;
      const flap = Math.sin(t * 9 + bd.phase) * 0.55;
      bd.lw.rotation.z = flap; bd.rw.rotation.z = -flap;
    }
  });
}

export function createProps(ctx) {
  const { M } = ctx;
  ctx.swayers = ctx.swayers || [];
  ctx.updatables = ctx.updatables || [];
  ctx.steamSources = ctx.steamSources || [];

  // Add chimney steam sources from buildings
  for (let i = 0; i < 8; i++) {
    const x = rand(-38, 30);
    const z = shoreZ(x) - rand(8, 24);
    ctx.steamSources.push(new THREE.Vector3(x, groundAt(x, z) + rand(10, 18), z));
  }

  // Banyans clinging to cliffs & perched on terraces
  const treeSpots = [];
  for (let i = 0; i < 62; i++) {
    const x = rand(-43, 38);
    const tier = Math.floor(rand(0, 6));
    const off = TIER_OFFSETS[tier] + rand(0.6, 2.4);
    const z = shoreZ(x) - off;
    if (z < -32 || z > 18) continue;
    // avoid Hongyadong core and Liziba tower
    if (x > -8 && x < 16 && off < 9) continue;
    if (Math.abs(x + 21) < 6 && Math.abs(z - 1) < 5) continue;
    treeSpots.push([x, groundAt(x, z), z, rand(0.7, 1.25)]);
  }
  // Signature giant banyan on the cliff near Shibati & one by the promenade
  treeSpots.push([-16, TIER_HEIGHTS[1], shoreZ(-16) - 3.4, 1.5]);
  treeSpots.push([-36, TIER_HEIGHTS[0] + 0.1, shoreZ(-36) - 0.8, 1.25]);
  treeSpots.push([13, TIER_HEIGHTS[0] + 0.1, shoreZ(13) - 0.7, 1.1]);
  for (const [x, y, z, s] of treeSpots) makeBanyan(ctx, x, y, z, s);

  // Bamboo groves on upper slopes & alleys
  for (let i = 0; i < 22; i++) {
    const x = rand(-40, 30);
    const z = shoreZ(x) - rand(11, 27);
    if (z > -32 && z < 12) makeBamboo(ctx, x, groundAt(x, z), z, rand(0.7, 1.2));
  }

  // Street lamps along terraces & plaza
  for (let i = 0; i < 34; i++) {
    const x = -40 + i * 2.25;
    const k = i % 3 === 0 ? 1 : (i % 3 === 1 ? 2 : 4);
    const off = k === 1 ? 6.1 : k === 2 ? 8.9 : 18.0;
    const z = shoreZ(x) - off;
    makeStreetLamp(ctx, x, groundAt(x, z), z, true);
  }
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2;
    makeStreetLamp(ctx, 6 + Math.cos(a) * 5.6, groundAt(6, -19), -19 + Math.sin(a) * 5.6, false);
  }
  // Bridge & promenade benches
  for (let x = -38; x <= 34; x += 7.5) {
    const z = shoreZ(x) - 0.65;
    makeBench(ctx, x, TIER_HEIGHTS[0] + 0.05, z, -Math.atan2(shoreZ(x + 1) - shoreZ(x - 1), 2));
  }
  for (let x = -38; x <= 38; x += 9) {
    makeBench(ctx, x, 6.32, 22.4, 0);
    makeBench(ctx, x, 6.32, 23.6, Math.PI);
  }

  // Festive lantern strings across the Shibati alley, hotpot lane & promenade
  for (let k = 0; k < 5; k++) {
    const x = -11 + Math.sin(k * 1.3) * 1.2;
    const z = shoreZ(x) - TIER_OFFSETS[k + 1];
    makeLanternString(ctx, x - 2.1, TIER_HEIGHTS[k] + 3.1, z + 1.1, x + 2.1, TIER_HEIGHTS[k] + 3.1, z - 1.6, 5, 0.45);
  }
  for (let i = 0; i < 6; i++) {
    const x = 16.5 + i * 1.7, z = shoreZ(x) - 2.9;
    makeLanternString(ctx, x, TIER_HEIGHTS[1] + 3.9, z - 1.4, x, TIER_HEIGHTS[1] + 3.9, z + 1.6, 4, 0.35);
  }
  for (let i = 0; i < 5; i++) {
    const x = -36 + i * 5.5;
    makeLanternString(ctx, x, TIER_HEIGHTS[0] + 3.4, shoreZ(x) - 2.0, x + 3.2, TIER_HEIGHTS[0] + 3.4, shoreZ(x + 3.2) - 0.4, 5, 0.45);
  }

  // Utility poles & sagging power lines (quintessential old Chongqing streets)
  const poles = [];
  for (let i = 0; i < 16; i++) {
    const x = -40 + i * 4.8;
    const z = shoreZ(x) - 9.6;
    const y = groundAt(x, z);
    addCyl(ctx.scene, 0.075, 0.1, 4.2, M.iron, x, y + 2.1, z, 6, { cast: false });
    addBox(ctx.scene, 1.1, 0.08, 0.08, M.iron, x, y + 3.9, z, { cast: false });
    poles.push([new THREE.Vector3(x - 0.45, y + 3.85, z), new THREE.Vector3(x + 0.45, y + 3.85, z)]);
  }
  for (let i = 0; i < poles.length - 1; i++) {
    makePowerLine(ctx, poles[i][0], poles[i + 1][0], 0.55);
    makePowerLine(ctx, poles[i][1], poles[i + 1][1], 0.65);
  }

  // Parked scooters & bicycles along the street edges
  for (let i = 0; i < 18; i++) {
    const x = rand(-38, 24);
    const off = pick([2.1, 6.0, 8.8, 18.5]);
    const z = shoreZ(x) - off;
    makeScooter(ctx, x, groundAt(x, z), z, rand(0, Math.PI * 2));
  }

  // Trash bins & planters
  for (let i = 0; i < 24; i++) {
    const x = rand(-40, 30);
    const off = pick([1.9, 6.2, 17.6]);
    const z = shoreZ(x) - off;
    const y = groundAt(x, z);
    addCyl(ctx.scene, 0.16, 0.14, 0.46, pick([M.taxiYellow, M.busGreen, M.iron]), x, y + 0.23, z, 7, { cast: false });
    if (i % 3 === 0) {
      addBox(ctx.scene, 0.55, 0.4, 0.55, M.timberDark, x + 0.9, y + 0.2, z, { cast: false });
      addSphere(ctx.scene, 0.35, pick([M.leaf1, M.leaf2]), x + 0.9, y + 0.62, z, 6);
    }
  }

  // A tiny orange cat sunning itself on the Shibati stone wall
  makeCat(ctx, -11.4, TIER_HEIGHTS[3] + 0.55, shoreZ(-11.4) - 16.6);

  createParticles(ctx);
  ctx.updatables.push((dt, t) => {
    for (const s of ctx.swayers) {
      s.g.rotation.z = Math.sin(t * s.speed + s.phase) * s.amp;
      s.g.rotation.x = Math.cos(t * s.speed * 0.8 + s.phase) * s.amp * 0.6;
    }
    for (const l of (ctx.lanternSwings || [])) {
      l.g.rotation.z = Math.sin(t * 1.4 + l.phase) * l.amp;
    }
  });
}
