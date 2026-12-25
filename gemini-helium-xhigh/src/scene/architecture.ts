import * as THREE from 'three';
import {
  LANDMARKS,
  getEastBridgeDeckY,
  getMoonBridgeDeckY,
  getTerrainHeight,
} from '../worldLayout';
import { attachLanternHalo, type WorldMaterials } from '../materials';

export interface ArchitectureResult {
  group: THREE.Group;
  northPavilionHitbox: THREE.Object3D;
  southPavilionHitbox: THREE.Object3D;
  pagodaHitbox: THREE.Object3D;
  teaSpoutWorldPos: THREE.Vector3;
  incenseWorldPos: THREE.Vector3;
  lanternTipPositions: THREE.Vector3[];
}

/**
 * Generates an authentic concave sweeping Chinese polygonal roof with upturned flared corners (飞檐翘角).
 */
function createCurvedRoofGeometry(
  sides: number,
  radiusTop: number,
  radiusOuter: number,
  height: number,
  upturn: number,
  flare: number,
  radialSteps = 12,
  segPerSide = 8
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const vertsPerRing = segPerSide + 1;
  const totalCols = sides * vertsPerRing;

  for (let s = 0; s < sides; s++) {
    const a0 = (s / sides) * Math.PI * 2 + Math.PI / sides;
    const a1 = ((s + 1) / sides) * Math.PI * 2 + Math.PI / sides;
    const c0 = new THREE.Vector2(Math.cos(a0), Math.sin(a0));
    const c1 = new THREE.Vector2(Math.cos(a1), Math.sin(a1));

    const sideBaseIndex = s * (radialSteps + 1) * vertsPerRing;

    for (let r = 0; r <= radialSteps; r++) {
      const t = r / radialSteps; // 0 = apex/top collar, 1 = eaves tip
      // Concave imperial sweep
      const baseY = height * Math.pow(1 - t, 1.56);
      const baseR = radiusTop + (radiusOuter - radiusTop) * Math.pow(t, 0.94);

      for (let k = 0; k <= segPerSide; k++) {
        const u = k / segPerSide; // 0..1 across one facet
        const dirX = c0.x + (c1.x - c0.x) * u;
        const dirZ = c0.y + (c1.y - c0.y) * u;

        // Emphasize upturned corner sweep cleanly at u=0 and u=1
        const cornerFactor = Math.pow(Math.abs(u * 2 - 1), 2.35);
        const rMult = 1.0 + flare * Math.pow(t, 2.15) * cornerFactor;
        const yLift = upturn * Math.pow(t, 2.45) * cornerFactor;

        positions.push(dirX * baseR * rMult, baseY + yLift, dirZ * baseR * rMult);
        // UV runs down slope so cylindrical tile ridges align radially from ridge to eave
        uvs.push(u * 1.4, t * 1.35);
      }
    }

    for (let r = 0; r < radialSteps; r++) {
      for (let k = 0; k < segPerSide; k++) {
        const i0 = sideBaseIndex + r * vertsPerRing + k;
        const i1 = i0 + 1;
        const i2 = i0 + vertsPerRing;
        const i3 = i2 + 1;
        // Outward-and-upward triangle winding for crisp lighting & bump maps
        indices.push(i0, i1, i2, i1, i3, i2);
      }
    }
  }
  void totalCols;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Builds sweeping curved corner hip ridges (垂脊) + upturned finial dragon tips */
function createRoofRidges(
  sides: number,
  radiusTop: number,
  radiusOuter: number,
  height: number,
  upturn: number,
  flare: number,
  mat: THREE.Material,
  finialMat: THREE.Material,
  thickness = 0.065
): { group: THREE.Group; cornerTips: THREE.Vector3[] } {
  const group = new THREE.Group();
  const cornerTips: THREE.Vector3[] = [];

  for (let s = 0; s < sides; s++) {
    const a = (s / sides) * Math.PI * 2 + Math.PI / sides;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const pts: THREE.Vector3[] = [];

    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const y = height * Math.pow(1 - t, 1.56) + upturn * Math.pow(t, 2.45) + thickness * 0.65;
      const rad = (radiusTop + (radiusOuter - radiusTop) * Math.pow(t, 0.94)) * (1 + flare * Math.pow(t, 2.15));
      pts.push(new THREE.Vector3(dx * rad, y, dz * rad));
    }

    const curve = new THREE.CatmullRomCurve3(pts);
    const ridgeMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, thickness, 6, false), mat);
    ridgeMesh.castShadow = true;
    group.add(ridgeMesh);

    // Upturned carved corner finial ornament (吻兽)
    const tip = pts[pts.length - 1];
    cornerTips.push(tip.clone());

    const finial = new THREE.Mesh(new THREE.ConeGeometry(thickness * 1.1, thickness * 4.2, 6), finialMat);
    finial.position.set(tip.x + dx * 0.05, tip.y + thickness * 1.35, tip.z + dz * 0.05);
    finial.rotation.z = -dx * 0.45;
    finial.rotation.x = dz * 0.45;
    group.add(finial);
  }
  return { group, cornerTips };
}

/** Builds a hanging traditional red silk palace lantern with cord, brass caps, tassel & glow halo */
export function buildHangingLantern(
  mats: WorldMaterials,
  radius = 0.14,
  cordLen = 0.24,
  phase = 0,
  addHalo = true
): THREE.Group {
  const g = new THREE.Group();
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, cordLen, 5), mats.darkWood);
  cord.position.y = -cordLen * 0.5;
  g.add(cord);

  const bodyY = -cordLen - radius * 0.95;
  const body = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 12), mats.lanternSilk);
  body.scale.set(1.0, 1.12, 1.0);
  body.position.y = bodyY;
  g.add(body);

  const capGeo = new THREE.CylinderGeometry(radius * 0.52, radius * 0.58, radius * 0.24, 10);
  const topCap = new THREE.Mesh(capGeo, mats.gold);
  topCap.position.y = bodyY + radius * 1.05;
  const botCap = new THREE.Mesh(capGeo, mats.gold);
  botCap.position.y = bodyY - radius * 1.05;
  g.add(topCap, botCap);

  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.028, radius * 1.15, 6), mats.vermilion);
  tassel.position.y = bodyY - radius * 1.65;
  g.add(tassel);

  if (addHalo) {
    const halo = attachLanternHalo(g, mats, radius * 5.4, 0.5, phase);
    halo.position.y = bodyY;
  }
  return g;
}

/** Traditional stone garden lantern (石灯笼) with flickering amber paper core */
function buildStoneLantern(mats: WorldMaterials, scale = 1.0, phase = 0): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.14, 6), mats.granite);
  base.position.y = 0.07;
  base.castShadow = true;
  base.receiveShadow = true;

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.52, 6), mats.granite);
  shaft.position.y = 0.4;
  shaft.castShadow = true;

  const platform = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.16, 0.12, 6), mats.granite);
  platform.position.y = 0.69;

  // Glowing core firebox
  const firebox = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 6), mats.stoneLanternCore);
  firebox.position.y = 0.86;

  // Stone corner posts framing the firebox
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.04), mats.granite);
    p.position.set(Math.cos(a) * 0.16, 0.86, Math.sin(a) * 0.16);
    g.add(p);
  }

  // Curved mini stone cap roof
  const capGeo = createCurvedRoofGeometry(6, 0.04, 0.38, 0.22, 0.07, 0.08, 4, 3);
  const cap = new THREE.Mesh(capGeo, mats.granite);
  cap.position.y = 0.96;
  cap.castShadow = true;

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), mats.granite);
  finial.position.y = 1.2;

  const halo = attachLanternHalo(g, mats, 0.72, 0.42, phase, '#ffaa55');
  halo.position.y = 0.86;

  g.add(base, shaft, platform, firebox, cap, finial);
  g.scale.setScalar(scale);
  return g;
}

/** Tiny dougong bracket cluster under pavilion eaves */
function addDougongRing(parent: THREE.Object3D, radius: number, y: number, sides: number, mats: WorldMaterials): void {
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
    const d = new THREE.Group();
    d.position.set(Math.cos(a) * radius, y, Math.sin(a) * radius);
    d.rotation.y = -a + Math.PI * 0.5;
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.26), mats.vermilion);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.36), mats.lintelPaint);
    b2.position.y = 0.09;
    const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.44), mats.gold);
    b3.position.y = 0.17;
    d.add(b1, b2, b3);
    parent.add(d);
  }
}

/** Builds a traditional arched polygonal balustrade rail segment between two 3D points */
function addRailSegment(
  parent: THREE.Object3D,
  p0: THREE.Vector3,
  p1: THREE.Vector3,
  height: number,
  mat: THREE.Material
): void {
  const dir = new THREE.Vector3().subVectors(p1, p0);
  const len = dir.length();
  const mid = new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5);
  const yaw = Math.atan2(dir.x, dir.z);

  const seg = new THREE.Group();
  seg.position.set(mid.x, mid.y, mid.z);
  seg.rotation.y = yaw;

  const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.075, len), mat);
  topRail.position.y = height;
  topRail.castShadow = true;
  const botRail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, len), mat);
  botRail.position.y = height * 0.28;
  seg.add(topRail, botRail);

  const numPickets = Math.max(2, Math.floor(len / 0.26));
  for (let i = 1; i < numPickets; i++) {
    const z = -len * 0.5 + (i / numPickets) * len;
    const picket = new THREE.Mesh(new THREE.BoxGeometry(0.04, height * 0.72, 0.04), mat);
    picket.position.set(0, height * 0.64, z);
    seg.add(picket);
  }
  parent.add(seg);
}

/**
 * Builds the entire traditional Chinese architectural ensemble of 南北阁 (Nanbeige).
 */
export function buildArchitecture(mats: WorldMaterials): ArchitectureResult {
  const group = new THREE.Group();
  group.name = 'Architecture';
  const lanternTipPositions: THREE.Vector3[] = [];

  // =========================================================================
  // 1. 北阁 — NORTH PAVILION (Grand Two-Story Octagonal Double-Eave Landmark)
  // =========================================================================
  const north = new THREE.Group();
  north.name = 'NorthPavilion';
  north.position.set(LANDMARKS.northPavilion.x, LANDMARKS.northPavilion.y, LANDMARKS.northPavilion.z);

  // Two-tier dressed white-marble octagonal podium
  const podium1 = new THREE.Mesh(new THREE.CylinderGeometry(3.45, 3.68, 0.42, 8), mats.marble);
  podium1.rotation.y = Math.PI / 8;
  podium1.position.y = 0.06;
  podium1.receiveShadow = true;
  podium1.castShadow = true;
  north.add(podium1);

  const podium2 = new THREE.Mesh(new THREE.CylinderGeometry(2.95, 3.12, 0.38, 8), mats.marble);
  podium2.rotation.y = Math.PI / 8;
  podium2.position.y = 0.42;
  podium2.receiveShadow = true;
  podium2.castShadow = true;
  north.add(podium2);

  // Warm stone terrace floor
  const nFloor = new THREE.Mesh(new THREE.CylinderGeometry(2.88, 2.88, 0.06, 8), mats.warmWoodDeck);
  nFloor.rotation.y = Math.PI / 8;
  nFloor.position.y = 0.62;
  nFloor.receiveShadow = true;
  north.add(nFloor);

  // Front grand carved staircase descending toward the Moon Bridge (+Z)
  for (let i = 0; i < 6; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.13, 0.28), mats.marble);
    step.position.set(0, 0.56 - i * 0.125, 2.95 + i * 0.23);
    step.castShadow = true;
    step.receiveShadow = true;
    north.add(step);
  }
  // Stairway cheek walls with lotus-bud finials
  for (const sx of [-0.98, 0.98]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.36, 1.55), mats.marble);
    cheek.position.set(sx, 0.34, 3.45);
    cheek.rotation.x = 0.42;
    cheek.castShadow = true;
    north.add(cheek);

    const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.52, 0.22), mats.marble);
    post.position.set(sx, 0.14, 4.18);
    post.castShadow = true;
    north.add(post);

    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mats.marble);
    knob.scale.set(1, 1.25, 1);
    knob.position.set(sx, 0.46, 4.18);
    north.add(knob);
  }

  // Lower octagonal marble balustrade (leaving front staircase opening clear)
  const railR = 3.24;
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const a1 = ((i + 1) / 8) * Math.PI * 2 + Math.PI / 8;
    const p0 = new THREE.Vector3(Math.cos(a0) * railR, 0.27, Math.sin(a0) * railR);
    const p1 = new THREE.Vector3(Math.cos(a1) * railR, 0.27, Math.sin(a1) * railR);
    // Skip South-facing side (angle ~ PI/2) for the grand stairs!
    const midA = (a0 + a1) * 0.5;
    if (Math.sin(midA) > 0.85) continue;
    addRailSegment(north, p0, p1, 0.44, mats.marble);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.54, 0.15), mats.marble);
    post.position.set(p0.x, 0.5, p0.z);
    const lotus = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), mats.marble);
    lotus.position.set(p0.x, 0.82, p0.z);
    north.add(post, lotus);
  }

  // Lower story 8 vermilion columns with carved stone drum plinths (柱础)
  const colR1 = 2.42;
  const colH1 = 2.15;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const cx = Math.cos(a) * colR1;
    const cz = Math.sin(a) * colR1;

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.14, 12), mats.marble);
    drum.position.set(cx, 0.69, cz);
    north.add(drum);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.135, colH1, 14), mats.vermilion);
    col.position.set(cx, 0.72 + colH1 * 0.5, cz);
    col.castShadow = true;
    north.add(col);
  }

  // Painted lintel ring (和玺彩画) & dougong brackets
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const a1 = ((i + 1) / 8) * Math.PI * 2 + Math.PI / 8;
    const p0 = new THREE.Vector2(Math.cos(a0) * colR1, Math.sin(a0) * colR1);
    const p1 = new THREE.Vector2(Math.cos(a1) * colR1, Math.sin(a1) * colR1);
    const len = p0.distanceTo(p1);
    const mid = p0.clone().add(p1).multiplyScalar(0.5);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(len, 0.26, 0.18), mats.lintelPaint);
    beam.position.set(mid.x, 2.74, mid.y);
    beam.rotation.y = -Math.atan2(p1.y - p0.y, p1.x - p0.x);
    north.add(beam);
  }
  addDougongRing(north, colR1 + 0.08, 2.86, 8, mats);

  // Subtle glowing inner carved wooden lattice backdrop screens (open on front South side!)
  const screenAngles = [Math.PI * 1.125, Math.PI * 1.375, Math.PI * 1.625, Math.PI * 1.875];
  for (const ang of screenAngles) {
    const winFrame = new THREE.Mesh(new THREE.BoxGeometry(1.58, 1.55, 0.09), mats.darkWood);
    winFrame.position.set(Math.cos(ang) * 1.95, 1.62, Math.sin(ang) * 1.95);
    winFrame.rotation.y = -ang + Math.PI * 0.5;
    north.add(winFrame);

    const winGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.28), mats.windowGlow);
    winGlow.position.set(Math.cos(ang) * 1.9, 1.62, Math.sin(ang) * 1.9);
    winGlow.rotation.y = -ang + Math.PI * 0.5;
    north.add(winGlow);
    const winGlowBack = winGlow.clone();
    winGlowBack.position.set(Math.cos(ang) * 2.0, 1.62, Math.sin(ang) * 2.0);
    winGlowBack.rotation.y = -ang - Math.PI * 0.5;
    north.add(winGlowBack);
  }

  // Interior ink-wash folding screen (山水画) & guqin desk!
  const inkScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), mats.inkScreen);
  inkScreen.position.set(0, 1.32, -0.75);
  north.add(inkScreen);
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.07, 0.48), mats.darkWood);
  deskTop.position.set(0, 1.06, 0.12);
  north.add(deskTop);
  for (const lx of [-0.5, 0.5]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.42), mats.darkWood);
    leg.position.set(lx, 0.84, 0.12);
    north.add(leg);
  }
  // Tiny guqin zither lying on the desk
  const guqin = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.04, 0.16), mats.rosewood);
  guqin.position.set(0, 1.12, 0.12);
  north.add(guqin);

  // Warm interior point light illuminating North Pavilion columns and stairs
  const northLight = new THREE.PointLight('#ffaa55', 6.5, 9.5, 1.6);
  northLight.position.set(0, 2.15, 0.65);
  north.add(northLight);
  mats.lanternHandles.push({ light: northLight, baseIntensity: 4.5, phase: 0.4 });

  // Lower tier sweeping jade glazed roof (第一层飞檐)
  const lowerRoofGeo = createCurvedRoofGeometry(8, 1.85, 3.92, 1.22, 0.58, 0.14, 12, 8);
  const lowerRoof = new THREE.Mesh(lowerRoofGeo, mats.roofJade);
  lowerRoof.position.y = 2.95;
  lowerRoof.castShadow = true;
  lowerRoof.receiveShadow = true;
  north.add(lowerRoof);
  const lowerRidges = createRoofRidges(8, 1.85, 3.92, 1.22, 0.58, 0.14, mats.roofRidgeGold, mats.gold, 0.068);
  lowerRidges.group.position.y = 2.95;
  north.add(lowerRidges.group);

  // Hanging silk red lanterns from all 8 lower roof corners!
  lowerRidges.cornerTips.forEach((tip, i) => {
    const lan = buildHangingLantern(mats, 0.14, 0.25, i * 0.9, true);
    lan.position.set(tip.x * 0.95, 2.95 + tip.y - 0.12, tip.z * 0.95);
    north.add(lan);
    lanternTipPositions.push(
      new THREE.Vector3(
        LANDMARKS.northPavilion.x + tip.x * 0.95,
        LANDMARKS.northPavilion.y + 2.95 + tip.y - 0.4,
        LANDMARKS.northPavilion.z + tip.z * 0.95
      )
    );
  });

  // Gilded signboard plaque reading "北阁" above front entrance!
  const plaqueN = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.64, 0.08), mats.plaqueNorth);
  plaqueN.position.set(0, 2.58, 2.74);
  north.add(plaqueN);

  // Upper story balcony core & red railing
  const upperBase = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 1.92, 0.26, 8), mats.darkWood);
  upperBase.rotation.y = Math.PI / 8;
  upperBase.position.y = 4.02;
  north.add(upperBase);

  const upperCore = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.42, 1.55, 8), mats.windowGlow);
  upperCore.rotation.y = Math.PI / 8;
  upperCore.position.y = 4.86;
  north.add(upperCore);

  // Dark carved wood lattice bars (花格窗) around upper story glowing windows
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const uCol = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.62, 10), mats.vermilion);
    uCol.position.set(Math.cos(a) * 1.55, 4.9, Math.sin(a) * 1.55);
    uCol.castShadow = true;
    north.add(uCol);

    const aNext = ((i + 1) / 8) * Math.PI * 2 + Math.PI / 8;
    const midA = (a + aNext) * 0.5;
    const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.48, 0.04), mats.darkWood);
    mullionV.position.set(Math.cos(midA) * 1.38, 4.86, Math.sin(midA) * 1.38);
    mullionV.rotation.y = -midA + Math.PI * 0.5;
    north.add(mullionV);
    for (const my of [4.55, 4.86, 5.18]) {
      const mullionH = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.045, 0.04), mats.darkWood);
      mullionH.position.set(Math.cos(midA) * 1.38, my, Math.sin(midA) * 1.38);
      mullionH.rotation.y = -midA + Math.PI * 0.5;
      north.add(mullionH);
    }

    const p0 = new THREE.Vector3(Math.cos(a) * 1.88, 4.15, Math.sin(a) * 1.88);
    const p1 = new THREE.Vector3(Math.cos(aNext) * 1.88, 4.15, Math.sin(aNext) * 1.88);
    addRailSegment(north, p0, p1, 0.42, mats.vermilion);
  }
  addDougongRing(north, 1.62, 5.56, 8, mats);

  // Upper tier soaring pyramidal double-eave roof (攒尖顶)
  const upperRoofGeo = createCurvedRoofGeometry(8, 0.14, 2.95, 2.15, 0.62, 0.18, 14, 8);
  const upperRoof = new THREE.Mesh(upperRoofGeo, mats.roofJade);
  upperRoof.position.y = 5.64;
  upperRoof.castShadow = true;
  upperRoof.receiveShadow = true;
  north.add(upperRoof);
  const upperRidges = createRoofRidges(8, 0.14, 2.95, 2.15, 0.62, 0.18, mats.roofRidgeGold, mats.gold, 0.062);
  upperRidges.group.position.y = 5.64;
  north.add(upperRidges.group);

  // Gilded bronze spire finial (宝顶)
  const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.25, 12), mats.gold);
  spireBase.position.y = 7.82;
  const spireOrb1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), mats.gold);
  spireOrb1.position.y = 8.12;
  const spireOrb2 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), mats.gold);
  spireOrb2.position.y = 8.48;
  const spireTip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.56, 10), mats.gold);
  spireTip.position.y = 8.85;
  north.add(spireBase, spireOrb1, spireOrb2, spireTip);

  // Secondary upper warm light
  const northUpperLight = new THREE.PointLight('#ffaa50', 4.0, 6.5, 1.8);
  northUpperLight.position.set(0, 5.0, 0.4);
  north.add(northUpperLight);
  mats.lanternHandles.push({ light: northUpperLight, baseIntensity: 2.8, phase: 2.1 });

  group.add(north);

  // Invisible interactive hitbox for North Pavilion clicks
  const northPavilionHitbox = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.6, 8.2, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  northPavilionHitbox.position.set(LANDMARKS.northPavilion.x, LANDMARKS.northPavilion.y + 4.1, LANDMARKS.northPavilion.z);
  group.add(northPavilionHitbox);

  // =========================================================================
  // 2. 南阁 — SOUTH PAVILION (Graceful Waterside Hexagonal Tea Pavilion 水榭)
  // =========================================================================
  const south = new THREE.Group();
  south.name = 'SouthPavilion';
  south.position.set(LANDMARKS.southPavilion.x, LANDMARKS.southPavilion.y, LANDMARKS.southPavilion.z);

  // Stone pilings anchoring cantilevered north terrace right into the water!
  for (const [px, pz] of [
    [-1.4, -1.75],
    [0.0, -1.95],
    [1.4, -1.75],
    [-1.95, -0.75],
    [1.95, -0.75],
  ]) {
    const piling = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.55, 8), mats.granite);
    piling.position.set(px, -0.75, pz);
    piling.castShadow = true;
    south.add(piling);
  }

  // Stepped hexagonal waterside marble/wood deck
  const sDeckBase = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.48, 0.34, 6), mats.marble);
  sDeckBase.rotation.y = Math.PI / 6;
  sDeckBase.position.y = 0.08;
  sDeckBase.receiveShadow = true;
  sDeckBase.castShadow = true;
  south.add(sDeckBase);

  const sFloor = new THREE.Mesh(new THREE.CylinderGeometry(2.22, 2.22, 0.07, 6), mats.warmWoodDeck);
  sFloor.rotation.y = Math.PI / 6;
  sFloor.position.y = 0.27;
  sFloor.receiveShadow = true;
  south.add(sFloor);

  // 6 Vermilion columns + stone bases + curved 美人靠 seating balustrades!
  const sColR = 1.92;
  const sColH = 2.02;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const cx = Math.cos(a) * sColR;
    const cz = Math.sin(a) * sColR;

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.11, 10), mats.marble);
    base.position.set(cx, 0.34, cz);
    south.add(base);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, sColH, 12), mats.vermilion);
    col.position.set(cx, 0.34 + sColH * 0.5, cz);
    col.castShadow = true;
    south.add(col);

    // Painted lintels connecting adjacent columns
    const aNext = ((i + 1) / 6) * Math.PI * 2 + Math.PI / 6;
    const nx = Math.cos(aNext) * sColR;
    const nz = Math.sin(aNext) * sColR;
    const len = Math.hypot(nx - cx, nz - cz);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(len, 0.2, 0.14), mats.lintelPaint);
    beam.position.set((cx + nx) * 0.5, 2.26, (cz + nz) * 0.5);
    beam.rotation.y = -Math.atan2(nz - cz, nx - cx);
    south.add(beam);

    // Leave South-East (i = 0) and South-West (i = 1) symmetrically open to welcome walkways!
    if (i !== 0 && i !== 1) {
      addRailSegment(
        south,
        new THREE.Vector3(cx, 0.3, cz),
        new THREE.Vector3(nx, 0.3, nz),
        0.48,
        mats.vermilion
      );
      // Curved bench seat (美人靠)
      const bench = new THREE.Mesh(new THREE.BoxGeometry(len - 0.18, 0.08, 0.32), mats.darkWood);
      bench.position.set((cx + nx) * 0.44, 0.56, (cz + nz) * 0.44);
      bench.rotation.y = -Math.atan2(nz - cz, nx - cx);
      south.add(bench);
    }
  }
  addDougongRing(south, sColR + 0.06, 2.38, 6, mats);

  // Miniature low rosewood tea table + celadon teapot & cups!
  const teaTable = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.55, 0.07, 16), mats.rosewood);
  teaTable.position.set(0, 0.68, 0);
  teaTable.castShadow = true;
  south.add(teaTable);
  const teaBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.36, 12), mats.rosewood);
  teaBase.position.set(0, 0.48, 0);
  south.add(teaBase);

  const pot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), mats.porcelainCeladon);
  pot.scale.set(1.0, 0.85, 1.0);
  pot.position.set(0, 0.78, 0);
  const potLid = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), mats.porcelainCeladon);
  potLid.position.set(0, 0.88, 0);
  south.add(pot, potLid);
  for (let c = 0; c < 4; c++) {
    const ca = (c / 4) * Math.PI * 2 + 0.4;
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.028, 0.055, 10), mats.porcelainWhite);
    cup.position.set(Math.cos(ca) * 0.28, 0.74, Math.sin(ca) * 0.28);
    south.add(cup);
  }
  const teaSpoutWorldPos = new THREE.Vector3(
    LANDMARKS.southPavilion.x,
    LANDMARKS.southPavilion.y + 0.9,
    LANDMARKS.southPavilion.z
  );

  // Warm interior South Pavilion lantern & glow
  const southCenterLan = buildHangingLantern(mats, 0.16, 0.36, 1.7, true);
  southCenterLan.position.set(0, 2.38, 0);
  south.add(southCenterLan);
  const southLight = new THREE.PointLight('#ffaa4d', 5.2, 8.2, 1.6);
  southLight.position.set(0, 1.85, 0);
  south.add(southLight);
  mats.lanternHandles.push({ light: southLight, baseIntensity: 4.0, phase: 1.7 });

  // Sweeping hexagonal jade roof with gilded ridges (trimmed harmoniously beside Moon Bridge!)
  const southRoofGeo = createCurvedRoofGeometry(6, 0.12, 2.86, 1.76, 0.54, 0.15, 12, 8);
  const southRoof = new THREE.Mesh(southRoofGeo, mats.roofJade);
  southRoof.position.y = 2.46;
  southRoof.castShadow = true;
  southRoof.receiveShadow = true;
  south.add(southRoof);
  const southRidges = createRoofRidges(6, 0.12, 2.86, 1.76, 0.54, 0.15, mats.roofRidgeGold, mats.gold, 0.056);
  southRidges.group.position.y = 2.46;
  south.add(southRidges.group);

  // Gilded finial on 南阁
  const sFinial = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), mats.gold);
  sFinial.position.y = 4.32;
  const sCone = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.4, 10), mats.gold);
  sCone.position.y = 4.58;
  south.add(sFinial, sCone);

  // Hanging lanterns at all 6 upturned corners
  southRidges.cornerTips.forEach((tip, i) => {
    const lan = buildHangingLantern(mats, 0.12, 0.22, 3.2 + i * 0.7, true);
    lan.position.set(tip.x * 0.94, 2.46 + tip.y - 0.1, tip.z * 0.94);
    south.add(lan);
    lanternTipPositions.push(
      new THREE.Vector3(
        LANDMARKS.southPavilion.x + tip.x * 0.94,
        LANDMARKS.southPavilion.y + 2.46 + tip.y - 0.35,
        LANDMARKS.southPavilion.z + tip.z * 0.94
      )
    );
  });

  // Plaque reading "南阁" facing front (+Z) toward the hero viewer
  const plaqueSFront = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.48, 0.06), mats.plaqueSouth);
  plaqueSFront.position.set(0, 2.16, 1.72);
  south.add(plaqueSFront);

  group.add(south);

  const southPavilionHitbox = new THREE.Mesh(
    new THREE.CylinderGeometry(2.8, 3.0, 4.8, 6),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  southPavilionHitbox.position.set(LANDMARKS.southPavilion.x, LANDMARKS.southPavilion.y + 2.4, LANDMARKS.southPavilion.z);
  group.add(southPavilionHitbox);

  // =========================================================================
  // 3. 玉带桥 — SOARING WHITE-MARBLE MOON BRIDGE (North-South at x = -0.9)
  // =========================================================================
  const moonBridge = new THREE.Group();
  moonBridge.name = 'MoonBridge';
  const mb = LANDMARKS.moonBridge;
  const mbSteps = 22;

  for (let i = 0; i < mbSteps; i++) {
    const t0 = i / mbSteps;
    const t1 = (i + 1) / mbSteps;
    const z0 = mb.zStart + (mb.zEnd - mb.zStart) * t0;
    const z1 = mb.zStart + (mb.zEnd - mb.zStart) * t1;
    const y0 = getMoonBridgeDeckY(z0);
    const y1 = getMoonBridgeDeckY(z1);
    const zm = (z0 + z1) * 0.5;
    const ym = (y0 + y1) * 0.5;
    const segLen = Math.hypot(z1 - z0, y1 - y0);
    const slopeAngle = Math.atan2(y1 - y0, z1 - z0);

    // Individual carved marble bridge deck slab
    const slab = new THREE.Mesh(new THREE.BoxGeometry(mb.width, 0.24, segLen + 0.05), mats.marble);
    slab.position.set(mb.x, ym - 0.12, zm);
    slab.rotation.x = -slopeAngle;
    slab.castShadow = true;
    slab.receiveShadow = true;
    moonBridge.add(slab);

    // Side curved arch trim stones (voussoirs)
    for (const side of [-1, 1]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, segLen + 0.06), mats.marble);
      curb.position.set(mb.x + side * (mb.width * 0.5 - 0.05), ym + 0.06, zm);
      curb.rotation.x = -slopeAngle;
      moonBridge.add(curb);
    }

    // Carved step treads along ramp
    const tread = new THREE.Mesh(new THREE.BoxGeometry(mb.width - 0.28, 0.055, segLen * 0.8), mats.granite);
    tread.position.set(mb.x, ym + 0.01, zm);
    moonBridge.add(tread);
  }

  // Smooth extruded curved white-marble arch fascia ribbon flanking both sides of Moon Bridge (玉带桥)
  for (const side of [-1, 1]) {
    const fShape = new THREE.Shape();
    const nPts = 24;
    for (let i = 0; i <= nPts; i++) {
      const z = mb.zStart + (mb.zEnd - mb.zStart) * (i / nPts);
      const y = getMoonBridgeDeckY(z) + 0.08;
      if (i === 0) fShape.moveTo(z, y);
      else fShape.lineTo(z, y);
    }
    for (let i = nPts; i >= 0; i--) {
      const z = mb.zStart + (mb.zEnd - mb.zStart) * (i / nPts);
      const y = getMoonBridgeDeckY(z) - 0.24;
      fShape.lineTo(z, y);
    }
    fShape.closePath();
    const fGeo = new THREE.ExtrudeGeometry(fShape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 1 });
    fGeo.rotateY(-Math.PI / 2);
    fGeo.translate(mb.x + side * (mb.width * 0.5 - 0.02) + 0.08, 0, 0);
    const fMesh = new THREE.Mesh(fGeo, mats.marble);
    fMesh.castShadow = true;
    fMesh.receiveShadow = true;
    moonBridge.add(fMesh);
  }

  // Solid stone abutments plunging cleanly into North and South shores
  for (const zAbut of [mb.zStart - 0.18, mb.zEnd + 0.18]) {
    const abut = new THREE.Mesh(new THREE.BoxGeometry(mb.width + 0.35, 1.4, 0.72), mats.marble);
    abut.position.set(mb.x, 0.12, zAbut);
    abut.castShadow = true;
    abut.receiveShadow = true;
    moonBridge.add(abut);
  }

  // Graceful arched balustrades + lotus-bud posts (望柱)
  const postIndices = [0, 3, 7, 11, 15, 19, 22];
  for (const side of [-1, 1]) {
    const rx = mb.x + side * (mb.width * 0.5 - 0.06);
    for (let k = 0; k < postIndices.length; k++) {
      const z = mb.zStart + (mb.zEnd - mb.zStart) * (postIndices[k] / mbSteps);
      const y = getMoonBridgeDeckY(z);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.58, 0.14), mats.marble);
      post.position.set(rx, y + 0.28, z);
      post.castShadow = true;
      moonBridge.add(post);

      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), mats.marble);
      bud.scale.set(1, 1.28, 1);
      bud.position.set(rx, y + 0.62, z);
      moonBridge.add(bud);

      if (k < postIndices.length - 1) {
        const zNext = mb.zStart + (mb.zEnd - mb.zStart) * (postIndices[k + 1] / mbSteps);
        const yNext = getMoonBridgeDeckY(zNext);
        addRailSegment(moonBridge, new THREE.Vector3(rx, y + 0.02, z), new THREE.Vector3(rx, yNext + 0.02, zNext), 0.46, mats.marble);
      }
    }
  }

  // 4 Miniature stone approach lanterns flanking the Moon Bridge
  for (const [lx, lz, ph] of [
    [mb.x - 1.25, mb.zStart - 0.25, 0.3],
    [mb.x + 1.25, mb.zStart - 0.25, 1.1],
    [mb.x - 1.25, mb.zEnd + 0.25, 2.2],
    [mb.x + 1.25, mb.zEnd + 0.25, 3.4],
  ]) {
    const sl = buildStoneLantern(mats, 0.78, ph);
    sl.position.set(lx, Math.max(0.68, getTerrainHeight(lx, lz)), lz);
    moonBridge.add(sl);
  }
  group.add(moonBridge);

  // =========================================================================
  // 4. 朱栏拱桥 — EAST RED-LACQUERED ARCH BRIDGE (East-West at z = 6.0)
  // =========================================================================
  const eastBridge = new THREE.Group();
  eastBridge.name = 'EastArchBridge';
  const eb = LANDMARKS.eastArchBridge;
  const ebSteps = 18;
  for (let i = 0; i < ebSteps; i++) {
    const x0 = eb.xStart + (eb.xEnd - eb.xStart) * (i / ebSteps);
    const x1 = eb.xStart + (eb.xEnd - eb.xStart) * ((i + 1) / ebSteps);
    const y0 = getEastBridgeDeckY(x0);
    const y1 = getEastBridgeDeckY(x1);
    const xm = (x0 + x1) * 0.5;
    const ym = (y0 + y1) * 0.5;
    const len = Math.hypot(x1 - x0, y1 - y0);
    const ang = Math.atan2(y1 - y0, x1 - x0);

    const slab = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, 0.2, eb.width), mats.warmWoodDeck);
    slab.position.set(xm, ym - 0.1, eb.z);
    slab.rotation.z = ang;
    slab.castShadow = true;
    slab.receiveShadow = true;
    eastBridge.add(slab);

    // Side structural vermilion arch beams
    for (const side of [-1, 1]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(len + 0.05, 0.14, 0.12), mats.vermilion);
      beam.position.set(xm, ym - 0.14, eb.z + side * (eb.width * 0.5 - 0.04));
      beam.rotation.z = ang;
      eastBridge.add(beam);
    }
  }
  for (const xAbut of [eb.xStart - 0.12, eb.xEnd + 0.12]) {
    const abut = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.3, eb.width + 0.22), mats.granite);
    abut.position.set(xAbut, 0.15, eb.z);
    eastBridge.add(abut);
  }
  const ebPosts = [0, 3, 6, 9, 12, 15, 18];
  for (const side of [-1, 1]) {
    const rz = eb.z + side * (eb.width * 0.5 - 0.05);
    for (let k = 0; k < ebPosts.length; k++) {
      const x = eb.xStart + (eb.xEnd - eb.xStart) * (ebPosts[k] / ebSteps);
      const y = getEastBridgeDeckY(x);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.5, 0.11), mats.vermilion);
      post.position.set(x, y + 0.24, rz);
      eastBridge.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), mats.gold);
      cap.position.set(x, y + 0.52, rz);
      eastBridge.add(cap);
      if (k < ebPosts.length - 1) {
        const xn = eb.xStart + (eb.xEnd - eb.xStart) * (ebPosts[k + 1] / ebSteps);
        const yn = getEastBridgeDeckY(xn);
        addRailSegment(eastBridge, new THREE.Vector3(x, y + 0.02, rz), new THREE.Vector3(xn, yn + 0.02, rz), 0.44, mats.vermilion);
      }
      // Glowing miniature bridge lamps crowning the center peak posts!
      if (ebPosts[k] === 9) {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mats.lanternWarmPaper);
        lamp.position.set(x, y + 0.64, rz);
        attachLanternHalo(lamp, mats, 0.72, 0.48, side + 2.5, '#ffbb66');
        eastBridge.add(lamp);
      }
    }
  }
  group.add(eastBridge);

  // =========================================================================
  // 5. 九曲桥 — NINE-TURN ZIGZAG BRIDGE (Over Northeast Koi Lotus Cove)
  // =========================================================================
  const zigzag = new THREE.Group();
  zigzag.name = 'ZigzagBridge';
  const zzPts = LANDMARKS.zigzagBridge;
  const zzY = 0.52;
  const zzW = 0.88;

  for (let i = 0; i < zzPts.length; i++) {
    const p = zzPts[i];
    // Stone pier sinking solidly into riverbed
    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.45, 0.55), mats.granite);
    pier.position.set(p.x, zzY - 0.78, p.z);
    pier.castShadow = true;
    zigzag.add(pier);

    // Joint deck cap
    const joint = new THREE.Mesh(new THREE.BoxGeometry(zzW + 0.08, 0.12, zzW + 0.08), mats.warmWoodDeck);
    joint.position.set(p.x, zzY, p.z);
    joint.receiveShadow = true;
    zigzag.add(joint);

    if (i < zzPts.length - 1) {
      const n = zzPts[i + 1];
      const dx = n.x - p.x;
      const dz = n.z - p.z;
      const len = Math.hypot(dx, dz);
      const yaw = Math.atan2(dx, dz);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(zzW, 0.12, len + 0.12), mats.warmWoodDeck);
      seg.position.set((p.x + n.x) * 0.5, zzY, (p.z + n.z) * 0.5);
      seg.rotation.y = yaw;
      seg.castShadow = true;
      seg.receiveShadow = true;
      zigzag.add(seg);

      // Vermilion low railings on both sides
      const nx = Math.cos(yaw) * (zzW * 0.44);
      const nz = -Math.sin(yaw) * (zzW * 0.44);
      for (const s of [-1, 1]) {
        const a = new THREE.Vector3(p.x + nx * s, zzY + 0.06, p.z + nz * s);
        const b = new THREE.Vector3(n.x + nx * s, zzY + 0.06, n.z + nz * s);
        addRailSegment(zigzag, a, b, 0.36, mats.vermilion);
      }
    }
  }
  group.add(zigzag);

  // =========================================================================
  // 6. 宝塔 — 5-TIER MINIATURE STONE PAGODA (Crowning the Northwest Peak)
  // =========================================================================
  const pagoda = new THREE.Group();
  pagoda.name = 'HilltopPagoda';
  pagoda.position.set(LANDMARKS.pagoda.x, LANDMARKS.pagoda.y, LANDMARKS.pagoda.z);

  const pagBase = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.38, 0.55, 6), mats.marble);
  pagBase.position.y = 0.05;
  pagBase.castShadow = true;
  pagoda.add(pagBase);

  let py = 0.32;
  for (let tier = 0; tier < 5; tier++) {
    const scale = 1 - tier * 0.145;
    const h = 0.72 * (1 - tier * 0.08);
    const bodyR = 0.88 * scale;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(bodyR * 0.94, bodyR, h, 6), mats.plaster);
    body.position.y = py + h * 0.5;
    body.castShadow = true;
    pagoda.add(body);

    // Glowing tiny arched window slot on front sides
    for (let w = 0; w < 6; w += 2) {
      const wa = (w / 6) * Math.PI * 2;
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.24 * scale, 0.32 * scale), mats.windowGlow);
      win.position.set(Math.cos(wa) * (bodyR * 0.98), py + h * 0.48, Math.sin(wa) * (bodyR * 0.98));
      win.rotation.y = -wa + Math.PI * 0.5;
      pagoda.add(win);
    }

    const rGeo = createCurvedRoofGeometry(6, bodyR * 0.7, bodyR * 1.56, 0.44 * scale, 0.16 * scale, 0.12, 7, 5);
    const roof = new THREE.Mesh(rGeo, mats.roofSlate);
    roof.position.y = py + h - 0.04;
    roof.castShadow = true;
    pagoda.add(roof);

    py += h + 0.24 * scale;
  }
  const pSpire = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.85, 8), mats.gold);
  pSpire.position.y = py + 0.4;
  pagoda.add(pSpire);

  const pagLight = new THREE.PointLight('#ffbb66', 2.8, 6.2, 1.8);
  pagLight.position.set(0, 2.2, 0.5);
  pagoda.add(pagLight);
  mats.lanternHandles.push({ light: pagLight, baseIntensity: 2.2, phase: 4.1 });

  group.add(pagoda);

  const pagodaHitbox = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.5, 4.8, 6),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  pagodaHitbox.position.set(LANDMARKS.pagoda.x, LANDMARKS.pagoda.y + 2.4, LANDMARKS.pagoda.z);
  group.add(pagodaHitbox);

  // =========================================================================
  // 7. 月亮门 — JIANGNAN WHITEWASHED GARDEN WALL & MOON GATE
  // =========================================================================
  const moonWallGroup = new THREE.Group();
  moonWallGroup.name = 'MoonGateWall';
  const mgY = getTerrainHeight(LANDMARKS.moonGate.x, LANDMARKS.moonGate.z);
  moonWallGroup.position.set(LANDMARKS.moonGate.x, mgY, LANDMARKS.moonGate.z);
  moonWallGroup.rotation.y = LANDMARKS.moonGate.rotY;

  const wallShape = new THREE.Shape();
  wallShape.moveTo(-2.9, -0.35);
  wallShape.lineTo(2.9, -0.35);
  wallShape.lineTo(2.9, 2.42);
  wallShape.quadraticCurveTo(1.6, 2.68, 0.0, 2.75);
  wallShape.quadraticCurveTo(-1.6, 2.68, -2.9, 2.42);
  wallShape.closePath();

  // Iconic circular Moon Gate aperture!
  const gateHole = new THREE.Path();
  gateHole.absarc(0, 1.15, 1.04, 0, Math.PI * 2, true);
  wallShape.holes.push(gateHole);

  const wallGeo = new THREE.ExtrudeGeometry(wallShape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 28,
  });
  wallGeo.translate(0, 0, -0.18);
  const wallMesh = new THREE.Mesh(wallGeo, mats.plaster);
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  moonWallGroup.add(wallMesh);

  // Dark granite inner circle ring framing the Moon Gate opening
  const ringGeo = new THREE.TorusGeometry(1.04, 0.075, 10, 36);
  const ring = new THREE.Mesh(ringGeo, mats.roofRidgeSlate);
  ring.position.set(0, 1.15, 0);
  moonWallGroup.add(ring);

  // Dark grey scalloped tile wall coping (云墙帽)
  const capCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.0, 2.46, 0),
    new THREE.Vector3(-1.5, 2.68, 0),
    new THREE.Vector3(0.0, 2.8, 0),
    new THREE.Vector3(1.5, 2.68, 0),
    new THREE.Vector3(3.0, 2.46, 0),
  ]);
  const capPts = capCurve.getPoints(16);
  for (let i = 0; i < capPts.length - 1; i++) {
    const p0 = capPts[i];
    const p1 = capPts[i + 1];
    const len = p0.distanceTo(p1);
    const tile = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.14, 0.62), mats.roofSlate);
    tile.position.set((p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5, 0);
    tile.rotation.z = Math.atan2(p1.y - p0.y, p1.x - p0.x);
    tile.castShadow = true;
    moonWallGroup.add(tile);
  }
  // Tiny threshold step slab inside gate
  const thresh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 0.72), mats.granite);
  thresh.position.set(0, 0.07, 0);
  moonWallGroup.add(thresh);

  group.add(moonWallGroup);

  // =========================================================================
  // 8. 长廊 — COVERED TEA CORRIDOR (Linking North Pavilion toward Bamboo Grove)
  // =========================================================================
  const corridor = new THREE.Group();
  corridor.name = 'TeaCorridor';
  const corX = LANDMARKS.corridorCenter.x;
  const corZ = LANDMARKS.corridorCenter.z;
  const corY = Math.max(1.05, getTerrainHeight(corX, corZ));
  corridor.position.set(corX, corY, corZ);
  corridor.rotation.y = -0.32;

  const corLen = 4.6;
  const corW = 1.48;
  const corFloor = new THREE.Mesh(new THREE.BoxGeometry(corLen, 0.34, corW), mats.marble);
  corFloor.position.y = 0.02;
  corFloor.receiveShadow = true;
  corFloor.castShadow = true;
  corridor.add(corFloor);

  for (let i = -1; i <= 1; i++) {
    for (const sz of [-0.58, 0.58]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 1.72, 10), mats.vermilion);
      col.position.set(i * 1.9, 1.02, sz);
      col.castShadow = true;
      corridor.add(col);
    }
    const lan = buildHangingLantern(mats, 0.095, 0.2, i * 1.3 + 5.0, true);
    lan.position.set(i * 1.55, 1.88, 0.62);
    corridor.add(lan);
  }
  const corLintel = new THREE.Mesh(new THREE.BoxGeometry(corLen - 0.1, 0.18, corW - 0.14), mats.lintelPaint);
  corLintel.position.y = 1.84;
  corridor.add(corLintel);

  // Double-sloped curved corridor roof
  for (const side of [-1, 1]) {
    const slope = new THREE.Mesh(new THREE.BoxGeometry(corLen + 0.72, 0.11, 1.24), mats.roofSlate);
    slope.position.set(0, 2.22, side * 0.48);
    slope.rotation.x = side * 0.44;
    slope.castShadow = true;
    corridor.add(slope);
  }
  const corRidge = new THREE.Mesh(new THREE.BoxGeometry(corLen + 0.85, 0.14, 0.16), mats.roofRidgeSlate);
  corRidge.position.y = 2.52;
  corridor.add(corRidge);

  group.add(corridor);

  // =========================================================================
  // 9. 木码头 — TIMBER BOAT DOCK (Outer West Shore near Canal Bend)
  // =========================================================================
  const dock = new THREE.Group();
  dock.name = 'BoatDock';
  dock.position.set(LANDMARKS.boatDock.x, 0.68, LANDMARKS.boatDock.z);
  dock.rotation.y = 0.04;

  const dockDeck = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 1.95), mats.warmWoodDeck);
  dockDeck.position.set(0.65, 0, 0);
  dockDeck.castShadow = true;
  dockDeck.receiveShadow = true;
  dock.add(dockDeck);

  // Coiled rope & tiny wooden cargo crate on dock for lived-in charm
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.28), mats.darkWood);
  crate.position.set(0.25, 0.19, 0.56);
  crate.castShadow = true;
  dock.add(crate);

  for (const [px, pz] of [
    [-0.35, -0.82],
    [1.65, -0.82],
    [-0.35, 0.82],
    [1.65, 0.82],
  ]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.095, 2.05, 8), mats.darkWood);
    post.position.set(px, -0.58, pz);
    post.castShadow = true;
    dock.add(post);
  }
  // Tall wooden post lantern greeting passing sampans!
  const poleBeam = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.08), mats.darkWood);
  poleBeam.position.set(1.85, 1.48, -0.82);
  const poleV = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 1.32, 8), mats.darkWood);
  poleV.position.set(1.65, 0.92, -0.82);
  const dockLan = buildHangingLantern(mats, 0.13, 0.18, 4.4, true);
  dockLan.position.set(2.12, 1.45, -0.82);
  dock.add(poleBeam, poleV, dockLan);
  group.add(dock);

  // =========================================================================
  // 10. GARDEN PROPS: Bronze Incense Burner, Go Stone Table, Stone Lanterns, Urns
  // =========================================================================
  // Bronze tripod incense burner (香炉) facing North Pavilion stairs
  const burner = new THREE.Group();
  burner.position.set(LANDMARKS.incenseBurner.x, getTerrainHeight(LANDMARKS.incenseBurner.x, LANDMARKS.incenseBurner.z), LANDMARKS.incenseBurner.z);
  const bPed = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.18, 8), mats.marble);
  bPed.position.y = 0.09;
  const bPot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.34, 14), mats.bronze);
  bPot.position.y = 0.44;
  bPot.castShadow = true;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.22, 8), mats.bronze);
    leg.position.set(Math.cos(a) * 0.18, 0.26, Math.sin(a) * 0.18);
    burner.add(leg);
  }
  const bRim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 8, 18), mats.bronze);
  bRim.rotation.x = Math.PI / 2;
  bRim.position.y = 0.6;
  burner.add(bPed, bPot, bRim);
  group.add(burner);
  const incenseWorldPos = new THREE.Vector3(
    LANDMARKS.incenseBurner.x,
    getTerrainHeight(LANDMARKS.incenseBurner.x, LANDMARKS.incenseBurner.z) + 0.66,
    LANDMARKS.incenseBurner.z
  );

  // Stone Weiqi/Go Table & Porcelain Drum Stools (石桌石凳)
  const goGroup = new THREE.Group();
  const goY = getTerrainHeight(LANDMARKS.goTable.x, LANDMARKS.goTable.z);
  goGroup.position.set(LANDMARKS.goTable.x, goY, LANDMARKS.goTable.z);
  const goPed = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.56, 12), mats.granite);
  goPed.position.y = 0.28;
  goPed.castShadow = true;
  const goTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.64, 0.09, 18), mats.marble);
  goTop.position.y = 0.58;
  goTop.castShadow = true;
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.62), mats.goBoard);
  board.position.y = 0.64;
  goGroup.add(goPed, goTop, board);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.38, 12), mats.porcelainCeladon);
    stool.scale.set(1, 1, 1);
    stool.position.set(Math.cos(a) * 0.96, 0.19, Math.sin(a) * 0.96);
    stool.castShadow = true;
    goGroup.add(stool);
  }
  group.add(goGroup);

  // Scattered atmospheric stone garden lanterns around paths, courtyard, Tai Chi court & South shore
  const stoneLanternSpots: Array<[number, number, number]> = [
    [-3.3, 5.2, 0.72],
    [3.05, 3.3, 0.72],
    [3.55, -4.1, 0.78],
    [9.4, -0.5, 0.75],
    [8.6, 2.2, 0.76],
    [11.8, 3.9, 0.76],
    [8.2, -4.7, 0.75],
    [-4.8, 11.8, 0.82],
    [0.8, 12.6, 0.84],
    [6.4, 11.2, 0.82],
    [-10.6, 8.2, 0.78],
  ];
  stoneLanternSpots.forEach(([x, z, s], idx) => {
    const sl = buildStoneLantern(mats, s, idx * 0.75);
    sl.position.set(x, getTerrainHeight(x, z), z);
    group.add(sl);
  });

  // Ceramic lotus/peony garden urns flanking North Pavilion & Moon Gate
  for (const [ux, uz] of [
    [-1.4, -4.15],
    [2.0, -4.15],
    [9.1, 3.6],
    [11.6, 1.5],
  ]) {
    const urnY = getTerrainHeight(ux, uz);
    const urn = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.34, 12), mats.porcelainCeladon);
    urn.position.set(ux, urnY + 0.16, uz);
    urn.castShadow = true;
    group.add(urn);
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26, 1), new THREE.MeshStandardMaterial({ color: '#456b3f', roughness: 0.82 }));
    bush.position.set(ux, urnY + 0.42, uz);
    group.add(bush);
    const flower = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), new THREE.MeshStandardMaterial({ color: '#e27c98', roughness: 0.55 }));
    flower.position.set(ux + 0.08, urnY + 0.58, uz + 0.05);
    group.add(flower);
  }

  return {
    group,
    northPavilionHitbox,
    southPavilionHitbox,
    pagodaHitbox,
    teaSpoutWorldPos,
    incenseWorldPos,
    lanternTipPositions,
  };
}
