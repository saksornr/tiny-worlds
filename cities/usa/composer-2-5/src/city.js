import * as THREE from "three";
import { mulberry32, pick } from "./rng.js";

const CREOLE_COLORS = [
  0xf4d58d, 0xe8a0bf, 0x7ebdc2, 0xc9e4ca, 0xf9dcc4, 0xb8a9c9, 0xffc857,
];

export function buildCity(scene, rng) {
  const group = new THREE.Group();
  group.name = "city";

  const groundGeo = new THREE.PlaneGeometry(220, 220, 1, 1);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x3d4f3a,
    roughness: 0.95,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.receiveShadow = true;
  group.add(ground);

  buildStreets(group);
  buildBlocks(group, rng);
  buildJacksonSquare(group);
  buildRiverfront(group, rng);

  scene.add(group);
  return group;
}

function asphaltMat() {
  return new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    roughness: 0.88,
    metalness: 0.05,
  });
}

function buildStreets(parent) {
  const streetW = 8;
  const block = 22;
  const mat = asphaltMat();
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xd4a017 });

  for (let i = -4; i <= 4; i++) {
    const h = new THREE.Mesh(
      new THREE.PlaneGeometry(200, streetW),
      mat
    );
    h.rotation.x = -Math.PI / 2;
    h.position.set(0, 0.02, i * block);
    h.receiveShadow = true;
    parent.add(h);

    const v = new THREE.Mesh(
      new THREE.PlaneGeometry(streetW, 200),
      mat
    );
    v.rotation.x = -Math.PI / 2;
    v.position.set(i * block, 0.02, 0);
    v.receiveShadow = true;
    parent.add(v);

    if (i !== 0) {
      const dash = new THREE.Mesh(
        new THREE.PlaneGeometry(1.2, 0.15),
        lineMat
      );
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.04, i * block);
      parent.add(dash);
    }
  }

  const tracks = new THREE.Group();
  const railMat = new THREE.MeshStandardMaterial({
    color: 0x888888,
    metalness: 0.7,
    roughness: 0.35,
  });
  for (let z = -95; z < 95; z += 4) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.08, 3.5),
      railMat
    );
    rail.position.set(-11, 0.06, z);
    tracks.add(rail);
    const rail2 = rail.clone();
    rail2.position.x = -9;
    tracks.add(rail2);
  }
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c4033 });
  for (let z = -95; z < 95; z += 2) {
    const tie = new THREE.Mesh(
      new THREE.BoxGeometry(3, 0.06, 0.4),
      woodMat
    );
    tie.position.set(-10, 0.04, z);
    tracks.add(tie);
  }
  parent.add(tracks);
}

function buildCreoleHouse(x, z, rng, parent) {
  const house = new THREE.Group();
  const w = 6 + rng() * 4;
  const d = 8 + rng() * 3;
  const floors = 2 + Math.floor(rng() * 2);
  const h = floors * 3.2 + 1.5;

  const color = pick(rng, CREOLE_COLORS);
  const wallMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.82,
  });
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
  body.position.y = h / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  house.add(body);

  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x4a3728,
    roughness: 0.9,
  });
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(w * 0.72, 2.5, 4),
    roofMat
  );
  roof.position.y = h + 1;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  house.add(roof);

  for (let f = 0; f < floors; f++) {
    const balconyY = 2.8 + f * 3.2;
    addBalcony(house, w, d, balconyY, rng);
    addWindows(house, w, d, balconyY, rng);
  }

  if (rng() > 0.5) {
    const beads = new THREE.Group();
    const beadMat = new THREE.MeshStandardMaterial({
      color: rng() > 0.5 ? 0x9b59b6 : 0x27ae60,
      emissive: 0x222222,
      metalness: 0.3,
    });
    for (let i = 0; i < 12; i++) {
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 6, 6),
        beadMat
      );
      bead.position.set(
        (rng() - 0.5) * w * 0.8,
        4 + rng() * 3,
        d / 2 + 0.35
      );
      beads.add(bead);
    }
    house.add(beads);
  }

  house.position.set(x, 0, z);
  parent.add(house);
  return house;
}

function addBalcony(house, w, d, y, rng) {
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    metalness: 0.85,
    roughness: 0.25,
  });
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.85, 0.12, 1.4),
    ironMat
  );
  floor.position.set(0, y, d / 2 + 0.6);
  house.add(floor);

  for (let i = -3; i <= 3; i++) {
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.1, 6),
      ironMat
    );
    bar.position.set((i / 3) * w * 0.4, y + 0.55, d / 2 + 1.15);
    house.add(bar);
  }
  const rail = new THREE.Mesh(
    new THREE.TorusGeometry(w * 0.38, 0.04, 6, 16, Math.PI),
    ironMat
  );
  rail.rotation.x = Math.PI / 2;
  rail.rotation.z = Math.PI;
  rail.position.set(0, y + 1.05, d / 2 + 1.1);
  house.add(rail);

  if (rng() > 0.6) {
    const potMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
    const fernMat = new THREE.MeshStandardMaterial({ color: 0x2d5a27 });
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.2, 0.35, 8),
      potMat
    );
    pot.position.set((rng() - 0.5) * w * 0.5, y + 0.25, d / 2 + 0.55);
    house.add(pot);
    const fern = new THREE.Mesh(
      new THREE.ConeGeometry(0.5, 1.2, 6),
      fernMat
    );
    fern.position.copy(pot.position);
    fern.position.y += 0.7;
    house.add(fern);
  }
}

function addWindows(house, w, d, y, rng) {
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x87ceeb,
    emissive: 0xffa040,
    emissiveIntensity: 0.15 + rng() * 0.25,
    roughness: 0.1,
    metalness: 0.1,
  });
  for (const sx of [-1, 1]) {
    const win = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.6),
      glassMat.clone()
    );
    win.position.set(sx * w * 0.32, y + 0.2, d / 2 + 0.02);
    win.userData.windowGlow = true;
    win.userData.phase = rng() * Math.PI * 2;
    house.add(win);
  }
}

function buildBlocks(parent, rng) {
  const positions = [];
  for (let gx = -3; gx <= 3; gx++) {
    for (let gz = -3; gz <= 3; gz++) {
      if (gx === 0 && gz === 0) continue;
      if (gx === -2 && gz === 0) continue;
      if (Math.abs(gx) < 1 && Math.abs(gz) < 1) continue;
      const cx = gx * 22 + (rng() - 0.5) * 4;
      const cz = gz * 22 + (rng() - 0.5) * 4;
      positions.push([cx, cz]);
    }
  }
  for (const [x, z] of positions) {
    const count = 2 + Math.floor(rng() * 3);
    for (let i = 0; i < count; i++) {
      const ox = (rng() - 0.5) * 14;
      const oz = (rng() - 0.5) * 14;
      buildCreoleHouse(x + ox, z + oz, mulberry32(rng() * 1e9), parent);
    }
  }
}

function buildJacksonSquare(parent) {
  const square = new THREE.Group();
  const parkMat = new THREE.MeshStandardMaterial({
    color: 0x4a7c59,
    roughness: 0.95,
  });
  const park = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 28),
    parkMat
  );
  park.rotation.x = -Math.PI / 2;
  park.position.set(0, 0.03, 0);
  park.receiveShadow = true;
  square.add(park);

  const pathMat = new THREE.MeshStandardMaterial({
    color: 0xc4a574,
    roughness: 0.9,
  });
  const path = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 28),
    pathMat
  );
  path.rotation.x = -Math.PI / 2;
  path.position.set(0, 0.035, 0);
  square.add(path);

  const cathedral = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xe8e4dc,
    roughness: 0.75,
  });
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(14, 8, 10),
    stoneMat
  );
  base.position.set(0, 4, -12);
  base.castShadow = true;
  cathedral.add(base);

  const front = new THREE.Mesh(
    new THREE.BoxGeometry(10, 14, 4),
    stoneMat
  );
  front.position.set(0, 11, -14);
  front.castShadow = true;
  cathedral.add(front);

  for (const sx of [-1, 1]) {
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 18, 2.5),
      stoneMat
    );
    tower.position.set(sx * 4.5, 13, -15);
    tower.castShadow = true;
    cathedral.add(tower);
    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(1.2, 6, 4),
      stoneMat
    );
    spire.position.set(sx * 4.5, 25, -15);
    spire.rotation.y = Math.PI / 4;
    cathedral.add(spire);
  }

  const crossMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.6,
  });
  const crossV = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 2, 0.2),
    crossMat
  );
  crossV.position.set(0, 20, -14.5);
  cathedral.add(crossV);
  const crossH = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.2, 0.2),
    crossMat
  );
  crossH.position.set(0, 20.5, -14.5);
  cathedral.add(crossH);

  square.add(cathedral);

  const statue = new THREE.Group();
  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2.5, 1.5, 12),
    new THREE.MeshStandardMaterial({ color: 0x9a9a9a })
  );
  ped.position.y = 0.75;
  statue.add(ped);
  const fig = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.5, 3, 8),
    new THREE.MeshStandardMaterial({ color: 0x5a5a5a })
  );
  fig.position.y = 3;
  statue.add(fig);
  statue.position.set(0, 0, 2);
  square.add(statue);

  const fenceMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    metalness: 0.8,
  });
  for (let a = 0; a < 24; a++) {
    const ang = (a / 24) * Math.PI * 2;
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 1.2, 6),
      fenceMat
    );
    post.position.set(Math.cos(ang) * 14, 0.6, Math.sin(ang) * 14);
    square.add(post);
  }

  parent.add(square);
}

function buildRiverfront(parent, rng) {
  const levee = new THREE.Mesh(
    new THREE.BoxGeometry(200, 3, 12),
    new THREE.MeshStandardMaterial({ color: 0x6b5b4f, roughness: 0.95 })
  );
  levee.position.set(0, 1.2, -105);
  levee.castShadow = true;
  levee.receiveShadow = true;
  parent.add(levee);

  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 45, 64, 16),
    new THREE.MeshStandardMaterial({
      color: 0x3d6b7a,
      roughness: 0.15,
      metalness: 0.4,
      transparent: true,
      opacity: 0.92,
    })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.35, -128);
  water.userData.isWater = true;
  parent.add(water);

  const steamer = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(18, 4, 6),
    hullMat
  );
  hull.position.y = 2;
  steamer.add(hull);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x8b0000,
    emissive: 0x330000,
    emissiveIntensity: 0.2,
  });
  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(2.5, 0.35, 8, 16),
    wheelMat
  );
  wheel.rotation.y = Math.PI / 2;
  wheel.position.set(-9.5, 2, 0);
  wheel.userData.isPaddle = true;
  steamer.add(wheel);
  const stack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.8, 1, 6, 10),
    new THREE.MeshStandardMaterial({ color: 0x222222 })
  );
  stack.position.set(2, 7, 0);
  steamer.add(stack);
  steamer.position.set(25, 0.5, -118);
  steamer.userData.bobPhase = rng() * 10;
  parent.add(steamer);

  const cafe = new THREE.Group();
  const cafeBody = new THREE.Mesh(
    new THREE.BoxGeometry(8, 4, 6),
    new THREE.MeshStandardMaterial({ color: 0xf5f0e6 })
  );
  cafeBody.position.y = 2;
  cafe.add(cafeBody);
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(9, 0.2, 3),
    new THREE.MeshStandardMaterial({ color: 0x1e6b3a })
  );
  awning.position.set(0, 3.5, 4);
  cafe.add(awning);
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(9, 0.22, 0.4),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );
  stripe.position.set(0, 3.52, 4);
  cafe.add(stripe);
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.8, 0.1),
    new THREE.MeshStandardMaterial({
      color: 0xffeeaa,
      emissive: 0xffaa44,
      emissiveIntensity: 0.4,
    })
  );
  sign.position.set(0, 4.5, 3.1);
  cafe.add(sign);
  cafe.position.set(-35, 0, -88);
  parent.add(cafe);

  const neon = new THREE.Group();
  const jazzSign = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1.2, 0.15),
    new THREE.MeshStandardMaterial({
      color: 0xff00aa,
      emissive: 0xff0066,
      emissiveIntensity: 1.2,
    })
  );
  jazzSign.position.set(0, 8, 0);
  jazzSign.userData.neonPulse = true;
  neon.add(jazzSign);
  neon.position.set(28, 0, -75);
  parent.add(neon);
}