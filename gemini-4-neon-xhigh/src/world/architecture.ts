import * as THREE from 'three';
import {
  LANDMARKS,
  ZIGZAG_BRIDGE_POINTS,
  getTerrainHeight,
  getBridgeDeckY,
} from './terrainMath';
import { ProceduralTextures } from './textures';

export interface LandmarkInfo {
  id: string;
  nameCn: string;
  nameEn: string;
  poem: string;
  description: string;
  position: THREE.Vector3;
}

export interface ArchitectureSystem {
  group: THREE.Group;
  interactables: THREE.Object3D[];
  landmarks: Map<string, LandmarkInfo>;
  lanternPointLights: { light: THREE.PointLight; baseIntensity: number }[];
  update: (time: number, dt: number, nightFactor: number) => void;
}

interface HangingLanternRef {
  pivot: THREE.Object3D;
  phase: number;
  amp: number;
}

/**
 * Generates an authentic sweeping Chinese N-sided polygonal pavilion roof (攒尖顶 / 重檐)
 * with concave catenary slope (举折) and dramatic upturned flying eaves (飞檐翘角).
 */
function createSweptPolygonRoofGeometry(
  sides: number,
  topRadius: number,
  bottomRadius: number,
  height: number,
  cornerLift = 0.28,
  cornerFlare = 1.15
): THREE.BufferGeometry {
  const rings = 11;
  const subPerSide = 6;
  const totalCols = sides * subPerSide;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rings; r++) {
    const u = r / rings; // 0 = apex/top, 1 = outer eave
    // Classic Chinese concave curve: steep near top, gentle & slightly upturned at eave
    const drop = Math.pow(u, 0.72);
    const eaveCurl = Math.pow(Math.max(0, u - 0.62) / 0.38, 2.2) * (cornerLift * 0.48);
    const baseY = height * (1 - drop) + eaveCurl;
    const baseRad = THREE.MathUtils.lerp(topRadius, bottomRadius, Math.pow(u, 0.92));

    for (let s = 0; s < sides; s++) {
      const a0 = (s / sides) * Math.PI * 2 + Math.PI / sides;
      const a1 = ((s + 1) / sides) * Math.PI * 2 + Math.PI / sides;
      const p0x = Math.cos(a0);
      const p0z = Math.sin(a0);
      const p1x = Math.cos(a1);
      const p1z = Math.sin(a1);

      for (let k = 0; k < subPerSide; k++) {
        const t = k / subPerSide;
        // Distance from facet midpoint (0 at mid, 1 at corners)
        const cornerWeight = Math.pow(Math.abs(t - 0.5) * 2, 2.1);

        // Straight polygon chord interpolated between vertices, then corner-flared outward
        const px = THREE.MathUtils.lerp(p0x, p1x, t);
        const pz = THREE.MathUtils.lerp(p0z, p1z, t);

        const flare = 1 + (cornerFlare - 1) * cornerWeight * Math.pow(u, 1.35);
        const lift = cornerLift * cornerWeight * Math.pow(u, 1.65);

        positions.push(px * baseRad * flare, baseY + lift, pz * baseRad * flare);
        uvs.push((s + t) * 1.35, u * 1.45);
      }
    }
  }

  for (let r = 0; r < rings; r++) {
    for (let c = 0; c < totalCols; c++) {
      const nextC = (c + 1) % totalCols;
      const a = r * totalCols + c;
      const b = r * totalCols + nextC;
      const d = (r + 1) * totalCols + c;
      const e = (r + 1) * totalCols + nextC;
      indices.push(a, d, b, b, d, e);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates an authentic curved Chinese rectangular Xieshan / Wudian roof (歇山顶 / 庑殿顶)
 * with main ridge, swept concave slopes, and flared upturned corner eaves.
 */
function createSweptRectRoofGeometry(
  width: number,
  depth: number,
  ridgeLength: number,
  height: number,
  cornerLift = 0.24
): THREE.BufferGeometry {
  const segX = 28;
  const segZ = 22;
  const halfW = width * 0.5;
  const halfD = depth * 0.5;
  const halfRidge = ridgeLength * 0.5;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iz = 0; iz <= segZ; iz++) {
    const vz = iz / segZ; // 0..1
    const nz = vz * 2 - 1; // -1..1
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const nx = vx * 2 - 1; // -1..1

      let x = nx * halfW;
      let z = nz * halfD;

      // Normalized distance from the central ridge segment (0 on ridge, 1 at eave)
      const dxRidge = Math.max(0, Math.abs(x) - halfRidge) / Math.max(0.01, halfW - halfRidge);
      const dzRidge = Math.abs(z) / halfD;
      const u = Math.min(1, Math.max(dxRidge, dzRidge));

      // Corner proximity for flying upturned eaves (翘角)
      const cornerProximity = Math.pow(Math.abs(nx) * Math.abs(nz), 1.85);

      // Concave swoop profile
      const drop = Math.pow(u, 0.72);
      const eaveCurl = Math.pow(Math.max(0, u - 0.6) / 0.4, 2.0) * (cornerLift * 0.4);
      const y = height * (1 - drop) + eaveCurl + cornerLift * cornerProximity;

      // Subtle corner flare outward
      const flare = 1 + 0.085 * cornerProximity;
      x *= flare;
      z *= flare;

      positions.push(x, y, z);
      uvs.push(vx * 2.4, vz * 2.0);
    }
  }

  const stride = segX + 1;
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds curved raised ridge ribs (戗脊) and upturned finial horns to a polygonal roof.
 */
function addPolygonRoofRibs(
  parent: THREE.Group,
  sides: number,
  topRadius: number,
  bottomRadius: number,
  height: number,
  cornerLift: number,
  cornerFlare: number,
  ribMat: THREE.Material,
  goldMat: THREE.Material
): THREE.Vector3[] {
  const cornerTips: THREE.Vector3[] = [];
  for (let s = 0; s < sides; s++) {
    const angle = (s / sides) * Math.PI * 2 + Math.PI / sides;
    const cx = Math.cos(angle);
    const cz = Math.sin(angle);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      const drop = Math.pow(u, 0.72);
      const eaveCurl = Math.pow(Math.max(0, u - 0.62) / 0.38, 2.2) * (cornerLift * 0.48);
      const baseY = height * (1 - drop) + eaveCurl;
      const baseRad = THREE.MathUtils.lerp(topRadius, bottomRadius, Math.pow(u, 0.92));
      const flare = 1 + (cornerFlare - 1) * Math.pow(u, 1.35);
      const lift = cornerLift * Math.pow(u, 1.65);
      pts.push(new THREE.Vector3(cx * baseRad * flare, baseY + lift + 0.03, cz * baseRad * flare));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.042, 6, false), ribMat);
    tube.castShadow = true;
    parent.add(tube);

    // Upturned decorative roof finial ornament at each eave tip
    const tip = pts[pts.length - 1];
    cornerTips.push(tip.clone());
    const tipOrn = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.22, 6), goldMat);
    tipOrn.position.copy(tip).add(new THREE.Vector3(cx * 0.05, 0.09, cz * 0.05));
    tipOrn.rotation.set(cz * 0.45, 0, -cx * 0.45);
    parent.add(tipOrn);
  }
  return cornerTips;
}

export function buildArchitecture(textures: ProceduralTextures): ArchitectureSystem {
  const group = new THREE.Group();
  group.name = 'ChineseArchitecture';

  const interactables: THREE.Object3D[] = [];
  const landmarks = new Map<string, LandmarkInfo>();
  const hangingLanterns: HangingLanternRef[] = [];
  const lanternPointLights: { light: THREE.PointLight; baseIntensity: number }[] = [];

  // Shared high-craft procedural materials
  const roofMat = new THREE.MeshStandardMaterial({
    map: textures.roofTile,
    bumpMap: textures.roofTileBump,
    bumpScale: 0.045,
    color: new THREE.Color('#475c68'),
    roughness: 0.44,
    metalness: 0.18,
    side: THREE.DoubleSide,
  });

  const roofRidgeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2c3942'),
    roughness: 0.42,
    metalness: 0.22,
  });

  const vermilionMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#a82e24'),
    roughness: 0.42,
    metalness: 0.08,
  });

  const darkTimberMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4a281c'),
    roughness: 0.62,
    metalness: 0.05,
  });

  const warmCedarMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7a4b2d'),
    roughness: 0.58,
    metalness: 0.04,
  });

  const marbleMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e8e2d5'),
    roughness: 0.64,
    metalness: 0.04,
  });

  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.stonePaving,
    color: new THREE.Color('#cbc5b7'),
    roughness: 0.8,
    metalness: 0.04,
  });

  const weatheredStoneMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#8e8c84'),
    roughness: 0.86,
    metalness: 0.05,
  });

  const plasterMat = new THREE.MeshStandardMaterial({
    map: textures.plasterWall,
    color: new THREE.Color('#f4efe4'),
    roughness: 0.88,
    metalness: 0.02,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e2b85c'),
    roughness: 0.28,
    metalness: 0.82,
  });

  const latticeMat = new THREE.MeshStandardMaterial({
    map: textures.latticeWindow,
    emissiveMap: textures.latticeEmissive,
    emissive: new THREE.Color('#ffaa42'),
    emissiveIntensity: 0.45,
    roughness: 0.55,
  });

  const redLanternMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d62e20'),
    emissive: new THREE.Color('#ff5e1f'),
    emissiveIntensity: 0.75,
    roughness: 0.45,
  });

  const stoneLanternGlowMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffe8b6'),
    emissive: new THREE.Color('#ffad44'),
    emissiveIntensity: 0.8,
    roughness: 0.35,
  });

  // Helper: registers a landmark group as clickable
  const registerLandmark = (obj: THREE.Object3D, info: LandmarkInfo) => {
    landmarks.set(info.id, info);
    obj.traverse((child) => {
      child.userData.landmarkId = info.id;
    });
    interactables.push(obj);
  };

  // Helper: Hanging Red Silk Lantern (红灯笼) with gold cap, silk ribs, tassel & breeze sway
  const createHangingLantern = (scale = 1.0, phase = 0): THREE.Group => {
    const pivot = new THREE.Group();
    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01 * scale, 0.01 * scale, 0.22 * scale, 5),
      darkTimberMat
    );
    cord.position.y = -0.11 * scale;
    pivot.add(cord);

    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.13 * scale, 10, 8),
      redLanternMat
    );
    body.scale.set(1.0, 1.28, 1.0);
    body.position.y = -0.34 * scale;
    pivot.add(body);

    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065 * scale, 0.085 * scale, 0.045 * scale, 8),
      goldMat
    );
    topCap.position.y = -0.2 * scale;
    pivot.add(topCap);

    const botCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08 * scale, 0.06 * scale, 0.045 * scale, 8),
      goldMat
    );
    botCap.position.y = -0.49 * scale;
    pivot.add(botCap);

    const tassel = new THREE.Mesh(
      new THREE.ConeGeometry(0.032 * scale, 0.18 * scale, 6),
      vermilionMat
    );
    tassel.rotation.x = Math.PI;
    tassel.position.y = -0.59 * scale;
    pivot.add(tassel);

    hangingLanterns.push({
      pivot,
      phase,
      amp: 0.075 + (phase % 0.04),
    });
    return pivot;
  };

  // Helper: Stone Garden Lantern (石灯笼)
  const createStoneLantern = (x: number, y: number, z: number, scale = 1.0): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(x, y, z);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * scale, 0.23 * scale, 0.16 * scale, 6), weatheredStoneMat);
    base.position.y = 0.08 * scale;
    base.castShadow = true;
    g.add(base);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.1 * scale, 0.42 * scale, 6), weatheredStoneMat);
    post.position.y = 0.36 * scale;
    post.castShadow = true;
    g.add(post);

    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.12 * scale, 0.09 * scale, 6), weatheredStoneMat);
    tray.position.y = 0.6 * scale;
    g.add(tray);

    const firebox = new THREE.Mesh(new THREE.CylinderGeometry(0.125 * scale, 0.125 * scale, 0.22 * scale, 6), stoneLanternGlowMat);
    firebox.position.y = 0.74 * scale;
    g.add(firebox);

    // 6 thin stone corner mullions around the firebox
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025 * scale, 0.24 * scale, 0.025 * scale), weatheredStoneMat);
      bar.position.set(Math.cos(a) * 0.125 * scale, 0.74 * scale, Math.sin(a) * 0.125 * scale);
      g.add(bar);
    }

    const cap = new THREE.Mesh(
      createSweptPolygonRoofGeometry(6, 0.02 * scale, 0.28 * scale, 0.2 * scale, 0.06 * scale, 1.12),
      weatheredStoneMat
    );
    cap.position.y = 0.85 * scale;
    cap.castShadow = true;
    g.add(cap);

    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.045 * scale, 8, 6), weatheredStoneMat);
    orb.position.y = 1.07 * scale;
    g.add(orb);

    return g;
  };

  // ============================================================================
  // 1. NORTH PAVILION (凌云北阁) — Grand Two-Story Octagonal Double-Eave Pavilion
  // ============================================================================
  const northPavilion = new THREE.Group();
  northPavilion.name = 'NorthPavilion';
  const np = LANDMARKS.northPavilion;
  northPavilion.position.set(np.x, np.y, np.z);

  // Two-tier carved white marble Xumi-base terrace (须弥座)
  const npBase1 = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.48, 0.42, 8), marbleMat);
  npBase1.rotation.y = Math.PI / 8;
  npBase1.position.y = 0.18;
  npBase1.castShadow = true;
  npBase1.receiveShadow = true;
  northPavilion.add(npBase1);

  const npBase2 = new THREE.Mesh(new THREE.CylinderGeometry(2.86, 3.02, 0.34, 8), marbleMat);
  npBase2.rotation.y = Math.PI / 8;
  npBase2.position.y = 0.54;
  npBase2.castShadow = true;
  npBase2.receiveShadow = true;
  northPavilion.add(npBase2);

  // Dark polished stone interior floor slab
  const npFloor = new THREE.Mesh(new THREE.CylinderGeometry(2.68, 2.68, 0.06, 8), roofRidgeMat);
  npFloor.rotation.y = Math.PI / 8;
  npFloor.position.y = 0.72;
  npFloor.receiveShadow = true;
  northPavilion.add(npFloor);

  // Carved marble balustrade wrapping the terrace (leaving front south opening for stairs)
  const balRadius = 3.05;
  for (let s = 0; s < 8; s++) {
    const a0 = (s / 8) * Math.PI * 2 + Math.PI / 8;
    const a1 = ((s + 1) / 8) * Math.PI * 2 + Math.PI / 8;
    // Post with lotus bud finial
    const px = Math.cos(a0) * balRadius;
    const pz = Math.sin(a0) * balRadius;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.14), marbleMat);
    post.position.set(px, 0.65, pz);
    post.castShadow = true;
    northPavilion.add(post);

    const bud = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), marbleMat);
    bud.position.set(px, 0.98, pz);
    northPavilion.add(bud);

    // Side rail between posts (skip south-facing front entrance side where midZ > 2.5)
    const midX = (Math.cos(a0) + Math.cos(a1)) * 0.5 * balRadius;
    const midZ = (Math.sin(a0) + Math.sin(a1)) * 0.5 * balRadius;
    if (midZ < 2.2) {
      const segLen = Math.hypot(
        (Math.cos(a1) - Math.cos(a0)) * balRadius,
        (Math.sin(a1) - Math.sin(a0)) * balRadius
      );
      const angle = Math.atan2(Math.sin(a1) - Math.sin(a0), Math.cos(a1) - Math.cos(a0));
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.08, 0.09), marbleMat);
      topRail.position.set(midX, 0.84, midZ);
      topRail.rotation.y = -angle;
      northPavilion.add(topRail);

      const panel = new THREE.Mesh(new THREE.BoxGeometry(segLen - 0.12, 0.24, 0.05), marbleMat);
      panel.position.set(midX, 0.62, midZ);
      panel.rotation.y = -angle;
      northPavilion.add(panel);
    }
  }

  // Grand carved marble staircase descending from terrace (z = +2.85) down to North Promenade
  const stairSteps = 10;
  for (let i = 0; i < stairSteps; i++) {
    const t = i / (stairSteps - 1);
    const sy = THREE.MathUtils.lerp(0.62, -1.32, t);
    const sz = THREE.MathUtils.lerp(2.75, 4.95, t);
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.24, 0.34), marbleMat);
    step.position.set(0, sy, sz);
    step.castShadow = true;
    step.receiveShadow = true;
    northPavilion.add(step);
  }
  // Sloping marble cheek walls flanking the grand staircase
  for (const sx of [-1.06, 1.06]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 2.75), marbleMat);
    cheek.position.set(sx, -0.18, 3.85);
    cheek.rotation.x = 0.72;
    cheek.castShadow = true;
    northPavilion.add(cheek);

    const endPost = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.72, 0.22), marbleMat);
    endPost.position.set(sx, -1.02, 5.05);
    endPost.castShadow = true;
    northPavilion.add(endPost);

    const endOrb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), marbleMat);
    endOrb.position.set(sx, -0.58, 5.05);
    northPavilion.add(endOrb);
  }

  // First Story: 8 Vermilion Columns + Decorative Eave Beams + Interior Lattice Walls
  const colRad1 = 2.28;
  const story1H = 2.05;
  for (let s = 0; s < 8; s++) {
    const a = (s / 8) * Math.PI * 2 + Math.PI / 8;
    const cx = Math.cos(a) * colRad1;
    const cz = Math.sin(a) * colRad1;

    // Carved marble column drum plinth (柱础)
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.14, 10), marbleMat);
    drum.position.set(cx, 0.78, cz);
    northPavilion.add(drum);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, story1H, 12), vermilionMat);
    col.position.set(cx, 0.78 + story1H * 0.5, cz);
    col.castShadow = true;
    northPavilion.add(col);

    // Ornate Dougong bracket block cluster (斗拱) crowning each pillar
    const dg1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.36), darkTimberMat);
    dg1.position.set(cx, 0.78 + story1H - 0.04, cz);
    dg1.rotation.y = -a;
    northPavilion.add(dg1);

    const dg2 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.22), goldMat);
    dg2.position.set(cx, 0.78 + story1H + 0.06, cz);
    dg2.rotation.y = -a;
    northPavilion.add(dg2);
  }

  // Upper ring lintel beam & glowing back lattice walls (front 3 bays open so interior tea scene is visible!)
  const ringBeam1 = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.38, 0.24, 8, 1, true), darkTimberMat);
  ringBeam1.rotation.y = Math.PI / 8;
  ringBeam1.position.y = 0.78 + story1H - 0.1;
  northPavilion.add(ringBeam1);

  for (let s = 0; s < 8; s++) {
    const a0 = (s / 8) * Math.PI * 2 + Math.PI / 8;
    const a1 = ((s + 1) / 8) * Math.PI * 2 + Math.PI / 8;
    const midX = (Math.cos(a0) + Math.cos(a1)) * 0.5 * 1.98;
    const midZ = (Math.sin(a0) + Math.sin(a1)) * 0.5 * 1.98;
    // Leave southern front bays open so scholars playing Go & tea table inside are visible!
    if (midZ < 0.75) {
      const segLen = Math.hypot(
        (Math.cos(a1) - Math.cos(a0)) * 1.98,
        (Math.sin(a1) - Math.sin(a0)) * 1.98
      );
      const angle = Math.atan2(Math.sin(a1) - Math.sin(a0), Math.cos(a1) - Math.cos(a0));
      const latticePanel = new THREE.Mesh(new THREE.BoxGeometry(segLen, 1.72, 0.08), latticeMat);
      latticePanel.position.set(midX, 0.78 + 0.96, midZ);
      latticePanel.rotation.y = -angle;
      northPavilion.add(latticePanel);
    }
  }

  // Interior Tea Table, Celadon Teapot, & Weiqi (Go) Board inside North Pavilion!
  const teaTable = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.07, 12), darkTimberMat);
  teaTable.position.set(0, 1.24, -0.05);
  northPavilion.add(teaTable);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 0.48, 8), darkTimberMat);
  tableLeg.position.set(0, 0.98, -0.05);
  northPavilion.add(tableLeg);
  const goBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.04, 0.42),
    new THREE.MeshStandardMaterial({ color: '#d8b475', roughness: 0.5 })
  );
  goBoard.position.set(0, 1.29, -0.05);
  northPavilion.add(goBoard);
  const teapot = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 8, 8),
    new THREE.MeshStandardMaterial({ color: '#7ea89b', roughness: 0.25, metalness: 0.1 })
  );
  teapot.position.set(0.24, 1.33, 0.14);
  northPavilion.add(teapot);

  // First-Tier Sweeping Octagonal Roof
  const roof1Group = new THREE.Group();
  roof1Group.position.y = 0.78 + story1H + 0.05;
  const roof1Mesh = new THREE.Mesh(
    createSweptPolygonRoofGeometry(8, 1.48, 3.68, 1.28, 0.36, 1.15),
    roofMat
  );
  roof1Mesh.castShadow = true;
  roof1Mesh.receiveShadow = true;
  roof1Group.add(roof1Mesh);

  const roof1Tips = addPolygonRoofRibs(
    roof1Group,
    8,
    1.48,
    3.68,
    1.28,
    0.36,
    1.15,
    roofRidgeMat,
    goldMat
  );
  // Hang swaying red silk lanterns from all 8 upturned corner tips of lower roof!
  roof1Tips.forEach((tip, idx) => {
    const lantern = createHangingLantern(0.92, idx * 0.8);
    lantern.position.set(tip.x * 0.94, tip.y - 0.04, tip.z * 0.94);
    roof1Group.add(lantern);
  });
  northPavilion.add(roof1Group);

  // Calligraphy Plaque 「凌云北阁」 mounted proudly on front eave lintel!
  const npPlaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.54, 0.08), goldMat);
  npPlaqueFrame.position.set(0, 2.74, 2.38);
  npPlaqueFrame.rotation.x = 0.12;
  northPavilion.add(npPlaqueFrame);
  const npPlaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.32, 0.46),
    new THREE.MeshStandardMaterial({ map: textures.plaqueNorth, roughness: 0.35 })
  );
  npPlaqueFace.position.set(0, 2.74, 2.43);
  npPlaqueFace.rotation.x = 0.12;
  northPavilion.add(npPlaqueFace);

  // Second Story (重檐上阁) with glowing octagon lantern-gallery & sweeping upper spire roof
  const story2BaseY = 0.78 + story1H + 1.05;
  const story2H = 1.52;
  const upperGallery = new THREE.Mesh(
    new THREE.CylinderGeometry(1.52, 1.55, story2H, 8),
    latticeMat
  );
  upperGallery.rotation.y = Math.PI / 8;
  upperGallery.position.y = story2BaseY + story2H * 0.5;
  upperGallery.castShadow = true;
  northPavilion.add(upperGallery);

  // 8 Red corner columns & decorative wooden balcony wrapping 2nd floor
  for (let s = 0; s < 8; s++) {
    const a = (s / 8) * Math.PI * 2 + Math.PI / 8;
    const uCol = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.09, story2H + 0.08, 10), vermilionMat);
    uCol.position.set(Math.cos(a) * 1.68, story2BaseY + story2H * 0.5, Math.sin(a) * 1.68);
    uCol.castShadow = true;
    northPavilion.add(uCol);
  }
  const upperBalcony = new THREE.Mesh(
    new THREE.CylinderGeometry(1.88, 1.88, 0.36, 8, 1, true),
    vermilionMat
  );
  upperBalcony.rotation.y = Math.PI / 8;
  upperBalcony.position.y = story2BaseY + 0.24;
  northPavilion.add(upperBalcony);

  // Upper Sweeping Octagonal Roof + Golden Baoding Spire (鎏金宝顶)
  const roof2Group = new THREE.Group();
  roof2Group.position.y = story2BaseY + story2H;
  const roof2Mesh = new THREE.Mesh(
    createSweptPolygonRoofGeometry(8, 0.06, 2.86, 1.58, 0.42, 1.17),
    roofMat
  );
  roof2Mesh.castShadow = true;
  roof2Mesh.receiveShadow = true;
  roof2Group.add(roof2Mesh);

  const roof2Tips = addPolygonRoofRibs(
    roof2Group,
    8,
    0.06,
    2.86,
    1.58,
    0.42,
    1.17,
    roofRidgeMat,
    goldMat
  );
  roof2Tips.forEach((tip, idx) => {
    if (idx % 2 === 0) {
      const lantern = createHangingLantern(0.74, idx * 1.1 + 2.0);
      lantern.position.set(tip.x * 0.93, tip.y - 0.04, tip.z * 0.93);
      roof2Group.add(lantern);
    }
  });

  // Ornate Gilded Roof Finial Spire (鎏金宝顶)
  const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.18, 10), goldMat);
  spireBase.position.y = 1.62;
  roof2Group.add(spireBase);
  const spireOrb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), goldMat);
  spireOrb.position.y = 1.84;
  roof2Group.add(spireOrb);
  const spireNeedle = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.62, 10), goldMat);
  spireNeedle.position.y = 2.26;
  roof2Group.add(spireNeedle);

  northPavilion.add(roof2Group);

  // Warm interior glow point light for North Pavilion
  const npLight = new THREE.PointLight('#ff9a3c', 1.0, 12, 1.6);
  npLight.position.set(0, 2.4, 0.3);
  northPavilion.add(npLight);
  lanternPointLights.push({ light: npLight, baseIntensity: 6.5 });

  group.add(northPavilion);
  registerLandmark(northPavilion, {
    id: 'northPavilion',
    nameCn: '凌云北阁',
    nameEn: 'North Pavilion',
    poem: '「飞檐凌翠微，高阁听松风。」',
    description:
      'A double-eaved octagonal imperial pavilion rising atop the northern white-marble terrace, where two scholars play Weiqi over celadon tea.',
    position: new THREE.Vector3(np.x, np.y + 3.2, np.z),
  });

  // ============================================================================
  // 2. SOUTH PAVILION (映月南阁) — Waterside Jiangnan Teahouse & Lotus Pier
  // ============================================================================
  const southPavilion = new THREE.Group();
  southPavilion.name = 'SouthPavilion';
  const sp = LANDMARKS.southPavilion;
  southPavilion.position.set(sp.x, sp.y, sp.z);

  // Raised stone foundation plinth
  const spBase = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.45, 3.4), stoneMat);
  spBase.position.set(-0.2, 0.16, 0);
  spBase.castShadow = true;
  spBase.receiveShadow = true;
  southPavilion.add(spBase);

  // Cantilevered Waterside Wooden Teahouse Deck (水榭) extending East over the Koi Pond!
  const deckMesh = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.16, 3.2), warmCedarMat);
  deckMesh.position.set(2.85, 0.32, 0);
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  southPavilion.add(deckMesh);

  // Timber pilings plunging from the waterside deck down into the canal riverbed
  const pilingCoords: [number, number][] = [
    [2.1, -1.35],
    [3.95, -1.35],
    [2.1, 0],
    [3.95, 0],
    [2.1, 1.35],
    [3.95, 1.35],
  ];
  for (const [px, pz] of pilingCoords) {
    const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.25, 8), darkTimberMat);
    pile.position.set(px, -0.82, pz);
    pile.castShadow = true;
    southPavilion.add(pile);
  }

  // Iconic Suzhou curving waterside benches ("美人靠" Meirenkao) along the east & north/south edges
  const buildMeirenkao = (len: number, x: number, z: number, rotY: number) => {
    const railG = new THREE.Group();
    railG.position.set(x, 0.42, z);
    railG.rotation.y = rotY;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.28), warmCedarMat);
    seat.position.y = 0.22;
    railG.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(len, 0.36, 0.07), vermilionMat);
    back.position.set(0, 0.46, 0.16);
    back.rotation.x = 0.22;
    railG.add(back);
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.07, 0.1), darkTimberMat);
    topBar.position.set(0, 0.65, 0.2);
    railG.add(topBar);
    southPavilion.add(railG);
  };
  buildMeirenkao(2.65, 4.02, 0, Math.PI / 2);
  buildMeirenkao(1.8, 2.95, -1.48, Math.PI);
  buildMeirenkao(1.8, 2.95, 1.48, 0);

  // Lower boat-landing wooden dock steps extending North toward the canal
  const dock = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.14, 1.15), warmCedarMat);
  dock.position.set(2.9, -0.45, -2.05);
  dock.castShadow = true;
  dock.receiveShadow = true;
  southPavilion.add(dock);
  for (const dx of [2.25, 3.55]) {
    const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.35, 7), darkTimberMat);
    bollard.position.set(dx, -0.72, -2.52);
    southPavilion.add(bollard);
  }

  // Main South Pavilion Columns (10 Vermilion Columns spanning main hall + waterside veranda)
  const spH = 2.15;
  const colXs = [-2.15, -0.55, 1.15, 2.75];
  const colZs = [-1.42, 1.42];
  for (const cx of colXs) {
    for (const cz of colZs) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.115, spH, 10), vermilionMat);
      col.position.set(cx, 0.38 + spH * 0.5, cz);
      col.castShadow = true;
      southPavilion.add(col);

      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.28), darkTimberMat);
      bracket.position.set(cx, 0.38 + spH - 0.04, cz);
      southPavilion.add(bracket);
    }
  }

  // Glowing Chinese Lattice Teahouse Walls on the western half (leaving eastern waterside open!)
  const westHallWall = new THREE.Mesh(new THREE.BoxGeometry(2.95, 1.88, 2.52), latticeMat);
  westHallWall.position.set(-0.68, 0.38 + 0.96, 0);
  westHallWall.castShadow = true;
  southPavilion.add(westHallWall);

  // Dark wooden fascia eaves beam
  const spBeam = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.22, 3.05), darkTimberMat);
  spBeam.position.set(0.3, 0.38 + spH - 0.08, 0);
  southPavilion.add(spBeam);

  // Grand Sweeping Xieshan Roof (歇山顶) over South Pavilion
  const spRoofGroup = new THREE.Group();
  spRoofGroup.position.set(0.3, 0.38 + spH + 0.02, 0);
  const spRoofMesh = new THREE.Mesh(
    createSweptRectRoofGeometry(6.75, 4.65, 2.85, 1.52, 0.34),
    roofMat
  );
  spRoofMesh.castShadow = true;
  spRoofMesh.receiveShadow = true;
  spRoofGroup.add(spRoofMesh);

  // Main Roof Ridge (正脊) + Upturned Golden Chiwen Dragon Finials (鸱吻)
  const mainRidge = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.14, 0.16), roofRidgeMat);
  mainRidge.position.y = 1.55;
  spRoofGroup.add(mainRidge);
  for (const sx of [-1.46, 1.46]) {
    const chiwen = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.36, 6), goldMat);
    chiwen.position.set(sx, 1.72, 0);
    chiwen.rotation.z = -sx * 0.22;
    spRoofGroup.add(chiwen);
  }

  // Hanging red silk lanterns at all 4 upturned corners of South Pavilion!
  const spCorners: [number, number][] = [
    [-3.38, -2.32],
    [3.38, -2.32],
    [-3.38, 2.32],
    [3.38, 2.32],
  ];
  spCorners.forEach(([lx, lz], i) => {
    const lantern = createHangingLantern(0.95, i * 1.3 + 0.5);
    lantern.position.set(lx, 0.36, lz);
    spRoofGroup.add(lantern);
  });
  southPavilion.add(spRoofGroup);

  // Calligraphy Plaque 「映月南阁」 facing the Grand Moon Bridge & Southern approach
  for (const [pz, rotY] of [
    [-1.56, Math.PI],
    [1.56, 0],
  ] as [number, number][]) {
    const pf = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.5, 0.08), goldMat);
    pf.position.set(0.3, 2.48, pz);
    pf.rotation.y = rotY;
    southPavilion.add(pf);

    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.28, 0.42),
      new THREE.MeshStandardMaterial({ map: textures.plaqueSouth, roughness: 0.35 })
    );
    face.position.set(0.3, 2.48, pz + (rotY === 0 ? 0.045 : -0.045));
    face.rotation.y = rotY;
    southPavilion.add(face);
  }

  // Warm interior & lakeside glow light for South Pavilion
  const spLight = new THREE.PointLight('#ff9c3e', 1.0, 12, 1.6);
  spLight.position.set(1.8, 2.2, 0);
  southPavilion.add(spLight);
  lanternPointLights.push({ light: spLight, baseIntensity: 6.2 });

  group.add(southPavilion);
  registerLandmark(southPavilion, {
    id: 'southPavilion',
    nameCn: '映月南阁',
    nameEn: 'South Waterside Pavilion',
    poem: '「水榭临荷影，弦歌伴画船。」',
    description:
      'A Jiangnan waterside teahouse perched on timber pilings over the koi pond, featuring curved Suzhou lakeside seating and a boat pier.',
    position: new THREE.Vector3(sp.x + 0.5, sp.y + 2.4, sp.z),
  });

  // ============================================================================
  // 3. GRAND ARCHED STONE MOON BRIDGE (玉带拱桥) & SOUTHERN ARCH BRIDGE (迎春桥)
  // ============================================================================
  const buildArchedStoneBridge = (
    name: string,
    cfg: { x: number; zStart: number; zEnd: number; peakY: number; width: number },
    baseY: number,
    withLanterns: boolean
  ): THREE.Group => {
    const bGroup = new THREE.Group();
    bGroup.name = name;
    const len = cfg.zEnd - cfg.zStart;
    const segs = 26;
    const halfW = cfg.width * 0.5;

    // Build solid curved arched masonry bridge deck + stone arch side cheeks
    const shape = new THREE.Shape();
    // Top profile follows exact bridge deck elevation
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = cfg.zStart + t * len;
      const y = getBridgeDeckY(cfg, z, baseY);
      if (i === 0) shape.moveTo(z, y);
      else shape.lineTo(z, y);
    }
    // Bottom arch soffit: sits solidly in the banks at ends and arches high over canal for boats!
    for (let i = segs; i >= 0; i--) {
      const t = i / segs;
      const z = cfg.zStart + t * len;
      const deckY = getBridgeDeckY(cfg, z, baseY);
      // Generous semicircular underside clearance peaking around Y = peakY - 0.38
      const endDrop = Math.pow(Math.abs(t - 0.5) * 2, 2.6) * 1.15;
      const underY = deckY - 0.34 - endDrop;
      shape.lineTo(z, underY);
    }
    shape.closePath();

    const extrudeGeom = new THREE.ExtrudeGeometry(shape, {
      depth: cfg.width,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    // ExtrudeGeometry builds in XY plane along +Z; map (shapeX->Z, shapeY->Y, extrudeZ->X)
    extrudeGeom.rotateY(-Math.PI / 2);
    extrudeGeom.translate(cfg.x + halfW, 0, 0);

    const bridgeBody = new THREE.Mesh(extrudeGeom, stoneMat);
    bridgeBody.castShadow = true;
    bridgeBody.receiveShadow = true;
    bGroup.add(bridgeBody);

    // Subtle sculpted stone step treads across the curved arch
    for (let i = 1; i < 18; i++) {
      const t = i / 18;
      const z = cfg.zStart + t * len;
      const y = getBridgeDeckY(cfg, z, baseY);
      const tread = new THREE.Mesh(
        new THREE.BoxGeometry(cfg.width - 0.16, 0.06, 0.2),
        marbleMat
      );
      tread.position.set(cfg.x, y + 0.015, z);
      tread.receiveShadow = true;
      bGroup.add(tread);
    }

    // Carved White Marble Balustrades + Lotus Posts curving gracefully along both sides
    const posts = 9;
    for (const side of [-1, 1]) {
      const rx = cfg.x + side * (halfW - 0.08);
      const railPts: THREE.Vector3[] = [];
      for (let i = 0; i <= posts; i++) {
        const t = i / posts;
        const z = cfg.zStart + t * len;
        const y = getBridgeDeckY(cfg, z, baseY);
        railPts.push(new THREE.Vector3(rx, y + 0.44, z));

        const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.5, 0.11), marbleMat);
        post.position.set(rx, y + 0.24, z);
        post.castShadow = true;
        bGroup.add(post);

        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.072, 8, 6), marbleMat);
        cap.position.set(rx, y + 0.52, z);
        bGroup.add(cap);
      }
      const railCurve = new THREE.CatmullRomCurve3(railPts);
      const handrail = new THREE.Mesh(
        new THREE.TubeGeometry(railCurve, 24, 0.048, 8, false),
        marbleMat
      );
      handrail.castShadow = true;
      bGroup.add(handrail);

      const midPts = railPts.map((p) => new THREE.Vector3(p.x, p.y - 0.22, p.z));
      const midRail = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(midPts), 24, 0.032, 6, false),
        marbleMat
      );
      bGroup.add(midRail);
    }

    // Glowing warm bridge lanterns at the central arch crest
    if (withLanterns) {
      const midZ = (cfg.zStart + cfg.zEnd) * 0.5;
      const peakY = getBridgeDeckY(cfg, midZ, baseY);
      const bLight = new THREE.PointLight('#ffa94d', 0.8, 9.5, 1.7);
      bLight.position.set(cfg.x, peakY + 0.9, midZ);
      bGroup.add(bLight);
      lanternPointLights.push({ light: bLight, baseIntensity: 4.5 });
    }

    return bGroup;
  };

  const moonBridge = buildArchedStoneBridge('GrandMoonBridge', LANDMARKS.moonBridge, 0.92, true);
  group.add(moonBridge);
  registerLandmark(moonBridge, {
    id: 'moonBridge',
    nameCn: '玉带拱桥',
    nameEn: 'Jade Belt Moon Bridge',
    poem: '「长虹卧碧波，画舫桥下过。」',
    description:
      'A high-arched white-marble moon bridge spanning the central canal, linking South and North Pavilions while sampan boats glide beneath.',
    position: new THREE.Vector3(
      LANDMARKS.moonBridge.x,
      LANDMARKS.moonBridge.peakY + 0.8,
      (LANDMARKS.moonBridge.zStart + LANDMARKS.moonBridge.zEnd) * 0.5
    ),
  });

  const southBridge = buildArchedStoneBridge('SouthArchBridge', LANDMARKS.southBridge, 0.9, true);
  group.add(southBridge);
  registerLandmark(southBridge, {
    id: 'southBridge',
    nameCn: '迎春石桥',
    nameEn: 'Spring Welcome Bridge',
    poem: '「芳堤柳色新，一桥通幽境。」',
    description:
      'The southern stone arch welcoming travelers from the ceremonial Paifang archway onto the South Pavilion island.',
    position: new THREE.Vector3(
      LANDMARKS.southBridge.x,
      LANDMARKS.southBridge.peakY + 0.8,
      (LANDMARKS.southBridge.zStart + LANDMARKS.southBridge.zEnd) * 0.5
    ),
  });

  // ============================================================================
  // 4. ZIGZAG NINE-TURN BRIDGE (九曲桥) OVER THE LOTUS & KOI POND
  // ============================================================================
  const zigzagGroup = new THREE.Group();
  zigzagGroup.name = 'ZigzagBridge';
  const deckY = 0.84;
  const deckW = 0.92;

  for (let i = 0; i < ZIGZAG_BRIDGE_POINTS.length - 1; i++) {
    const [ax, az] = ZIGZAG_BRIDGE_POINTS[i];
    const [bx, bz] = ZIGZAG_BRIDGE_POINTS[i + 1];
    const segLen = Math.hypot(bx - ax, bz - az);
    const angle = Math.atan2(bz - az, bx - ax);
    const mx = (ax + bx) * 0.5;
    const mz = (az + bz) * 0.5;

    // Build each segment cleanly inside a local aligned sub-group so rails & slabs never skew!
    const segGroup = new THREE.Group();
    segGroup.position.set(mx, deckY, mz);
    segGroup.rotation.y = -angle;

    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(segLen + 0.22, 0.14, deckW),
      stoneMat
    );
    slab.castShadow = true;
    slab.receiveShadow = true;
    segGroup.add(slab);

    // Classic low vermilion side railings with small balusters
    for (const side of [-1, 1]) {
      const zOff = side * (deckW * 0.44);
      const topRail = new THREE.Mesh(
        new THREE.BoxGeometry(segLen + 0.04, 0.05, 0.055),
        vermilionMat
      );
      topRail.position.set(0, 0.34, zOff);
      topRail.castShadow = true;
      segGroup.add(topRail);

      const midRail = new THREE.Mesh(
        new THREE.BoxGeometry(segLen, 0.035, 0.04),
        warmCedarMat
      );
      midRail.position.set(0, 0.19, zOff);
      segGroup.add(midRail);
    }

    zigzagGroup.add(segGroup);

    // Supporting stone pier submerged under each bend vertex + corner marble post
    const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.2, 8), weatheredStoneMat);
    pier.position.set(ax, deckY - 1.12, az);
    zigzagGroup.add(pier);

    const cornerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.145, 8), stoneMat);
    cornerCap.position.set(ax, deckY, az);
    cornerCap.receiveShadow = true;
    zigzagGroup.add(cornerCap);
  }
  // End stone pier on last vertex
  const [lastX, lastZ] = ZIGZAG_BRIDGE_POINTS[ZIGZAG_BRIDGE_POINTS.length - 1];
  const lastPier = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.2, 8), weatheredStoneMat);
  lastPier.position.set(lastX, deckY - 1.12, lastZ);
  zigzagGroup.add(lastPier);

  group.add(zigzagGroup);
  registerLandmark(zigzagGroup, {
    id: 'zigzagBridge',
    nameCn: '荷塘九曲桥',
    nameEn: 'Nine-Turn Lotus Bridge',
    poem: '「曲桥浮碧水，十里荷花香。」',
    description:
      'A classic Suzhou zigzag walkway winding closely over blooming pink lotuses and darting koi schools toward the mossy pond islet.',
    position: new THREE.Vector3(10.2, 1.5, 4.8),
  });

  // ============================================================================
  // 5. SUZHOU WHITEWASHED GARDEN WALLS (粉墙黛瓦), HORSE-HEAD GABLES & MOON GATE (月洞门)
  // ============================================================================
  const courtyardWalls = new THREE.Group();
  courtyardWalls.name = 'SuzhouGardenWalls';
  const wallBaseY = LANDMARKS.zenCourtyard.y;

  const buildTiledWallSegment = (
    ax: number,
    az: number,
    bx: number,
    bz: number,
    wallH = 1.65,
    withLatticeWindow = false
  ) => {
    const len = Math.hypot(bx - ax, bz - az);
    const angle = Math.atan2(bz - az, bx - ax);
    const mx = (ax + bx) * 0.5;
    const mz = (az + bz) * 0.5;

    const wGroup = new THREE.Group();
    wGroup.position.set(mx, wallBaseY, mz);
    wGroup.rotation.y = -angle;

    // Dark stone foundation plinth strip
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(len, 0.24, 0.34), weatheredStoneMat);
    plinth.position.y = 0.08;
    wGroup.add(plinth);

    // Whitewashed stucco wall body
    const body = new THREE.Mesh(new THREE.BoxGeometry(len, wallH, 0.24), plasterMat);
    body.position.y = 0.2 + wallH * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    wGroup.add(body);

    // Sloped dark charcoal-tile coping cap (黛瓦压顶)
    const capL = new THREE.Mesh(new THREE.BoxGeometry(len + 0.16, 0.09, 0.28), roofRidgeMat);
    capL.position.set(0, 0.2 + wallH + 0.06, -0.09);
    capL.rotation.x = -0.35;
    capL.castShadow = true;
    wGroup.add(capL);

    const capR = new THREE.Mesh(new THREE.BoxGeometry(len + 0.16, 0.09, 0.28), roofRidgeMat);
    capR.position.set(0, 0.2 + wallH + 0.06, 0.09);
    capR.rotation.x = 0.35;
    capR.castShadow = true;
    wGroup.add(capR);

    const ridge = new THREE.Mesh(new THREE.BoxGeometry(len + 0.18, 0.09, 0.1), roofRidgeMat);
    ridge.position.set(0, 0.2 + wallH + 0.13, 0);
    wGroup.add(ridge);

    // Optional decorative octagonal Suzhou lattice window (花漏窗) inset
    if (withLatticeWindow && len > 2.2) {
      const frame = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.46, 0.29, 8),
        roofRidgeMat
      );
      frame.rotation.x = Math.PI / 2;
      frame.position.set(0, 0.2 + wallH * 0.56, 0);
      wGroup.add(frame);

      const pane = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.38, 0.31, 8),
        latticeMat
      );
      pane.rotation.x = Math.PI / 2;
      pane.position.set(0, 0.2 + wallH * 0.56, 0);
      wGroup.add(pane);
    }

    courtyardWalls.add(wGroup);
  };

  // Stepped Huizhou Horse-Head Gable Pillar (马头墙)
  const addHorseHeadGable = (x: number, z: number, height: number, rotY = 0) => {
    const g = new THREE.Group();
    g.position.set(x, wallBaseY, z);
    g.rotation.y = rotY;
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.48, height, 0.42), plasterMat);
    pillar.position.y = height * 0.5;
    pillar.castShadow = true;
    g.add(pillar);

    const eave = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.1, 0.58), roofRidgeMat);
    eave.position.y = height + 0.05;
    eave.castShadow = true;
    g.add(eave);

    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.14), roofRidgeMat);
    ridge.position.y = height + 0.14;
    g.add(ridge);

    courtyardWalls.add(g);
  };

  // North & East enclosure walls of the NE Bamboo Zen Courtyard
  buildTiledWallSegment(4.65, -12.35, 12.65, -12.35, 1.85, true);
  buildTiledWallSegment(12.65, -12.35, 12.65, -4.15, 1.75, true);
  buildTiledWallSegment(4.65, -12.35, 4.65, -5.85, 1.65, false);
  buildTiledWallSegment(6.95, -4.15, 12.65, -4.15, 1.55, true);

  addHorseHeadGable(4.65, -12.35, 2.38);
  addHorseHeadGable(8.65, -12.35, 2.25);
  addHorseHeadGable(12.65, -12.35, 2.48);
  addHorseHeadGable(12.65, -8.25, 2.2);
  addHorseHeadGable(12.65, -4.15, 2.15);

  // True Sculpted Circular Moon Gate (月洞门) connecting North Promenade to Zen Courtyard!
  const moonGateGroup = new THREE.Group();
  moonGateGroup.position.set(LANDMARKS.moonGate.x + 0.25, wallBaseY, -4.15);
  moonGateGroup.rotation.y = 0.34; // Angled gracefully toward the North Promenade

  const gateShape = new THREE.Shape();
  gateShape.moveTo(-1.75, 0);
  gateShape.lineTo(1.75, 0);
  gateShape.lineTo(1.75, 2.28);
  gateShape.lineTo(-1.75, 2.28);
  gateShape.closePath();

  const holePath = new THREE.Path();
  holePath.absarc(0, 1.05, 0.86, 0, Math.PI * 2, true);
  gateShape.holes.push(holePath);

  const gateGeom = new THREE.ExtrudeGeometry(gateShape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  gateGeom.translate(0, 0, -0.16);
  const gateMesh = new THREE.Mesh(gateGeom, plasterMat);
  gateMesh.castShadow = true;
  gateMesh.receiveShadow = true;
  moonGateGroup.add(gateMesh);

  // Dark slate trim ring framing the circular Moon Gate opening
  const gateRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.87, 0.055, 8, 28),
    roofRidgeMat
  );
  gateRing.position.set(0, 1.05, 0);
  moonGateGroup.add(gateRing);

  // Tiled eave canopy atop the Moon Gate
  const gateRoof = new THREE.Mesh(
    createSweptRectRoofGeometry(4.05, 1.05, 3.05, 0.42, 0.12),
    roofMat
  );
  gateRoof.position.set(0, 2.24, 0);
  gateRoof.castShadow = true;
  moonGateGroup.add(gateRoof);

  // Two hanging lanterns flanking the Moon Gate
  for (const sx of [-1.25, 1.25]) {
    const l = createHangingLantern(0.75, sx + 3.0);
    l.position.set(sx, 2.22, 0.32);
    moonGateGroup.add(l);
  }
  courtyardWalls.add(moonGateGroup);

  const zenLight = new THREE.PointLight('#ffaa4a', 0.9, 10, 1.7);
  zenLight.position.set(LANDMARKS.zenCourtyard.x, wallBaseY + 2.1, LANDMARKS.zenCourtyard.z);
  courtyardWalls.add(zenLight);
  lanternPointLights.push({ light: zenLight, baseIntensity: 4.0 });

  group.add(courtyardWalls);
  registerLandmark(courtyardWalls, {
    id: 'zenCourtyard',
    nameCn: '翠竹禅院',
    nameEn: 'Moon Gate & Bamboo Courtyard',
    poem: '「月门掩翠竹，白沙听清风。」',
    description:
      'Enclosed by Suzhou whitewashed walls with horse-head gables and a circular Moon Gate, where a Tai Chi master practices among raked gravel and bamboo.',
    position: new THREE.Vector3(LANDMARKS.zenCourtyard.x, wallBaseY + 2.0, LANDMARKS.zenCourtyard.z),
  });

  // ============================================================================
  // 6. FIVE-TIER MINIATURE STONE PAGODA (玲珑五层石塔) ON NW MOUNTAIN PEAK
  // ============================================================================
  const pagodaGroup = new THREE.Group();
  pagodaGroup.name = 'MountainPagoda';
  const pg = LANDMARKS.pagoda;
  pagodaGroup.position.set(pg.x, pg.y, pg.z);

  const pgBase = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.38, 0.36, 6), stoneMat);
  pgBase.position.y = 0.14;
  pgBase.castShadow = true;
  pgBase.receiveShadow = true;
  pagodaGroup.add(pgBase);

  let curY = 0.32;
  for (let tier = 0; tier < 5; tier++) {
    const scale = Math.pow(0.84, tier);
    const bodyR = 0.72 * scale;
    const bodyH = 0.62 * scale;
    const roofR = 1.24 * scale;
    const roofH = 0.34 * scale;

    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(bodyR * 0.92, bodyR, bodyH, 6),
      tier % 2 === 0 ? plasterMat : weatheredStoneMat
    );
    core.position.y = curY + bodyH * 0.5;
    core.castShadow = true;
    pagodaGroup.add(core);

    // Tiny glowing shrine window slit on front of each tier
    const slit = new THREE.Mesh(
      new THREE.BoxGeometry(0.18 * scale, 0.28 * scale, bodyR * 1.98),
      stoneLanternGlowMat
    );
    slit.position.y = curY + bodyH * 0.5;
    pagodaGroup.add(slit);

    const roof = new THREE.Mesh(
      createSweptPolygonRoofGeometry(6, bodyR * 0.65, roofR, roofH, 0.14 * scale, 1.16),
      roofMat
    );
    roof.position.y = curY + bodyH - 0.04;
    roof.castShadow = true;
    pagodaGroup.add(roof);

    curY += bodyH + roofH * 0.65;
  }

  // Slender bronze-gold pagoda steeple spire (塔刹)
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.75, 8), goldMat);
  spire.position.y = curY + 0.36;
  pagodaGroup.add(spire);
  for (let r = 0; r < 3; r++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12 - r * 0.025, 0.018, 6, 12), goldMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = curY + 0.16 + r * 0.11;
    pagodaGroup.add(ring);
  }

  const pgLight = new THREE.PointLight('#ffaa48', 0.6, 8, 1.8);
  pgLight.position.set(0, 1.8, 0.8);
  pagodaGroup.add(pgLight);
  lanternPointLights.push({ light: pgLight, baseIntensity: 3.2 });

  group.add(pagodaGroup);
  registerLandmark(pagodaGroup, {
    id: 'pagoda',
    nameCn: '玲珑石塔',
    nameEn: 'Five-Tier Mountain Pagoda',
    poem: '「翠峰藏古塔，飞瀑落寒潭。」',
    description:
      'A five-story hexagonal pagoda crowning the northwest Taihu-stone cliffs above the cascading two-stage mountain waterfall.',
    position: new THREE.Vector3(pg.x, pg.y + 2.6, pg.z),
  });

  // ============================================================================
  // 7. SOUTHERN CEREMONIAL PAIFANG ARCHWAY (南北胜境牌坊)
  // ============================================================================
  const paifang = new THREE.Group();
  paifang.name = 'PaifangArchway';
  const pf = LANDMARKS.paifang;
  paifang.position.set(pf.x, pf.y, pf.z);

  const pfXs = [-1.72, -0.78, 0.78, 1.72];
  const pfHs = [2.15, 2.75, 2.75, 2.15];
  pfXs.forEach((px, i) => {
    const drum = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.38, 0.42), marbleMat);
    drum.position.set(px, 0.18, 0);
    drum.castShadow = true;
    paifang.add(drum);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, pfHs[i], 10), vermilionMat);
    col.position.set(px, 0.35 + pfHs[i] * 0.5, 0);
    col.castShadow = true;
    paifang.add(col);
  });

  // Cross lintel beams
  const midBeam = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.18, 0.16), darkTimberMat);
  midBeam.position.set(0, 2.25, 0);
  paifang.add(midBeam);

  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.22, 0.18), vermilionMat);
  topBeam.position.set(0, 2.86, 0);
  paifang.add(topBeam);

  // Three sweeping roofs (tall central roof + two lower side bay roofs)
  const centerRoof = new THREE.Mesh(
    createSweptRectRoofGeometry(2.35, 0.92, 1.45, 0.46, 0.16),
    roofMat
  );
  centerRoof.position.set(0, 2.98, 0);
  centerRoof.castShadow = true;
  paifang.add(centerRoof);

  for (const sx of [-1.32, 1.32]) {
    const sideRoof = new THREE.Mesh(
      createSweptRectRoofGeometry(1.18, 0.78, 0.55, 0.32, 0.12),
      roofMat
    );
    sideRoof.position.set(sx, 2.42, 0);
    sideRoof.castShadow = true;
    paifang.add(sideRoof);
  }

  // Calligraphy Plaque 「南北胜境」
  const pfPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.24, 0.42),
    new THREE.MeshStandardMaterial({ map: textures.plaquePaifang, roughness: 0.35 })
  );
  pfPlaque.position.set(0, 2.66, 0.11);
  paifang.add(pfPlaque);

  for (const sx of [-0.95, 0.95]) {
    const l = createHangingLantern(0.72, sx * 2.1);
    l.position.set(sx, 2.18, 0.12);
    paifang.add(l);
  }
  group.add(paifang);

  // ============================================================================
  // 8. TURNING WOODEN WATERWHEEL (水车) ON WESTERN MILLRACE
  // ============================================================================
  const waterwheelGroup = new THREE.Group();
  waterwheelGroup.name = 'WoodenWaterwheel';
  const ww = LANDMARKS.waterwheel;
  waterwheelGroup.position.set(ww.x, ww.y, ww.z);

  // Stone bank support abutment & timber A-frame trestle
  const wwBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.45, 0.85), weatheredStoneMat);
  wwBase.position.set(0, -0.32, -0.58);
  wwBase.castShadow = true;
  waterwheelGroup.add(wwBase);

  const axlePost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.35, 0.18), darkTimberMat);
  axlePost.position.set(0, 0.25, -0.18);
  waterwheelGroup.add(axlePost);

  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.05, 8), darkTimberMat);
  axle.rotation.x = Math.PI / 2;
  axle.position.set(0, 0.52, 0.25);
  waterwheelGroup.add(axle);

  // Rotating wheel hub, dual rims, spokes & angled bamboo scoops (竹筒)
  const wheelRotor = new THREE.Group();
  wheelRotor.position.set(0, 0.52, 0.45);
  const wheelR = 1.12;
  for (const oz of [-0.14, 0.14]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(wheelR, 0.05, 7, 24), warmCedarMat);
    rim.position.z = oz;
    rim.castShadow = true;
    wheelRotor.add(rim);
  }
  const spokeCount = 10;
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, wheelR * 2, 0.05), darkTimberMat);
    spoke.rotation.z = a;
    wheelRotor.add(spoke);

    const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.38), warmCedarMat);
    paddle.position.set(Math.cos(a) * wheelR, Math.sin(a) * wheelR, 0);
    paddle.rotation.z = a + 0.35;
    paddle.castShadow = true;
    wheelRotor.add(paddle);
  }
  waterwheelGroup.add(wheelRotor);

  // Bamboo aqueduct trough (竹槽) catching water at the top of the wheel
  const trough = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.2, 8), warmCedarMat);
  trough.rotation.z = Math.PI / 2 - 0.14;
  trough.position.set(-1.1, 1.32, 0.12);
  waterwheelGroup.add(trough);

  group.add(waterwheelGroup);
  registerLandmark(waterwheelGroup, {
    id: 'waterwheel',
    nameCn: '竹溪水车',
    nameEn: 'Canal Wooden Waterwheel',
    poem: '「水车咿呀转，清渠润芳田。」',
    description:
      'A handcrafted timber waterwheel slowly lifted by the western millrace current, channeling clear canal water through a bamboo trough.',
    position: new THREE.Vector3(ww.x, ww.y + 1.4, ww.z + 0.3),
  });

  // ============================================================================
  // 9. GARDEN STONE LANTERNS (石灯笼) ALONG PATHS, BRIDGES & LOTUS ISLET
  // ============================================================================
  const stoneLanternCoords: [number, number, number][] = [
    [-2.05, -2.95, 0.92],
    [1.15, -2.95, 0.92],
    [-2.15, 1.65, 0.9],
    [1.1, 1.65, 0.9],
    [-3.1, 11.9, 0.92],
    [0.85, 11.9, 0.92],
    [LANDMARKS.lotusIslet.x, LANDMARKS.lotusIslet.z - 0.15, 1.08], // Islet centerpiece stone lantern!
    [7.2, -5.8, 0.88],
    [10.8, -9.8, 0.88],
    [-4.3, -4.6, 0.9],
    [-9.5, 9.6, 0.9],
    [11.4, 9.4, 0.88],
  ];

  stoneLanternCoords.forEach(([lx, lz, scale]) => {
    const ly = getTerrainHeight(lx, lz);
    group.add(createStoneLantern(lx, ly - 0.03, lz, scale));
  });

  // Warm point light on the Lotus Islet stone lantern
  const isletLight = new THREE.PointLight('#ffaa46', 0.8, 8.5, 1.7);
  isletLight.position.set(LANDMARKS.lotusIslet.x, 1.65, LANDMARKS.lotusIslet.z);
  group.add(isletLight);
  lanternPointLights.push({ light: isletLight, baseIntensity: 3.8 });

  return {
    group,
    interactables,
    landmarks,
    lanternPointLights,
    update(time, dt, nightFactor) {
      // Gently turn wooden waterwheel
      wheelRotor.rotation.z -= dt * 0.58;

      // Sway all hanging red silk lanterns softly in the garden breeze
      for (const l of hangingLanterns) {
        l.pivot.rotation.z = Math.sin(time * 1.45 + l.phase) * l.amp;
        l.pivot.rotation.x = Math.cos(time * 1.15 + l.phase * 1.3) * (l.amp * 0.65);
      }

      // Dynamically brighten warm window & lantern glow as golden hour transitions into night!
      latticeMat.emissiveIntensity = THREE.MathUtils.lerp(0.18, 1.65, nightFactor);
      redLanternMat.emissiveIntensity = THREE.MathUtils.lerp(0.38, 2.35, nightFactor);
      stoneLanternGlowMat.emissiveIntensity = THREE.MathUtils.lerp(0.25, 2.2, nightFactor);

      // Modulate warm point lights with subtle organic candle flicker
      lanternPointLights.forEach((entry, idx) => {
        const flicker = 0.94 + 0.06 * Math.sin(time * 4.2 + idx * 2.1);
        const dayFactor = THREE.MathUtils.lerp(0.08, 1.0, Math.pow(nightFactor, 0.72));
        entry.light.intensity = entry.baseIntensity * dayFactor * flicker;
      });
    },
  };
}
