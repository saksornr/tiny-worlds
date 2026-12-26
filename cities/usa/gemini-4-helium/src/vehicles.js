import * as THREE from 'three';
import {
  DIORAMA,
  PALETTE,
  riverPathZ,
  riverPathSlope,
  STREETCAR_LOOP,
  ROAD_LOOP,
  LANE_OFFSET,
  CARRIAGE_LOOP,
} from './constants.js';

// --- Hero Steamboat Natchez Sternwheeler ---
function buildSteamboatNatchez(tex, clipPlanes, registerWarmMat) {
  const boat = new THREE.Group();

  const mat = (opts) => new THREE.MeshStandardMaterial({ ...opts, clippingPlanes: clipPlanes });
  const whiteMat = mat({ color: PALETTE.steamboatWhite, roughness: 0.52 });
  const redMat = mat({ color: PALETTE.steamboatRed, roughness: 0.48 });
  const darkMat = mat({ color: 0x1e2126, roughness: 0.42, metalness: 0.65 });
  const goldMat = mat({ color: PALETTE.brassGold, roughness: 0.25, metalness: 0.88 });
  const deckMat = mat({ color: 0x9b7a58, roughness: 0.78 });
  // Tiny subtle warm cabin glass (never radioactive white!)
  const winMat = mat({
    color: 0x262930,
    emissive: new THREE.Color(0xffca6b),
    emissiveIntensity: 0.45,
    roughness: 0.25,
  });
  registerWarmMat(winMat, 0.92);

  // Sleek tapered sternwheeler barge hull pointing +X (downstream!)
  const hShape = new THREE.Shape();
  hShape.moveTo(-5.8, -1.52);
  hShape.lineTo(4.0, -1.52);
  hShape.quadraticCurveTo(6.1, -1.1, 6.7, 0);
  hShape.quadraticCurveTo(6.1, 1.1, 4.0, 1.52);
  hShape.lineTo(-5.8, 1.52);
  hShape.closePath();
  const hullGeo = new THREE.ExtrudeGeometry(hShape, { depth: 0.72, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05 });
  hullGeo.rotateX(Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, whiteMat);
  hull.position.y = 0.52;
  hull.castShadow = true;
  hull.receiveShadow = true;
  boat.add(hull);

  // Red waterline boot-stripe hugging hull
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 3.12), redMat);
  stripe.position.set(-0.9, 0.08, 0);
  boat.add(stripe);

  // Main deck cabin + crimson railings
  const deck1 = new THREE.Mesh(new THREE.BoxGeometry(9.4, 1.15, 2.55), whiteMat);
  deck1.position.set(-0.3, 1.12, 0);
  deck1.castShadow = true;
  boat.add(deck1);

  // Glowing side cabin windows on Main & Boiler decks
  for (const sz of [-1.29, 1.29]) {
    for (let i = -4; i <= 4; i++) {
      const w1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.5, 0.05), winMat);
      w1.position.set(i * 0.95 - 0.3, 1.18, sz);
      boat.add(w1);
    }
  }

  // Red-trimmed Boiler Deck (2nd tier) with sleek crimson deck fascia beneath open railings
  const deck2Floor = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.14, 3.0), deckMat);
  deck2Floor.position.set(-0.1, 1.72, 0);
  const deck2RedRail = new THREE.Mesh(new THREE.BoxGeometry(10.58, 0.14, 3.02), redMat);
  deck2RedRail.position.set(-0.1, 1.78, 0);
  const deck2 = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.08, 2.25), whiteMat);
  deck2.position.set(-0.4, 2.28, 0);
  deck2.castShadow = true;
  boat.add(deck2Floor, deck2RedRail, deck2);

  // Delicate white-and-red vertical stanchions & railings around Boiler & Texas decks!
  for (const sz of [-1.42, 1.42]) {
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.055, 0.055), whiteMat);
    topRail.position.set(-0.1, 2.26, sz);
    boat.add(topRail);
    for (let x = -5.1; x <= 4.9; x += 0.9) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 5), whiteMat);
      post.position.set(x, 2.0, sz);
      boat.add(post);
    }
    // Red life-ring buoys mounted along Boiler deck!
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 6, 12), redMat);
    ring.position.set(2.4, 1.98, sz + (sz > 0 ? 0.08 : -0.08));
    boat.add(ring);
  }
  // White Texas deck rail wrap
  for (const sz of [-1.18, 1.18]) {
    const tRail = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.05, 0.05), redMat);
    tRail.position.set(-0.2, 3.24, sz);
    boat.add(tRail);
    for (let x = -4.2; x <= 3.8; x += 1.0) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.38, 4), whiteMat);
      p.position.set(x, 3.05, sz);
      boat.add(p);
    }
  }

  // Side nameboards reading "STEAMBOAT NATCHEZ"!
  const signMat = mat({
    map: tex.signNatchez,
    emissiveMap: tex.signNatchez,
    emissive: new THREE.Color(0xffe6b8),
    emissiveIntensity: 0.18,
    roughness: 0.45,
  });
  registerWarmMat(signMat, 0.45);
  for (const sz of [-1.54, 1.54]) {
    const nb = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.62), signMat);
    nb.position.set(-0.3, 1.96, sz);
    if (sz < 0) nb.rotation.y = Math.PI;
    boat.add(nb);
  }

  for (const sz of [-1.14, 1.14]) {
    for (let i = -3; i <= 3; i++) {
      const w2 = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.46, 0.05), winMat);
      w2.position.set(i * 1.05 - 0.4, 2.34, sz);
      boat.add(w2);
    }
  }

  // Texas Deck (3rd tier) + Redtrim
  const deck3Floor = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.14, 2.48), deckMat);
  deck3Floor.position.set(-0.2, 2.86, 0);
  const deck3 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.86, 1.72), whiteMat);
  deck3.position.set(-0.4, 3.36, 0);
  deck3.castShadow = true;
  boat.add(deck3Floor, deck3);

  // Top Pilot House with arched windows, copper cupola & gilded finial!
  const pilot = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.05, 1.38), whiteMat);
  pilot.position.set(0.65, 4.3, 0);
  pilot.castShadow = true;
  const pilotWin = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.46, 1.42), winMat);
  pilotWin.position.set(0.65, 4.42, 0);
  const pilotRoof = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.72, 4), redMat);
  pilotRoof.rotation.y = Math.PI / 4;
  pilotRoof.scale.set(1.1, 1.0, 0.76);
  pilotRoof.position.set(0.65, 5.14, 0);
  const eagleOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), goldMat);
  eagleOrb.position.set(0.65, 5.56, 0);
  boat.add(pilot, pilotWin, pilotRoof, eagleOrb);

  // Twin tall black fluted smokestacks crowned with decorative sawtooth rims!
  const stackOffsets = [];
  for (const sz of [-0.95, 0.95]) {
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 4.05, 12), darkMat);
    stack.position.set(3.25, 4.15, sz);
    stack.castShadow = true;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.2, 12), goldMat);
    band.position.set(3.25, 5.65, sz);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.25, 0.34, 10), redMat);
    crown.position.set(3.25, 6.26, sz);
    boat.add(stack, band, crown);
    stackOffsets.push(new THREE.Vector3(3.25, 6.45, sz));
  }
  // Cross brace connecting the iconic twin stacks
  const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.9, 6), darkMat);
  brace.rotation.x = Math.PI / 2;
  brace.position.set(3.25, 5.05, 0);
  boat.add(brace);

  // Brass calliope steam whistle pipe on bow Texas roof
  const whistlePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.65, 8), goldMat);
  whistlePipe.position.set(1.9, 3.25, 0);
  boat.add(whistlePipe);

  // Spinning Iconic Red Stern Paddlewheel!
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(-6.15, 0.95, 0);
  const wheelShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.8, 8), darkMat);
  wheelShaft.rotation.x = Math.PI / 2;
  wheelPivot.add(wheelShaft);
  for (const rz of [-1.1, 0, 1.1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.075, 6, 20), redMat);
    rim.position.z = rz;
    wheelPivot.add(rim);
  }
  const bucketCount = 12;
  for (let i = 0; i < bucketCount; i++) {
    const a = (i / bucketCount) * Math.PI * 2;
    const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 2.48), redMat);
    paddle.position.set(Math.cos(a) * 1.18, Math.sin(a) * 1.18, 0);
    paddle.rotation.z = a;
    wheelPivot.add(paddle);
    if (i % 2 === 0) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.06, 0.08), redMat);
      spoke.rotation.z = a;
      spoke.position.z = 1.05;
      const spoke2 = spoke.clone();
      spoke2.position.z = -1.05;
      wheelPivot.add(spoke, spoke2);
    }
  }
  boat.add(wheelPivot);

  // Bow jackstaff & fluttering crimson pennant!
  const bowStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.1, 6), whiteMat);
  bowStaff.position.set(6.1, 1.65, 0);
  const flag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.42),
    new THREE.MeshBasicMaterial({ color: 0x3b6cb5, side: THREE.DoubleSide, clippingPlanes: clipPlanes })
  );
  flag.position.set(5.6, 2.45, 0);
  boat.add(bowStaff, flag);

  // Warm glowing deck string lights along boiler deck overhang
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe092, clippingPlanes: clipPlanes });
  const bulbGeo = new THREE.SphereGeometry(0.075, 6, 5);
  for (const sz of [-1.45, 1.45]) {
    for (let x = -4.5; x <= 4.5; x += 0.9) {
      const b = new THREE.Mesh(bulbGeo, bulbMat);
      b.position.set(x, 2.86, sz);
      boat.add(b);
    }
  }

  return { group: boat, wheelPivot, flag, stackOffsets, whistleLocalPos: new THREE.Vector3(1.9, 3.6, 0) };
}

// --- Classic Historic Red New Orleans RTA Streetcar ---
function buildStreetcar(registerWarmMat) {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: PALETTE.streetcarRed, roughness: 0.42, metalness: 0.22 });
  const creamMat = new THREE.MeshStandardMaterial({ color: PALETTE.streetcarRoof, roughness: 0.62 });
  const brassMat = new THREE.MeshStandardMaterial({ color: PALETTE.brassGold, roughness: 0.28, metalness: 0.85 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e2226, roughness: 0.6, metalness: 0.5 });
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x262930,
    emissive: new THREE.Color(0xffd782),
    emissiveIntensity: 0.85,
    roughness: 0.2,
  });
  registerWarmMat(winMat, 1.25);

  const bogie = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.26, 3.35), darkMat);
  bogie.position.y = 0.24;
  car.add(bogie);

  // Lower crimson body
  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.66, 4.35), bodyMat);
  lower.position.y = 0.72;
  lower.castShadow = true;
  car.add(lower);

  // Cream upper window belt + arched windows!
  const upper = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.64, 4.25), winMat);
  upper.position.y = 1.32;
  car.add(upper);

  // Vertical crimson window mullions
  for (const sx of [-0.62, 0.62]) {
    for (let z = -1.9; z <= 1.9; z += 0.63) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.66, 0.1), bodyMat);
      m.position.set(sx, 1.32, z);
      car.add(m);
    }
  }

  // Clerestory arched cream roof
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.22, 4.42), creamMat);
  roof.position.y = 1.72;
  roof.castShadow = true;
  const clerestory = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.22, 3.4), creamMat);
  clerestory.position.y = 1.94;
  car.add(roof, clerestory);

  // Overhead trolley pole reaching gently up to the catenary wire!
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 1.65, 5), darkMat);
  pole.position.set(0, 2.52, -0.75);
  pole.rotation.x = -0.82;
  car.add(pole);

  // Brass cowcatcher bumpers & glowing warm headlamps at both ends
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff0c2 });
  for (const sz of [1, -1]) {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.12, 0.12), brassMat);
    bumper.position.set(0, 0.36, sz * 2.2);
    const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 10), lampMat);
    hl.rotation.x = Math.PI / 2;
    hl.position.set(0, 0.62, sz * 2.21);
    car.add(bumper, hl);
  }

  // Wheels
  const wGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.1, 10);
  wGeo.rotateZ(Math.PI / 2);
  for (const wz of [-1.25, -0.7, 0.7, 1.25]) {
    for (const wx of [-0.46, 0.46]) {
      const w = new THREE.Mesh(wGeo, darkMat);
      w.position.set(wx, 0.2, wz);
      car.add(w);
    }
  }
  return car;
}

// --- Vintage 1950s–60s New Orleans Automobile / Yellow Cab / Van ---
function buildVintageCar({ color, roofColor = 0xf4eee0, isVan = false, isTaxi = false }, headLightMats, headConeMats) {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.34, metalness: 0.38 });
  const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.4, metalness: 0.22 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x26323e, roughness: 0.15, metalness: 0.75 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: 0.2, metalness: 0.9 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1e1f22, roughness: 0.85 });

  const len = isVan ? 2.15 : 1.95;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.92, isVan ? 0.62 : 0.42, len), bodyMat);
  body.position.y = isVan ? 0.48 : 0.36;
  body.castShadow = true;
  car.add(body);

  if (isVan) {
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.42, len - 0.18), roofMat);
    top.position.set(0, 0.92, -0.05);
    top.castShadow = true;
    const ws = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, 0.08), glassMat);
    ws.position.set(0, 0.9, len * 0.44);
    car.add(top, ws);
  } else {
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.36, 1.05), roofMat);
    cabin.position.set(0, 0.72, -0.06);
    cabin.castShadow = true;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.28, 0.92), glassMat);
    glass.position.set(0, 0.69, -0.06);
    car.add(cabin, glass);
    if (isTaxi) {
      const topSign = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.16), new THREE.MeshBasicMaterial({ color: 0xffe484 }));
      topSign.position.set(0, 0.94, 0.06);
      car.add(topSign);
    }
  }

  // Chrome bumpers
  for (const sz of [1, -1]) {
    const bmp = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.1, 0.1), chromeMat);
    bmp.position.set(0, 0.24, sz * (len * 0.5 + 0.02));
    car.add(bmp);
  }

  // Headlights (+Z forward) & red taillights (-Z rear)
  const hlMat = new THREE.MeshBasicMaterial({ color: 0xfff3c8 });
  headLightMats.push(hlMat);
  const tlMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
  for (const sx of [-0.3, 0.3]) {
    const hl = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 5), hlMat);
    hl.position.set(sx, 0.38, len * 0.5 + 0.02);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.05), tlMat);
    tl.position.set(sx, 0.38, -len * 0.5 - 0.02);
    car.add(hl, tl);
  }

  // Subtle soft ground headlight beam pool visible at dusk/night!
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffe29c,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  headConeMats.push(coneMat);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), coneMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, 0.05, len * 0.5 + 1.15);
  car.add(pool);

  // Wheels
  const wheels = [];
  const wGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.12, 10);
  wGeo.rotateZ(Math.PI / 2);
  for (const wz of [-len * 0.31, len * 0.31]) {
    for (const wx of [-0.46, 0.46]) {
      const w = new THREE.Mesh(wGeo, tireMat);
      w.position.set(wx, 0.17, wz);
      car.add(w);
      wheels.push(w);
    }
  }
  return { group: car, wheels };
}

// --- Articulated Horse-Drawn Carriage circling Jackson Square! ---
function buildCarriage() {
  const rig = new THREE.Group();
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x2c1f1a, roughness: 0.55 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x6b2832, roughness: 0.72 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd8b468, roughness: 0.3, metalness: 0.85 });
  const horseMat = new THREE.MeshStandardMaterial({ color: 0x6b462f, roughness: 0.78 });
  const maneMat = new THREE.MeshStandardMaterial({ color: 0x291d14, roughness: 0.88 });

  // Carriage body
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 1.55), darkWood);
  chassis.position.set(0, 0.58, -0.8);
  chassis.castShadow = true;
  rig.add(chassis);

  // Curved fringed maroon canopy
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.1, 1.3), canopyMat);
  roof.position.set(0, 1.48, -0.92);
  roof.castShadow = true;
  rig.add(roof);
  for (const sx of [-0.45, 0.45]) {
    for (const sz of [-1.45, -0.35]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.75, 5), brassMat);
      p.position.set(sx, 1.12, sz);
      rig.add(p);
    }
  }
  // Tiny seated driver + couple silhouettes
  const coatMat = new THREE.MeshStandardMaterial({ color: 0x232d3b, roughness: 0.8 });
  const dressMat = new THREE.MeshStandardMaterial({ color: 0xd88fa0, roughness: 0.8 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe3b896, roughness: 0.75 });
  const driver = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.38, 6), coatMat);
  driver.position.set(0, 0.96, -0.22);
  const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.1, 7, 6), skinMat);
  dHead.position.set(0, 1.24, -0.22);
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.35, 6), dressMat);
  p1.position.set(-0.18, 0.95, -0.95);
  const p1h = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), skinMat);
  p1h.position.set(-0.18, 1.2, -0.95);
  rig.add(driver, dHead, p1, p1h);

  // Brass carriage lamps
  for (const sx of [-0.5, 0.5]) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffe096 }));
    lamp.position.set(sx, 1.0, -0.05);
    rig.add(lamp);
  }

  // Spoked wheels
  const wheels = [];
  const wheelGeo = new THREE.TorusGeometry(0.32, 0.04, 6, 14);
  for (const sx of [-0.54, 0.54]) {
    const w = new THREE.Mesh(wheelGeo, brassMat);
    w.rotation.y = Math.PI / 2;
    w.position.set(sx, 0.35, -0.82);
    rig.add(w);
    wheels.push(w);
  }

  // Shaft harness poles connecting carriage to horse
  for (const sx of [-0.28, 0.28]) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.1, 5), darkWood);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.set(sx, 0.65, 0.45);
    rig.add(shaft);
  }

  // Articulated trotting horse (+Z forward!)
  const horse = new THREE.Group();
  horse.position.set(0, 0.72, 1.05);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.68, 6, 10), horseMat);
  body.rotation.x = Math.PI / 2;
  body.castShadow = true;
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, 0.14, 0.42);
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.36, 5, 8), horseMat);
  neck.position.set(0, 0.18, 0.12);
  neck.rotation.x = -0.45;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.19, 0.36), horseMat);
  head.position.set(0, 0.34, 0.28);
  head.rotation.x = 0.38;
  neckPivot.add(neck, head);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42, 6), maneMat);
  tail.position.set(0, -0.1, -0.56);
  tail.rotation.x = 0.3;
  horse.add(body, neckPivot, tail);

  const legs = [];
  const legGeo = new THREE.CylinderGeometry(0.045, 0.036, 0.56, 6);
  legGeo.translate(0, -0.28, 0);
  for (const [lx, lz] of [
    [-0.14, 0.34],
    [0.14, 0.34],
    [-0.14, -0.34],
    [0.14, -0.34],
  ]) {
    const leg = new THREE.Mesh(legGeo, horseMat);
    leg.position.set(lx, -0.14, lz);
    horse.add(leg);
    legs.push(leg);
  }
  rig.add(horse);
  return { group: rig, wheels, legs, neckPivot, tail };
}

export function buildVehicles(scene, tex, clipPlanes, registerWarmMat) {
  const group = new THREE.Group();

  // 1. Steamboat Natchez (glides cleanly downstream behind cypress-mist edges!)
  const steamboat = buildSteamboatNatchez(tex, clipPlanes, registerWarmMat);
  group.add(steamboat.group);
  let boatX = -4.5; // Starts framed right in front of Jackson Square & Café du Monde!

  // 2. Two Historic Crimson RTA Streetcars on closed track loop
  const streetcars = [0.06, 0.56].map((startU) => {
    const mesh = buildStreetcar(registerWarmMat);
    group.add(mesh);
    return { mesh, u: startU, speed: 0.022, pauseTimer: 0 };
  });

  // 3. Eight Vintage 1950s–60s Automobiles traveling in opposing right-hand lanes!
  const headLightMats = [];
  const headConeMats = [];
  const carSpecs = [
    { lane: 1, u: 0.04, speed: 0.042, color: 0x76b8b0, roofColor: 0xf4efe3 }, // Mint cruiser
    { lane: 1, u: 0.29, speed: 0.039, color: 0xe8c445, roofColor: 0xe8c445, isTaxi: true }, // Yellow cab
    { lane: 1, u: 0.56, speed: 0.044, color: 0xc95f50, roofColor: 0xf4efe3 }, // Coral sedan
    { lane: 1, u: 0.81, speed: 0.04, color: 0x3b5878, roofColor: 0xebe6db }, // Navy coupe
    { lane: -1, u: 0.14, speed: 0.037, color: 0x87b3cc, roofColor: 0xf4efe3 }, // Robin's-egg sedan
    { lane: -1, u: 0.4, speed: 0.036, color: 0xf2ead7, roofColor: 0x2c6b4f, isVan: true }, // Bakery delivery van
    { lane: -1, u: 0.68, speed: 0.041, color: 0x742d37, roofColor: 0xe8d9be }, // Burgundy cruiser
    { lane: -1, u: 0.91, speed: 0.039, color: 0x789c72, roofColor: 0xf4efe3 }, // Sage wagon
  ];
  const cars = carSpecs.map((spec) => {
    const built = buildVintageCar(spec, headLightMats, headConeMats);
    group.add(built.group);
    return { ...spec, ...built };
  });

  // 4. Articulated Horse-Drawn Carriage circling Jackson Square
  const carriage = buildCarriage();
  group.add(carriage.group);
  let carriageU = 0.1;

  scene.add(group);

  const boatWorldPos = new THREE.Vector3();
  const stackWorldPositions = [new THREE.Vector3(), new THREE.Vector3()];
  const whistleWorldPos = new THREE.Vector3();

  function update(dt, elapsed, moodState) {
    // --- Steamboat Natchez cruise along Mississippi Crescent bend ---
    boatX += 1.65 * dt;
    if (boatX > 39.5) boatX = -39.5;
    const bz = riverPathZ(boatX);
    const slope = riverPathSlope(boatX);
    const yaw = -Math.atan(slope);
    steamboat.group.position.set(boatX, DIORAMA.waterY - 0.12 + Math.sin(elapsed * 1.45) * 0.04, bz);
    steamboat.group.rotation.set(Math.sin(elapsed * 1.2) * 0.015, yaw, Math.cos(elapsed * 1.1) * 0.015);
    steamboat.wheelPivot.rotation.z += dt * 3.1;
    steamboat.flag.rotation.y = Math.sin(elapsed * 5.2) * 0.22;

    boatWorldPos.set(boatX, DIORAMA.waterY, bz);
    steamboat.group.updateMatrixWorld(true);
    steamboat.stackOffsets.forEach((off, idx) => {
      stackWorldPositions[idx].copy(off).applyMatrix4(steamboat.group.matrixWorld);
    });
    whistleWorldPos.copy(steamboat.whistleLocalPos).applyMatrix4(steamboat.group.matrixWorld);

    // --- Streetcars (with brief realistic station stop at Jackson Square x=5.4!) ---
    for (const sc of streetcars) {
      if (sc.pauseTimer > 0) {
        sc.pauseTimer -= dt;
      } else {
        const prevU = sc.u;
        sc.u = (sc.u + sc.speed * dt) % 1;
        // Stop briefly right by the Streetcar Stop shelter (u ~ 0.14 on south leg)
        if (prevU < 0.14 && sc.u >= 0.14) sc.pauseTimer = 3.2;
      }
      const p = STREETCAR_LOOP.sample(sc.u, 0);
      sc.mesh.position.set(p.x, DIORAMA.roadY + 0.05, p.z);
      sc.mesh.rotation.y = p.angle;
      sc.mesh.rotation.z = sc.pauseTimer > 0 ? 0 : Math.sin(elapsed * 7.5 + sc.u * 10) * 0.012;
    }

    // --- Vintage Cars in opposing lanes ---
    for (const c of cars) {
      const dir = c.lane; // +1 CCW outer, -1 CW inner
      c.u = (c.u + dir * c.speed * dt + 1) % 1;
      const p = ROAD_LOOP.sample(c.u, dir * LANE_OFFSET);
      c.group.position.set(p.x, DIORAMA.roadY + 0.025, p.z);
      c.group.rotation.y = dir > 0 ? p.angle : p.angle + Math.PI;
      for (const w of c.wheels) w.rotation.x += dt * 10.5;
    }

    // Headlight ground beams glow warmly as daylight fades
    const beamOpacity = THREE.MathUtils.clamp((moodState.lampIntensity - 0.15) * 0.32, 0, 0.28);
    for (const m of headConeMats) m.opacity = beamOpacity;

    // --- Articulated Horse-Drawn Carriage ---
    carriageU = (carriageU + 0.026 * dt) % 1;
    const cp = CARRIAGE_LOOP.sample(carriageU, 0);
    carriage.group.position.set(cp.x, DIORAMA.sidewalkY + 0.015, cp.z);
    carriage.group.rotation.y = cp.angle;
    for (const w of carriage.wheels) w.rotation.x += dt * 3.8;
    const trot = elapsed * 8.2;
    carriage.legs[0].rotation.x = Math.sin(trot) * 0.42;
    carriage.legs[1].rotation.x = Math.sin(trot + Math.PI) * 0.42;
    carriage.legs[2].rotation.x = Math.sin(trot + Math.PI) * 0.42;
    carriage.legs[3].rotation.x = Math.sin(trot) * 0.42;
    carriage.neckPivot.rotation.x = Math.sin(trot * 0.5) * 0.08;
    carriage.tail.rotation.z = Math.sin(elapsed * 4.1) * 0.18;
  }

  return {
    group,
    getBoatPos: () => boatWorldPos,
    getStackPositions: () => stackWorldPositions,
    getWhistlePos: () => whistleWorldPos,
    getStreetcarPos: () => streetcars[0].mesh.position,
    update,
  };
}
