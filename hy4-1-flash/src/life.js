import * as THREE from 'three';
import { groundHeight, WATER_Y } from './terrain.js';
import { mulberry32, setShadow, glowSprite, glowTexture, canvasTexture, makeCanvas, lerp } from './utils.js';

/** Height of walkable surface including bridges. */
export function walkHeight(x, z) {
  if (Math.abs(x - 4.6) < 0.72 && z > -2.35 && z < 2.65) {
    const t = Math.max(0, Math.min(1, (z + 2.15) / 4.6));
    return Math.sin(Math.PI * t) * 0.62 + 0.18;
  }
  if (Math.abs(x + 5.7) < 0.9 && z > -1.35 && z < 3.85) return 0.34;
  return groundHeight(x, z) + 0.015;
}

export function createLife({ paths = [] } = {}) {
  const group = new THREE.Group();
  const rng = mulberry32(7788);
  const boats = [];
  const koi = [];
  const people = [];
  const particles = [];
  const glowSprites = [];
  const landmarks = [];

  // ---- Materials --------------------------------------------------------
  const boatWood = new THREE.MeshStandardMaterial({ color: 0x6b3f28, roughness: 0.72, side: THREE.DoubleSide });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x3d2418, roughness: 0.76 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0xa1392c, roughness: 0.78, side: THREE.DoubleSide });
  const canopyDark = new THREE.MeshStandardMaterial({ color: 0x3b4b50, roughness: 0.8, side: THREE.DoubleSide });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd0a85a, roughness: 0.4, metalness: 0.6 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6c39c, roughness: 0.85 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x241d1c, roughness: 0.9 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0xc7a468, roughness: 0.9 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0x8a6b43, roughness: 0.8 });
  const robeColors = [0x375a6e, 0xa44636, 0xd9c7a3, 0x4c7458, 0x6f5375, 0xc58b47, 0x2f4354, 0xb86a5c, 0xe1d8c3];

  // ---- Boat hull geometry ----------------------------------------------
  function hullGeometry(L = 1.3, W = 0.42, H = 0.22) {
    const segsU = 20, ring = 7;
    const pos = [], idx = [];
    for (let i = 0; i <= segsU; i++) {
      const u = (i / segsU) * 2 - 1;
      const shape = Math.max(0.08, Math.pow(Math.max(0, 1 - u * u), 0.62));
      const hw = (W / 2) * shape * (1 + 0.12 * u);
      const sheer = H * 0.45 + 0.12 * u * u;
      const keel = -H * 0.42 * shape;
      // cross-section ring from port gunwale around bottom to starboard gunwale
      const profile = [
        [-1, sheer], [-0.78, sheer * 0.28], [-0.36, keel * 0.85], [0, keel],
        [0.36, keel * 0.85], [0.78, sheer * 0.28], [1, sheer],
      ];
      for (const [px, py] of profile) {
        pos.push(px * hw, py, u * L / 2);
      }
    }
    const stride = ring;
    for (let i = 0; i < segsU; i++) {
      for (let j = 0; j < ring; j++) {
        const nj = (j + 1) % ring;
        const a = i * stride + j, b = (i + 1) * stride + j;
        const c = i * stride + nj, d = (i + 1) * stride + nj;
        idx.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    // Tip vertices can accumulate cancelling normals; replace invalid ones.
    const nrm = geo.attributes.normal;
    for (let i = 0; i < nrm.count; i++) {
      const nx = nrm.getX(i), ny = nrm.getY(i), nz = nrm.getZ(i);
      if (!Number.isFinite(nx + ny + nz) || Math.hypot(nx, ny, nz) < 1e-5) {
        nrm.setXYZ(i, 0, 1, 0);
      }
    }
    nrm.needsUpdate = true;
    return geo;
  }

  function makePerson(opts = {}) {
    const {
      robe = robeColors[Math.floor(rng() * robeColors.length)],
      scale = 1,
      hat = rng() > 0.55 ? 'bamboo' : (rng() > 0.5 ? 'bun' : 'scholar'),
      accessory = null,
    } = opts;
    const g = new THREE.Group();
    g.scale.setScalar(scale);
    const robeMat = new THREE.MeshStandardMaterial({ color: robe, roughness: 0.86 });
    const body = new THREE.Group();
    // Robe
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.095, 0.25, 8), robeMat);
    skirt.position.y = 0.135;
    body.add(skirt);
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.13, 8), robeMat);
    torso.position.y = 0.31;
    body.add(torso);
    // Sash
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.026, 8), goldMat);
    sash.position.y = 0.255;
    body.add(sash);
    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.052, 9, 8), skinMat);
    head.position.y = 0.405;
    body.add(head);
    if (hat === 'bamboo') {
      const brim = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.065, 12), hatMat);
      brim.position.y = 0.455;
      body.add(brim);
    } else if (hat === 'bun') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.032, 7, 6), hairMat);
      bun.position.set(0, 0.463, -0.015);
      body.add(bun);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.053, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
      cap.position.y = 0.408;
      body.add(cap);
    } else {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.062, 0.085), hairMat);
      cap.position.y = 0.465;
      body.add(cap);
      for (const sx of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.03), hairMat);
        wing.position.set(sx * 0.085, 0.465, 0);
        body.add(wing);
      }
    }
    // Arms with shoulder pivots
    const arms = [];
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * 0.058, 0.36, 0);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.19, 6), robeMat);
      arm.position.y = -0.09;
      pivot.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), skinMat);
      hand.position.y = -0.185;
      pivot.add(hand);
      body.add(pivot);
      arms.push(pivot);
    }
    // Legs
    const legs = [];
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * 0.038, 0.075, 0);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.018, 0.075, 6), darkWood);
      leg.position.y = -0.037;
      pivot.add(leg);
      body.add(pivot);
      legs.push(pivot);
    }
    g.add(body);
    // Accessories
    if (accessory === 'parasol') {
      const umb = new THREE.Group();
      umb.position.set(0.065, 0.5, 0.03);
      umb.rotation.z = -0.18;
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.52, 5), bambooMat);
      stick.position.y = -0.1;
      const top = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0xc4523b, roughness: 0.75, side: THREE.DoubleSide }));
      top.position.y = 0.16;
      umb.add(stick, top);
      body.add(umb);
    } else if (accessory === 'lantern') {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.34, 5), bambooMat);
      stick.position.set(0.09, 0.44, 0.02);
      stick.rotation.z = -0.3;
      body.add(stick);
      const lan = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 8, 6),
        new THREE.MeshStandardMaterial({ color: 0xe85a34, emissive: 0xff6a22, emissiveIntensity: 1.0 })
      );
      lan.scale.y = 1.2;
      lan.position.set(0.16, 0.28, 0.02);
      const glow = glowSprite(0.42, 0xffa04a, 0.55);
      glow.position.copy(lan.position);
      glow.userData.baseScale = 0.42;
      glowSprites.push(glow);
      body.add(lan, glow);
    } else if (accessory === 'broom') {
      const br = new THREE.Group();
      br.position.set(0.08, 0.33, 0.04);
      br.rotation.z = -0.32;
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 5), bambooMat);
      handle.position.y = -0.12;
      const brush = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.12, 7), hatMat);
      brush.position.y = -0.34;
      brush.rotation.x = Math.PI;
      br.add(handle, brush);
      body.add(br);
      g.userData.broom = br;
    } else if (accessory === 'rod') {
      const rod = new THREE.Group();
      rod.position.set(0.05, 0.34, 0.06);
      rod.rotation.x = 0.35;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.009, 0.75, 5), bambooMat);
      pole.position.set(0, 0.06, 0.36);
      pole.rotation.x = Math.PI / 2 - 0.18;
      const line = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.65, 3), new THREE.MeshBasicMaterial({ color: 0xe8e5d8 }));
      line.position.set(0, -0.28, 0.71);
      rod.add(pole, line);
      body.add(rod);
      g.userData.rod = rod;
    } else if (accessory === 'tray') {
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.018, 8), darkWood);
      tray.position.set(0, 0.29, 0.1);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.015, 0.03, 6), new THREE.MeshStandardMaterial({ color: 0xeae2d2 }));
      cup.position.set(0, 0.315, 0.1);
      body.add(tray, cup);
    }
    setShadow(g);
    return { group: g, body, arms, legs };
  }

  // ---- Boats ------------------------------------------------------------
  function makeBoat({ L = 1.3, W = 0.42, canopy = true, canopyColor = canopyMat, person = true, lantern = true } = {}) {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(hullGeometry(L, W, 0.22), boatWood);
    g.add(hull);
    // Deck & gunwale trim
    const deck = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.025, L * 0.62), darkWood);
    deck.position.y = -0.01;
    g.add(deck);
    for (const sx of [-1, 1]) {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.03, L * 0.68), goldMat);
      trim.position.set(sx * W * 0.39, 0.095, 0);
      g.add(trim);
    }
    if (canopy) {
      // Arched bamboo-and-silk cabin canopy
      const arc = new THREE.CylinderGeometry(W * 0.44, W * 0.44, L * 0.42, 12, 1, true, 0, Math.PI);
      arc.rotateZ(Math.PI / 2);
      arc.rotateY(Math.PI / 2);
      arc.scale(1, 0.85, 1);
      const cabin = new THREE.Mesh(arc, canopyColor);
      cabin.position.set(0, 0.11, -L * 0.04);
      g.add(cabin);
      for (let i = 0; i < 4; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(W * 0.44, 0.008, 4, 12, Math.PI), bambooMat);
        rib.rotation.y = Math.PI / 2;
        rib.position.set(0, 0.11, -L * 0.22 + i * L * 0.12);
        g.add(rib);
      }
    }
    let rower = null, oar = null;
    if (person) {
      rower = makePerson({ scale: 0.78, hat: 'bamboo', robe: 0x3e5d6e });
      rower.group.position.set(0, 0.03, L * 0.32);
      rower.group.rotation.y = Math.PI;
      g.add(rower.group);
      oar = new THREE.Group();
      oar.position.set(W * 0.3, 0.22, L * 0.34);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.68, 5), bambooMat);
      shaft.position.set(0.12, -0.18, 0.1);
      shaft.rotation.z = -0.55;
      shaft.rotation.x = 0.25;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.014), darkWood);
      blade.position.set(0.3, -0.44, 0.18);
      blade.rotation.z = -0.55;
      oar.add(shaft, blade);
      g.add(oar);
    }
    if (lantern) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.36, 5), bambooMat);
      pole.position.set(0, 0.24, L * 0.46);
      g.add(pole);
      const lan = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 8, 6),
        new THREE.MeshStandardMaterial({ color: 0xe85a34, emissive: 0xff6a22, emissiveIntensity: 1.0 })
      );
      lan.scale.y = 1.25;
      lan.position.set(0, 0.4, L * 0.46);
      g.add(lan);
      const glow = glowSprite(0.55, 0xffa04a, 0.6);
      glow.position.copy(lan.position);
      glow.userData.baseScale = 0.55;
      glowSprites.push(glow);
      g.add(glow);
    }
    setShadow(g);
    group.add(g);
    return { group: g, rower, oar };
  }

  // Boat 1: painted pleasure boat circling the lotus pond
  const ovalPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ovalPts.push(new THREE.Vector3(-0.4 + Math.cos(a) * 2.05, WATER_Y, 0.4 + Math.sin(a) * 1.05));
  }
  const ovalCurve = new THREE.CatmullRomCurve3(ovalPts, true, 'catmullrom', 0.5);
  const pleasure = makeBoat({ L: 1.45, W: 0.44, canopy: true, canopyColor: canopyMat, person: true, lantern: true });
  boats.push({ ...pleasure, curve: ovalCurve, mode: 'loop', u: 0.1, speed: 0.026, phase: 0.4 });

  // Boat 2: small fishing sampan on the eastern canal
  const eastCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(10.2, WATER_Y, 2.05),
    new THREE.Vector3(8.0, WATER_Y, 1.45),
    new THREE.Vector3(6.0, WATER_Y, 0.55),
    new THREE.Vector3(4.6, WATER_Y, -0.1),
    new THREE.Vector3(2.4, WATER_Y, -0.45),
  ]);
  const fishing = makeBoat({ L: 1.05, W: 0.34, canopy: false, person: true, lantern: false });
  // Cormorant perched at the bow
  const bird = new THREE.Group();
  const birdBody = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 6), new THREE.MeshStandardMaterial({ color: 0x25262b, roughness: 0.8 }));
  birdBody.scale.set(0.8, 0.9, 1.5);
  const birdNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.08, 6), new THREE.MeshStandardMaterial({ color: 0x25262b }));
  birdNeck.position.set(0, 0.06, 0.045);
  birdNeck.rotation.x = 0.35;
  const birdHead = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 5), new THREE.MeshStandardMaterial({ color: 0x25262b }));
  birdHead.position.set(0, 0.1, 0.065);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.04, 5), new THREE.MeshStandardMaterial({ color: 0xc89c54 }));
  beak.position.set(0, 0.095, 0.095);
  beak.rotation.x = Math.PI / 2;
  bird.add(birdBody, birdNeck, birdHead, beak);
  bird.position.set(0, 0.12, 0.45);
  fishing.group.add(bird);
  boats.push({ ...fishing, curve: eastCurve, mode: 'pingpong', u: 0.2, dir: 1, speed: 0.032, phase: 1.7, yaw: 0 });

  // Boat 3: quiet covered skiff on the western channel
  const westCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.4, WATER_Y, 1.1),
    new THREE.Vector3(-4.2, WATER_Y, 1.55),
    new THREE.Vector3(-6.3, WATER_Y, 1.1),
    new THREE.Vector3(-8.6, WATER_Y, 0.15),
    new THREE.Vector3(-10.5, WATER_Y, -1.0),
  ]);
  const skiff = makeBoat({ L: 1.0, W: 0.32, canopy: true, canopyColor: canopyDark, person: false, lantern: true });
  boats.push({ ...skiff, curve: westCurve, mode: 'pingpong', u: 0.6, dir: -1, speed: 0.022, phase: 3.1, yaw: 0 });

  // ---- Koi fish ---------------------------------------------------------
  const koiPatterns = [
    [0xf7efe2, 0xe8612a], [0xf5e8d2, 0xd94b27], [0xf6c14f, 0xf2e5c8],
    [0x28282b, 0xee6b2e], [0xf4ede2, 0x222326], [0xe96c30, 0xf7e8d0],
  ];
  const koiLoops = [
    [[-2.0, 0.5], [0.4, -0.4], [1.4, 0.7], [-0.5, 1.4]],
    [[-1.4, -0.6], [1.0, -0.9], [1.6, 0.2], [-0.8, 0.9]],
    [[1.8, -0.4], [3.6, -0.15], [2.2, 0.4], [0.4, 0.1]],
    [[-3.2, 1.3], [-1.2, 1.2], [-1.8, 0.3], [-3.6, 0.6]],
  ];
  for (let i = 0; i < 16; i++) {
    const loop = koiLoops[i % koiLoops.length];
    const pts = loop.map(([x, z]) => new THREE.Vector3(x, -0.025 - rng() * 0.06, z));
    const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
    const [base, patch] = koiPatterns[i % koiPatterns.length];
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: base, roughness: 0.45, metalness: 0.05 });
    const patchMat = new THREE.MeshStandardMaterial({ color: patch, roughness: 0.45 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.075, 9, 7), bodyMat);
    body.scale.set(0.62, 0.42, 1.65);
    g.add(body);
    for (let s = 0; s < 3; s++) {
      const spot = new THREE.Mesh(new THREE.SphereGeometry(0.038 + rng() * 0.015, 6, 5), patchMat);
      spot.scale.set(0.7, 0.25, 1.2);
      spot.position.set((rng() - 0.5) * 0.03, 0.025, (rng() - 0.5) * 0.12);
      g.add(spot);
    }
    const tail = new THREE.Group();
    tail.position.z = -0.115;
    const tailMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.11, 4),
      patchMat
    );
    tailMesh.rotation.x = -Math.PI / 2;
    tailMesh.scale.set(1.0, 1.0, 0.22);
    tailMesh.position.z = -0.045;
    tail.add(tailMesh);
    g.add(tail);
    for (const sx of [-1, 1]) {
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.055, 3), bodyMat);
      fin.position.set(sx * 0.045, -0.005, 0.025);
      fin.rotation.z = sx * 1.1;
      g.add(fin);
    }
    g.scale.setScalar(1.18);
    g.renderOrder = 1;
    group.add(g);
    koi.push({ group: g, tail, curve, u: rng(), speed: 0.018 + rng() * 0.02, phase: rng() * 6.28 });
  }

  // ---- Tiny inhabitants -------------------------------------------------
  function makeRoute(points) {
    return new THREE.CatmullRomCurve3(
      points.map(([x, z]) => new THREE.Vector3(x, walkHeight(x, z), z)),
      false, 'catmullrom', 0.45
    );
  }
  const routes = [
    makeRoute([[-8.0, -3.6], [-5.8, -2.9], [-3.2, -2.5], [-0.4, -3.5], [2.4, -3.2], [5.2, -2.9], [8.0, -3.5]]),
    makeRoute([[5.2, -2.9], [4.6, -2.0], [4.6, 0.15], [4.6, 2.2], [5.3, 3.3], [6.3, 4.0]]),
    makeRoute([[6.3, 4.0], [4.2, 5.2], [1.2, 5.8], [-1.8, 5.7], [-4.8, 4.8], [-6.6, 5.2]]),
    makeRoute([[-6.6, 5.2], [-5.7, 3.7], [-5.7, 1.25], [-5.7, -1.1], [-5.9, -1.8], [-5.8, -2.9]]),
    makeRoute([[-8.4, -6.4], [-6.0, -7.0], [-3.0, -7.6], [0.0, -6.8], [2.2, -7.0]]),
    makeRoute([[-7.6, 6.4], [-6.8, 5.0], [-6.2, 4.2], [-7.2, 4.0]]),
  ];
  const routeCounts = [6, 4, 6, 4, 4, 3];
  for (let r = 0; r < routes.length; r++) {
    for (let i = 0; i < routeCounts[r]; i++) {
      const isChild = rng() > 0.86;
      const acc = rng() > 0.82 ? (rng() > 0.5 ? 'parasol' : 'lantern') : null;
      const p = makePerson({ scale: isChild ? 0.72 : 0.92 + rng() * 0.18, accessory: acc });
      group.add(p.group);
      people.push({
        ...p, type: 'walk', curve: routes[r],
        u: (i + 0.3 + rng() * 0.4) / routeCounts[r],
        dir: rng() > 0.5 ? 1 : -1,
        speed: (isChild ? 0.055 : 0.028) + rng() * 0.014,
        phase: rng() * 6.28,
        pause: 0,
        isChild,
      });
    }
  }

  // Seated tea-drinkers at the Lotus Breeze Pavilion
  const teaSeats = [
    [5.85, 5.1, -0.6], [6.75, 4.8, 2.4], [5.82, 4.35, 0.9], [6.78, 5.4, -2.1],
  ];
  for (const [sx, sz, ang] of teaSeats) {
    const p = makePerson({ robe: robeColors[Math.floor(rng() * robeColors.length)], hat: 'bun', accessory: rng() > 0.5 ? 'tray' : null, scale: 0.95 });
    p.group.position.set(sx, walkHeight(sx, sz) + 0.02, sz);
    p.group.rotation.y = ang;
    p.body.position.y = -0.09;
    p.legs[0].rotation.x = -1.1; p.legs[1].rotation.x = -1.1;
    group.add(p.group);
    people.push({ ...p, type: 'sit', phase: rng() * 6.28 });
  }

  // Fisher at the dock
  const fisher = makePerson({ robe: 0x4a5f6b, hat: 'bamboo', accessory: 'rod', scale: 1.0 });
  fisher.group.position.set(1.15, 0.26, 3.35);
  fisher.group.rotation.y = Math.PI - 0.2;
  fisher.body.position.y = -0.09;
  fisher.legs[0].rotation.x = -1.1; fisher.legs[1].rotation.x = -1.1;
  group.add(fisher.group);
  people.push({ ...fisher, type: 'fish', phase: 1.2 });

  // Another fisher on the north shore
  const fisher2 = makePerson({ robe: 0xa08a63, hat: 'bamboo', accessory: 'rod', scale: 0.92 });
  const f2x = -3.0, f2z = -2.4;
  fisher2.group.position.set(f2x, walkHeight(f2x, f2z), f2z);
  fisher2.group.rotation.y = 0.68;
  fisher2.body.position.y = -0.09;
  group.add(fisher2.group);
  people.push({ ...fisher2, type: 'fish', phase: 3.0 });

  // Tai chi pair in the moon gate courtyard
  for (let i = 0; i < 2; i++) {
    const p = makePerson({ robe: i ? 0xe6dcc8 : 0x4b6c7a, hat: 'bun', scale: 1.0 });
    p.group.position.set(-6.4 + i * 1.1, groundHeight(-6.4 + i * 1.1, 5.6) + 0.02, 5.7 - i * 0.3);
    p.group.rotation.y = -0.4 + i * 0.8;
    group.add(p.group);
    people.push({ ...p, type: 'taichi', phase: i * Math.PI });
  }

  // Sweeper near the moon gate
  const sweeper = makePerson({ robe: 0x8b6a52, hat: 'bamboo', accessory: 'broom', scale: 0.95 });
  sweeper.group.position.set(-7.4, groundHeight(-7.4, 4.3) + 0.02, 4.3);
  sweeper.group.rotation.y = 0.6;
  group.add(sweeper.group);
  people.push({ ...sweeper, type: 'sweep', phase: 0.5 });

  // Lantern bearer near the main hall at dusk
  const bearer = makePerson({ robe: 0xa44636, hat: 'scholar', accessory: 'lantern', scale: 1.0 });
  bearer.group.position.set(-4.0, groundHeight(-4.0, -2.4) + 0.02, -2.4);
  bearer.group.rotation.y = 1.2;
  group.add(bearer.group);
  people.push({ ...bearer, type: 'idle', phase: 2.0 });

  // ---- Drifting plum petals --------------------------------------------
  const petalGeo = new THREE.PlaneGeometry(0.055, 0.045);
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0xf7c3cf, roughness: 0.7, side: THREE.DoubleSide, transparent: true, opacity: 0.92,
  });
  const petalCount = 130;
  const petalTr = [];
  const petalData = [];
  for (let i = 0; i < petalCount; i++) {
    const px = (rng() * 2 - 1) * 11, pz = (rng() * 2 - 1) * 9;
    const py = 0.3 + rng() * 3.2;
    petalTr.push({ x: px, y: py, z: pz, rx: rng() * 6.28, ry: rng() * 6.28, rz: rng() * 6.28 });
    petalData.push({ x: px, y: py, z: pz, rx: rng() * 6.28, ry: rng() * 6.28, rz: rng() * 6.28, speed: 0.12 + rng() * 0.18, phase: rng() * 6.28 });
  }
  const petals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
  group.add(petals);

  // ---- Fireflies (night) ------------------------------------------------
  const fireflyCount = 90;
  const ffGeo = new THREE.PlaneGeometry(0.09, 0.09);
  const ffMat = new THREE.MeshBasicMaterial({
    map: glowTexture(), color: 0xffe17a, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const fireflies = new THREE.InstancedMesh(ffGeo, ffMat, fireflyCount);
  const ffData = [];
  for (let i = 0; i < fireflyCount; i++) {
    ffData.push({ x: (rng() * 2 - 1) * 10.5, y: 0.3 + rng() * 1.8, z: (rng() * 2 - 1) * 8.5, phase: rng() * 6.28, speed: 0.3 + rng() * 0.6 });
  }
  group.add(fireflies);

  // ---- Sky lanterns (released on demand) --------------------------------
  const skyLanterns = [];
  const skyLanternMat = new THREE.MeshStandardMaterial({
    color: 0xffb066, emissive: 0xff7a2a, emissiveIntensity: 1.6,
    roughness: 0.7, side: THREE.DoubleSide, transparent: true, opacity: 0.95,
  });
  function releaseSkyLanterns(n = 10) {
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.24, 10, 1, true), skyLanternMat.clone());
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 0.06, 10, 1, true), body.material);
      top.position.y = 0.15;
      const glow = glowSprite(1.1, 0xffa54f, 0.65);
      glow.userData.baseScale = 1.1;
      glowSprites.push(glow);
      g.add(body, top, glow);
      const a = rng() * Math.PI * 2;
      const r = 2 + rng() * 7;
      g.position.set(Math.cos(a) * r, -0.2 + rng() * 1.2, Math.sin(a) * r);
      g.scale.setScalar(0.85 + rng() * 0.45);
      group.add(g);
      skyLanterns.push({
        group: g, mat: body.material, glow,
        phase: rng() * 6.28, speed: 0.35 + rng() * 0.3,
        driftX: (rng() - 0.5) * 0.14, driftZ: (rng() - 0.5) * 0.14,
        life: 0, maxLife: 18 + rng() * 8,
      });
    }
  }

  // ---- Update loop ------------------------------------------------------
  const dummy = new THREE.Object3D();
  function update(t, dt, nightFactor = 0) {
    // Boats
    for (const b of boats) {
      let u = b.u, dir = b.dir || 1;
      let speed = b.speed;
      if (b.mode === 'loop') {
        u = (u + speed * dt) % 1;
      } else {
        // eased turnaround near endpoints
        const ease = Math.min(1, Math.sin(Math.PI * u) * 3.2 + 0.15);
        u += dir * speed * dt * ease;
        if (u > 0.98) { u = 0.98; dir = -1; }
        if (u < 0.02) { u = 0.02; dir = 1; }
      }
      b.u = u; b.dir = dir;
      const p = b.curve.getPointAt(u);
      const tan = b.curve.getTangentAt(u).multiplyScalar(dir);
      const targetYaw = Math.atan2(tan.x, tan.z);
      // smooth yaw interpolation
      let diff = targetYaw - (b.yaw ?? targetYaw);
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      b.yaw = (b.yaw ?? targetYaw) + diff * Math.min(1, dt * 2.8);
      b.group.position.set(p.x, WATER_Y + Math.sin(t * 1.8 + b.phase) * 0.012, p.z);
      b.group.rotation.y = b.yaw;
      b.group.rotation.z = Math.sin(t * 1.5 + b.phase) * 0.025;
      b.group.rotation.x = Math.cos(t * 1.3 + b.phase) * 0.02;
      if (b.oar) b.oar.rotation.y = Math.sin(t * 2.3 + b.phase) * 0.28;
      if (b.rower) {
        b.rower.arms[0].rotation.x = Math.sin(t * 2.3 + b.phase) * 0.32 - 0.15;
        b.rower.arms[1].rotation.x = Math.sin(t * 2.3 + b.phase + 0.3) * 0.32 - 0.15;
      }
    }

    // Koi
    for (const k of koi) {
      k.u = (k.u + k.speed * dt) % 1;
      const p = k.curve.getPointAt(k.u);
      const tan = k.curve.getTangentAt(k.u);
      k.group.position.copy(p);
      k.group.position.y += Math.sin(t * 1.6 + k.phase) * 0.012;
      k.group.rotation.y = Math.atan2(tan.x, tan.z);
      k.tail.rotation.y = Math.sin(t * 8.5 + k.phase) * 0.42;
    }

    // People
    for (const p of people) {
      if (p.type === 'walk') {
        if (p.pause > 0) {
          p.pause -= dt;
          p.arms[0].rotation.x *= 0.88;
          p.arms[1].rotation.x *= 0.88;
          p.legs[0].rotation.x *= 0.88;
          p.legs[1].rotation.x *= 0.88;
          continue;
        }
        const ease = Math.min(1, Math.sin(Math.PI * p.u) * 3.5 + 0.12);
        p.u += p.dir * p.speed * dt * ease;
        if (p.u > 0.98) { p.u = 0.98; p.dir = -1; p.pause = 0.4 + Math.random() * 1.2; }
        if (p.u < 0.02) { p.u = 0.02; p.dir = 1; p.pause = 0.4 + Math.random() * 1.2; }
        if (Math.random() < dt * 0.06) p.pause = 0.6 + Math.random() * 1.5;
        const pos = p.curve.getPointAt(p.u);
        const tan = p.curve.getTangentAt(p.u).multiplyScalar(p.dir);
        p.group.position.set(pos.x, pos.y + (p.isChild ? Math.abs(Math.sin(t * 7 + p.phase)) * 0.035 : Math.abs(Math.sin(t * 6 + p.phase)) * 0.012), pos.z);
        const yaw = Math.atan2(tan.x, tan.z);
        let d = yaw - p.group.rotation.y;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        p.group.rotation.y += d * Math.min(1, dt * 5);
        const sw = Math.sin(t * (p.isChild ? 9 : 6.5) + p.phase) * 0.52;
        p.legs[0].rotation.x = sw;
        p.legs[1].rotation.x = -sw;
        p.arms[0].rotation.x = -sw * 0.7;
        p.arms[1].rotation.x = sw * 0.7;
      } else if (p.type === 'sit') {
        p.arms[0].rotation.x = -0.4 + Math.sin(t * 1.4 + p.phase) * 0.18;
        p.arms[1].rotation.x = -0.4 + Math.sin(t * 1.4 + p.phase + 0.8) * 0.18;
        p.body.rotation.z = Math.sin(t * 0.9 + p.phase) * 0.035;
      } else if (p.type === 'fish') {
        p.arms[0].rotation.x = -0.65 + Math.sin(t * 0.8 + p.phase) * 0.06;
        p.arms[1].rotation.x = -0.4;
        if (p.group.userData.rod) p.group.userData.rod.rotation.x = 0.35 + Math.sin(t * 0.7 + p.phase) * 0.05;
      } else if (p.type === 'taichi') {
        const s = Math.sin(t * 0.8 + p.phase);
        p.arms[0].rotation.x = -0.5 + s * 0.6;
        p.arms[1].rotation.x = -0.5 - s * 0.6;
        p.arms[0].rotation.z = 0.3 + s * 0.3;
        p.arms[1].rotation.z = -0.3 + s * 0.3;
        p.body.rotation.y = s * 0.14;
      } else if (p.type === 'sweep') {
        const s = Math.sin(t * 2.2 + p.phase);
        p.arms[0].rotation.x = -0.45 + s * 0.25;
        p.arms[1].rotation.x = -0.45 + s * 0.25;
        if (p.group.userData.broom) p.group.userData.broom.rotation.y = s * 0.35;
      } else {
        p.arms[0].rotation.x = Math.sin(t * 1.0 + p.phase) * 0.08;
        p.arms[1].rotation.x = -0.45 + Math.sin(t * 0.8 + p.phase) * 0.08;
      }
    }

    // Petals
    for (let i = 0; i < petalCount; i++) {
      const d = petalData[i];
      d.y -= d.speed * dt;
      d.x += Math.sin(t * 0.7 + d.phase) * 0.16 * dt;
      d.z += Math.cos(t * 0.55 + d.phase) * 0.12 * dt;
      d.rx += dt * 0.9; d.ry += dt * 0.6;
      const gh = groundHeight(d.x, d.z);
      if (d.y < Math.max(gh, WATER_Y) + 0.03) {
        d.y = 2.8 + Math.random() * 1.2;
        d.x = (Math.random() * 2 - 1) * 10.5;
        d.z = (Math.random() * 2 - 1) * 8.5;
      }
      dummy.position.set(d.x, d.y, d.z);
      dummy.rotation.set(d.rx, d.ry, d.rz);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      petals.setMatrixAt(i, dummy.matrix);
    }
    petals.instanceMatrix.needsUpdate = true;

    // Fireflies
    ffMat.opacity = nightFactor * 0.95;
    if (nightFactor > 0.01) {
      for (let i = 0; i < fireflyCount; i++) {
        const d = ffData[i];
        const fx = d.x + Math.sin(t * d.speed + d.phase) * 0.5;
        const fy = d.y + Math.sin(t * d.speed * 1.3 + d.phase * 2) * 0.28;
        const fz = d.z + Math.cos(t * d.speed * 0.9 + d.phase) * 0.5;
        dummy.position.set(fx, fy, fz);
        dummy.rotation.set(0, 0, 0);
        const tw = 0.4 + 0.6 * Math.pow(Math.sin(t * 2.4 + d.phase * 3) * 0.5 + 0.5, 2);
        dummy.scale.setScalar(tw);
        dummy.updateMatrix();
        fireflies.setMatrixAt(i, dummy.matrix);
      }
      fireflies.instanceMatrix.needsUpdate = true;
    }

    // Sky lanterns
    for (let i = skyLanterns.length - 1; i >= 0; i--) {
      const s = skyLanterns[i];
      s.life += dt;
      s.group.position.y += s.speed * dt;
      s.group.position.x += (s.driftX + Math.sin(t * 0.8 + s.phase) * 0.06) * dt;
      s.group.position.z += (s.driftZ + Math.cos(t * 0.7 + s.phase) * 0.06) * dt;
      s.group.rotation.z = Math.sin(t * 0.9 + s.phase) * 0.08;
      const fade = Math.min(1, (s.maxLife - s.life) / 4);
      s.mat.opacity = fade * 0.95;
      s.glow.material.opacity = s.glow.userData.baseOpacity * fade;
      if (s.life >= s.maxLife) {
        group.remove(s.group);
        skyLanterns.splice(i, 1);
      }
    }
  }

  return { group, boats, koi, people, update, releaseSkyLanterns, glowSprites, landmarks };
}
