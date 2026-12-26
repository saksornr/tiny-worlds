import * as THREE from 'three';
import { DIORAMA, shoreZ, PALETTE, mulberry32 } from './constants.js';

// Subtle cast-iron gas streetlamps, steam plumes, beignet steam, fountain jets, fireflies,
// drifting river mist, floating musical notes, and Mardi Gras confetti celebration burst!
export function buildAtmosphere(scene, tex, { fountainJets, cafeSteamOrigin, bandWorldPos }) {
  const rng = mulberry32(4321);
  const group = new THREE.Group();

  // --- 1. Authentic New Orleans Cast-Iron Gas Streetlamps + Warm Glow Halos ---
  const postMat = new THREE.MeshStandardMaterial({ color: 0x1c2224, roughness: 0.45, metalness: 0.78 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffe09c });
  const haloSprites = [];
  const lampLights = []; // A few real point lights strategically illuminating hero focal zones!

  const lampCoords = [
    // Jackson Square four corners & gates
    [-7.4, DIORAMA.sidewalkY, -8.1],
    [7.4, DIORAMA.sidewalkY, -8.1],
    [-7.4, DIORAMA.sidewalkY, 2.3],
    [7.4, DIORAMA.sidewalkY, 2.3],
    [-1.4, DIORAMA.sidewalkY, -8.1],
    [1.4, DIORAMA.sidewalkY, -8.1],
    // Cathedral plaza & alleys
    [-4.3, DIORAMA.sidewalkY, -10.8],
    [4.3, DIORAMA.sidewalkY, -10.8],
    [-11.2, DIORAMA.sidewalkY, -6.1],
    [-16.4, DIORAMA.sidewalkY, -6.1],
    [11.4, DIORAMA.sidewalkY, -8.2],
    [16.8, DIORAMA.sidewalkY, -8.2],
    // Moonwalk promenade facing the river!
    [-18.0, DIORAMA.moonwalkY, shoreZ(-18.0) - 1.3],
    [-10.5, DIORAMA.moonwalkY, shoreZ(-10.5) - 1.3],
    [-3.0, DIORAMA.moonwalkY, shoreZ(-3.0) - 1.3],
    [4.5, DIORAMA.moonwalkY, shoreZ(4.5) - 1.3],
    [12.0, DIORAMA.moonwalkY, shoreZ(12.0) - 1.3],
    [19.5, DIORAMA.moonwalkY, shoreZ(19.5) - 1.3],
    // Outer Decatur & North Quarter corners
    [-12.0, DIORAMA.sidewalkY, 4.9],
    [12.0, DIORAMA.sidewalkY, 4.9],
    [-10.0, DIORAMA.roadY, -22.2],
    [10.0, DIORAMA.roadY, -22.2],
  ];

  const haloMatBase = new THREE.SpriteMaterial({
    map: tex.glowSprite,
    color: 0xffbe66,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  lampCoords.forEach(([lx, ly, lz], idx) => {
    const lamp = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.45, 7), postMat);
    base.position.y = 0.22;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.055, 1.85, 6), postMat);
    pole.position.y = 1.25;
    pole.castShadow = true;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.11, 0.34, 6), flameMat);
    head.position.y = 2.28;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.18, 6), postMat);
    cap.position.y = 2.52;
    lamp.add(base, pole, head, cap);
    lamp.position.set(lx, ly, lz);
    group.add(lamp);

    const hm = haloMatBase.clone();
    const sp = new THREE.Sprite(hm);
    sp.position.set(lx, ly + 2.28, lz);
    sp.scale.setScalar(1.85);
    group.add(sp);
    haloSprites.push({ sprite: sp, mat: hm, phase: idx * 0.77 });
  });

  // Strategically placed warm PointLights (cost-friendly yet gorgeous night lighting!)
  const realLightSpecs = [
    [0, 5.2, -10.0, 0xffd088, 18, 1.8], // Cathedral front & jazz band glow
    [-14.5, 4.0, -5.2, 0xffb86a, 15, 1.6], // Royal St festoon alley
    [15.0, 3.8, 1.0, 0xffd48c, 15, 1.5], // Café du Monde warm interior spill
    [16.5, 4.2, -11.5, 0xff8ea6, 14, 1.4], // Bourbon St neon club spill
    [0, 3.6, 14.5, 0xffc77a, 18, 1.5], // Moonwalk riverfront glow
    [0, 4.2, -2.9, 0xffd699, 14, 1.2], // Jackson Square statue lantern
  ];
  for (const [x, y, z, col, dist, baseInt] of realLightSpecs) {
    const pt = new THREE.PointLight(col, baseInt, dist, 1.8);
    pt.position.set(x, y, z);
    group.add(pt);
    lampLights.push({ light: pt, baseInt });
  }

  // --- 2. Particle Puff Pool (Steamboat smoke, Whistle blast, Beignet steam!) ---
  const puffs = [];
  const puffCount = 58;
  for (let i = 0; i < puffCount; i++) {
    const pm = new THREE.SpriteMaterial({
      map: tex.puffSprite,
      color: 0xf7f2e9,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(pm);
    group.add(sp);
    puffs.push({
      sprite: sp,
      mat: pm,
      life: 0,
      maxLife: 1,
      vx: 0,
      vy: 0,
      vz: 0,
      size0: 0.4,
      size1: 2.0,
      alphaMax: 0.5,
    });
  }
  let puffCursor = 0;
  function spawnPuff(pos, { vx = -0.3, vy = 1.1, vz = 0, size0 = 0.4, size1 = 2.0, maxLife = 2.4, alphaMax = 0.45, color = 0xf7f2e9 } = {}) {
    const p = puffs[puffCursor];
    puffCursor = (puffCursor + 1) % puffs.length;
    p.sprite.position.copy(pos);
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.size0 = size0;
    p.size1 = size1;
    p.life = maxLife;
    p.maxLife = maxLife;
    p.alphaMax = alphaMax;
    p.mat.color.setHex(color);
  }

  // Acoustic expanding golden ring when Steamboat whistle blows!
  const whistleRingMat = new THREE.MeshBasicMaterial({
    color: 0xffe6a6,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const whistleRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.64, 48), whistleRingMat);
  whistleRing.rotation.x = -Math.PI / 2;
  group.add(whistleRing);
  let whistleTimer = 0;

  // --- 3. Animated Arcing Fountain Water Jets in Jackson Square ---
  const dropletGeo = new THREE.SphereGeometry(0.055, 5, 4);
  const dropletMat = new THREE.MeshBasicMaterial({ color: 0xdff5f5, transparent: true, opacity: 0.8 });
  const droplets = [];
  for (const origin of fountainJets) {
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(dropletGeo, dropletMat);
      group.add(m);
      droplets.push({
        mesh: m,
        origin: origin.clone(),
        angle: (i / 14) * Math.PI * 2,
        phase: rng(),
        speed: 0.9 + rng() * 0.4,
      });
    }
  }

  // --- 4. Twinkling Golden Fireflies over Jackson Square & Moss Oaks (Twilight/Night!) ---
  const ffCount = 64;
  const ffPos = new Float32Array(ffCount * 3);
  const ffSeeds = [];
  for (let i = 0; i < ffCount; i++) {
    const x = -22 + rng() * 44;
    const z = -18 + rng() * 32;
    const y = 0.8 + rng() * 4.5;
    ffPos[i * 3] = x;
    ffPos[i * 3 + 1] = y;
    ffPos[i * 3 + 2] = z;
    ffSeeds.push({ bx: x, by: y, bz: z, phase: rng() * Math.PI * 2, spd: 0.7 + rng() * 0.9 });
  }
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  const ffMat = new THREE.PointsMaterial({
    color: 0xffe46b,
    map: tex.glowSprite,
    size: 0.52,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const fireflies = new THREE.Points(ffGeo, ffMat);
  group.add(fireflies);

  // --- 5. Floating Golden Jazz Musical Note Glow Motes rising from Brass Band ---
  const noteCount = 12;
  const notes = [];
  const noteMatBase = new THREE.SpriteMaterial({
    map: tex.glowSprite,
    color: 0xffd56a,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  for (let i = 0; i < noteCount; i++) {
    const nm = noteMatBase.clone();
    const sp = new THREE.Sprite(nm);
    group.add(sp);
    notes.push({
      sprite: sp,
      mat: nm,
      phase: (i / noteCount) * Math.PI * 2,
      ox: (rng() - 0.5) * 3.2,
      oz: (rng() - 0.5) * 0.8,
      speed: 0.4 + rng() * 0.25,
    });
  }

  // --- 6. Drifting Bayou River Mist (masks steamboat entry/exit edges + dreamy mood!) ---
  const mistGroup = new THREE.Group();
  const mistClouds = [];
  const mistMatBase = new THREE.MeshBasicMaterial({
    map: tex.puffSprite,
    color: 0xe6e0d8,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  // Thick gentle portal banks framing West & East cypress river bends
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const mm = mistMatBase.clone();
      const s = 9.0 + rng() * 5.0;
      const sp = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.7), mm);
      const baseX = sx * (31.0 + (rng() - 0.3) * 3.2);
      const baseY = 1.6 + rng() * 3.8;
      const baseZ = 18.0 + rng() * 9.5;
      sp.position.set(baseX, baseY, baseZ);
      mistGroup.add(sp);
      mistClouds.push({ mesh: sp, mat: mm, baseX, baseY, phase: rng() * Math.PI * 2, op: 0.3 + rng() * 0.22, isEdge: true });
    }
  }
  // Low dreamy drifting wisps skimming across Mississippi channel
  for (let i = 0; i < 10; i++) {
    const mm = mistMatBase.clone();
    const s = 7.0 + rng() * 6.0;
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(s * 1.5, s * 0.55), mm);
    const baseX = -26 + rng() * 52;
    const baseY = DIORAMA.waterY + 1.0 + rng() * 1.2;
    const baseZ = 16.5 + rng() * 9.5;
    sp.position.set(baseX, baseY, baseZ);
    mistGroup.add(sp);
    mistClouds.push({ mesh: sp, mat: mm, baseX, baseY, phase: rng() * Math.PI * 2, op: 0.14 + rng() * 0.12, isEdge: false });
  }
  group.add(mistGroup);

  // --- 7. Mardi Gras Confetti Celebration Burst System ---
  const confCount = 240;
  const confGeo = new THREE.PlaneGeometry(0.18, 0.11);
  const confCols = [PALETTE.mardiPurple, PALETTE.mardiGreen, PALETTE.mardiGold];
  const confMeshes = [];
  for (let i = 0; i < confCount; i++) {
    const cm = new THREE.MeshBasicMaterial({ color: confCols[i % 3], side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(confGeo, cm);
    mesh.visible = false;
    group.add(mesh);
    confMeshes.push({ mesh, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, life: 0 });
  }

  let mistEnabled = true;
  let mardiBoost = 0;
  let stackTimer = 0;
  let cafeTimer = 0;

  function triggerWhistle(pos) {
    whistleTimer = 1.6;
    whistleRing.position.copy(pos);
    // Dramatic triple puff burst from the steamboat brass whistle!
    for (let i = 0; i < 8; i++) {
      spawnPuff(pos, {
        vx: -0.4 + (rng() - 0.5) * 0.8,
        vy: 2.2 + rng() * 1.4,
        vz: (rng() - 0.5) * 0.8,
        size0: 0.55,
        size1: 3.4,
        maxLife: 2.8,
        alphaMax: 0.78,
      });
    }
  }

  function triggerMardiGras() {
    mardiBoost = 6.0;
    for (const c of confMeshes) {
      c.mesh.visible = true;
      c.mesh.position.set((rng() - 0.5) * 26, 7.5 + rng() * 7.0, -11.0 + rng() * 19.0);
      c.vx = (rng() - 0.5) * 2.2;
      c.vy = -1.6 - rng() * 1.6;
      c.vz = (rng() - 0.5) * 2.2;
      c.rx = rng() * 6;
      c.ry = rng() * 6;
      c.life = 4.5 + rng() * 2.5;
    }
  }

  function setMistEnabled(enabled) {
    mistEnabled = enabled;
  }

  function update(dt, elapsed, camera, moodState, stackPositions, boatPos) {
    const lampScale = moodState.lampIntensity;

    // Flickering gas lanterns & real warm lights
    for (const h of haloSprites) {
      const flicker = 0.88 + 0.12 * Math.sin(elapsed * 7.2 + h.phase);
      h.mat.opacity = Math.max(0.06, lampScale * 0.62 * flicker);
      h.sprite.scale.setScalar(1.25 + lampScale * 1.1 * flicker);
    }
    for (const l of lampLights) {
      l.light.intensity = l.baseInt * (0.15 + lampScale * 2.4);
    }

    // Spawn continuous steam puffs from Steamboat Natchez twin smokestacks!
    stackTimer += dt;
    if (stackTimer > 0.22 && stackPositions) {
      stackTimer = 0;
      for (const sp of stackPositions) {
        if (Math.abs(sp.x) < 32.5) {
          spawnPuff(sp, {
            vx: -0.95 + (rng() - 0.5) * 0.25,
            vy: 0.95 + rng() * 0.35,
            vz: (rng() - 0.5) * 0.2,
            size0: 0.45,
            size1: 2.35,
            maxLife: 2.8,
            alphaMax: 0.44,
          });
        }
      }
    }

    // Spawn cozy beignet steam curls from Café du Monde!
    cafeTimer += dt;
    if (cafeTimer > 0.55) {
      cafeTimer = 0;
      spawnPuff(cafeSteamOrigin, {
        vx: 0.18 + (rng() - 0.5) * 0.12,
        vy: 0.55 + rng() * 0.2,
        vz: (rng() - 0.5) * 0.12,
        size0: 0.22,
        size1: 0.95,
        maxLife: 2.0,
        alphaMax: 0.26,
      });
    }

    // Advance steam/smoke pool
    for (const p of puffs) {
      if (p.life > 0) {
        p.life -= dt;
        const t = 1 - Math.max(0, p.life / p.maxLife);
        p.sprite.position.x += p.vx * dt;
        p.sprite.position.y += p.vy * dt;
        p.sprite.position.z += p.vz * dt;
        const s = THREE.MathUtils.lerp(p.size0, p.size1, t);
        p.sprite.scale.setScalar(s);
        p.mat.opacity = p.alphaMax * Math.sin(t * Math.PI) * (1 - t * 0.45);
      } else {
        p.mat.opacity = 0;
      }
    }

    // Whistle shockwave ring
    if (whistleTimer > 0) {
      whistleTimer -= dt;
      const t = 1 - Math.max(0, whistleTimer / 1.6);
      whistleRing.scale.setScalar(1 + t * 7.5);
      whistleRingMat.opacity = (1 - t) * (1 - t) * 0.58;
      if (boatPos) whistleRing.position.set(boatPos.x + 1.5, boatPos.y + 3.2, boatPos.z);
    } else {
      whistleRingMat.opacity = 0;
    }

    // Fountain water jet arcs
    for (const d of droplets) {
      const t = (elapsed * d.speed + d.phase) % 1;
      const r = t * 0.62;
      const yArc = t * 1.1 - t * t * 1.85;
      d.mesh.position.set(
        d.origin.x + Math.cos(d.angle) * r,
        d.origin.y + yArc,
        d.origin.z + Math.sin(d.angle) * r
      );
    }

    // Dancing golden fireflies at Twilight & Jazz Night!
    const ffTarget = THREE.MathUtils.clamp((lampScale - 0.32) * 1.4, 0, 0.9);
    ffMat.opacity = ffTarget;
    if (ffTarget > 0.01) {
      const posAttr = ffGeo.attributes.position;
      for (let i = 0; i < ffCount; i++) {
        const s = ffSeeds[i];
        posAttr.setXYZ(
          i,
          s.bx + Math.sin(elapsed * s.spd + s.phase) * 0.85,
          s.by + Math.cos(elapsed * s.spd * 1.3 + s.phase) * 0.45,
          s.bz + Math.cos(elapsed * s.spd * 0.8 + s.phase) * 0.75
        );
      }
      posAttr.needsUpdate = true;
    }

    // Golden musical notes gently drifting above live jazz band
    const jazzBoost = mardiBoost > 0 ? 1.55 : 1.0;
    for (const n of notes) {
      const t = (elapsed * n.speed * jazzBoost + n.phase) % 1;
      n.sprite.position.set(
        bandWorldPos.x + n.ox + Math.sin(elapsed * 2 + n.phase) * 0.25,
        bandWorldPos.y + t * 2.4,
        bandWorldPos.z + n.oz
      );
      n.sprite.scale.setScalar(0.24 + (mardiBoost > 0 ? 0.14 : 0));
      n.mat.opacity = Math.sin(t * Math.PI) * (0.28 + lampScale * 0.45 + (mardiBoost > 0 ? 0.3 : 0));
    }

    // Bayou river mist
    for (const m of mistClouds) {
      m.mesh.quaternion.copy(camera.quaternion);
      m.mat.color.copy(moodState.cloudTint);
      if (m.isEdge) {
        m.mat.opacity = m.op * (mistEnabled ? 0.88 : 0.42);
        m.mesh.position.x = m.baseX + Math.sin(elapsed * 0.28 + m.phase) * 0.9;
      } else {
        m.mat.opacity = mistEnabled ? m.op * moodState.mistOpacity : 0;
        m.mesh.position.x += dt * 0.9;
        if (m.mesh.position.x > 30) m.mesh.position.x = -30;
      }
    }

    // Mardi Gras confetti burst
    if (mardiBoost > 0) mardiBoost = Math.max(0, mardiBoost - dt);
    for (const c of confMeshes) {
      if (c.life > 0) {
        c.life -= dt;
        c.mesh.position.x += (c.vx + Math.sin(elapsed * 3.5 + c.rx) * 0.85) * dt;
        c.mesh.position.y += c.vy * dt;
        c.mesh.position.z += (c.vz + Math.cos(elapsed * 2.8 + c.ry) * 0.6) * dt;
        c.mesh.rotation.x += dt * 4.5;
        c.mesh.rotation.y += dt * 3.2;
        if (c.mesh.position.y < DIORAMA.sidewalkY + 0.05) {
          c.mesh.position.y = DIORAMA.sidewalkY + 0.05;
          c.vy = 0;
          c.vx *= 0.9;
          c.vz *= 0.9;
        }
        if (c.life <= 0) c.mesh.visible = false;
      }
    }
  }

  scene.add(group);

  return {
    group,
    triggerWhistle,
    triggerMardiGras,
    setMistEnabled,
    getJazzBoost: () => (mardiBoost > 0 ? 1.55 : 1.0),
    update,
  };
}
