import * as THREE from 'three';
import {
  LANDMARKS,
  WATER_LEVEL,
  createGrandWalkPath,
  createHuafangCurve,
  createLanternSkiffCurve,
  createRng,
  createSampanCurve,
  createSouthIslandPath,
  createWestShorePath,
  getTerrainHeight,
  isDeepWaterForKoi,
  type WalkWaypoint,
} from '../worldLayout';
import { createKoiTexture } from '../textures';
import { attachLanternHalo, type WorldMaterials } from '../materials';
import { buildHangingLantern } from './architecture';
import type { WaterSystem } from './waterSystem';
import type { MoodConfig } from '../moods';

export interface LivingWorldResult {
  group: THREE.Group;
  boatHitboxes: THREE.Object3D[];
  attractKoiTo(x: number, z: number, elapsed: number): void;
  spawnSkyLantern(origin?: THREE.Vector3, count?: number): void;
  applyMood(mood: MoodConfig): void;
  update(elapsed: number, dt: number): void;
}

interface PersonRig {
  root: THREE.Group;
  torso: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  phase: number;
  role: string;
  parasol?: THREE.Object3D;
}

/** Builds a charming stylized miniature Chinese inhabitant in traditional Hanfu robes (~0.62 units tall) */
function createPerson(
  robeHex: string,
  sashHex: string,
  mats: WorldMaterials,
  opts: {
    seated?: boolean;
    hat?: 'straw' | 'bun' | 'scholar' | 'none';
    parasolHex?: string;
    lantern?: boolean;
    fan?: boolean;
    broom?: boolean;
    scale?: number;
  } = {}
): PersonRig {
  const root = new THREE.Group();
  const s = opts.scale ?? 1.0;
  const robeMat = new THREE.MeshStandardMaterial({ color: robeHex, roughness: 0.72 });
  const sashMat = new THREE.MeshStandardMaterial({ color: sashHex, roughness: 0.65 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#efd0b4', roughness: 0.62 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#221d1a', roughness: 0.75 });

  // Lower flared Hanfu skirt
  const skirtH = opts.seated ? 0.16 : 0.28;
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.135, skirtH, 10), robeMat);
  skirt.position.y = opts.seated ? 0.08 : 0.14;
  skirt.castShadow = true;
  root.add(skirt);

  const torso = new THREE.Group();
  torso.position.y = skirtH;
  root.add(torso);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.09, 0.21, 9), robeMat);
  body.position.y = 0.1;
  body.castShadow = true;
  torso.add(body);

  // Contrasting silk sash belt
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.094, 0.042, 10), sashMat);
  belt.position.y = 0.015;
  torso.add(belt);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), skinMat);
  head.position.y = 0.28;
  head.castShadow = true;
  torso.add(head);

  // Hair / traditional headgear
  const hat = opts.hat ?? 'bun';
  if (hat === 'straw') {
    const straw = new THREE.Mesh(
      new THREE.ConeGeometry(0.19, 0.09, 12),
      new THREE.MeshStandardMaterial({ color: '#c8a76d', roughness: 0.85 })
    );
    straw.position.y = 0.35;
    straw.castShadow = true;
    torso.add(straw);
  } else if (hat === 'scholar') {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.078, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat);
    hair.position.y = 0.29;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.055, 0.13), hairMat);
    cap.position.y = 0.36;
    torso.add(hair, cap);
  } else {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.078, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hair.position.y = 0.29;
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), hairMat);
    bun.position.set(0, 0.35, -0.025);
    torso.add(hair, bun);
  }

  // Wide flowing Hanfu sleeves / arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.09, 0.17, 0);
  const lSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.048, 0.18, 7), robeMat);
  lSleeve.position.y = -0.08;
  leftArm.add(lSleeve);
  torso.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.09, 0.17, 0);
  const rSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.048, 0.18, 7), robeMat);
  rSleeve.position.y = -0.08;
  rightArm.add(rSleeve);
  torso.add(rightArm);

  let parasol: THREE.Object3D | undefined;
  if (opts.parasolHex) {
    parasol = new THREE.Group();
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.42, 5), mats.darkWood);
    stick.position.y = 0.12;
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.085, 10),
      new THREE.MeshStandardMaterial({ color: opts.parasolHex, roughness: 0.55, side: THREE.DoubleSide })
    );
    canopy.position.y = 0.34;
    canopy.castShadow = true;
    parasol.add(stick, canopy);
    parasol.position.set(0, -0.08, 0.05);
    parasol.rotation.x = -0.18;
    rightArm.add(parasol);
  }

  if (opts.lantern) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 4), mats.darkWood);
    pole.position.set(0, -0.12, 0.1);
    pole.rotation.x = Math.PI * 0.42;
    const lan = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), mats.lanternWarmPaper);
    lan.position.set(0, -0.15, 0.2);
    const halo = attachLanternHalo(lan, mats, 0.44, 0.5, Math.random() * 6, '#ffc066');
    halo.position.set(0, 0, 0);
    rightArm.add(pole, lan);
  }

  if (opts.fan) {
    const fan = new THREE.Mesh(
      new THREE.CircleGeometry(0.11, 8, 0, Math.PI * 0.8),
      new THREE.MeshStandardMaterial({ color: '#f5efe2', roughness: 0.5, side: THREE.DoubleSide })
    );
    fan.position.set(0.02, -0.14, 0.08);
    fan.rotation.y = Math.PI * 0.5;
    rightArm.add(fan);
  }

  if (opts.broom) {
    const bStick = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.52, 5), mats.bambooCulm);
    bStick.position.set(0, -0.12, 0.08);
    bStick.rotation.x = 0.55;
    const bHead = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.14, 6), new THREE.MeshStandardMaterial({ color: '#c8a862', roughness: 0.9 }));
    bHead.position.set(0, -0.32, 0.2);
    bHead.rotation.x = 0.55;
    rightArm.add(bStick, bHead);
  }

  root.scale.setScalar(s);
  return { root, torso, leftArm, rightArm, phase: Math.random() * Math.PI * 2, role: 'idle', parasol };
}

/** Builds a smooth closed path object from waypoints for walking loops */
function createWalkSpline(waypoints: WalkWaypoint[]): {
  curve: THREE.CatmullRomCurve3;
  explicitYs: Array<number | undefined>;
} {
  const pts = waypoints.map((w) => {
    const y = w.y !== undefined ? w.y : getTerrainHeight(w.x, w.z) + 0.02;
    return new THREE.Vector3(w.x, y, w.z);
  });
  return {
    curve: new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.35),
    explicitYs: waypoints.map((w) => w.y),
  };
}

/** Builds an ornate Chinese Pleasure Boat (画舫) */
function createHuafangBoat(mats: WorldMaterials): {
  group: THREE.Group;
  oarPivot: THREE.Group;
  hitbox: THREE.Object3D;
} {
  const g = new THREE.Group();
  g.name = 'HuafangPleasureBoat';

  // Tapered upturned wooden hull shape extruded vertically
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-1.12, 0);
  hullShape.quadraticCurveTo(-0.78, 0.42, 0, 0.46);
  hullShape.quadraticCurveTo(0.78, 0.42, 1.12, 0);
  hullShape.quadraticCurveTo(0.78, -0.42, 0, -0.46);
  hullShape.quadraticCurveTo(-0.78, -0.42, -1.12, 0);

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.translate(0, 0.14, 0);
  const hull = new THREE.Mesh(hullGeo, mats.rosewood);
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // Subtle gold gunwale stripe & upturned bow/stern prows
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 6), mats.vermilion);
  bow.position.set(1.12, 0.28, 0);
  bow.rotation.z = -1.05;
  const stern = bow.clone();
  stern.position.set(-1.12, 0.28, 0);
  stern.rotation.z = 1.05;
  g.add(bow, stern);

  // Deck planking
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.06, 0.66), mats.warmWoodDeck);
  deck.position.y = 0.19;
  g.add(deck);

  // Ornate glowing wooden cabin with latticed sides
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.56, 0.56), mats.windowGlow);
  cabin.position.set(0.08, 0.5, 0);
  g.add(cabin);
  // Corner vermilion cabin posts
  for (const cx of [-0.4, 0.56]) {
    for (const cz of [-0.29, 0.29]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 0.62, 6), mats.vermilion);
      post.position.set(cx, 0.52, cz);
      g.add(post);
    }
  }
  // Curved arched double-slope jade cabin roof
  for (const sz of [-1, 1]) {
    const rSlope = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.065, 0.46), mats.roofJade);
    rSlope.position.set(0.08, 0.92, sz * 0.19);
    rSlope.rotation.x = sz * 0.42;
    rSlope.castShadow = true;
    g.add(rSlope);
  }
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.08, 0.09), mats.gold);
  ridge.position.set(0.08, 1.06, 0);
  g.add(ridge);

  // Hanging red silk bow & stern lanterns with glow halos!
  const lanBow = buildHangingLantern(mats, 0.085, 0.14, 0.5, true);
  lanBow.position.set(0.92, 0.78, 0);
  const bowPole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.65, 5), mats.darkWood);
  bowPole.position.set(0.86, 0.48, 0);
  bowPole.rotation.z = -0.22;

  const lanStern = buildHangingLantern(mats, 0.075, 0.12, 2.3, true);
  lanStern.position.set(-0.62, 0.88, 0);

  g.add(bowPole, lanBow, lanStern);

  // Tiny warm boat point light illuminating nearby water!
  const boatLight = new THREE.PointLight('#ffa64a', 2.8, 5.2, 1.8);
  boatLight.position.set(0.35, 0.62, 0);
  g.add(boatLight);
  mats.lanternHandles.push({ light: boatLight, baseIntensity: 2.3, phase: 0.9 });

  // Boatman standing at stern gently sculling oar (橹)
  const boatman = createPerson('#39566f', '#c9a66b', mats, { hat: 'straw', scale: 0.78 });
  boatman.root.position.set(-0.66, 0.22, 0);
  boatman.root.rotation.y = Math.PI * 0.5;
  g.add(boatman.root);

  const oarPivot = new THREE.Group();
  oarPivot.position.set(-0.78, 0.3, 0.16);
  const oarShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 1.05, 5), mats.warmWoodDeck);
  oarShaft.position.set(-0.42, -0.18, 0.18);
  oarShaft.rotation.z = -1.1;
  oarShaft.rotation.x = 0.25;
  oarPivot.add(oarShaft);
  g.add(oarPivot);

  // Tiny passenger admiring the view at the bow
  const guest = createPerson('#c95868', '#f2dfc0', mats, { hat: 'bun', fan: true, scale: 0.72 });
  guest.root.position.set(0.68, 0.22, -0.06);
  guest.root.rotation.y = Math.PI * 0.45;
  g.add(guest.root);

  const hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 1.25, 1.05),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitbox.position.y = 0.55;
  g.add(hitbox);

  return { group: g, oarPivot, hitbox };
}

/** Builds a classic dark-canopy bamboo awning Sampan (乌篷船) */
function createSampanBoat(mats: WorldMaterials): {
  group: THREE.Group;
  oarPivot: THREE.Group;
  hitbox: THREE.Object3D;
} {
  const g = new THREE.Group();
  g.name = 'SampanBoat';

  const hullShape = new THREE.Shape();
  hullShape.moveTo(-0.92, 0);
  hullShape.quadraticCurveTo(-0.55, 0.3, 0, 0.32);
  hullShape.quadraticCurveTo(0.55, 0.3, 0.92, 0);
  hullShape.quadraticCurveTo(0.55, -0.3, 0, -0.32);
  hullShape.quadraticCurveTo(-0.55, -0.3, -0.92, 0);
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03 });
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.translate(0, 0.12, 0);
  const hull = new THREE.Mesh(hullGeo, mats.darkWood);
  hull.castShadow = true;
  g.add(hull);

  // Arched black woven bamboo canopy (乌篷) running along X, arched skyward over +Y
  const canopy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.86, 12, 1, true, 0, Math.PI),
    new THREE.MeshStandardMaterial({ color: '#2b2c2d', roughness: 0.82, side: THREE.DoubleSide })
  );
  canopy.rotation.z = Math.PI / 2;
  canopy.scale.set(1.0, 1.0, 1.15);
  canopy.position.set(0.06, 0.14, 0);
  canopy.castShadow = true;
  g.add(canopy);

  // Warm bow lamp
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), mats.lanternWarmPaper);
  lamp.position.set(0.76, 0.28, 0);
  attachLanternHalo(lamp, mats, 0.5, 0.45, 1.4, '#ffbb66');
  g.add(lamp);

  // Standing boatman in conical straw hat
  const boatman = createPerson('#526e5c', '#2a2b2e', mats, { hat: 'straw', scale: 0.78 });
  boatman.root.position.set(-0.55, 0.16, 0);
  boatman.root.rotation.y = Math.PI * 0.5;
  g.add(boatman.root);

  const oarPivot = new THREE.Group();
  oarPivot.position.set(-0.62, 0.26, -0.15);
  const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.92, 5), mats.bambooCulm);
  oar.position.set(-0.32, -0.14, -0.14);
  oar.rotation.z = -1.15;
  oarPivot.add(oar);
  g.add(oarPivot);

  const hitbox = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 0.8), new THREE.MeshBasicMaterial({ visible: false }));
  hitbox.position.y = 0.4;
  g.add(hitbox);

  return { group: g, oarPivot, hitbox };
}

/** Builds a delicate Lotus Lantern Skiff (花灯船) drifting through the East Koi Pond */
function createLanternSkiff(mats: WorldMaterials): { group: THREE.Group; hitbox: THREE.Object3D } {
  const g = new THREE.Group();
  g.name = 'LanternSkiff';
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.82, 8), mats.rosewood);
  hull.rotation.z = Math.PI / 2;
  hull.scale.set(0.65, 1, 1.35);
  hull.position.y = 0.04;
  hull.castShadow = true;
  g.add(hull);

  for (const [lx, s] of [
    [-0.18, 0.95],
    [0.05, 1.15],
    [0.24, 0.88],
  ]) {
    const lotus = createLotusLanternMesh(mats, s);
    lotus.position.set(lx, 0.12, 0);
    g.add(lotus);
  }
  const hitbox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.6, 0.65), new THREE.MeshBasicMaterial({ visible: false }));
  hitbox.position.y = 0.25;
  g.add(hitbox);
  return { group: g, hitbox };
}

/** Builds a glowing floating river lotus lantern (河灯) */
function createLotusLanternMesh(mats: WorldMaterials, scale = 1.0): THREE.Group {
  const g = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({
    color: '#f7c1cf',
    emissive: '#ff8a6b',
    emissiveIntensity: 0.35,
    roughness: 0.5,
    side: THREE.DoubleSide,
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.13, 4), petalMat);
    p.position.set(Math.cos(a) * 0.065, 0.035, Math.sin(a) * 0.065);
    p.rotation.z = -Math.cos(a) * 0.88;
    p.rotation.x = Math.sin(a) * 0.88;
    g.add(p);
  }
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mats.lotusLanternCore);
  core.position.y = 0.065;
  g.add(core);
  const halo = attachLanternHalo(g, mats, 0.48, 0.45, Math.random() * 6.28, '#ffc575');
  halo.position.y = 0.08;
  g.scale.setScalar(scale);
  return g;
}

/** Builds a rising Kongming Wishing Sky Lantern (孔明灯) */
function createSkyLantern(mats: WorldMaterials): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.11, 0.36, 8, 1, true), mats.skyLanternPaper);
  body.position.y = 0.18;
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.18, 8), mats.skyLanternPaper);
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.36;
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), mats.lotusLanternCore);
  flame.position.y = 0.06;
  const halo = attachLanternHalo(g, mats, 1.05, 0.72, Math.random() * 6, '#ffbb66');
  halo.position.y = 0.18;
  g.add(body, top, flame);
  return g;
}

/** Builds a graceful articulated white Egret / Crane (白鹭) */
function createCrane(): { group: THREE.Group; wingL: THREE.Group; wingR: THREE.Group } {
  const g = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f7f5f0', roughness: 0.55 });
  const beakMat = new THREE.MeshStandardMaterial({ color: '#c89b44', roughness: 0.4 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), whiteMat);
  body.scale.set(0.75, 0.6, 1.9);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.28, 6), whiteMat);
  neck.rotation.x = Math.PI * 0.42;
  neck.position.set(0, 0.04, 0.28);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.14, 5), beakMat);
  beak.rotation.x = Math.PI * 0.5;
  beak.position.set(0, 0.08, 0.45);
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 4), beakMat);
  legs.rotation.x = Math.PI * 0.5;
  legs.position.set(0, -0.04, -0.32);

  const wingL = new THREE.Group();
  wingL.position.set(-0.08, 0.02, 0.04);
  const wl = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.02, 0.24), whiteMat);
  wl.position.set(-0.27, 0, -0.03);
  wingL.add(wl);

  const wingR = new THREE.Group();
  wingR.position.set(0.08, 0.02, 0.04);
  const wr = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.02, 0.24), whiteMat);
  wr.position.set(0.27, 0, -0.03);
  wingR.add(wr);

  g.add(body, neck, beak, legs, wingL, wingR);
  return { group: g, wingL, wingR };
}

export function buildLivingWorld(
  mats: WorldMaterials,
  water: WaterSystem,
  teaSpoutWorldPos: THREE.Vector3,
  incenseWorldPos: THREE.Vector3
): LivingWorldResult {
  const group = new THREE.Group();
  group.name = 'LivingWorld';
  const rng = createRng(6248);

  // =========================================================================
  // 1. THREE MOVING BOATS (画舫, 乌篷船, 花灯船)
  // =========================================================================
  const huafangCurve = createHuafangCurve();
  const sampanCurve = createSampanCurve();
  const skiffCurve = createLanternSkiffCurve();

  const huafang = createHuafangBoat(mats);
  const sampan = createSampanBoat(mats);
  const skiff = createLanternSkiff(mats);
  group.add(huafang.group, sampan.group, skiff.group);

  const boatHitboxes = [huafang.hitbox, sampan.hitbox, skiff.hitbox];
  const tmpPt = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();

  // =========================================================================
  // 2. 22 ANIMATED KOI FISH (Swimmers with undulating tails & attraction!)
  // =========================================================================
  const koiTextures = [0, 1, 2, 3].map((v) => createKoiTexture(v));
  const koiMats = koiTextures.map(
    (t) =>
      new THREE.MeshStandardMaterial({
        map: t,
        roughness: 0.35,
        metalness: 0.06,
      })
  );

  interface KoiAgent {
    pivot: THREE.Group;
    tail: THREE.Mesh;
    x: number;
    z: number;
    y: number;
    angle: number;
    speed: number;
    turnRate: number;
    phase: number;
  }

  const koiAgents: KoiAgent[] = [];
  const koiSeeds: Array<[number, number]> = [
    // Rich school right under Nine-Turn Zigzag Bridge & East Koi Pond
    [5.8, -0.4], [6.4, -1.0], [5.1, -1.5], [7.2, -0.2], [6.0, -2.0], [7.9, -1.4],
    [4.4, -0.6], [3.5, 0.2], [8.0, 0.5], [5.2, 0.9], [6.8, 1.5], [7.5, -2.5],
    // Under Moon Bridge & West Pool
    [-2.1, 0.1], [-0.2, 0.3], [-4.5, -0.6], [-5.8, -1.4], [-3.8, 0.4],
    // South moat in front of South Pavilion
    [1.8, 9.6], [-1.5, 9.7], [-4.5, 9.0], [4.2, 8.9], [-8.4, 5.2],
  ];

  koiSeeds.forEach(([kx, kz], i) => {
    const pivot = new THREE.Group();
    const kMat = koiMats[i % koiMats.length];
    const scale = 0.78 + rng() * 0.42;

    // Tapered streamlined body (+X nose)
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), kMat);
    body.scale.set(2.1, 0.55, 0.85);
    pivot.add(body);

    // Pectoral side fins
    for (const side of [-1, 1]) {
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 4), kMat);
      fin.rotation.x = side * Math.PI * 0.48;
      fin.rotation.z = 0.6;
      fin.scale.set(0.7, 1, 0.2);
      fin.position.set(0.08, -0.01, side * 0.11);
      pivot.add(fin);
    }

    // Swishing fanned caudal tail fin
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.24, 4), kMat);
    tail.rotation.z = -Math.PI * 0.5;
    tail.scale.set(0.32, 1.0, 1.0);
    tail.position.set(-0.24, 0, 0);
    pivot.add(tail);

    const depthY = -0.18 - rng() * 0.18;
    pivot.position.set(kx, depthY, kz);
    pivot.scale.setScalar(scale);
    group.add(pivot);

    koiAgents.push({
      pivot,
      tail,
      x: kx,
      z: kz,
      y: depthY,
      angle: rng() * Math.PI * 2,
      speed: 0.48 + rng() * 0.34,
      turnRate: 0,
      phase: rng() * Math.PI * 2,
    });
  });

  let koiAttractor: { x: number; z: number; until: number } | null = null;

  // =========================================================================
  // 3. 24 ANIMATED INHABITANTS (Strollers, Go, Guqin, Tea, Tai Chi, Painter...)
  // =========================================================================
  const walkers: Array<{
    rig: PersonRig;
    curve: THREE.CatmullRomCurve3;
    speed: number;
    offset: number;
  }> = [];
  const actors: PersonRig[] = [];

  const grandWalk = createWalkSpline(createGrandWalkPath());
  const westWalk = createWalkSpline(createWestShorePath());
  const southWalk = createWalkSpline(createSouthIslandPath());

  const walkerConfigs: Array<{
    curve: THREE.CatmullRomCurve3;
    speed: number;
    offset: number;
    robe: string;
    sash: string;
    hat: 'straw' | 'bun' | 'scholar';
    parasol?: string;
    lantern?: boolean;
    fan?: boolean;
  }> = [
    // Grand promenade walkers (across Moon Bridge, Zigzag Bridge, Moon Gate, East Arch Bridge!)
    { curve: grandWalk.curve, speed: 0.022, offset: 0.06, robe: '#df9ca8', sash: '#f7e5c6', hat: 'bun', parasol: '#efbcc8' },
    { curve: grandWalk.curve, speed: 0.02, offset: 0.36, robe: '#3d637d', sash: '#d9b574', hat: 'scholar', fan: true },
    { curve: grandWalk.curve, speed: 0.021, offset: 0.68, robe: '#e8dec6', sash: '#9a3a2f', hat: 'scholar', lantern: true },
    { curve: grandWalk.curve, speed: 0.019, offset: 0.85, robe: '#6c8d74', sash: '#f0dfbe', hat: 'bun' },
    // South Island promenade
    { curve: southWalk.curve, speed: 0.04, offset: 0.2, robe: '#b94e3f', sash: '#f2d38a', hat: 'bun', parasol: '#e59d52' },
    { curve: southWalk.curve, speed: 0.036, offset: 0.65, robe: '#4c5f82', sash: '#e6d8be', hat: 'scholar' },
    // Outer South & West shoreline strollers
    { curve: westWalk.curve, speed: 0.018, offset: 0.14, robe: '#d4a359', sash: '#4a3626', hat: 'straw' },
    { curve: westWalk.curve, speed: 0.016, offset: 0.52, robe: '#527c85', sash: '#efe2c6', hat: 'bun', lantern: true },
    { curve: westWalk.curve, speed: 0.017, offset: 0.79, robe: '#c8727c', sash: '#f7e9cf', hat: 'bun', parasol: '#f5ccd2' },
  ];

  walkerConfigs.forEach((wc, idx) => {
    const rig = createPerson(wc.robe, wc.sash, mats, {
      hat: wc.hat,
      parasolHex: wc.parasol,
      lantern: wc.lantern,
      fan: wc.fan,
    });
    rig.phase = idx * 1.1;
    group.add(rig.root);
    walkers.push({ rig, curve: wc.curve, speed: wc.speed, offset: wc.offset });
  });

  // Two Go players (对弈) seated at the stone Go table outside the Moon Gate
  const goY = getTerrainHeight(LANDMARKS.goTable.x, LANDMARKS.goTable.z);
  const goP1 = createPerson('#2e4b62', '#d7b46a', mats, { seated: true, hat: 'scholar' });
  goP1.root.position.set(LANDMARKS.goTable.x - 0.68, goY + 0.34, LANDMARKS.goTable.z - 0.68);
  goP1.root.rotation.y = Math.PI * 0.25;
  goP1.role = 'go_player_a';
  const goP2 = createPerson('#8b3e30', '#ebd7b0', mats, { seated: true, hat: 'scholar' });
  goP2.root.position.set(LANDMARKS.goTable.x + 0.68, goY + 0.34, LANDMARKS.goTable.z + 0.68);
  goP2.root.rotation.y = -Math.PI * 0.75;
  goP2.role = 'go_player_b';
  group.add(goP1.root, goP2.root);
  actors.push(goP1, goP2);

  // North Pavilion Guqin musician (lower story) & Fan-waving scholar (upper balcony!)
  const musician = createPerson('#688b82', '#e9d3a3', mats, { seated: true, hat: 'bun' });
  musician.root.position.set(LANDMARKS.northPavilion.x, LANDMARKS.northPavilion.y + 0.68, LANDMARKS.northPavilion.z - 0.35);
  musician.role = 'guqin';
  const balconyScholar = createPerson('#c8a258', '#3c2e21', mats, { hat: 'scholar', fan: true });
  balconyScholar.root.position.set(LANDMARKS.northPavilion.x + 0.36, LANDMARKS.northPavilion.y + 4.18, LANDMARKS.northPavilion.z + 1.48);
  balconyScholar.role = 'fan_wave';
  group.add(musician.root, balconyScholar.root);
  actors.push(musician, balconyScholar);

  // Two Tea drinkers inside South Pavilion (南阁)
  const teaA = createPerson('#c98692', '#f7ecd6', mats, { seated: true, hat: 'bun' });
  teaA.root.position.set(LANDMARKS.southPavilion.x - 0.62, LANDMARKS.southPavilion.y + 0.36, LANDMARKS.southPavilion.z + 0.35);
  teaA.root.rotation.y = Math.PI * 0.68;
  teaA.role = 'tea_a';
  const teaB = createPerson('#446552', '#e6cf99', mats, { seated: true, hat: 'scholar' });
  teaB.root.position.set(LANDMARKS.southPavilion.x + 0.62, LANDMARKS.southPavilion.y + 0.36, LANDMARKS.southPavilion.z + 0.35);
  teaB.root.rotation.y = -Math.PI * 0.68;
  teaB.role = 'tea_b';
  group.add(teaA.root, teaB.root);
  actors.push(teaA, teaB);

  // Two Koi feeders on Nine-Turn Zigzag Bridge!
  const feederA = createPerson('#e6b65a', '#b33f2e', mats, { hat: 'bun', scale: 0.88 });
  feederA.root.position.set(6.8, 0.6, -1.35);
  feederA.root.rotation.y = -0.3;
  feederA.role = 'feeder';
  const feederB = createPerson('#5c8a96', '#f2e0be', mats, { hat: 'scholar' });
  feederB.root.position.set(5.4, 0.6, -2.8);
  feederB.root.rotation.y = 0.5;
  feederB.role = 'feeder';
  group.add(feederA.root, feederB.root);
  actors.push(feederA, feederB);

  // Two synchronized Tai Chi practitioners (太极) beside the Bamboo Grove!
  const tcY = getTerrainHeight(LANDMARKS.taiChiCenter.x, LANDMARKS.taiChiCenter.z);
  const taiChiA = createPerson('#f0ebe0', '#3d695e', mats, { hat: 'bun' });
  taiChiA.root.position.set(LANDMARKS.taiChiCenter.x - 0.62, tcY, LANDMARKS.taiChiCenter.z);
  taiChiA.root.rotation.y = -0.35;
  taiChiA.role = 'taichi';
  const taiChiB = createPerson('#f0ebe0', '#8d4336', mats, { hat: 'scholar' });
  taiChiB.root.position.set(LANDMARKS.taiChiCenter.x + 0.62, tcY, LANDMARKS.taiChiCenter.z + 0.28);
  taiChiB.root.rotation.y = -0.35;
  taiChiB.role = 'taichi';
  group.add(taiChiA.root, taiChiB.root);
  actors.push(taiChiA, taiChiB);

  // Ferryman waving at the Timber Boat Dock
  const ferryman = createPerson('#4d6272', '#b99352', mats, { hat: 'straw' });
  ferryman.root.position.set(LANDMARKS.boatDock.x + 1.05, 0.75, LANDMARKS.boatDock.z + 0.1);
  ferryman.root.rotation.y = Math.PI * 0.5;
  ferryman.role = 'wave';
  group.add(ferryman.root);
  actors.push(ferryman);

  // Landscape Painter overlooking the Waterfall & Moon Bridge with miniature wooden easel!
  const painterX = -3.4;
  const painterZ = -4.25;
  const painterY = getTerrainHeight(painterX, painterZ);
  const painter = createPerson('#756696', '#e6d6b6', mats, { hat: 'scholar' });
  painter.root.position.set(painterX, painterY, painterZ);
  painter.root.rotation.y = -0.6;
  painter.role = 'paint';
  group.add(painter.root);
  actors.push(painter);

  const easel = new THREE.Group();
  easel.position.set(painterX - 0.34, painterY, painterZ + 0.28);
  easel.rotation.y = -0.6;
  const eBoard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.04), mats.inkScreen);
  eBoard.position.y = 0.58;
  eBoard.rotation.x = -0.22;
  const eLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.72, 5), mats.darkWood);
  eLeg.position.y = 0.34;
  easel.add(eBoard, eLeg);
  group.add(easel);

  // Gardener sweeping fallen cherry blossoms on South Island courtyard
  const sweeper = createPerson('#667c5c', '#c8a768', mats, { hat: 'straw', broom: true });
  sweeper.root.position.set(-2.35, LANDMARKS.southPavilion.y + 0.02, 5.65);
  sweeper.root.rotation.y = 1.1;
  sweeper.role = 'sweep';
  group.add(sweeper.root);
  actors.push(sweeper);

  // =========================================================================
  // 4. WHITE EGRETS / CRANES (2 Soaring + 1 Wading) & BUTTERFLIES
  // =========================================================================
  const soaringCranes = [createCrane(), createCrane()];
  soaringCranes.forEach((c) => {
    c.group.scale.setScalar(0.92);
    group.add(c.group);
  });

  // One graceful wading crane perched on a mossy boulder near East Pond reeds
  const wadingCrane = createCrane();
  wadingCrane.group.position.set(8.85, 0.14, 1.85);
  wadingCrane.group.rotation.y = -2.2;
  wadingCrane.group.scale.setScalar(0.8);
  wadingCrane.wingL.rotation.z = 0.55;
  wadingCrane.wingR.rotation.z = -0.55;
  group.add(wadingCrane.group);

  // 8 fluttering golden/blossom butterflies near lotuses in daylight
  const butterflies: Array<{ mesh: THREE.Mesh; base: THREE.Vector3; phase: number; radius: number }> = [];
  const bfMatA = new THREE.MeshBasicMaterial({ color: '#ffdf7e', side: THREE.DoubleSide });
  const bfMatB = new THREE.MeshBasicMaterial({ color: '#ffd0df', side: THREE.DoubleSide });
  for (let i = 0; i < 8; i++) {
    const bf = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.075), i % 2 === 0 ? bfMatA : bfMatB);
    const base = new THREE.Vector3(4.5 + rng() * 4.5, 0.48 + rng() * 0.6, -2.5 + rng() * 5.0);
    bf.position.copy(base);
    group.add(bf);
    butterflies.push({ mesh: bf, base, phase: rng() * Math.PI * 2, radius: 0.5 + rng() * 0.8 });
  }

  // =========================================================================
  // 5. PARTICLES: Drifting Blossom Petals, Fireflies, Tea Steam, Incense Smoke
  // =========================================================================
  // Drifting peach/cherry blossom petals (90 animated sprites)
  const petalCount = 90;
  const petalPositions = new Float32Array(petalCount * 3);
  const petalMeta = Array.from({ length: petalCount }, (_, i) => {
    const px = (rng() - 0.5) * 28;
    const py = 0.6 + rng() * 10.5;
    const pz = (rng() - 0.5) * 28;
    petalPositions[i * 3] = px;
    petalPositions[i * 3 + 1] = py;
    petalPositions[i * 3 + 2] = pz;
    return {
      fallSpeed: 0.38 + rng() * 0.34,
      driftX: 0.25 + rng() * 0.3,
      phase: rng() * Math.PI * 2,
    };
  });
  const petalGeo = new THREE.BufferGeometry();
  petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPositions, 3));
  const petalMat = new THREE.PointsMaterial({
    map: mats.petalTex,
    size: 0.3,
    transparent: true,
    opacity: 0.88,
    alphaTest: 0.08,
    depthWrite: false,
  });
  const petalPoints = new THREE.Points(petalGeo, petalMat);
  group.add(petalPoints);

  // Golden fireflies (萤火虫) pulsing over the ponds & bamboo grove at dusk/night!
  const ffCount = 48;
  const ffPositions = new Float32Array(ffCount * 3);
  const ffBases = Array.from({ length: ffCount }, (_, i) => {
    const x = (rng() - 0.5) * 24;
    const z = (rng() - 0.5) * 24;
    const y = Math.max(0.5, getTerrainHeight(x, z)) + 0.45 + rng() * 1.9;
    ffPositions[i * 3] = x;
    ffPositions[i * 3 + 1] = y;
    ffPositions[i * 3 + 2] = z;
    return { x, y, z, phase: rng() * Math.PI * 2, amp: 0.4 + rng() * 0.55 };
  });
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPositions, 3));
  const ffMat = new THREE.PointsMaterial({
    map: mats.glowSpriteTex,
    color: '#ffe477',
    size: 0.34,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ffPoints = new THREE.Points(ffGeo, ffMat);
  group.add(ffPoints);

  // Rising wisps: aromatic tea steam (South Pavilion) + incense smoke (North burner)
  const smokeWisps: Array<{ sprite: THREE.Sprite; origin: THREE.Vector3; phase: number; height: number; baseScale: number }> = [];
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.SpriteMaterial({
      map: mats.mistSpriteTex,
      color: '#f7f2e8',
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    group.add(sp);
    smokeWisps.push({ sprite: sp, origin: teaSpoutWorldPos, phase: i * 1.05, height: 0.95, baseScale: 0.28 });
  }
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.SpriteMaterial({
      map: mats.mistSpriteTex,
      color: '#e5dfd6',
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    group.add(sp);
    smokeWisps.push({ sprite: sp, origin: incenseWorldPos, phase: i * 0.85, height: 2.15, baseScale: 0.42 });
  }

  // Stylized drifting auspicious clouds (祥云) gliding high & wide behind the sky arc — never blocking the hero view!
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#ffd7b0',
    roughness: 0.92,
    metalness: 0.0,
    transparent: true,
    opacity: 0.52,
  });
  const clouds: Array<{ group: THREE.Group; baseAngle: number; radius: number; y: number; speed: number }> = [];
  for (let c = 0; c < 6; c++) {
    const cg = new THREE.Group();
    const puffs = 3 + (c % 2);
    for (let p = 0; p < puffs; p++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.88 + (p === 1 ? 0.34 : 0), 12, 10), cloudMat);
      m.scale.set(1.85, 0.36, 0.95);
      m.position.set((p - 1) * 1.35, p === 1 ? 0.22 : 0, (p % 2) * 0.22);
      cg.add(m);
    }
    group.add(cg);
    clouds.push({
      group: cg,
      baseAngle: Math.PI * 0.85 + (c / 6) * Math.PI * 1.3,
      radius: 26.5 + (c % 3) * 4.5,
      y: 12.6 + (c % 3) * 2.1,
      speed: 0.018 + rng() * 0.012,
    });
  }

  // =========================================================================
  // 6. FLOATING RIVER LOTUS LANTERNS (河灯) & KONGMING SKY LANTERNS (孔明灯)
  // =========================================================================
  const riverLanterns: Array<{ mesh: THREE.Group; baseX: number; baseZ: number; phase: number }> = [];
  const rlSpots: Array<[number, number]> = [
    [4.8, 0.2], [5.8, -0.8], [7.2, 0.4], [6.2, 1.2], [2.6, 0.6],
    [-3.2, 0.5], [-6.1, -0.2], [-2.5, 9.4], [2.2, 9.5], [4.9, 8.2],
    [-7.8, 5.2], [6.6, 4.4],
  ];
  rlSpots.forEach(([rx, rz], i) => {
    const rl = createLotusLanternMesh(mats, 0.92 + rng() * 0.25);
    rl.position.set(rx, WATER_LEVEL + 0.02, rz);
    group.add(rl);
    riverLanterns.push({ mesh: rl, baseX: rx, baseZ: rz, phase: i * 0.8 });
  });

  interface SkyLanternItem {
    group: THREE.Group;
    age: number;
    maxAge: number;
    vx: number;
    vz: number;
    vy: number;
    phase: number;
  }
  const skyLanterns: SkyLanternItem[] = [];
  let skyLanternAutoRate = 0.08;
  let autoSkyTimer = 0;

  const spawnSkyLantern = (origin?: THREE.Vector3, count = 1) => {
    for (let i = 0; i < count; i++) {
      if (skyLanterns.length > 26) {
        const old = skyLanterns.shift()!;
        group.remove(old.group);
      }
      const lan = createSkyLantern(mats);
      const start = origin
        ? origin.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.4, Math.random() * 0.5, (Math.random() - 0.5) * 1.4))
        : new THREE.Vector3((Math.random() - 0.5) * 10, 2.2 + Math.random() * 1.2, (Math.random() - 0.5) * 8);
      lan.position.copy(start);
      group.add(lan);
      skyLanterns.push({
        group: lan,
        age: 0,
        maxAge: 18 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 0.28,
        vz: (Math.random() - 0.5) * 0.24,
        vy: 0.72 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2,
      });
    }
  };

  // Seed 2 gentle wishing lanterns at startup so Golden Hour already glows with poetic motion!
  spawnSkyLantern(new THREE.Vector3(LANDMARKS.northPavilion.x, 7.6, LANDMARKS.northPavilion.z), 1);
  spawnSkyLantern(new THREE.Vector3(LANDMARKS.southPavilion.x + 1.5, 4.8, LANDMARKS.southPavilion.z), 1);

  let currentFireflyVis = 0.55;
  let currentMoodKey = 'golden';
  let feederRippleTimer = 0;

  return {
    group,
    boatHitboxes,
    attractKoiTo(x: number, z: number, elapsed: number): void {
      koiAttractor = { x, z, until: elapsed + 6.5 };
    },
    spawnSkyLantern,
    applyMood(mood: MoodConfig): void {
      currentMoodKey = mood.key;
      currentFireflyVis = mood.fireflyVisibility;
      skyLanternAutoRate = mood.skyLanternAutoRate;
      cloudMat.color.set(mood.cloudColor);
      cloudMat.opacity = mood.key === 'night' ? 0.26 : mood.key === 'morning' ? 0.76 : 0.68;
      // River lanterns shine subtly by day, magically at dusk & night!
      const showRL = mood.key === 'golden' || mood.key === 'night' ? 1.0 : 0.38;
      riverLanterns.forEach((rl) => {
        rl.mesh.scale.setScalar(0.8 + showRL * 0.22);
      });
    },
    update(elapsed: number, dt: number): void {
      // --- Boats ---
      const updateBoat = (
        curve: THREE.CatmullRomCurve3,
        obj: THREE.Group,
        speed: number,
        phaseOffset: number,
        bobAmp: number,
        wakeIdx: number
      ) => {
        const u = (elapsed * speed + phaseOffset) % 1;
        curve.getPointAt(u, tmpPt);
        curve.getTangentAt(u, tmpTan);
        obj.position.set(
          tmpPt.x,
          WATER_LEVEL + Math.sin(elapsed * 2.1 + phaseOffset * 8) * bobAmp,
          tmpPt.z
        );
        const yaw = Math.atan2(-tmpTan.z, tmpTan.x);
        obj.rotation.set(
          Math.sin(elapsed * 1.7 + phaseOffset * 5) * 0.025,
          yaw,
          Math.cos(elapsed * 1.4 + phaseOffset * 4) * 0.02
        );
        water.setBoatState(wakeIdx, tmpPt.x, tmpPt.z, tmpTan.x, tmpTan.z);
      };

      updateBoat(huafangCurve, huafang.group, 0.026, 0.03, 0.018, 0);
      huafang.oarPivot.rotation.y = Math.sin(elapsed * 2.8) * 0.34;

      updateBoat(sampanCurve, sampan.group, 0.032, 0.54, 0.022, 1);
      sampan.oarPivot.rotation.y = Math.sin(elapsed * 3.4 + 1.2) * 0.38;

      updateBoat(skiffCurve, skiff.group, 0.038, 0.22, 0.024, 2);

      // --- Koi fish smooth steering & attraction ---
      if (koiAttractor && elapsed > koiAttractor.until) {
        koiAttractor = null;
      }
      for (let i = 0; i < koiAgents.length; i++) {
        const k = koiAgents[i];
        // Look ahead to stay strictly inside deep water SDF
        const lookDist = 0.72;
        const fx = k.x + Math.cos(k.angle) * lookDist;
        const fz = k.z + Math.sin(k.angle) * lookDist;

        if (!isDeepWaterForKoi(fx, fz)) {
          // Steer toward whichever side has deeper water
          const leftOk = isDeepWaterForKoi(k.x + Math.cos(k.angle + 0.7) * lookDist, k.z + Math.sin(k.angle + 0.7) * lookDist);
          k.angle += (leftOk ? 1 : -1) * dt * 2.8;
        } else if (koiAttractor) {
          const dx = koiAttractor.x - k.x;
          const dz = koiAttractor.z - k.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.35 && dist < 8.5) {
            const targetAng = Math.atan2(dz, dx);
            let diff = targetAng - k.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            k.angle += Math.max(-2.6, Math.min(2.6, diff * 2.2)) * dt;
          }
        } else {
          k.turnRate += (Math.sin(elapsed * 0.7 + k.phase) * 0.9 - k.turnRate) * dt * 1.4;
          k.angle += k.turnRate * dt;
        }

        const nx = k.x + Math.cos(k.angle) * k.speed * dt;
        const nz = k.z + Math.sin(k.angle) * k.speed * dt;
        if (isDeepWaterForKoi(nx, nz)) {
          k.x = nx;
          k.z = nz;
        } else {
          k.angle += Math.PI * 0.45 * dt;
        }

        k.pivot.position.set(k.x, k.y + Math.sin(elapsed * 2.0 + k.phase) * 0.018, k.z);
        k.pivot.rotation.y = -k.angle;
        k.tail.rotation.y = Math.sin(elapsed * 7.8 + k.phase) * 0.38;
      }

      // --- Walking inhabitants ---
      for (const w of walkers) {
        const u = (elapsed * w.speed + w.offset) % 1;
        w.curve.getPointAt(u, tmpPt);
        w.curve.getTangentAt(u, tmpTan);
        const stride = elapsed * 6.5 + w.rig.phase;
        w.rig.root.position.set(tmpPt.x, tmpPt.y + Math.abs(Math.sin(stride)) * 0.022, tmpPt.z);
        w.rig.root.rotation.y = Math.atan2(tmpTan.x, tmpTan.z);
        w.rig.leftArm.rotation.x = Math.sin(stride) * 0.35;
        w.rig.rightArm.rotation.x = w.rig.parasol ? -0.35 : -Math.sin(stride) * 0.35;
        if (w.rig.parasol) {
          w.rig.parasol.rotation.y += dt * 0.45;
        }
      }

      // --- Stationary daily-life animations ---
      feederRippleTimer += dt;
      if (feederRippleTimer > 3.2) {
        feederRippleTimer = 0;
        water.addRipple(6.5, -1.75, elapsed, 0.55);
      }

      for (let i = 0; i < actors.length; i++) {
        const a = actors[i];
        const t = elapsed + a.phase;
        if (a.role === 'taichi') {
          const slow = Math.sin(elapsed * 0.72);
          const slow2 = Math.cos(elapsed * 0.72);
          a.torso.rotation.y = slow * 0.35;
          a.leftArm.rotation.x = -0.85 - slow * 0.48;
          a.leftArm.rotation.z = -0.25 + slow2 * 0.28;
          a.rightArm.rotation.x = -0.85 + slow * 0.48;
          a.rightArm.rotation.z = 0.25 + slow2 * 0.28;
          a.root.position.y = tcY + Math.sin(elapsed * 1.44) * 0.025;
        } else if (a.role === 'go_player_a' || a.role === 'go_player_b') {
          const turn = Math.sin(elapsed * 0.8 + (a.role === 'go_player_b' ? Math.PI : 0));
          a.torso.rotation.x = Math.max(0, turn) * 0.22;
          a.rightArm.rotation.x = -0.55 - Math.max(0, turn) * 0.55;
        } else if (a.role === 'guqin') {
          a.torso.rotation.x = 0.08 + Math.sin(t * 1.6) * 0.05;
          a.leftArm.rotation.x = -0.9 + Math.sin(t * 3.1) * 0.14;
          a.rightArm.rotation.x = -0.9 + Math.cos(t * 3.8) * 0.16;
        } else if (a.role === 'fan_wave') {
          a.rightArm.rotation.x = -0.85;
          a.rightArm.rotation.z = 0.2 + Math.sin(t * 3.4) * 0.35;
        } else if (a.role === 'tea_a' || a.role === 'tea_b') {
          const sip = Math.max(0, Math.sin(elapsed * 0.9 + a.phase));
          a.rightArm.rotation.x = -0.4 - sip * 0.72;
          a.torso.rotation.x = sip * 0.1;
        } else if (a.role === 'feeder') {
          const toss = Math.max(0, Math.sin(elapsed * 1.5 + a.phase));
          a.rightArm.rotation.x = -0.6 - toss * 0.85;
          a.torso.rotation.x = 0.12;
        } else if (a.role === 'wave') {
          a.rightArm.rotation.z = 1.65 + Math.sin(t * 3.2) * 0.35;
        } else if (a.role === 'paint') {
          a.rightArm.rotation.x = -0.95 + Math.sin(t * 2.6) * 0.22;
          a.rightArm.rotation.z = Math.cos(t * 1.8) * 0.18;
        } else if (a.role === 'sweep') {
          a.torso.rotation.y = Math.sin(elapsed * 2.2) * 0.28;
          a.rightArm.rotation.z = Math.sin(elapsed * 2.2) * 0.26;
        }
      }

      // --- Soaring Cranes ---
      soaringCranes.forEach((c, idx) => {
        const ang = elapsed * (0.24 - idx * 0.04) + idx * Math.PI;
        const rad = 8.4 + idx * 2.5;
        const y = 7.4 + idx * 1.35 + Math.sin(elapsed * 0.85 + idx) * 0.55;
        c.group.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad - 1.5);
        c.group.rotation.y = -ang;
        const flap = Math.sin(elapsed * 4.4 + idx * 2.1) * 0.42;
        c.wingL.rotation.z = flap;
        c.wingR.rotation.z = -flap;
      });

      // --- Butterflies (day & morning only) ---
      const bfShow = currentMoodKey !== 'night';
      for (const bf of butterflies) {
        bf.mesh.visible = bfShow;
        if (!bfShow) continue;
        const t = elapsed * 1.4 + bf.phase;
        bf.mesh.position.set(
          bf.base.x + Math.sin(t * 0.9) * bf.radius,
          bf.base.y + Math.sin(t * 2.2) * 0.22,
          bf.base.z + Math.cos(t * 0.75) * bf.radius
        );
        bf.mesh.rotation.y = Math.atan2(Math.cos(t * 0.9), -Math.sin(t * 0.75));
        bf.mesh.scale.x = 0.35 + Math.abs(Math.sin(elapsed * 16 + bf.phase)) * 0.65;
      }

      // --- Falling blossom petals ---
      const pAttr = petalGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < petalCount; i++) {
        const m = petalMeta[i];
        let x = pAttr.getX(i) + (Math.sin(elapsed * 0.8 + m.phase) * 0.28 + m.driftX * 0.35) * dt;
        let y = pAttr.getY(i) - m.fallSpeed * dt;
        let z = pAttr.getZ(i) + Math.cos(elapsed * 0.7 + m.phase) * 0.22 * dt;
        if (y < 0.15) {
          y = 9.5 + Math.random() * 2.2;
          x = (Math.random() - 0.5) * 26;
          z = (Math.random() - 0.5) * 26;
        }
        if (x > 15) x = -15;
        if (z > 15) z = -15;
        pAttr.setXYZ(i, x, y, z);
      }
      pAttr.needsUpdate = true;

      // --- Fireflies ---
      ffMat.opacity = currentFireflyVis * (0.68 + Math.sin(elapsed * 2.4) * 0.22);
      ffPoints.visible = currentFireflyVis > 0.04;
      if (ffPoints.visible) {
        const fAttr = ffGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < ffCount; i++) {
          const b = ffBases[i];
          fAttr.setXYZ(
            i,
            b.x + Math.sin(elapsed * 0.8 + b.phase) * b.amp,
            b.y + Math.sin(elapsed * 1.45 + b.phase * 1.3) * 0.26,
            b.z + Math.cos(elapsed * 0.65 + b.phase) * b.amp
          );
        }
        fAttr.needsUpdate = true;
      }

      // --- Rising Tea Steam & Incense Smoke ---
      for (const w of smokeWisps) {
        const t = ((elapsed * 0.35 + w.phase) % 1.0 + 1.0) % 1.0;
        w.sprite.position.set(
          w.origin.x + Math.sin(elapsed * 1.2 + w.phase) * 0.12 * t + t * 0.18,
          w.origin.y + t * w.height,
          w.origin.z + Math.cos(elapsed * 0.9 + w.phase) * 0.08 * t
        );
        const s = w.baseScale * (0.55 + t * 1.55);
        w.sprite.scale.set(s, s, 1);
        (w.sprite.material as THREE.SpriteMaterial).opacity = Math.sin(t * Math.PI) * 0.28;
      }

      // --- Drifting Stylized Clouds ---
      for (const c of clouds) {
        const ang = c.baseAngle + elapsed * c.speed;
        c.group.position.set(Math.cos(ang) * c.radius, c.y + Math.sin(elapsed * 0.4 + c.baseAngle) * 0.22, Math.sin(ang) * c.radius);
        c.group.rotation.y = -ang + Math.PI * 0.5;
      }

      // --- Floating River Lanterns bobbing gently ---
      for (const rl of riverLanterns) {
        rl.mesh.position.set(
          rl.baseX + Math.sin(elapsed * 0.45 + rl.phase) * 0.16,
          WATER_LEVEL + 0.02 + Math.sin(elapsed * 1.8 + rl.phase) * 0.015,
          rl.baseZ + Math.cos(elapsed * 0.38 + rl.phase) * 0.14
        );
        rl.mesh.rotation.y = elapsed * 0.15 + rl.phase;
      }

      // --- Rising Kongming Sky Lanterns ---
      if (skyLanternAutoRate > 0) {
        autoSkyTimer += dt;
        const interval = 1 / skyLanternAutoRate;
        if (autoSkyTimer > interval) {
          autoSkyTimer = 0;
          spawnSkyLantern(undefined, 1);
        }
      }
      for (let i = skyLanterns.length - 1; i >= 0; i--) {
        const sl = skyLanterns[i];
        sl.age += dt;
        if (sl.age >= sl.maxAge) {
          group.remove(sl.group);
          skyLanterns.splice(i, 1);
          continue;
        }
        sl.group.position.x += (sl.vx + Math.sin(elapsed * 0.9 + sl.phase) * 0.14) * dt;
        sl.group.position.y += sl.vy * dt;
        sl.group.position.z += (sl.vz + Math.cos(elapsed * 0.8 + sl.phase) * 0.12) * dt;
        sl.group.rotation.z = Math.sin(elapsed * 1.3 + sl.phase) * 0.08;
        const fade = sl.age > sl.maxAge - 4 ? Math.max(0, (sl.maxAge - sl.age) / 4) : 1;
        sl.group.scale.setScalar(0.35 + fade * 0.65);
      }
    },
  };
}
