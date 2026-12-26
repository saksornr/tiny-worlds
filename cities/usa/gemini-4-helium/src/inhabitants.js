import * as THREE from 'three';
import { DIORAMA, shoreZ, mulberry32 } from './constants.js';

// Build a charming articulated miniature person with optional hat/umbrella/instrument!
function createPerson({
  shirtColor = 0x3b6e8c,
  pantsColor = 0x2b3038,
  skinColor = 0xd9ad8b,
  hatColor = null,
  isDress = false,
  scale = 1.0,
}) {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.82 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.88 });

  // Articulated leg pivots
  const legGeo = new THREE.BoxGeometry(0.085, 0.28, 0.085);
  legGeo.translate(0, -0.14, 0);
  const legL = new THREE.Mesh(legGeo, pantsMat);
  legL.position.set(-0.055, 0.28, 0);
  const legR = new THREE.Mesh(legGeo, pantsMat);
  legR.position.set(0.055, 0.28, 0);
  g.add(legL, legR);

  // Torso (or flared dress!)
  const torso = isDress
    ? new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 7), shirtMat)
    : new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.29, 0.14), shirtMat);
  torso.position.y = isDress ? 0.36 : 0.42;
  torso.castShadow = true;
  g.add(torso);

  // Articulated arm pivots
  const armGeo = new THREE.BoxGeometry(0.06, 0.24, 0.06);
  armGeo.translate(0, -0.11, 0);
  const armL = new THREE.Mesh(armGeo, shirtMat);
  armL.position.set(-0.14, 0.54, 0);
  const armR = new THREE.Mesh(armGeo, shirtMat);
  armR.position.set(0.14, 0.54, 0);
  g.add(armL, armR);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 8, 7), skinMat);
  head.position.y = 0.67;
  head.castShadow = true;
  g.add(head);

  if (hatColor !== null) {
    const brim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.025, 10),
      new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.8 })
    );
    brim.position.y = 0.74;
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.1, 0.09, 10),
      new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.8 })
    );
    crown.position.y = 0.79;
    g.add(brim, crown);
  }

  g.scale.setScalar(scale);
  return { group: g, legL, legR, armL, armR, head };
}

export function buildInhabitantsAndBirds(scene) {
  const rng = mulberry32(9006);
  const group = new THREE.Group();

  const skinTones = [0x8c5a3c, 0xc48e68, 0xe3b896, 0xf0cbb0, 0x6e442c];
  const outfitCols = [0xc94f4d, 0x3b6ea5, 0xe0aa3e, 0x458b67, 0x8d5ea8, 0xd97b52, 0xf0e6d2, 0x2e4a59];
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];

  // --- 1. Live 5-Piece New Orleans Jazz Brass Band + Second Line Umbrella Twirler! ---
  const bandGroup = new THREE.Group();
  bandGroup.position.set(0, DIORAMA.sidewalkY, -10.55);
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6be63, roughness: 0.22, metalness: 0.9 });
  const bandMembers = [];

  const bandSpecs = [
    { x: -1.35, z: 0.0, inst: 'sousaphone', skin: 0x6e442c, shirt: 0xf4efe4, hat: 0x1f2328 },
    { x: -0.68, z: 0.22, inst: 'trumpet', skin: 0x8c5a3c, shirt: 0xf4efe4, hat: 0x1f2328 },
    { x: 0.0, z: 0.3, inst: 'trombone', skin: 0xc48e68, shirt: 0xf4efe4, hat: 0x1f2328 },
    { x: 0.68, z: 0.22, inst: 'clarinet', skin: 0x8c5a3c, shirt: 0xf4efe4, hat: 0x1f2328 },
    { x: 1.32, z: -0.05, inst: 'drum', skin: 0x6e442c, shirt: 0xf4efe4, hat: 0x1f2328 },
  ];

  bandSpecs.forEach((bs, i) => {
    const p = createPerson({ shirtColor: bs.shirt, pantsColor: 0x1e2226, skinColor: bs.skin, hatColor: bs.hat, scale: 1.15 });
    p.group.position.set(bs.x, 0, bs.z);

    if (bs.inst === 'sousaphone') {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 6, 14), brassMat);
      coil.position.set(0, 0.5, 0.05);
      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.3, 10, 1, true), brassMat);
      bell.position.set(0.14, 0.88, 0.2);
      bell.rotation.x = Math.PI * 0.42;
      p.group.add(coil, bell);
    } else if (bs.inst === 'trumpet') {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.38, 8), brassMat);
      horn.rotation.x = -Math.PI * 0.48;
      horn.position.set(0, 0.62, 0.28);
      p.group.add(horn);
    } else if (bs.inst === 'trombone') {
      const slide = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.055, 0.58, 6), brassMat);
      slide.rotation.x = Math.PI / 2;
      slide.position.set(0.06, 0.58, 0.38);
      p.group.add(slide);
    } else if (bs.inst === 'clarinet') {
      const cl = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.032, 0.38, 6), new THREE.MeshStandardMaterial({ color: 0x1a1a1d }));
      cl.rotation.x = Math.PI * 0.35;
      cl.position.set(0, 0.55, 0.22);
      p.group.add(cl);
    } else if (bs.inst === 'drum') {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.26, 12), new THREE.MeshStandardMaterial({ color: 0xf4eee0 }));
      drum.position.set(0, 0.42, 0.24);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 5, 14), new THREE.MeshStandardMaterial({ color: 0xa82226 }));
      rim.rotation.x = Math.PI / 2;
      rim.position.set(0, 0.55, 0.24);
      p.group.add(drum, rim);
    }
    bandGroup.add(p.group);
    bandMembers.push({ ...p, phase: i * 1.15, baseY: 0 });
  });

  // Joyful Second Line umbrella twirler dancing right beside the band!
  const dancer = createPerson({ shirtColor: 0x8e5ec4, isDress: true, skinColor: 0x8c5a3c, hatColor: 0xf2c94c, scale: 1.15 });
  dancer.group.position.set(2.2, 0, 0.25);
  const umbrella = new THREE.Group();
  umbrella.position.set(0.16, 0.92, 0.04);
  const uShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 5), new THREE.MeshBasicMaterial({ color: 0x222222 }));
  uShaft.position.y = -0.2;
  const uCap = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.14, 8),
    new THREE.MeshStandardMaterial({ color: 0x26a66e, roughness: 0.6, side: THREE.DoubleSide })
  );
  const uTrim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.025, 5, 12), brassMat);
  uTrim.rotation.x = Math.PI / 2;
  uTrim.position.y = -0.06;
  umbrella.add(uShaft, uCap, uTrim);
  dancer.group.add(umbrella);
  bandGroup.add(dancer.group);
  group.add(bandGroup);

  // --- 2. Animated Walking Pedestrians (sidewalks, Moonwalk, Chartres mall, alleys) ---
  const walkers = [];
  const routes = [
    // Moonwalk promenade strollers
    { a: [-19, 13.6], b: [19, 13.6], y: DIORAMA.moonwalkY, followShore: true, count: 6, speed: 0.06 },
    // Chartres St pedestrian plaza in front of Cathedral & Jackson Square
    { a: [-7.8, -10.35], b: [7.8, -10.35], y: DIORAMA.sidewalkY, count: 4, speed: 0.085 },
    // Decatur St riverside sidewalk
    { a: [-18, 4.9], b: [18, 4.9], y: DIORAMA.sidewalkY, count: 6, speed: 0.075 },
    // Inside Jackson Square axial walkways
    { a: [-5.8, -2.9], b: [5.8, -2.9], y: DIORAMA.squareY, count: 3, speed: 0.085 },
    // West Royal St alley walkers
    { a: [-20.5, -6.1], b: [-11.5, -6.1], y: DIORAMA.sidewalkY, count: 3, speed: 0.09 },
    // East French Market promenade walkers
    { a: [19.4, -5.5], b: [19.4, 3.2], y: DIORAMA.sidewalkY, count: 3, speed: 0.1 },
  ];
  for (const r of routes) {
    for (let i = 0; i < r.count; i++) {
      const p = createPerson({
        shirtColor: pick(outfitCols),
        pantsColor: rng() > 0.5 ? 0x2d343e : 0x5d5246,
        skinColor: pick(skinTones),
        hatColor: rng() > 0.55 ? pick([0xebe0c5, 0x2a2420, 0xc95252]) : null,
        isDress: rng() > 0.6,
        scale: 0.96 + rng() * 0.18,
      });
      group.add(p.group);
      walkers.push({
        ...p,
        a: r.a,
        b: r.b,
        y: r.y,
        followShore: !!r.followShore,
        t: rng(),
        dir: rng() > 0.5 ? 1 : -1,
        speed: r.speed * (0.75 + rng() * 0.55),
        phase: rng() * Math.PI * 2,
      });
    }
  }

  // --- 3. Static-but-Animated Scenes (Artists, Café Diners, Sightseers, Fortune Teller) ---
  const bobbers = [];
  const staticSpots = [
    // Café du Monde diners
    [12.3, DIORAMA.sidewalkY + 0.08, 2.8, 0.2],
    [13.7, DIORAMA.sidewalkY + 0.08, 2.85, -0.3],
    [15.1, DIORAMA.sidewalkY + 0.08, 2.85, 0.4],
    [16.6, DIORAMA.sidewalkY + 0.08, 2.8, -0.2],
    [12.4, DIORAMA.sidewalkY + 0.08, 0.85, 0.5],
    // Street artists behind Jackson Square easels (safely inside fence line, clear of carriage!)
    [-4.8, DIORAMA.squareY, -7.25, Math.PI],
    [-2.6, DIORAMA.squareY, -7.25, Math.PI],
    [2.6, DIORAMA.squareY, -7.25, Math.PI],
    [4.8, DIORAMA.squareY, -7.25, Math.PI],
    // Fortune teller & visitor at purple velvet table
    [-4.6, DIORAMA.sidewalkY, -11.35, 0],
    [-4.6, DIORAMA.sidewalkY, -10.1, Math.PI],
    // Couples leaning on Moonwalk railing watching Steamboat Natchez!
    [-1.2, DIORAMA.moonwalkY, shoreZ(-1.2) - 1.25, 0],
    [-0.5, DIORAMA.moonwalkY, shoreZ(-0.5) - 1.25, 0],
    [9.4, DIORAMA.moonwalkY, shoreZ(9.4) - 1.25, 0],
    [10.0, DIORAMA.moonwalkY, shoreZ(10.0) - 1.25, 0],
    // People waiting at Streetcar Stop shelter
    [4.8, 0.14, 9.25, Math.PI],
    [6.1, 0.14, 9.25, Math.PI],
  ];
  staticSpots.forEach(([x, y, z, rot], idx) => {
    const p = createPerson({
      shirtColor: pick(outfitCols),
      pantsColor: 0x2b3038,
      skinColor: pick(skinTones),
      hatColor: rng() > 0.65 ? pick([0xebe0c5, 0x5c2e82]) : null,
      isDress: rng() > 0.58,
      scale: 0.98 + rng() * 0.12,
    });
    p.group.position.set(x, y, z);
    p.group.rotation.y = rot;
    group.add(p.group);
    bobbers.push({ ...p, phase: idx * 0.9 });
  });

  // --- 4. Flock of White Egrets / River Pelicans gliding over the Mississippi! ---
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: 0xfaf6ec, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42, 5), birdMat);
    body.rotation.x = Math.PI / 2;
    const wingGeo = new THREE.PlaneGeometry(0.55, 0.18);
    const wingL = new THREE.Mesh(wingGeo, birdMat);
    wingL.geometry.translate(-0.27, 0, 0);
    wingL.rotation.x = -Math.PI / 2;
    const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.18), birdMat);
    wingR.geometry.translate(0.27, 0, 0);
    wingR.rotation.x = -Math.PI / 2;
    b.add(body, wingL, wingR);
    group.add(b);
    birds.push({
      group: b,
      wingL,
      wingR,
      angle: (i / 6) * Math.PI * 2,
      radX: 16 + rng() * 7,
      radZ: 6.5 + rng() * 2.5,
      y: 9.5 + rng() * 4.2,
      speed: 0.24 + rng() * 0.1,
      flapSpeed: 4.5 + rng() * 1.5,
      phase: rng() * Math.PI * 2,
    });
  }

  scene.add(group);

  function update(dt, elapsed, jazzBoost = 1.0) {
    // Jazz band grooving!
    const tempo = 4.6 * jazzBoost;
    for (const bm of bandMembers) {
      bm.group.position.y = bm.baseY + Math.abs(Math.sin(elapsed * tempo + bm.phase)) * 0.06 * jazzBoost;
      bm.group.rotation.z = Math.sin(elapsed * tempo * 0.5 + bm.phase) * 0.08 * jazzBoost;
      bm.armR.rotation.x = -0.8 + Math.sin(elapsed * tempo + bm.phase) * 0.25;
      bm.armL.rotation.x = -0.7;
    }
    // Second Line umbrella twirler spinning & bouncing!
    dancer.group.position.y = Math.abs(Math.sin(elapsed * tempo)) * 0.12 * jazzBoost;
    dancer.group.rotation.y = Math.sin(elapsed * tempo * 0.5) * 0.45;
    umbrella.rotation.y += dt * (2.6 * jazzBoost);

    // Walking pedestrians striding back and forth
    for (const w of walkers) {
      w.t += w.dir * w.speed * dt;
      if (w.t > 1) {
        w.t = 1;
        w.dir = -1;
      } else if (w.t < 0) {
        w.t = 0;
        w.dir = 1;
      }
      const x = THREE.MathUtils.lerp(w.a[0], w.b[0], w.t);
      let z = THREE.MathUtils.lerp(w.a[1], w.b[1], w.t);
      if (w.followShore) z = shoreZ(x) - 1.9;
      w.group.position.set(x, w.y + Math.abs(Math.sin(elapsed * 8.5 + w.phase)) * 0.03, z);
      const dx = (w.b[0] - w.a[0]) * w.dir;
      const dz = (w.b[1] - w.a[1]) * w.dir;
      w.group.rotation.y = Math.atan2(dx, dz);
      const stride = Math.sin(elapsed * 8.5 + w.phase) * 0.45;
      w.legL.rotation.x = stride;
      w.legR.rotation.x = -stride;
      w.armL.rotation.x = -stride * 0.7;
      w.armR.rotation.x = stride * 0.7;
    }

    // Subtle gestures on diners, painters & sightseers
    for (const b of bobbers) {
      b.armR.rotation.x = -0.35 + Math.sin(elapsed * 2.1 + b.phase) * 0.28;
      b.head.rotation.y = Math.sin(elapsed * 0.9 + b.phase) * 0.22;
    }

    // Circling white egrets / pelicans over the Mississippi bend
    for (const bird of birds) {
      bird.angle += bird.speed * dt;
      const bx = Math.cos(bird.angle) * bird.radX;
      const bz = 17.5 + Math.sin(bird.angle) * bird.radZ;
      bird.group.position.set(bx, bird.y + Math.sin(elapsed * 1.4 + bird.phase) * 0.45, bz);
      bird.group.rotation.y = Math.atan2(-Math.sin(bird.angle) * bird.radX, Math.cos(bird.angle) * bird.radZ);
      const flap = Math.sin(elapsed * bird.flapSpeed + bird.phase) * 0.55;
      bird.wingL.rotation.z = flap;
      bird.wingR.rotation.z = -flap;
    }
  }

  return { group, bandWorldPos: new THREE.Vector3(0, DIORAMA.sidewalkY + 1.0, -10.5), update };
}
