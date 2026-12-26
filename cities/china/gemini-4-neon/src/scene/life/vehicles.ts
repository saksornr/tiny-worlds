import * as THREE from 'three';
import { DIORAMA } from '../config';
import { createRoofTileTexture } from '../proceduralTextures';

export interface VehiclesHandle {
  group: THREE.Group;
  update: (dt: number, time: number, nightFactor: number) => void;
}

interface RoadVehicle {
  mesh: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  u: number;
  speed: number;
  dir: 1 | -1;
  laneOffset: number;
}

interface RiverVessel {
  mesh: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  u: number;
  speed: number;
  bobPhase: number;
  wakeMesh: THREE.Mesh;
}

/**
 * Builds all moving Chongqing land vehicles & two-river vessels:
 * 1. Iconic Bright Yellow Chongqing Taxis ("Yellow Ferraris" 黄色法拉利) with roof taxi lights,
 *    glowing headlights & crimson taillights zipping along Qiansimen Bridge, Spiral Viaduct & Binjiang roads!
 * 2. Blue-and-white Chongqing City Bus & everyday compact sedans
 * 3. Iconic Illuminated Multi-Deck Golden Palace Two-River Cruise Boat (两江游船 · 朝天门号)
 *    cruising from the Yangtze River around Chaotianmen prow into the Jialing River past Hongyadong!
 * 4. Traditional River Ferries (轮渡) & Yangtze Cargo Barge with animated water wakes!
 */
export function buildVehicles(curves: {
  spiralRoadCurve: THREE.CatmullRomCurve3;
  northBinjiangCurve: THREE.CatmullRomCurve3;
  southBinjiangCurve: THREE.CatmullRomCurve3;
  bridgeRoadCurve: THREE.CatmullRomCurve3;
}): VehiclesHandle {
  const group = new THREE.Group();
  group.name = 'ChongqingVehicles';

  const headlightMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: new THREE.Color('#fff5cc'),
    emissiveIntensity: 2.0,
  });
  const taillightMat = new THREE.MeshStandardMaterial({
    color: '#ff2b1c',
    emissive: new THREE.Color('#ff1c0d'),
    emissiveIntensity: 2.0,
  });
  const taxiSignMat = new THREE.MeshStandardMaterial({
    color: '#ffe57a',
    emissive: new THREE.Color('#ffbf24'),
    emissiveIntensity: 1.5,
  });
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#1b1e23', roughness: 0.9 });
  const cabinGlassMat = new THREE.MeshStandardMaterial({
    color: '#203140',
    roughness: 0.2,
    metalness: 0.6,
  });

  // --- Car Factory ---
  const createCarMesh = (kind: 'taxi' | 'sedanWhite' | 'sedanBlue' | 'sedanRed' | 'bus'): THREE.Group => {
    const car = new THREE.Group();

    if (kind === 'bus') {
      // Chongqing classic teal-blue & white city bus
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.36, 1.12),
        new THREE.MeshStandardMaterial({ color: '#2b77a8', roughness: 0.4 })
      );
      body.position.y = 0.24;
      body.castShadow = true;
      car.add(body);

      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(0.43, 0.1, 1.1),
        new THREE.MeshStandardMaterial({ color: '#f2f4f5', roughness: 0.45 })
      );
      roof.position.y = 0.44;
      car.add(roof);

      const win = new THREE.Mesh(
        new THREE.BoxGeometry(0.435, 0.16, 0.96),
        new THREE.MeshStandardMaterial({
          color: '#223344',
          emissive: '#ffdf9e',
          emissiveIntensity: 0.7,
        })
      );
      win.position.y = 0.3;
      car.add(win);

      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.04), headlightMat);
      hl.position.set(0, 0.15, 0.56);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.04), taillightMat);
      tl.position.set(0, 0.15, -0.56);
      car.add(hl, tl);
      return car;
    }

    const bodyColors = {
      taxi: '#f7c51e', // Signature Chongqing Yellow Ferrari!
      sedanWhite: '#eaedf0',
      sedanBlue: '#3b648f',
      sedanRed: '#b5392c',
    };
    const bodyMat = new THREE.MeshStandardMaterial({
      color: bodyColors[kind],
      roughness: 0.35,
      metalness: 0.25,
    });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.68), bodyMat);
    chassis.position.y = 0.13;
    chassis.castShadow = true;
    car.add(chassis);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.36), cabinGlassMat);
    cabin.position.set(0, 0.26, -0.03);
    car.add(cabin);

    // Classic Chongqing yellow taxi teal stripe & roof light!
    if (kind === 'taxi') {
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.35, 0.045, 0.69),
        new THREE.MeshStandardMaterial({ color: '#1b8a78', roughness: 0.4 })
      );
      stripe.position.y = 0.11;
      car.add(stripe);

      const taxiCap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.08), taxiSignMat);
      taxiCap.position.set(0, 0.35, -0.02);
      car.add(taxiCap);
    }

    // Tiny wheels
    const wheelGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.05, 8);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const wx of [-0.16, 0.16]) {
      for (const wz of [-0.2, 0.2]) {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.position.set(wx, 0.065, wz);
        car.add(w);
      }
    }

    // Headlights (+Z front) & Taillights (-Z rear)
    for (const lx of [-0.11, 0.11]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.03), headlightMat);
      hl.position.set(lx, 0.14, 0.345);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.03), taillightMat);
      tl.position.set(lx, 0.14, -0.345);
      car.add(hl, tl);
    }

    return car;
  };

  // --- Populate Chongqing Road Traffic (heavy on iconic Yellow Taxis!) ---
  const roadVehicles: RoadVehicle[] = [];
  const spawnRoadCar = (
    kind: 'taxi' | 'sedanWhite' | 'sedanBlue' | 'sedanRed' | 'bus',
    curve: THREE.CatmullRomCurve3,
    u: number,
    speed: number,
    dir: 1 | -1,
    laneOffset: number
  ) => {
    const mesh = createCarMesh(kind);
    group.add(mesh);
    roadVehicles.push({ mesh, curve, u, speed, dir, laneOffset });
  };

  // Qiansimen Bridge traffic (two-way stream!)
  spawnRoadCar('taxi', curves.bridgeRoadCurve, 0.12, 0.075, 1, 0.45);
  spawnRoadCar('taxi', curves.bridgeRoadCurve, 0.48, 0.082, 1, 0.45);
  spawnRoadCar('bus', curves.bridgeRoadCurve, 0.78, 0.058, 1, 0.48);
  spawnRoadCar('taxi', curves.bridgeRoadCurve, 0.25, 0.08, -1, -0.45);
  spawnRoadCar('sedanWhite', curves.bridgeRoadCurve, 0.62, 0.072, -1, -0.45);
  spawnRoadCar('taxi', curves.bridgeRoadCurve, 0.88, 0.078, -1, -0.45);

  // 8D Spiral Mountain Viaduct traffic (Yellow Ferraris climbing & descending the helix!)
  spawnRoadCar('taxi', curves.spiralRoadCurve, 0.08, 0.068, 1, 0.28);
  spawnRoadCar('taxi', curves.spiralRoadCurve, 0.38, 0.074, 1, 0.28);
  spawnRoadCar('sedanRed', curves.spiralRoadCurve, 0.68, 0.065, 1, 0.28);
  spawnRoadCar('taxi', curves.spiralRoadCurve, 0.22, 0.072, -1, -0.28);
  spawnRoadCar('sedanWhite', curves.spiralRoadCurve, 0.56, 0.064, -1, -0.28);
  spawnRoadCar('taxi', curves.spiralRoadCurve, 0.86, 0.076, -1, -0.28);

  // Jialing Binjiang North Waterfront Road (passing Liziba & Hongyadong!)
  spawnRoadCar('taxi', curves.northBinjiangCurve, 0.1, 0.085, 1, 0.28);
  spawnRoadCar('sedanBlue', curves.northBinjiangCurve, 0.42, 0.072, 1, 0.28);
  spawnRoadCar('taxi', curves.northBinjiangCurve, 0.75, 0.088, 1, 0.28);
  spawnRoadCar('taxi', curves.northBinjiangCurve, 0.28, 0.082, -1, -0.28);
  spawnRoadCar('bus', curves.northBinjiangCurve, 0.68, 0.055, -1, -0.28);

  // Yangtze Binjiang South Waterfront Road
  spawnRoadCar('taxi', curves.southBinjiangCurve, 0.16, 0.082, 1, 0.28);
  spawnRoadCar('sedanWhite', curves.southBinjiangCurve, 0.54, 0.075, 1, 0.28);
  spawnRoadCar('taxi', curves.southBinjiangCurve, 0.35, 0.086, -1, -0.28);
  spawnRoadCar('taxi', curves.southBinjiangCurve, 0.82, 0.078, -1, -0.28);

  // =========================================================================
  // RIVER VESSELS: GOLDEN TWO-RIVER CRUISE BOAT, FERRIES & CARGO BARGE
  // =========================================================================
  const cruiseGoldGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe099',
    emissive: new THREE.Color('#ff9d2b'),
    emissiveIntensity: 1.65,
    roughness: 0.3,
  });
  const cruiseWinMat = new THREE.MeshStandardMaterial({
    color: '#fff2cc',
    emissive: new THREE.Color('#ffbe55'),
    emissiveIntensity: 1.35,
  });
  const wakeMat = new THREE.MeshBasicMaterial({
    color: '#e5f2f0',
    transparent: true,
    opacity: 0.36,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const makeWakeMesh = (width: number, length: number): THREE.Mesh => {
    const geo = new THREE.PlaneGeometry(width, length);
    geo.rotateX(-Math.PI / 2);
    // Taper front of wake into V-shape
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      if (z > 0) pos.setX(i, pos.getX(i) * 0.22);
    }
    const m = new THREE.Mesh(geo, wakeMat.clone());
    m.position.set(0, 0.04, -length * 0.5 - 0.55);
    return m;
  };

  /**
   * Iconic Illuminated Multi-Deck Golden Palace Two-River Cruise Boat (两江游船 · 朝天门号)
   */
  const createGoldenCruiseBoat = (): { root: THREE.Group; wake: THREE.Mesh; light: THREE.PointLight } => {
    const boat = new THREE.Group();

    const hullMat = new THREE.MeshStandardMaterial({ color: '#8f2419', roughness: 0.45 });
    const deckMat = new THREE.MeshStandardMaterial({ color: '#f2e8d4', roughness: 0.5 });
    const roofMat = new THREE.MeshStandardMaterial({
      map: createRoofTileTexture(),
      color: '#2b303a',
      roughness: 0.65,
    });

    // Sculpted hull
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 3.2), hullMat);
    hull.position.y = 0.12;
    hull.castShadow = true;
    boat.add(hull);

    // Tapered bow prow
    const bow = new THREE.Mesh(new THREE.ConeGeometry(0.65, 0.9, 4), hullMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(0.88, 1, 0.36);
    bow.position.set(0, 0.14, 1.95);
    boat.add(bow);

    // Golden LED rim strip around hull
    const hullLed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 3.25), cruiseGoldGlowMat);
    hullLed.position.y = 0.28;
    boat.add(hullLed);

    // Deck 1 & Deck 2 glowing banquet cabins
    const deck1 = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.42, 2.35), deckMat);
    deck1.position.set(0, 0.48, -0.05);
    deck1.castShadow = true;
    boat.add(deck1);

    const win1 = new THREE.Mesh(new THREE.BoxGeometry(1.01, 0.2, 2.1), cruiseWinMat);
    win1.position.set(0, 0.5, -0.05);
    boat.add(win1);

    const eave1 = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 2.6), cruiseGoldGlowMat);
    eave1.position.set(0, 0.72, -0.05);
    boat.add(eave1);

    // Upper Chinese Palace Pavilion Roof Deck
    const deck2 = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.36, 1.55), deckMat);
    deck2.position.set(0, 0.9, -0.15);
    boat.add(deck2);

    const win2 = new THREE.Mesh(new THREE.BoxGeometry(0.79, 0.18, 1.35), cruiseWinMat);
    win2.position.set(0, 0.92, -0.15);
    boat.add(win2);

    const palRoof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.42, 4), roofMat);
    palRoof.rotation.y = Math.PI / 4;
    palRoof.scale.set(0.8, 1, 1.5);
    palRoof.position.set(0, 1.28, -0.15);
    boat.add(palRoof);

    const roofRim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.055, 1.82), cruiseGoldGlowMat);
    roofRim.position.set(0, 1.09, -0.15);
    boat.add(roofRim);

    const light = new THREE.PointLight('#ff9c33', 0, 8, 1.7);
    light.position.set(0, 1.2, 0);
    boat.add(light);

    const wake = makeWakeMesh(1.5, 3.4);
    boat.add(wake);

    return { root: boat, wake, light };
  };

  /**
   * Compact Chongqing Two-River Commuter Ferry (轮渡)
   */
  const createFerryBoat = (accentColor: string): { root: THREE.Group; wake: THREE.Mesh } => {
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.24, 1.85),
      new THREE.MeshStandardMaterial({ color: '#eef2f5', roughness: 0.45 })
    );
    hull.position.y = 0.08;
    hull.castShadow = true;
    boat.add(hull);

    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.71, 0.08, 1.86),
      new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.4 })
    );
    stripe.position.y = 0.14;
    boat.add(stripe);

    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.26, 1.08),
      new THREE.MeshStandardMaterial({ color: '#f7f8fa', roughness: 0.4 })
    );
    cabin.position.set(0, 0.32, 0.05);
    boat.add(cabin);

    const win = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.12, 0.88), cruiseWinMat);
    win.position.set(0, 0.34, 0.05);
    boat.add(win);

    const wake = makeWakeMesh(0.85, 2.0);
    boat.add(wake);
    return { root: boat, wake };
  };

  /**
   * Low-Slung Yangtze River Cargo Barge
   */
  const createCargoBarge = (): { root: THREE.Group; wake: THREE.Mesh } => {
    const barge = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.26, 2.85),
      new THREE.MeshStandardMaterial({ color: '#3b4550', roughness: 0.78 })
    );
    hull.position.y = 0.1;
    hull.castShadow = true;
    barge.add(hull);

    // Colorful miniature shipping containers stacked in hold
    const cColors = ['#b83b2a', '#2c6891', '#d68a27', '#2f7a57'];
    for (let i = 0; i < 4; i++) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.72, 0.26, 0.48),
        new THREE.MeshStandardMaterial({ color: cColors[i], roughness: 0.72 })
      );
      box.position.set(0, 0.32, -0.55 + i * 0.54);
      barge.add(box);
    }

    // Rear wheelhouse
    const wheelhouse = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.48, 0.44),
      new THREE.MeshStandardMaterial({ color: '#edeae1', roughness: 0.55 })
    );
    wheelhouse.position.set(0, 0.42, -1.16);
    barge.add(wheelhouse);

    const wake = makeWakeMesh(1.15, 2.4);
    barge.add(wake);
    return { root: barge, wake };
  };

  // --- Grand Two-River Cruise Loop: Yangtze -> Around Chaotianmen Prow -> Jialing Past Hongyadong! ---
  // Note: Qiansimen pylon is at (8.6, -10.2), so cruise boat glides gracefully south of pylon around Z=-8.0!
  const riverVessels: RiverVessel[] = [];
  const cruiseLights: THREE.PointLight[] = [];

  const grandCruiseLoop = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-21.5, DIORAMA.WATER_Y, 13.8),
      new THREE.Vector3(-6.0, DIORAMA.WATER_Y, 13.6),
      new THREE.Vector3(9.0, DIORAMA.WATER_Y, 13.2),
      new THREE.Vector3(19.5, DIORAMA.WATER_Y, 9.8),
      new THREE.Vector3(23.2, DIORAMA.WATER_Y, 1.0), // Sweeping around Chaotianmen confluence!
      new THREE.Vector3(20.6, DIORAMA.WATER_Y, -8.8),
      new THREE.Vector3(12.2, DIORAMA.WATER_Y, -7.8), // Gliding right under Qiansimen Bridge!
      new THREE.Vector3(2.5, DIORAMA.WATER_Y, -8.2), // Passing right in front of glowing Hongyadong!
      new THREE.Vector3(-12.0, DIORAMA.WATER_Y, -10.4),
      new THREE.Vector3(-22.5, DIORAMA.WATER_Y, -11.2),
      // Smooth turnaround far west inside Jialing -> back east along Jialing -> south around prow
      new THREE.Vector3(-13.5, DIORAMA.WATER_Y, -12.6),
      new THREE.Vector3(1.5, DIORAMA.WATER_Y, -12.5),
      new THREE.Vector3(14.5, DIORAMA.WATER_Y, -12.2),
      new THREE.Vector3(24.0, DIORAMA.WATER_Y, -3.5),
      new THREE.Vector3(22.2, DIORAMA.WATER_Y, 12.2),
      new THREE.Vector3(4.0, DIORAMA.WATER_Y, 15.2),
      new THREE.Vector3(-18.5, DIORAMA.WATER_Y, 16.5),
    ],
    true,
    'catmullrom',
    0.45
  );

  const goldenCruise = createGoldenCruiseBoat();
  group.add(goldenCruise.root);
  cruiseLights.push(goldenCruise.light);
  riverVessels.push({
    mesh: goldenCruise.root,
    curve: grandCruiseLoop,
    u: 0.32, // Starts right near Chaotianmen / Hongyadong view!
    speed: 0.014,
    bobPhase: 0,
    wakeMesh: goldenCruise.wake,
  });

  // Yangtze River Ferry shuttle along the southern amber channel
  const yangtzeFerryLoop = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-23.0, DIORAMA.WATER_Y, 14.2),
      new THREE.Vector3(-8.0, DIORAMA.WATER_Y, 14.5),
      new THREE.Vector3(6.0, DIORAMA.WATER_Y, 13.8),
      new THREE.Vector3(19.0, DIORAMA.WATER_Y, 11.2),
      new THREE.Vector3(21.5, DIORAMA.WATER_Y, 14.0),
      new THREE.Vector3(5.0, DIORAMA.WATER_Y, 15.4),
      new THREE.Vector3(-12.0, DIORAMA.WATER_Y, 17.2),
      new THREE.Vector3(-23.5, DIORAMA.WATER_Y, 16.2),
    ],
    true
  );

  const ferry1 = createFerryBoat('#1b8a78');
  group.add(ferry1.root);
  riverVessels.push({
    mesh: ferry1.root,
    curve: yangtzeFerryLoop,
    u: 0.18,
    speed: 0.022,
    bobPhase: 1.7,
    wakeMesh: ferry1.wake,
  });

  // Jialing River Ferry gliding smoothly back and forth along the jade channel
  const jialingFerryLoop = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-23.0, DIORAMA.WATER_Y, -9.2),
      new THREE.Vector3(-8.0, DIORAMA.WATER_Y, -9.5),
      new THREE.Vector3(3.0, DIORAMA.WATER_Y, -8.5),
      new THREE.Vector3(13.5, DIORAMA.WATER_Y, -8.2),
      new THREE.Vector3(19.5, DIORAMA.WATER_Y, -11.5),
      new THREE.Vector3(12.5, DIORAMA.WATER_Y, -12.6),
      new THREE.Vector3(-2.0, DIORAMA.WATER_Y, -12.4),
      new THREE.Vector3(-21.5, DIORAMA.WATER_Y, -12.0),
    ],
    true
  );

  const ferry2 = createFerryBoat('#d9462f');
  group.add(ferry2.root);
  riverVessels.push({
    mesh: ferry2.root,
    curve: jialingFerryLoop,
    u: 0.58,
    speed: 0.02,
    bobPhase: 3.1,
    wakeMesh: ferry2.wake,
  });

  // Heavy Yangtze Cargo Barge chugging steadily eastward
  const barge = createCargoBarge();
  group.add(barge.root);
  riverVessels.push({
    mesh: barge.root,
    curve: yangtzeFerryLoop,
    u: 0.68,
    speed: 0.012,
    bobPhase: 4.5,
    wakeMesh: barge.wake,
  });

  const up = new THREE.Vector3(0, 1, 0);
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const right = new THREE.Vector3();

  return {
    group,
    update(dt, time, nightFactor) {
      // Update all road vehicles along their curves
      for (const rv of roadVehicles) {
        rv.u += rv.speed * rv.dir * dt;
        if (rv.u > 0.99) rv.u = 0.01;
        if (rv.u < 0.01) rv.u = 0.99;

        const nextU = Math.min(0.998, Math.max(0.002, rv.u + rv.dir * 0.006));
        rv.curve.getPointAt(rv.u, p0);
        rv.curve.getPointAt(nextU, p1);
        rv.curve.getTangentAt(rv.u, tan).normalize();
        right.crossVectors(tan, up).normalize();

        rv.mesh.position.copy(p0).addScaledVector(right, rv.laneOffset);
        rv.mesh.position.y += 0.05;
        p1.addScaledVector(right, rv.laneOffset);
        p1.y += 0.05;
        rv.mesh.lookAt(p1);
      }

      // Update river vessels with natural wave bob & wake shimmer
      for (const v of riverVessels) {
        v.u = (v.u + v.speed * dt) % 1;
        const nextU = (v.u + 0.008) % 1;
        v.curve.getPointAt(v.u, p0);
        v.curve.getPointAt(nextU, p1);

        v.mesh.position.copy(p0);
        v.mesh.position.y = DIORAMA.WATER_Y + Math.sin(time * 2.3 + v.bobPhase) * 0.025;
        v.mesh.lookAt(p1.x, v.mesh.position.y, p1.z);
        v.mesh.rotation.z += Math.sin(time * 1.9 + v.bobPhase) * 0.032;

        const wm = v.wakeMesh.material as THREE.MeshBasicMaterial;
        wm.opacity = 0.22 + 0.14 * Math.sin(time * 3.5 + v.bobPhase);
      }

      // Emissive lights scaling for dusk/night
      headlightMat.emissiveIntensity = 0.4 + nightFactor * 2.8;
      taillightMat.emissiveIntensity = 0.45 + nightFactor * 2.5;
      taxiSignMat.emissiveIntensity = 0.35 + nightFactor * 1.9;
      cruiseGoldGlowMat.emissiveIntensity = 0.25 + nightFactor * 2.1;
      cruiseWinMat.emissiveIntensity = 0.25 + nightFactor * 1.6;
      for (const cl of cruiseLights) {
        cl.intensity = nightFactor * 5.0;
      }
    },
  };
}
