import * as THREE from 'three';
import {
  BOAT_CURVE,
  LANDMARKS,
  WATER_LEVEL,
  ZIGZAG_BRIDGE_POINTS,
  getTerrainHeight,
  getWalkableY,
  getWaterSDF,
} from './terrainMath';

export interface LivingWorldSystem {
  group: THREE.Group;
  attractKoiTo: (x: number, z: number) => void;
  getLeadBoatPose: () => { position: THREE.Vector3; tangent: THREE.Vector3 };
  update: (
    time: number,
    dt: number,
    nightFactor: number,
    addRipple: (x: number, z: number, strength?: number) => void
  ) => void;
}

interface CharacterRig {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  parasol?: THREE.Object3D;
  handLantern?: THREE.Object3D;
  fan?: THREE.Object3D;
}

interface WalkerAgent {
  rig: CharacterRig;
  waypoints: THREE.Vector2[];
  closed: boolean;
  segIdx: number;
  segT: number;
  dir: 1 | -1;
  speed: number;
  pauseTimer: number;
  walkPhase: number;
  currentYaw: number;
  hasParasol?: boolean;
  hasHandLantern?: boolean;
}

interface BoatAgent {
  root: THREE.Group;
  oarPivot: THREE.Group;
  boatmanBody: THREE.Group;
  lanternMat: THREE.MeshStandardMaterial;
  pointLight?: THREE.PointLight;
  progress: number;
  speed: number;
  wakeTimer: number;
  phase: number;
}

interface KoiAgent {
  root: THREE.Group;
  tail: THREE.Object3D;
  x: number;
  z: number;
  y: number;
  angle: number;
  speed: number;
  homeX: number;
  homeZ: number;
  orbitRadius: number;
  phase: number;
  turnTimer: number;
  desiredAngle: number;
}

function createRng(seedInit: number) {
  let s = seedInit >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Builds a charming stylized miniature Chinese inhabitant figurine in traditional Hanfu robes.
 */
function createInhabitant(opts: {
  robeColor: string;
  trimColor: string;
  hatStyle?: 'topknot' | 'hairpin' | 'strawHat' | 'scholarCap' | 'childBuns';
  seated?: boolean;
  parasol?: boolean;
  handLantern?: boolean;
  fan?: boolean;
  scale?: number;
  lanternMat?: THREE.Material;
}): CharacterRig {
  const scale = opts.scale ?? 1.0;
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const skinMat = new THREE.MeshStandardMaterial({ color: '#f3d7bd', roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#1f1a18', roughness: 0.72 });
  const robeMat = new THREE.MeshStandardMaterial({ color: opts.robeColor, roughness: 0.75 });
  const trimMat = new THREE.MeshStandardMaterial({ color: opts.trimColor, roughness: 0.65 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#2b2420', roughness: 0.85 });

  const body = new THREE.Group();
  root.add(body);

  // Legs (articulated at hips)
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.055, 0.22, 0);
  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.055, 0.22, 0);

  const legGeom = new THREE.CylinderGeometry(0.036, 0.032, 0.22, 6);
  const lLegMesh = new THREE.Mesh(legGeom, shoeMat);
  lLegMesh.position.y = -0.11;
  leftLeg.add(lLegMesh);

  const rLegMesh = new THREE.Mesh(legGeom, shoeMat);
  rLegMesh.position.y = -0.11;
  rightLeg.add(rLegMesh);

  if (opts.seated) {
    leftLeg.rotation.x = -Math.PI * 0.44;
    rightLeg.rotation.x = -Math.PI * 0.44;
    leftLeg.position.y = 0.14;
    rightLeg.position.y = 0.14;
  }
  body.add(leftLeg, rightLeg);

  // Flowing Hanfu robe skirt & torso
  const robeH = opts.seated ? 0.34 : 0.42;
  const robeY = opts.seated ? 0.28 : 0.35;
  const robe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.145, robeH, 9),
    robeMat
  );
  robe.position.y = robeY;
  robe.castShadow = true;
  body.add(robe);

  // Decorative silk waist sash (腰带)
  const sash = new THREE.Mesh(
    new THREE.CylinderGeometry(0.098, 0.106, 0.065, 9),
    trimMat
  );
  sash.position.y = robeY + 0.05;
  body.add(sash);

  // Crossed collar neckline trim
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.016, 6, 10), trimMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = robeY + robeH * 0.46;
  body.add(collar);

  // Head & traditional hairstyle / hat
  const head = new THREE.Group();
  head.position.y = robeY + robeH * 0.5 + 0.11;
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), skinMat);
  headSphere.castShadow = true;
  head.add(headSphere);

  // Hair cap
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.099, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairCap.rotation.x = -0.18;
  head.add(hairCap);

  const hatStyle = opts.hatStyle ?? 'topknot';
  if (hatStyle === 'topknot') {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.042, 7, 6), hairMat);
    bun.position.set(0, 0.11, -0.02);
    head.add(bun);
  } else if (hatStyle === 'hairpin') {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.048, 7, 6), hairMat);
    bun.position.set(0, 0.09, -0.035);
    head.add(bun);
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.16, 5),
      new THREE.MeshStandardMaterial({ color: '#e6c068', metalness: 0.7, roughness: 0.3 })
    );
    pin.rotation.z = Math.PI / 2 - 0.18;
    pin.position.set(0, 0.095, -0.035);
    head.add(pin);
  } else if (hatStyle === 'strawHat') {
    // Classic conical woven bamboo hat (斗笠)
    const hat = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.11, 14),
      new THREE.MeshStandardMaterial({ color: '#c8a86b', roughness: 0.85, side: THREE.DoubleSide })
    );
    hat.position.y = 0.1;
    hat.castShadow = true;
    head.add(hat);
  } else if (hatStyle === 'scholarCap') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.085, 8), hairMat);
    cap.position.y = 0.095;
    head.add(cap);
  } else if (hatStyle === 'childBuns') {
    for (const sx of [-0.075, 0.075]) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.038, 7, 6), hairMat);
      bun.position.set(sx, 0.085, 0);
      head.add(bun);
    }
  }
  body.add(head);

  // Flowing Wide-Sleeved Arms (articulated at shoulders)
  const shoulderY = robeY + robeH * 0.36;
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.11, shoulderY, 0);
  const rightArm = new THREE.Group();
  rightArm.position.set(0.11, shoulderY, 0);

  const sleeveGeom = new THREE.CylinderGeometry(0.034, 0.056, 0.22, 7);
  const lSleeve = new THREE.Mesh(sleeveGeom, robeMat);
  lSleeve.position.y = -0.1;
  leftArm.add(lSleeve);
  const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 5), skinMat);
  lHand.position.y = -0.22;
  leftArm.add(lHand);

  const rSleeve = new THREE.Mesh(sleeveGeom, robeMat);
  rSleeve.position.y = -0.1;
  rightArm.add(rSleeve);
  const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 5), skinMat);
  rHand.position.y = -0.22;
  rightArm.add(rHand);

  body.add(leftArm, rightArm);

  // Optional Handheld Props!
  let parasol: THREE.Object3D | undefined;
  let handLantern: THREE.Object3D | undefined;
  let fan: THREE.Object3D | undefined;

  if (opts.parasol) {
    // Traditional oiled-paper parasol (油纸伞)
    const pGroup = new THREE.Group();
    pGroup.position.set(0.02, -0.18, 0.06);
    pGroup.rotation.x = -0.22;
    pGroup.rotation.z = -0.18;

    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.56, 5),
      new THREE.MeshStandardMaterial({ color: '#6b4228', roughness: 0.7 })
    );
    handle.position.y = 0.26;
    pGroup.add(handle);

    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.11, 14, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#d9483b',
        roughness: 0.55,
        side: THREE.DoubleSide,
      })
    );
    canopy.position.y = 0.52;
    canopy.castShadow = true;
    pGroup.add(canopy);

    const goldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.31, 0.012, 5, 16),
      new THREE.MeshStandardMaterial({ color: '#f0cc7a', roughness: 0.4 })
    );
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = 0.47;
    pGroup.add(goldRing);

    rightArm.rotation.x = -0.65;
    rightArm.add(pGroup);
    parasol = pGroup;
  }

  if (opts.handLantern) {
    const poleGroup = new THREE.Group();
    poleGroup.position.set(0, -0.2, 0.14);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.36, 5),
      new THREE.MeshStandardMaterial({ color: '#4a2e1d' })
    );
    pole.rotation.x = Math.PI / 2 - 0.3;
    pole.position.z = 0.12;
    poleGroup.add(pole);

    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 8, 6),
      opts.lanternMat ??
        new THREE.MeshStandardMaterial({
          color: '#ff9038',
          emissive: '#ff7020',
          emissiveIntensity: 1.4,
        })
    );
    orb.scale.set(0.95, 1.25, 0.95);
    orb.position.set(0, -0.02, 0.28);
    poleGroup.add(orb);

    rightArm.rotation.x = -0.75;
    rightArm.add(poleGroup);
    handLantern = orb;
  }

  if (opts.fan) {
    const fanMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.11, 8, 0, Math.PI * 0.72),
      new THREE.MeshStandardMaterial({ color: '#f8f0dc', side: THREE.DoubleSide, roughness: 0.65 })
    );
    fanMesh.position.set(0, -0.22, 0.08);
    fanMesh.rotation.y = 0.5;
    rightArm.add(fanMesh);
    fan = fanMesh;
  }

  return { root, body, head, leftArm, rightArm, leftLeg, rightLeg, parasol, handLantern, fan };
}

/**
 * Builds an authentic Jiangnan Black-Awning Sampan Boat (乌篷船) with stern boatman & oar.
 */
function createSampanBoat(withPointLight: boolean, phase: number): BoatAgent {
  const root = new THREE.Group();
  root.name = 'SampanBoat';

  const hullMat = new THREE.MeshStandardMaterial({ color: '#5c3824', roughness: 0.72 });
  const deckMat = new THREE.MeshStandardMaterial({ color: '#8a5d3b', roughness: 0.78 });
  const awningMat = new THREE.MeshStandardMaterial({
    color: '#25282c',
    roughness: 0.82,
    side: THREE.DoubleSide,
  });
  const bambooRimMat = new THREE.MeshStandardMaterial({ color: '#b59256', roughness: 0.68 });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: '#ff6629',
    emissive: '#ff7b24',
    emissiveIntensity: 1.0,
    roughness: 0.35,
  });

  // Tapered curved wooden sampan hull (aligned along +Z forward)
  const hullLen = 1.95;
  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, hullLen * 0.54);
  hullShape.quadraticCurveTo(0.42, hullLen * 0.22, 0.38, -hullLen * 0.12);
  hullShape.quadraticCurveTo(0.32, -hullLen * 0.45, 0, -hullLen * 0.52);
  hullShape.quadraticCurveTo(-0.32, -hullLen * 0.45, -0.38, -hullLen * 0.12);
  hullShape.quadraticCurveTo(-0.42, hullLen * 0.22, 0, hullLen * 0.54);

  const hullGeom = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  hullGeom.rotateX(Math.PI / 2);
  hullGeom.translate(0, 0.2, 0);
  const hullMesh = new THREE.Mesh(hullGeom, hullMat);
  hullMesh.castShadow = true;
  hullMesh.receiveShadow = true;
  root.add(hullMesh);

  // Recessed interior floorboard
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 1.32), deckMat);
  deck.position.set(0, 0.22, 0.02);
  root.add(deck);

  // Gently upturned wooden bow prow piece
  const bow = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.28), hullMat);
  bow.position.set(0, 0.3, 0.94);
  bow.rotation.x = -0.45;
  root.add(bow);

  // Iconic arched woven black-bamboo canopy (乌篷) curving cleanly over +Y inside the 3 bamboo hoops!
  const archSegs = 16;
  const awningLen = 0.88;
  const awningR = 0.358;
  const aPos: number[] = [];
  const aIdx: number[] = [];
  for (let iz = 0; iz <= 1; iz++) {
    const z = (iz - 0.5) * awningLen;
    for (let ia = 0; ia <= archSegs; ia++) {
      const a = (ia / archSegs) * Math.PI; // 0 (+X) -> PI/2 (+Y top) -> PI (-X)
      aPos.push(Math.cos(a) * awningR, Math.sin(a) * awningR, z);
    }
  }
  const aStride = archSegs + 1;
  for (let ia = 0; ia < archSegs; ia++) {
    const p0 = ia;
    const p1 = ia + 1;
    const p2 = aStride + ia;
    const p3 = aStride + ia + 1;
    aIdx.push(p0, p2, p1, p1, p2, p3);
  }
  const awningGeom = new THREE.BufferGeometry();
  awningGeom.setAttribute('position', new THREE.Float32BufferAttribute(aPos, 3));
  awningGeom.setIndex(aIdx);
  awningGeom.computeVertexNormals();
  const awning = new THREE.Mesh(awningGeom, awningMat);
  awning.position.set(0, 0.25, 0.04);
  awning.castShadow = true;
  root.add(awning);

  // Bamboo arched hoop ribs framing the canopy
  for (const rz of [-0.39, 0.04, 0.47]) {
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(0.365, 0.018, 6, 16, Math.PI),
      bambooRimMat
    );
    hoop.position.set(0, 0.26, rz);
    root.add(hoop);
  }

  // Warm Glowing Prow Lantern hanging from a curved bamboo hook at the bow!
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.45, 5), bambooRimMat);
  pole.position.set(0.14, 0.48, 0.72);
  pole.rotation.x = 0.28;
  root.add(pole);

  const bowLantern = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 6), lanternMat);
  bowLantern.scale.set(0.92, 1.25, 0.92);
  bowLantern.position.set(0.14, 0.56, 0.84);
  root.add(bowLantern);

  let pointLight: THREE.PointLight | undefined;
  if (withPointLight) {
    pointLight = new THREE.PointLight('#ff9b3d', 0.9, 7.5, 1.8);
    pointLight.position.set(0.14, 0.65, 0.88);
    root.add(pointLight);
  }

  // Seated passenger peeking out from beneath the front canopy
  const passenger = createInhabitant({
    robeColor: phase < 1 ? '#d88296' : phase < 3 ? '#5a8ea0' : '#d6a45c',
    trimColor: '#f5ebd6',
    hatStyle: phase < 1 ? 'hairpin' : 'scholarCap',
    seated: true,
    scale: 0.76,
  });
  passenger.root.position.set(0, 0.2, 0.34);
  root.add(passenger.root);

  // Standing stern boatman wearing conical bamboo straw hat (斗笠)
  const boatman = createInhabitant({
    robeColor: '#3d5263',
    trimColor: '#c9b38c',
    hatStyle: 'strawHat',
    scale: 0.78,
  });
  boatman.root.position.set(0, 0.22, -0.66);
  boatman.rightArm.rotation.x = -0.6;
  boatman.leftArm.rotation.x = -0.45;
  root.add(boatman.root);

  // Long sculling wooden stern oar (摇橹) dipping into the canal behind the boat
  const oarPivot = new THREE.Group();
  oarPivot.position.set(0.16, 0.38, -0.78);
  const oarShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.15, 6), bambooRimMat);
  oarShaft.rotation.x = Math.PI * 0.38;
  oarShaft.position.set(0, -0.14, -0.42);
  oarPivot.add(oarShaft);

  const oarBlade = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.02, 0.34), deckMat);
  oarBlade.rotation.x = Math.PI * 0.38;
  oarBlade.position.set(0, -0.34, -0.88);
  oarPivot.add(oarBlade);
  root.add(oarPivot);

  return {
    root,
    oarPivot,
    boatmanBody: boatman.body,
    lanternMat,
    pointLight,
    progress: 0,
    speed: 0.0155,
    wakeTimer: 0,
    phase,
  };
}

/**
 * Builds a colorful swimming Koi fish (锦鲤) with articulated tail fin.
 */
function createKoiFish(
  primaryColor: string,
  spotColor: string,
  scale: number
): { root: THREE.Group; tail: THREE.Object3D } {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    emissive: primaryColor,
    emissiveIntensity: 0.22,
    roughness: 0.28,
    metalness: 0.08,
  });
  const spotMat = new THREE.MeshStandardMaterial({
    color: spotColor,
    emissive: spotColor,
    emissiveIntensity: 0.16,
    roughness: 0.3,
  });

  // Streamlined fish body along +Z forward
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), bodyMat);
  body.scale.set(0.55, 0.65, 2.2);
  root.add(body);

  // Koi saddle marking spot on dorsal back
  const spot = new THREE.Mesh(new THREE.SphereGeometry(0.068, 7, 5), spotMat);
  spot.scale.set(0.7, 0.55, 1.35);
  spot.position.set(0, 0.032, 0.03);
  root.add(spot);

  // Delicate pectoral fins
  const finGeom = new THREE.ConeGeometry(0.055, 0.14, 4);
  for (const sx of [-1, 1]) {
    const fin = new THREE.Mesh(finGeom, spotMat);
    fin.position.set(sx * 0.07, -0.01, 0.04);
    fin.rotation.z = sx * 1.2;
    fin.rotation.x = -0.3;
    root.add(fin);
  }

  // Articulated caudal tail fin
  const tail = new THREE.Group();
  tail.position.set(0, 0, -0.2);
  const tailMesh = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.18, 4), spotMat);
  tailMesh.rotation.x = Math.PI / 2;
  tailMesh.scale.set(0.28, 1.0, 1.15);
  tailMesh.position.z = -0.08;
  tail.add(tailMesh);
  root.add(tail);

  return { root, tail };
}

/**
 * Builds a graceful white Chinese Crane (白鹤) with articulated flapping wings.
 */
function createWhiteCrane(isFlying: boolean): {
  root: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  neck: THREE.Group;
} {
  const root = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8f6f0', roughness: 0.6 });
  const blackMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.7 });
  const redCrownMat = new THREE.MeshStandardMaterial({ color: '#d43628', roughness: 0.5 });
  const beakMat = new THREE.MeshStandardMaterial({ color: '#d6a444', roughness: 0.5 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), whiteMat);
  body.scale.set(0.75, 0.72, 1.45);
  root.add(body);

  const tailTip = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 6), blackMat);
  tailTip.rotation.x = -Math.PI / 2;
  tailTip.position.set(0, 0.01, -0.24);
  root.add(tailTip);

  // Slender curving neck + red-crowned head + beak
  const neck = new THREE.Group();
  neck.position.set(0, 0.05, 0.16);
  const neckCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.28, 6), whiteMat);
  neckCyl.position.set(0, isFlying ? 0.02 : 0.14, isFlying ? 0.14 : 0.03);
  neckCyl.rotation.x = isFlying ? Math.PI * 0.44 : 0.15;
  neck.add(neckCyl);

  const headPos = isFlying
    ? new THREE.Vector3(0, 0.04, 0.29)
    : new THREE.Vector3(0, 0.29, 0.06);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.044, 7, 6), whiteMat);
  head.position.copy(headPos);
  neck.add(head);

  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), redCrownMat);
  crown.position.copy(headPos).add(new THREE.Vector3(0, 0.034, 0));
  neck.add(crown);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.12, 5), beakMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.copy(headPos).add(new THREE.Vector3(0, -0.004, 0.085));
  neck.add(beak);
  root.add(neck);

  // Articulated Wings
  const leftWing = new THREE.Group();
  leftWing.position.set(-0.08, 0.04, 0.02);
  const rightWing = new THREE.Group();
  rightWing.position.set(0.08, 0.04, 0.02);

  if (isFlying) {
    const buildWing = (side: -1 | 1) => {
      const wg = new THREE.Group();
      const inner = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.18), whiteMat);
      inner.position.set(side * 0.18, 0, 0);
      wg.add(inner);
      const outer = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.14), blackMat);
      outer.position.set(side * 0.46, 0, -0.03);
      wg.add(outer);
      return wg;
    };
    leftWing.add(buildWing(-1));
    rightWing.add(buildWing(1));
  } else {
    // Slender standing crane legs
    for (const sx of [-0.045, 0.045]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.01, 0.34, 5), blackMat);
      leg.position.set(sx, -0.2, 0);
      root.add(leg);
    }
  }

  root.add(leftWing, rightWing);
  return { root, leftWing, rightWing, neck };
}

export function buildLivingWorld(): LivingWorldSystem {
  const group = new THREE.Group();
  group.name = 'LivingWorld';

  const rand = createRng(99812);

  // ============================================================================
  // 1. THREE ANIMATED JIANGNAN SAMPAN BOATS (乌篷船)
  // ============================================================================
  const boats: BoatAgent[] = [];
  const boatStarts = [0.02, 0.35, 0.69];
  boatStarts.forEach((prog, idx) => {
    const boat = createSampanBoat(idx === 0, idx * 2.1);
    boat.progress = prog;
    boat.speed = 0.0145 + idx * 0.0008;
    group.add(boat.root);
    boats.push(boat);
  });

  // ============================================================================
  // 2. TWENTY-TWO SWIMMING KOI FISH (锦鲤) WITH CLICK ATTRACTION
  // ============================================================================
  const koiList: KoiAgent[] = [];
  const koiPalettes: [string, string][] = [
    ['#f25129', '#fff6ec'], // Kohaku Red-White
    ['#f5bc38', '#fff0b3'], // Yamabuki Gold
    ['#fff8f2', '#df3822'], // Tancho White-Red
    ['#f07c29', '#23201e'], // Sanke Orange-Ink
    ['#ffdf68', '#f07024'], // Sunset Gold
  ];

  // Home pond centers where koi naturally congregate
  const koiHomes: [number, number, number][] = [
    [7.4, 2.2, 2.2],
    [7.2, 5.8, 2.3],
    [1.8, -0.6, 2.4],
    [-6.6, -3.9, 1.5],
    [-7.8, 3.6, 1.8],
    [4.4, 8.6, 1.8],
  ];

  for (let i = 0; i < 22; i++) {
    const [hx, hz, rad] = koiHomes[i % koiHomes.length];
    const [c1, c2] = koiPalettes[i % koiPalettes.length];
    const { root, tail } = createKoiFish(c1, c2, 0.92 + rand() * 0.45);
    const a = rand() * Math.PI * 2;
    const r = rand() * rad * 0.65;
    let kx = hx + Math.cos(a) * r;
    let kz = hz + Math.sin(a) * r;
    if (getWaterSDF(kx, kz) > -0.3) {
      kx = hx;
      kz = hz;
    }
    const ky = WATER_LEVEL - 0.16 - rand() * 0.18;
    root.position.set(kx, ky, kz);
    group.add(root);

    koiList.push({
      root,
      tail,
      x: kx,
      z: kz,
      y: ky,
      angle: rand() * Math.PI * 2,
      speed: 0.48 + rand() * 0.34,
      homeX: hx,
      homeZ: hz,
      orbitRadius: rad,
      phase: rand() * 6.28,
      turnTimer: 1 + rand() * 3,
      desiredAngle: rand() * Math.PI * 2,
    });
  }

  let koiAttractPos: THREE.Vector2 | null = null;
  let koiAttractTimer = 0;

  // ============================================================================
  // 3. STROLLING ANIMATED INHABITANTS (WALKERS ACROSS BRIDGES & PATHS)
  // ============================================================================
  const walkers: WalkerAgent[] = [];
  const walkerLanternMat = new THREE.MeshStandardMaterial({
    color: '#ff9038',
    emissive: '#ff6c1e',
    emissiveIntensity: 1.0,
  });

  const addWalker = (
    pts: [number, number][],
    closed: boolean,
    speed: number,
    style: Parameters<typeof createInhabitant>[0],
    startSeg = 0
  ) => {
    const rig = createInhabitant({ ...style, lanternMat: walkerLanternMat });
    const waypoints = pts.map(([x, z]) => new THREE.Vector2(x, z));
    const p0 = waypoints[startSeg % waypoints.length];
    rig.root.position.set(p0.x, getWalkableY(p0.x, p0.y), p0.y);
    group.add(rig.root);

    walkers.push({
      rig,
      waypoints,
      closed,
      segIdx: startSeg % waypoints.length,
      segT: 0.1,
      dir: 1,
      speed,
      pauseTimer: 0,
      walkPhase: rand() * 6.28,
      currentYaw: 0,
      hasParasol: style.parasol,
      hasHandLantern: style.handLantern,
    });
  };

  // Walker 1 & 2: Grand Imperial Axis strollers crossing BOTH arched stone bridges!
  const axisRoute: [number, number][] = [
    [-1.2, 12.9],
    [-1.2, 11.75],
    [-1.2, 9.65], // Crest of South Arch Bridge
    [-1.2, 7.55],
    [-1.2, 6.25],
    [1.45, 5.2],
    [1.45, 2.7],
    [-0.5, 1.45],
    [-0.5, -0.7], // Crest of Grand Moon Bridge!
    [-0.5, -2.85],
    [0.0, -3.35],
    [2.6, -3.55],
    [5.2, -4.15], // Right through the circular Moon Gate!
    [7.2, -5.8],
  ];
  addWalker(
    axisRoute,
    false,
    0.82,
    { robeColor: '#3f6a7d', trimColor: '#e6d3ad', hatStyle: 'scholarCap', scale: 0.92 },
    1
  );
  addWalker(
    axisRoute,
    false,
    0.74,
    { robeColor: '#c95e6a', trimColor: '#f7e7ce', hatStyle: 'hairpin', scale: 0.88 },
    8
  );

  // Walker 3: Graceful Lady with Spinning Red Oiled-Paper Parasol walking the Zigzag Lotus Bridge!
  addWalker(
    ZIGZAG_BRIDGE_POINTS,
    false,
    0.66,
    {
      robeColor: '#e0a9b4',
      trimColor: '#c84238',
      hatStyle: 'hairpin',
      parasol: true,
      scale: 0.9,
    },
    1
  );

  // Walker 4: Lantern-Bearer / Night Watchman patrolling the North Promenade & Zen Courtyard!
  addWalker(
    [
      [-3.7, -3.65],
      [-0.5, -3.15],
      [2.8, -3.65],
      [5.2, -4.15],
      [7.4, -5.9],
      [8.6, -9.0],
      [6.4, -7.8],
      [5.2, -4.15],
      [1.2, -3.35],
    ],
    true,
    0.72,
    {
      robeColor: '#2d3f54',
      trimColor: '#d9b56c',
      hatStyle: 'scholarCap',
      handLantern: true,
      scale: 0.92,
    },
    0
  );

  // Walker 5 & 6: Couple strolling around the South Pavilion Island & over the Moon Bridge!
  const islandLoop: [number, number][] = [
    [-0.5, 1.5],
    [-3.3, 2.7],
    [-4.0, 4.4],
    [-3.1, 6.2],
    [-1.2, 6.6],
    [1.6, 5.9],
    [2.1, 4.3],
    [1.5, 2.5],
  ];
  addWalker(
    islandLoop,
    true,
    0.68,
    { robeColor: '#568568', trimColor: '#ece0c4', hatStyle: 'topknot', scale: 0.9 },
    0
  );
  addWalker(
    islandLoop,
    true,
    0.68,
    { robeColor: '#d49a52', trimColor: '#fff0d2', hatStyle: 'hairpin', scale: 0.86 },
    7
  );

  // Walker 7: Villager strolling between Southern Paifang Plaza and Southwest Peach Orchard
  addWalker(
    [
      [-1.2, 12.2],
      [-4.2, 12.0],
      [-7.6, 11.4],
      [-9.2, 10.6],
    ],
    false,
    0.7,
    { robeColor: '#6d577c', trimColor: '#e8d7be', hatStyle: 'topknot', scale: 0.9 },
    0
  );

  // Walker 8: Visitor walking from Southern Plaza east toward the Zigzag Bridge shore
  addWalker(
    [
      [-0.6, 12.1],
      [3.5, 11.6],
      [7.4, 11.1],
      [10.2, 10.2],
    ],
    false,
    0.68,
    { robeColor: '#4c7b7d', trimColor: '#f2e6cf', hatStyle: 'strawHat', scale: 0.9 },
    1
  );

  // Walker 9: Scholar walking along North Pavilion upper apron steps
  addWalker(
    [
      [-2.1, -4.6],
      [-0.8, -4.2],
      [0.8, -4.2],
      [2.1, -4.6],
    ],
    false,
    0.52,
    { robeColor: '#d9cbb3', trimColor: '#58695d', hatStyle: 'scholarCap', fan: true, scale: 0.9 },
    0
  );

  // ============================================================================
  // 4. VIGNETTE DAILY-LIFE INHABITANTS (TAI CHI, WEIQI, GUQIN, FISHING, TEA)
  // ============================================================================
  // A. Two Scholars playing Weiqi (Go) inside the North Pavilion!
  const np = LANDMARKS.northPavilion;
  const goScholarA = createInhabitant({
    robeColor: '#eae3d2',
    trimColor: '#3f5a68',
    hatStyle: 'scholarCap',
    seated: true,
    scale: 0.88,
  });
  goScholarA.root.position.set(np.x - 0.56, np.y + 0.78, np.z - 0.05);
  goScholarA.root.rotation.y = Math.PI / 2;
  group.add(goScholarA.root);

  const goScholarB = createInhabitant({
    robeColor: '#465d52',
    trimColor: '#dfd1b4',
    hatStyle: 'topknot',
    seated: true,
    scale: 0.88,
  });
  goScholarB.root.position.set(np.x + 0.56, np.y + 0.78, np.z - 0.05);
  goScholarB.root.rotation.y = -Math.PI / 2;
  group.add(goScholarB.root);

  // B. Guqin Musician (抚琴雅士) playing on the South Pavilion lakeside veranda!
  const sp = LANDMARKS.southPavilion;
  const guqinTable = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.34, 0.72),
    new THREE.MeshStandardMaterial({ color: '#4d2a1c', roughness: 0.6 })
  );
  guqinTable.position.set(sp.x + 2.65, sp.y + 0.56, sp.z);
  group.add(guqinTable);
  const guqinInst = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.04, 0.62),
    new THREE.MeshStandardMaterial({ color: '#21130e', roughness: 0.35 })
  );
  guqinInst.position.set(sp.x + 2.65, sp.y + 0.75, sp.z);
  group.add(guqinInst);

  const musician = createInhabitant({
    robeColor: '#769a8f',
    trimColor: '#f5ebd8',
    hatStyle: 'hairpin',
    seated: true,
    scale: 0.9,
  });
  musician.root.position.set(sp.x + 2.28, sp.y + 0.42, sp.z);
  musician.root.rotation.y = Math.PI / 2;
  group.add(musician.root);

  // Two tea guests sitting on the South Pavilion curving lakeside Meirenkao bench
  const teaGuest1 = createInhabitant({
    robeColor: '#c76c52',
    trimColor: '#f5e2c4',
    hatStyle: 'topknot',
    seated: true,
    scale: 0.86,
  });
  teaGuest1.root.position.set(sp.x + 3.65, sp.y + 0.54, sp.z - 0.78);
  teaGuest1.root.rotation.y = -Math.PI * 0.65;
  group.add(teaGuest1.root);

  const teaGuest2 = createInhabitant({
    robeColor: '#4c6582',
    trimColor: '#eadbc0',
    hatStyle: 'scholarCap',
    seated: true,
    scale: 0.86,
  });
  teaGuest2.root.position.set(sp.x + 3.65, sp.y + 0.54, sp.z + 0.78);
  teaGuest2.root.rotation.y = -Math.PI * 0.35;
  group.add(teaGuest2.root);

  // C. Tai Chi Master (太极宗师) practicing slow flowing forms in the NE Zen Courtyard!
  const taiChiMaster = createInhabitant({
    robeColor: '#f2ece0',
    trimColor: '#3b4a54',
    hatStyle: 'topknot',
    scale: 0.96,
  });
  taiChiMaster.root.position.set(7.9, LANDMARKS.zenCourtyard.y, -7.75);
  taiChiMaster.root.rotation.y = -0.6;
  group.add(taiChiMaster.root);

  // D. Lakeside Fisherman (垂钓老翁) with bamboo fishing pole & bobbing float!
  const fishX = 3.25;
  const fishZ = 6.95;
  const fishY = getTerrainHeight(fishX, fishZ);
  const fisherman = createInhabitant({
    robeColor: '#6b6557',
    trimColor: '#3a3731',
    hatStyle: 'strawHat',
    seated: true,
    scale: 0.9,
  });
  fisherman.root.position.set(fishX, fishY + 0.04, fishZ);
  fisherman.root.rotation.y = Math.PI * 0.35;
  group.add(fisherman.root);

  const rodPivot = new THREE.Group();
  rodPivot.position.set(0.06, 0.35, 0.14);
  const rodCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.38, 0.68),
    new THREE.Vector3(0, 0.42, 1.38),
  ]);
  const rodMesh = new THREE.Mesh(
    new THREE.TubeGeometry(rodCurve, 10, 0.011, 5, false),
    new THREE.MeshStandardMaterial({ color: '#8a7a42', roughness: 0.7 })
  );
  rodPivot.add(rodMesh);
  // Silk fishing line dropping into water
  const lineMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.004, 0.004, 1.05, 4),
    new THREE.MeshBasicMaterial({ color: '#e8e4d8', transparent: true, opacity: 0.65 })
  );
  lineMesh.position.set(0, -0.1, 1.38);
  rodPivot.add(lineMesh);
  // Red-white bobber float on the water surface
  const bobber = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 7, 6),
    new THREE.MeshStandardMaterial({ color: '#e03c28', roughness: 0.4 })
  );
  bobber.position.set(0, -0.62, 1.38);
  rodPivot.add(bobber);
  fisherman.body.add(rodPivot);

  // E. Two Playful Children watching Koi & waving near the Grand Moon Bridge!
  const child1 = createInhabitant({
    robeColor: '#d95342',
    trimColor: '#f5d27a',
    hatStyle: 'childBuns',
    scale: 0.72,
  });
  child1.root.position.set(-1.55, getTerrainHeight(-1.55, 1.65), 1.65);
  child1.root.rotation.y = Math.PI * 0.92;
  group.add(child1.root);

  const child2 = createInhabitant({
    robeColor: '#569c7c',
    trimColor: '#fff0ca',
    hatStyle: 'childBuns',
    scale: 0.68,
  });
  child2.root.position.set(-1.92, getTerrainHeight(-1.92, 1.85), 1.85);
  child2.root.rotation.y = Math.PI * 0.85;
  group.add(child2.root);

  // F. Waterfall Contemplator waving a paper folding fan (观瀑高士)
  const wfX = -4.95;
  const wfZ = -5.15;
  const wfScholar = createInhabitant({
    robeColor: '#cfd8d4',
    trimColor: '#3f5a5c',
    hatStyle: 'scholarCap',
    fan: true,
    scale: 0.92,
  });
  wfScholar.root.position.set(wfX, getTerrainHeight(wfX, wfZ), wfZ);
  wfScholar.root.rotation.y = -Math.PI * 0.62;
  group.add(wfScholar.root);

  // G. Two Friends having tea beneath the Southwest Peach Blossoms
  const swX = -10.1;
  const swZ = 10.75;
  const swY = getTerrainHeight(swX, swZ);
  const peachFriend1 = createInhabitant({
    robeColor: '#c97890',
    trimColor: '#f8ead8',
    hatStyle: 'hairpin',
    seated: true,
    scale: 0.88,
  });
  peachFriend1.root.position.set(swX + Math.cos(0.4) * 0.68, swY + 0.14, swZ + Math.sin(0.4) * 0.68);
  peachFriend1.root.rotation.y = -Math.PI * 0.62;
  group.add(peachFriend1.root);

  const peachFriend2 = createInhabitant({
    robeColor: '#52786a',
    trimColor: '#eadbc0',
    hatStyle: 'topknot',
    seated: true,
    scale: 0.88,
  });
  peachFriend2.root.position.set(
    swX + Math.cos(0.4 + (Math.PI * 2) / 3) * 0.68,
    swY + 0.14,
    swZ + Math.sin(0.4 + (Math.PI * 2) / 3) * 0.68
  );
  peachFriend2.root.rotation.y = Math.PI * 0.25;
  group.add(peachFriend2.root);

  // H. Landscape Painter by a tiny wooden easel near the Moon Gate
  const painterX = 6.95;
  const painterZ = -5.45;
  const painterY = LANDMARKS.zenCourtyard.y;
  const painter = createInhabitant({
    robeColor: '#6f5c4e',
    trimColor: '#e5d4b2',
    hatStyle: 'topknot',
    scale: 0.9,
  });
  painter.root.position.set(painterX, painterY, painterZ);
  painter.root.rotation.y = -Math.PI * 0.72;
  group.add(painter.root);

  const easel = new THREE.Group();
  easel.position.set(painterX - 0.35, painterY, painterZ - 0.25);
  easel.rotation.y = -Math.PI * 0.72;
  const easelBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.44, 0.03),
    new THREE.MeshStandardMaterial({ color: '#f3ead4', roughness: 0.8 })
  );
  easelBoard.position.set(0, 0.56, 0);
  easelBoard.rotation.x = -0.2;
  easel.add(easelBoard);
  for (const sx of [-0.14, 0.14]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.78, 5),
      new THREE.MeshStandardMaterial({ color: '#5c3b28' })
    );
    leg.position.set(sx, 0.38, 0.04);
    leg.rotation.x = -0.14;
    easel.add(leg);
  }
  group.add(easel);

  // ============================================================================
  // 5. GRACEFUL WHITE CRANES (白鹤) — 1 Perched + 2 Soaring Overhead!
  // ============================================================================
  const perchedCrane = createWhiteCrane(false);
  const pcX = LANDMARKS.lotusIslet.x - 0.65;
  const pcZ = LANDMARKS.lotusIslet.z - 0.28;
  perchedCrane.root.position.set(pcX, getTerrainHeight(pcX, pcZ) + 0.36, pcZ);
  perchedCrane.root.rotation.y = -1.2;
  group.add(perchedCrane.root);

  const soaringCranes = [0, 1].map((idx) => {
    const crane = createWhiteCrane(true);
    crane.root.scale.setScalar(1.15);
    group.add(crane.root);
    return {
      ...crane,
      radiusX: 7.5 + idx * 2.2,
      radiusZ: 5.8 + idx * 1.6,
      centerX: -2.0 + idx * 2.5,
      centerZ: -4.5 + idx * 2.0,
      height: 8.6 + idx * 1.2,
      speed: 0.22 - idx * 0.035,
      phase: idx * 3.1,
    };
  });

  // Reusable vectors for boat motion & camera tracking
  const leadBoatPos = new THREE.Vector3();
  const leadBoatTan = new THREE.Vector3(0, 0, 1);
  const tmpPos = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();

  return {
    group,
    attractKoiTo(x, z) {
      koiAttractPos = new THREE.Vector2(x, z);
      koiAttractTimer = 6.5;
    },
    getLeadBoatPose() {
      return {
        position: leadBoatPos.clone(),
        tangent: leadBoatTan.clone(),
      };
    },
    update(time, dt, nightFactor, addRipple) {
      // --- 1. Update Sampan Boats ---
      boats.forEach((b, idx) => {
        b.progress = (b.progress + b.speed * dt) % 1;
        BOAT_CURVE.getPointAt(b.progress, tmpPos);
        BOAT_CURVE.getTangentAt(b.progress, tmpTan);

        // Gentle bobbing & roll on the Jade Canal
        const bob = Math.sin(time * 2.1 + b.phase) * 0.022;
        b.root.position.set(tmpPos.x, WATER_LEVEL - 0.04 + bob, tmpPos.z);

        const yaw = Math.atan2(tmpTan.x, tmpTan.z);
        b.root.rotation.set(
          Math.sin(time * 1.7 + b.phase) * 0.025,
          yaw,
          Math.cos(time * 1.5 + b.phase) * 0.042
        );

        // Stern oarsman smoothly sculling the oar (摇橹)
        const stroke = Math.sin(time * 2.6 + b.phase);
        b.oarPivot.rotation.y = stroke * 0.42;
        b.oarPivot.rotation.z = Math.cos(time * 2.6 + b.phase) * 0.14;
        b.boatmanBody.rotation.x = 0.08 + stroke * 0.12;
        b.boatmanBody.rotation.y = -stroke * 0.16;

        // Warm bow lantern glow scales smoothly into dusk & night
        b.lanternMat.emissiveIntensity = THREE.MathUtils.lerp(0.5, 2.5, nightFactor);
        if (b.pointLight) {
          b.pointLight.intensity = THREE.MathUtils.lerp(0.25, 3.8, Math.pow(nightFactor, 0.75));
        }

        // Periodic subtle wake ripple rings behind the stern
        b.wakeTimer += dt;
        if (b.wakeTimer > 1.35) {
          b.wakeTimer = 0;
          addRipple(tmpPos.x - tmpTan.x * 0.9, tmpPos.z - tmpTan.z * 0.9, 0.36);
        }

        if (idx === 0) {
          leadBoatPos.copy(b.root.position);
          leadBoatTan.copy(tmpTan).normalize();
        }
      });

      // --- 2. Update Swimming Koi Fish ---
      if (koiAttractTimer > 0) {
        koiAttractTimer -= dt;
        if (koiAttractTimer <= 0) koiAttractPos = null;
      }

      for (const koi of koiList) {
        koi.turnTimer -= dt;

        // Determine desired swimming heading (either attracted to user click or natural pond cruise)
        if (koiAttractPos && Math.hypot(koi.x - koiAttractPos.x, koi.z - koiAttractPos.y) < 6.5) {
          const dx = koiAttractPos.x - koi.x;
          const dz = koiAttractPos.y - koi.z;
          if (Math.hypot(dx, dz) > 0.55) {
            koi.desiredAngle = Math.atan2(dx, dz);
          } else {
            koi.desiredAngle += dt * 1.6;
          }
        } else {
          const distHome = Math.hypot(koi.x - koi.homeX, koi.z - koi.homeZ);
          if (distHome > koi.orbitRadius) {
            koi.desiredAngle = Math.atan2(koi.homeX - koi.x, koi.homeZ - koi.z);
          } else if (koi.turnTimer <= 0) {
            koi.desiredAngle = koi.angle + (Math.random() - 0.5) * 1.4;
            koi.turnTimer = 1.4 + Math.random() * 2.4;
          }
        }

        // Probe slightly ahead to stay cleanly inside deep water
        const lookX = koi.x + Math.sin(koi.angle) * 0.72;
        const lookZ = koi.z + Math.cos(koi.angle) * 0.72;
        if (getWaterSDF(lookX, lookZ) > -0.26) {
          koi.desiredAngle = Math.atan2(koi.homeX - koi.x, koi.homeZ - koi.z);
        }

        // Smooth angular steering
        let diff = koi.desiredAngle - koi.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        koi.angle += diff * Math.min(1, dt * 2.6);

        const spd = koiAttractPos && koiAttractTimer > 0 ? koi.speed * 1.55 : koi.speed;
        const nx = koi.x + Math.sin(koi.angle) * spd * dt;
        const nz = koi.z + Math.cos(koi.angle) * spd * dt;
        if (getWaterSDF(nx, nz) < -0.18) {
          koi.x = nx;
          koi.z = nz;
        } else {
          koi.angle += Math.PI * 0.65;
        }

        const wag = Math.sin(time * (6.2 + spd * 3.0) + koi.phase);
        koi.root.position.set(koi.x, koi.y + Math.sin(time * 1.4 + koi.phase) * 0.025, koi.z);
        koi.root.rotation.y = koi.angle + wag * 0.08;
        koi.tail.rotation.y = -wag * 0.58;
      }

      // --- 3. Update Strolling Walkers ---
      walkerLanternMat.emissiveIntensity = THREE.MathUtils.lerp(0.4, 2.4, nightFactor);

      for (const w of walkers) {
        if (w.pauseTimer > 0) {
          w.pauseTimer -= dt;
          // Subtle idle breathing & looking around while admiring the scenery
          w.rig.leftLeg.rotation.x *= 0.85;
          w.rig.rightLeg.rotation.x *= 0.85;
          w.rig.head.rotation.y = Math.sin(time * 1.5 + w.walkPhase) * 0.35;
          if (w.rig.parasol) w.rig.parasol.rotation.y += dt * 0.45;
          continue;
        }

        const currPt = w.waypoints[w.segIdx];
        const nextIdx = w.closed
          ? (w.segIdx + 1) % w.waypoints.length
          : w.segIdx + w.dir;
        const nextPt = w.waypoints[nextIdx];
        const segDist = Math.max(0.01, currPt.distanceTo(nextPt));

        w.segT += (w.speed * dt) / segDist;
        if (w.segT >= 1) {
          w.segT = 0;
          if (w.closed) {
            w.segIdx = nextIdx;
          } else {
            w.segIdx = nextIdx;
            if (w.segIdx === w.waypoints.length - 1) {
              w.dir = -1;
              w.pauseTimer = 1.6 + Math.random() * 2.2;
            } else if (w.segIdx === 0) {
              w.dir = 1;
              w.pauseTimer = 1.6 + Math.random() * 2.2;
            }
          }
          // Occasional brief scenic pause at waypoints
          if (Math.random() < 0.2) {
            w.pauseTimer = 1.2 + Math.random() * 1.8;
          }
        }

        const pA = w.waypoints[w.segIdx];
        const nIdx = w.closed
          ? (w.segIdx + 1) % w.waypoints.length
          : Math.max(0, Math.min(w.waypoints.length - 1, w.segIdx + w.dir));
        const pB = w.waypoints[nIdx];

        const wx = THREE.MathUtils.lerp(pA.x, pB.x, w.segT);
        const wz = THREE.MathUtils.lerp(pA.y, pB.y, w.segT);
        const wy = getWalkableY(wx, wz);

        w.walkPhase += dt * w.speed * 8.2;
        const stride = Math.sin(w.walkPhase);
        const bob = Math.abs(Math.cos(w.walkPhase)) * 0.026;

        w.rig.root.position.set(wx, wy + bob, wz);

        const targetYaw = Math.atan2(pB.x - pA.x, pB.y - pA.y);
        let dYaw = targetYaw - w.currentYaw;
        while (dYaw > Math.PI) dYaw -= Math.PI * 2;
        while (dYaw < -Math.PI) dYaw += Math.PI * 2;
        w.currentYaw += dYaw * Math.min(1, dt * 6.5);
        w.rig.root.rotation.y = w.currentYaw;

        // Articulated stride & sleeve swing
        w.rig.leftLeg.rotation.x = stride * 0.55;
        w.rig.rightLeg.rotation.x = -stride * 0.55;
        w.rig.leftArm.rotation.x = -stride * 0.42;
        if (!w.hasParasol && !w.hasHandLantern) {
          w.rig.rightArm.rotation.x = stride * 0.42;
        }
        w.rig.head.rotation.y = Math.sin(time * 0.8 + w.walkPhase * 0.2) * 0.12;
        if (w.rig.parasol) {
          w.rig.parasol.rotation.y += dt * 0.65;
        }
        if (w.rig.handLantern) {
          w.rig.handLantern.position.x = Math.sin(w.walkPhase) * 0.022;
        }
      }

      // --- 4. Update Vignette Inhabitant Animations ---
      // Tai Chi Master: slow meditative flowing choreography!
      const tc = time * 0.62;
      taiChiMaster.body.position.y = Math.sin(tc * 2) * 0.025;
      taiChiMaster.body.rotation.y = Math.sin(tc) * 0.42;
      taiChiMaster.leftArm.rotation.x = -0.95 + Math.sin(tc) * 0.55;
      taiChiMaster.leftArm.rotation.z = -0.35 + Math.cos(tc) * 0.3;
      taiChiMaster.rightArm.rotation.x = -0.95 + Math.cos(tc) * 0.55;
      taiChiMaster.rightArm.rotation.z = 0.35 - Math.sin(tc) * 0.3;
      taiChiMaster.head.rotation.y = Math.sin(tc) * 0.22;

      // Two Weiqi (Go) Scholars inside North Pavilion
      const goTurn = Math.sin(time * 0.85);
      goScholarA.rightArm.rotation.x = -0.65 + Math.max(0, goTurn) * -0.55;
      goScholarA.head.rotation.x = 0.18 + Math.sin(time * 1.2) * 0.08;
      goScholarB.rightArm.rotation.x = -0.65 + Math.max(0, -goTurn) * -0.55;
      goScholarB.head.rotation.x = 0.18 + Math.cos(time * 1.1) * 0.08;

      // Guqin Musician strumming gracefully on South Pavilion deck
      musician.body.rotation.z = Math.sin(time * 1.35) * 0.07;
      musician.head.rotation.x = 0.15 + Math.sin(time * 1.9) * 0.06;
      musician.leftArm.rotation.x = -0.95 + Math.sin(time * 2.4) * 0.15;
      musician.rightArm.rotation.x = -0.95 + Math.cos(time * 3.1) * 0.2;

      // Lakeside Tea Guests chatting gently
      teaGuest1.head.rotation.y = 0.35 + Math.sin(time * 1.4) * 0.2;
      teaGuest2.head.rotation.y = -0.35 + Math.cos(time * 1.3) * 0.2;
      peachFriend1.head.rotation.y = Math.sin(time * 1.1) * 0.22;
      peachFriend2.rightArm.rotation.x = -0.45 + Math.sin(time * 0.9) * 0.25;

      // Fisherman gently bobbing rod & float
      rodPivot.rotation.x = Math.sin(time * 1.6) * 0.045;
      bobber.position.y = -0.62 + Math.sin(time * 3.4) * 0.025;

      // Children excitedly waving at Koi & Boats!
      child1.rightArm.rotation.x = -2.2 + Math.sin(time * 5.2) * 0.4;
      child1.body.position.y = Math.abs(Math.sin(time * 3.8)) * 0.04;
      child2.leftArm.rotation.x = -2.0 + Math.cos(time * 4.8) * 0.38;

      // Waterfall scholar waving folding fan
      wfScholar.rightArm.rotation.x = -0.9;
      wfScholar.rightArm.rotation.z = 0.25 + Math.sin(time * 3.8) * 0.25;

      // Landscape painter brushing gently
      painter.rightArm.rotation.x = -1.05 + Math.sin(time * 3.2) * 0.18;
      painter.rightArm.rotation.z = Math.cos(time * 2.1) * 0.14;

      // --- 5. Update White Cranes ---
      // Perched crane gracefully nodding/dipping neck occasionally
      const dip = Math.pow(Math.max(0, Math.sin(time * 0.55)), 4);
      perchedCrane.neck.rotation.x = dip * 0.65;
      perchedCrane.root.rotation.y = -1.2 + Math.sin(time * 0.35) * 0.18;

      // Soaring cranes circling serenely above the mountains & pavilions
      for (const sc of soaringCranes) {
        const theta = time * sc.speed + sc.phase;
        const cx = sc.centerX + Math.cos(theta) * sc.radiusX;
        const cz = sc.centerZ + Math.sin(theta) * sc.radiusZ;
        const cy = sc.height + Math.sin(theta * 2.0) * 0.45;
        sc.root.position.set(cx, cy, cz);

        const vx = -Math.sin(theta) * sc.radiusX;
        const vz = Math.cos(theta) * sc.radiusZ;
        sc.root.rotation.y = Math.atan2(vx, vz);
        sc.root.rotation.z = 0.16; // Graceful slight bank into turn

        // Rhythmic soaring wingbeats with occasional glides
        const flapCycle = Math.sin(time * 3.8 + sc.phase);
        const glideEnv = 0.45 + 0.55 * Math.max(0, Math.sin(time * 0.55 + sc.phase));
        const flap = flapCycle * 0.48 * glideEnv;
        sc.leftWing.rotation.z = flap;
        sc.rightWing.rotation.z = -flap;
      }
    },
  };
}
