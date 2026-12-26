import * as THREE from 'three';
import {
  createClockFaceTexture,
  createFacadeTextures,
  createRoofTileTexture,
  createSignTexture,
  createStoneWallTexture,
} from '../proceduralTextures';

export interface OldQuarterHandle {
  group: THREE.Group;
  jiefangbeiRoot: THREE.Object3D;
  hotpotRoot: THREE.Object3D;
  hotpotEmitterPositions: THREE.Vector3[];
  noodleEmitterPosition: THREE.Vector3;
  update: (time: number, nightFactor: number) => void;
  stokeHotpot: () => void;
}

/**
 * Builds the living architectural heart of old & central Chongqing:
 * 1. Upper Ridge (Y = 9.0): Jiefangbei Liberation Monument (解放碑) + framing commercial towers + vertical neon signs
 * 2. Steep Zigzagging Stone Stairways (山城步道 / 梯坎) descending from Y=9.0 -> Y=4.8 -> Y=1.4
 * 3. Old Quarter Mid-Terrace (Y = 4.8):
 *    - Bayu tiled townhouses with balconies & swaying laundry lines
 *    - Nine-Grid Hotpot Terrace (九宫格老火锅) with glowing red broth pots, red plastic stools & overhead string bulbs
 *    - Chongqing Xiaomian Noodle Stall (板凳面) with striped canopy & steaming boiler
 *    - Bamboo-Chair Teahouse & Mahjong Courtyard (坝坝茶 / 麻将)
 */
export function buildOldQuarter(): OldQuarterHandle {
  const group = new THREE.Group();
  group.name = 'OldQuarterAndJiefangbei';

  const roofTex = createRoofTileTexture();
  const roofMat = new THREE.MeshStandardMaterial({
    map: roofTex,
    color: '#2b313a',
    roughness: 0.74,
  });

  const stoneTex = createStoneWallTexture();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    color: '#c4beb2',
    roughness: 0.88,
  });

  const nightEmissives: { mat: THREE.MeshStandardMaterial; base: number; night: number }[] = [];

  // =========================================================================
  // 1. JIEFANGBEI MONUMENT (解放碑) ON UPPER RIDGE (X = 3.0, Z = 1.6, Y = 9.0)
  // =========================================================================
  const jiefangbeiGroup = new THREE.Group();
  jiefangbeiGroup.position.set(3.0, 9.0, 1.6);
  jiefangbeiGroup.userData.landmarkId = 'jiefangbei';

  const creamMarbleMat = new THREE.MeshStandardMaterial({
    color: '#ebe4d3',
    roughness: 0.55,
    metalness: 0.08,
  });
  const warmStoneMat = new THREE.MeshStandardMaterial({
    color: '#c9bfa9',
    roughness: 0.72,
  });

  // Stepped octagonal monument base
  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.52, 0.24, 8), warmStoneMat);
  step1.position.y = 0.12;
  step1.receiveShadow = true;
  jiefangbeiGroup.add(step1);

  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.18, 0.24, 8), warmStoneMat);
  step2.position.y = 0.36;
  jiefangbeiGroup.add(step2);

  // Octagonal monument shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.76, 3.8, 8), creamMarbleMat);
  shaft.position.y = 2.38;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  jiefangbeiGroup.add(shaft);

  // Subtle vertical relief pilasters
  const cornice = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.68, 0.28, 8), warmStoneMat);
  cornice.position.y = 4.32;
  jiefangbeiGroup.add(cornice);

  // Observation belfry with 4 glowing circular clocks!
  const belfry = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.58, 0.92, 8), creamMarbleMat);
  belfry.position.y = 4.92;
  belfry.castShadow = true;
  jiefangbeiGroup.add(belfry);

  const clockTex = createClockFaceTexture();
  const clockMat = new THREE.MeshStandardMaterial({
    map: clockTex,
    emissiveMap: clockTex,
    emissive: new THREE.Color('#ffdf9c'),
    emissiveIntensity: 0.9,
  });
  nightEmissives.push({ mat: clockMat, base: 0.25, night: 1.25 });

  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.27, 16), clockMat);
    dial.position.set(Math.sin(angle) * 0.57, 4.92, Math.cos(angle) * 0.57);
    dial.rotation.y = angle;
    jiefangbeiGroup.add(dial);
  }

  // Top viewing gallery & golden spire finial
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.62, 0.22, 8), warmStoneMat);
  cap.position.y = 5.48;
  jiefangbeiGroup.add(cap);

  const goldenMat = new THREE.MeshStandardMaterial({
    color: '#e6c26c',
    roughness: 0.3,
    metalness: 0.85,
  });
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 1.15, 6), goldenMat);
  spire.position.y = 6.15;
  jiefangbeiGroup.add(spire);

  const monumentLight = new THREE.PointLight('#ffdb96', 0, 10, 1.6);
  monumentLight.position.set(0, 4.4, 1.3);
  jiefangbeiGroup.add(monumentLight);

  group.add(jiefangbeiGroup);

  // --- Commercial Towers framing Jiefangbei Upper Square (Y = 9.0) ---
  const commercialTex = createFacadeTextures({
    seed: 5511,
    baseColor: '#545e6b',
    trimColor: '#363d47',
    windowBg: '#1e2833',
    litColors: ['#ffe4a8', '#b8e0ff', '#ffbb74', '#ffffff'],
    cols: 6,
    rows: 8,
    litRatio: 0.66,
    style: 'commercial',
  });
  const commMat = new THREE.MeshStandardMaterial({
    map: commercialTex.map,
    emissiveMap: commercialTex.emissiveMap,
    emissive: new THREE.Color('#ffd394'),
    emissiveIntensity: 0.8,
    roughness: 0.45,
    metalness: 0.32,
  });
  nightEmissives.push({ mat: commMat, base: 0.1, night: 1.0 });

  const commWarmTex = createFacadeTextures({
    seed: 5599,
    baseColor: '#b8a998',
    trimColor: '#877a6b',
    windowBg: '#27303a',
    litColors: ['#ffd892', '#ffad5c', '#fff0d4'],
    cols: 6,
    rows: 7,
    litRatio: 0.62,
    style: 'commercial',
  });
  const commWarmMat = new THREE.MeshStandardMaterial({
    map: commWarmTex.map,
    emissiveMap: commWarmTex.emissiveMap,
    emissive: new THREE.Color('#ffc47a'),
    emissiveIntensity: 0.75,
    roughness: 0.6,
  });
  nightEmissives.push({ mat: commWarmMat, base: 0.1, night: 0.95 });

  // Carefully positioned around the Y=9.0 plateau leaving Hongyadong overlook & Jiefangbei plaza airy
  const upperTowers = [
    { x: -2.6, z: 0.8, w: 2.3, h: 4.9, d: 2.2, mat: commMat, sign: '解放碑' },
    { x: -2.4, z: 3.3, w: 2.1, h: 3.6, d: 1.8, mat: commWarmMat, sign: '山城夜市' },
    { x: 6.4, z: 0.8, w: 2.3, h: 5.4, d: 2.2, mat: commMat, sign: '重百大楼' },
    { x: 6.2, z: 3.3, w: 2.0, h: 3.9, d: 1.9, mat: commWarmMat, sign: '雾都印象' },
    { x: 0.2, z: 3.35, w: 2.1, h: 3.2, d: 1.65, mat: commWarmMat, sign: '' },
  ];

  for (const t of upperTowers) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), t.mat);
    b.position.set(t.x, 9.0 + t.h * 0.5 - 0.15, t.z);
    b.castShadow = true;
    b.receiveShadow = true;
    group.add(b);

    // Rooftop crown ledge
    const crown = new THREE.Mesh(
      new THREE.BoxGeometry(t.w + 0.12, 0.2, t.d + 0.12),
      new THREE.MeshStandardMaterial({ color: '#39404a', roughness: 0.6 })
    );
    crown.position.set(t.x, 9.0 + t.h - 0.05, t.z);
    group.add(crown);

    if (t.sign) {
      const neonTex = createSignTexture({
        text: t.sign,
        bg: '#161b26',
        border: '#ff6e4a',
        textColor: '#ffdc8a',
        vertical: true,
      });
      const neonMat = new THREE.MeshStandardMaterial({
        map: neonTex,
        emissiveMap: neonTex,
        emissive: new THREE.Color('#ff8547'),
        emissiveIntensity: 1.1,
      });
      nightEmissives.push({ mat: neonMat, base: 0.3, night: 1.4 });

      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.75, 0.56), neonMat);
      blade.position.set(t.x + (t.x < 3 ? t.w * 0.5 + 0.12 : -(t.w * 0.5 + 0.12)), 9.0 + t.h * 0.58, t.z);
      group.add(blade);
    }
  }

  // =========================================================================
  // 2. STEEP SHANCHENG STONE STAIRWAYS (山城梯坎 / 十八梯)
  // =========================================================================
  const buildStoneStairFlight = (
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    width: number,
    steps: number
  ) => {
    const stairGroup = new THREE.Group();
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dz = z1 - z0;
    const horizLen = Math.hypot(dx, dz);
    const yaw = Math.atan2(dx, dz);
    const stepDepth = horizLen / steps;
    const stepRise = Math.abs(dy) / steps;

    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const sx = x0 + dx * t;
      const sy = y0 + dy * t;
      const sz = z0 + dz * t;

      const stepMesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, stepRise + 0.55, stepDepth + 0.08),
        stoneMat
      );
      stepMesh.position.set(sx, sy - 0.25, sz);
      stepMesh.rotation.y = yaw;
      stepMesh.castShadow = true;
      stepMesh.receiveShadow = true;
      stairGroup.add(stepMesh);
    }

    // Side stone parapet cheek walls
    const totalSlope = Math.hypot(horizLen, dy);
    const pitch = Math.atan2(-dy, horizLen);
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, totalSlope), stoneMat);
      const midX = (x0 + x1) * 0.5 + Math.cos(yaw) * side * (width * 0.5 + 0.08);
      const midY = (y0 + y1) * 0.5 + 0.18;
      const midZ = (z0 + z1) * 0.5 - Math.sin(yaw) * side * (width * 0.5 + 0.08);
      wall.position.set(midX, midY, midZ);
      wall.rotation.order = 'YXZ';
      wall.rotation.y = yaw;
      wall.rotation.x = pitch;
      wall.castShadow = true;
      stairGroup.add(wall);
    }

    group.add(stairGroup);
  };

  // Upper grand Shancheng Staircase from Jiefangbei edge (Y=9.0, Z=3.9) down to Old Quarter Terrace (Y=4.8, Z=5.9)
  buildStoneStairFlight(2.6, 9.0, 3.8, 2.2, 4.85, 5.95, 1.35, 14);
  // Second western stepped alley flight descending near the teahouse
  buildStoneStairFlight(-4.8, 8.6, 3.9, -4.6, 4.85, 6.1, 1.1, 12);
  // Lower staircase descending from Old Quarter Terrace (Y=4.8, Z=8.1) to Yangtze Riverside Road (Y=1.35, Z=9.8)
  buildStoneStairFlight(1.6, 4.82, 8.0, 1.6, 1.38, 9.85, 1.25, 12);
  buildStoneStairFlight(-2.8, 4.82, 8.05, -2.5, 1.38, 9.85, 1.05, 12);

  // Sculpted Mossy Stone Retaining Wall backing the Old Quarter terrace along Z = 4.85
  const retainingWall = new THREE.Mesh(new THREE.BoxGeometry(11.8, 4.35, 0.8), stoneMat);
  retainingWall.position.set(-0.2, 6.72, 4.85);
  retainingWall.receiveShadow = true;
  retainingWall.castShadow = true;
  group.add(retainingWall);

  // Carved stone buttress pilasters, coping rail & cascading green ivy shrubs along the retaining wall!
  const wallCoping = new THREE.Mesh(
    new THREE.BoxGeometry(12.0, 0.24, 0.96),
    new THREE.MeshStandardMaterial({ color: '#aba496', roughness: 0.82 })
  );
  wallCoping.position.set(-0.2, 8.95, 4.85);
  group.add(wallCoping);

  const ivyMat = new THREE.MeshStandardMaterial({ color: '#396d3c', roughness: 0.85 });
  for (let bx = -5.4; bx <= 5.2; bx += 2.65) {
    const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.2, 0.42), stoneMat);
    buttress.position.set(bx, 6.7, 5.22);
    buttress.castShadow = true;
    group.add(buttress);

    const ivy = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), ivyMat);
    ivy.scale.set(1.5, 0.72, 0.65);
    ivy.position.set(bx + 0.95, 8.65, 5.26);
    group.add(ivy);
  }

  // =========================================================================
  // 3. OLD QUARTER MID-TERRACE (Y = 4.8) — BAYU HOUSES, HOTPOT, NOODLES, MAHJONG
  // =========================================================================
  const hotpotRoot = new THREE.Group();
  hotpotRoot.name = 'HotpotOldAlley';
  hotpotRoot.userData.landmarkId = 'hotpot';
  group.add(hotpotRoot);

  const oldBayuTex = createFacadeTextures({
    seed: 3341,
    baseColor: '#d2c2a8',
    trimColor: '#42291c',
    windowBg: '#231914',
    litColors: ['#ffb960', '#ffd996', '#ff8e42'],
    cols: 5,
    rows: 3,
    litRatio: 0.72,
    style: 'bayu',
  });
  const oldHouseMat = new THREE.MeshStandardMaterial({
    map: oldBayuTex.map,
    emissiveMap: oldBayuTex.emissiveMap,
    emissive: new THREE.Color('#ffaa4f'),
    emissiveIntensity: 0.8,
    roughness: 0.82,
  });
  nightEmissives.push({ mat: oldHouseMat, base: 0.12, night: 1.0 });

  const brickMat = new THREE.MeshStandardMaterial({ color: '#9c6349', roughness: 0.88 });
  const timberMat = new THREE.MeshStandardMaterial({ color: '#3b2417', roughness: 0.85 });

  // Helper to place authentic old Chongqing tiled hillside townhouses
  const buildOldHouse = (
    x: number,
    z: number,
    w: number,
    h: number,
    d: number,
    signText: string,
    signBg: string,
    signColor: string,
    hasUpperFloor = true
  ) => {
    const house = new THREE.Group();
    house.position.set(x, 4.8, z);

    // Deep foundation skirt so it sits cleanly on any edge
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), oldHouseMat);
    base.position.y = h * 0.5;
    base.castShadow = true;
    base.receiveShadow = true;
    house.add(base);

    // Timber shopfront porch awning
    const awning = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, 0.08, 0.55), timberMat);
    awning.position.set(0, 0.92, d * 0.5 + 0.22);
    awning.rotation.x = 0.25;
    house.add(awning);

    // Pitched Chinese clay tile roof
    const rShape = new THREE.ConeGeometry(Math.max(w, d) * 0.78, 0.75, 4);
    rShape.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(rShape, roofMat);
    roof.scale.set((w + 0.45) / (Math.max(w, d) * 1.1), 1, (d + 0.45) / (Math.max(w, d) * 1.1));
    roof.position.y = h + 0.36;
    roof.castShadow = true;
    house.add(roof);

    if (hasUpperFloor) {
      // Wooden balcony rail
      const bal = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 0.24, 0.28), timberMat);
      bal.position.set(0, h * 0.58, d * 0.5 + 0.14);
      house.add(bal);
    }

    if (signText) {
      const sTex = createSignTexture({
        text: signText,
        bg: signBg,
        border: '#f7ca6e',
        textColor: signColor,
      });
      const sMat = new THREE.MeshStandardMaterial({
        map: sTex,
        emissiveMap: sTex,
        emissive: new THREE.Color(signColor),
        emissiveIntensity: 0.9,
      });
      nightEmissives.push({ mat: sMat, base: 0.25, night: 1.3 });

      const signBoard = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.85, 1.5), 0.46, 0.08), sMat);
      signBoard.position.set(0, 1.24, d * 0.5 + 0.22);
      house.add(signBoard);
    }

    hotpotRoot.add(house);
  };

  // Back row of atmospheric Old Quarter shopfronts facing the terrace (+Z)
  buildOldHouse(-5.4, 5.75, 1.8, 2.2, 1.35, '山城茶馆', '#14382c', '#d4ffd8', true);
  buildOldHouse(-1.4, 5.75, 2.1, 2.45, 1.35, '老火锅·九宫格', '#5e110c', '#ffdd88', true);
  buildOldHouse(0.85, 5.75, 1.9, 2.15, 1.35, '重庆火锅', '#4a0d0b', '#ffe49e', true);
  buildOldHouse(4.2, 5.8, 1.85, 2.1, 1.35, '重庆小面', '#6b220c', '#ffe78a', false);

  // Swaying Chongqing neighborhood drying laundry line strung between upper balconies!
  const laundryItems: { mesh: THREE.Mesh; phase: number }[] = [];
  const lineStart = new THREE.Vector3(-4.5, 6.25, 6.5);
  const lineEnd = new THREE.Vector3(-2.3, 6.32, 6.55);
  const linePts = [lineStart, new THREE.Vector3(-3.4, 6.08, 6.55), lineEnd];
  const laundryCurve = new THREE.CatmullRomCurve3(linePts);
  const rope = new THREE.Mesh(
    new THREE.TubeGeometry(laundryCurve, 12, 0.014, 4, false),
    new THREE.MeshBasicMaterial({ color: '#ddd8ce' })
  );
  hotpotRoot.add(rope);

  const garmentColors = ['#e65c4c', '#f5f2ea', '#4a90b8', '#f2c952', '#70a87b'];
  for (let i = 0; i < 5; i++) {
    const u = 0.16 + i * 0.17;
    const p = laundryCurve.getPointAt(u);
    const cloth = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.24, 0.03),
      new THREE.MeshStandardMaterial({ color: garmentColors[i], roughness: 0.9 })
    );
    cloth.position.set(p.x, p.y - 0.13, p.z);
    hotpotRoot.add(cloth);
    laundryItems.push({ mesh: cloth, phase: i * 1.1 });
  }

  // --- NINE-GRID HOTPOT TERRACE (九宫格老火锅) at X = 0.3, Z = 7.1, Y = 4.8 ---
  const redStoolMat = new THREE.MeshStandardMaterial({ color: '#d92f22', roughness: 0.45 });
  const blueStoolMat = new THREE.MeshStandardMaterial({ color: '#2b6cb0', roughness: 0.45 });
  const woodTableMat = new THREE.MeshStandardMaterial({ color: '#5c341d', roughness: 0.72 });
  const copperMat = new THREE.MeshStandardMaterial({ color: '#c97b38', metalness: 0.8, roughness: 0.3 });
  const brothMat = new THREE.MeshStandardMaterial({
    color: '#c92310',
    emissive: new THREE.Color('#ff3e14'),
    emissiveIntensity: 1.35,
    roughness: 0.25,
  });

  const hotpotEmitterPositions: THREE.Vector3[] = [];
  const hotpotTableCoords: [number, number][] = [
    [-0.95, 7.05],
    [0.55, 7.15],
    [1.85, 7.05],
  ];

  for (const [tx, tz] of hotpotTableCoords) {
    const tableGroup = new THREE.Group();
    tableGroup.position.set(tx, 4.8, tz);

    // Round wooden Chongqing hotpot table
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 12), woodTableMat);
    top.position.y = 0.36;
    top.castShadow = true;
    tableGroup.add(top);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.36, 8), timberMat);
    leg.position.y = 0.18;
    tableGroup.add(leg);

    // Gleaming copper Nine-Grid Hotpot (九宫格铜锅) with glowing red chili broth!
    const potRim = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.18, 0.1, 12), copperMat);
    potRim.position.y = 0.43;
    tableGroup.add(potRim);

    const broth = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.04, 12), brothMat);
    broth.position.y = 0.465;
    tableGroup.add(broth);

    // Tiny nine-grid brass divider crossbars inside the broth!
    for (const off of [-0.06, 0.06]) {
      const barA = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.02, 0.015), copperMat);
      barA.position.set(0, 0.49, off);
      const barB = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.02, 0.34), copperMat);
      barB.position.set(off, 0.49, 0);
      tableGroup.add(barA, barB);
    }

    // 4 iconic red & blue Chinese plastic stools tucked around each table
    for (let s = 0; s < 4; s++) {
      const a = (s / 4) * Math.PI * 2 + 0.35;
      const stool = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.13, 0.24, 6),
        s % 2 === 0 ? redStoolMat : blueStoolMat
      );
      stool.position.set(Math.cos(a) * 0.56, 0.12, Math.sin(a) * 0.56);
      tableGroup.add(stool);
    }

    hotpotRoot.add(tableGroup);
    hotpotEmitterPositions.push(new THREE.Vector3(tx, 5.34, tz));
  }

  // Warm Overhead Festoon String Lights criss-crossing above the Hotpot Terrace!
  const bulbMat = new THREE.MeshStandardMaterial({
    color: '#fff2c4',
    emissive: new THREE.Color('#ffac3d'),
    emissiveIntensity: 1.9,
  });
  nightEmissives.push({ mat: bulbMat, base: 0.35, night: 2.1 });

  const bulbGeo = new THREE.SphereGeometry(0.052, 6, 6);
  const festoonPts = [
    new THREE.Vector3(-2.1, 6.25, 6.45),
    new THREE.Vector3(0.4, 5.95, 7.65),
    new THREE.Vector3(2.8, 6.25, 6.55),
  ];
  const festoonCurve = new THREE.CatmullRomCurve3(festoonPts);
  const festoonCord = new THREE.Mesh(
    new THREE.TubeGeometry(festoonCurve, 18, 0.012, 4, false),
    timberMat
  );
  hotpotRoot.add(festoonCord);

  for (let i = 1; i <= 10; i++) {
    const bp = festoonCurve.getPointAt(i / 11);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.copy(bp).add(new THREE.Vector3(0, -0.05, 0));
    hotpotRoot.add(bulb);
  }

  const hotpotWarmLight = new THREE.PointLight('#ff6a26', 0, 10, 1.6);
  hotpotWarmLight.position.set(0.4, 6.2, 7.2);
  hotpotRoot.add(hotpotWarmLight);

  // --- CHONGQING XIAOMIAN NOODLE STALL (板凳面) at X = 4.1, Z = 7.05, Y = 4.8 ---
  const noodleGroup = new THREE.Group();
  noodleGroup.position.set(4.1, 4.8, 7.05);

  // Noodle boiler cart with striped canopy
  const cart = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.56, 0.56), brickMat);
  cart.position.y = 0.28;
  cart.castShadow = true;
  noodleGroup.add(cart);

  const boilerPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.22, 10),
    new THREE.MeshStandardMaterial({ color: '#d8dee2', metalness: 0.85, roughness: 0.22 })
  );
  boilerPot.position.set(-0.22, 0.64, 0);
  noodleGroup.add(boilerPot);

  // Striped tarpaulin awning poles + canopy
  for (const sx of [-0.52, 0.52]) {
    for (const sz of [-0.26, 0.26]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.35, 5), timberMat);
      p.position.set(sx, 0.68, sz);
      noodleGroup.add(p);
    }
  }
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.07, 0.88),
    new THREE.MeshStandardMaterial({ color: '#c73a29', roughness: 0.78 })
  );
  canopy.position.set(0, 1.36, 0.05);
  canopy.rotation.x = 0.12;
  noodleGroup.add(canopy);

  // Authentic "Bandeng Mian" (板凳面): tall red stool used as noodle table + low stool for sitting!
  for (let i = 0; i < 2; i++) {
    const bx = -0.3 + i * 0.75;
    const tableStool = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.36, 6), redStoolMat);
    tableStool.position.set(bx, 0.18, 0.68);
    noodleGroup.add(tableStool);

    const noodleBowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.05, 0.06, 8),
      new THREE.MeshStandardMaterial({ color: '#f7f3e8' })
    );
    noodleBowl.position.set(bx, 0.39, 0.68);
    noodleGroup.add(noodleBowl);

    const seatStool = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.2, 6), blueStoolMat);
    seatStool.position.set(bx, 0.1, 0.98);
    noodleGroup.add(seatStool);
  }
  hotpotRoot.add(noodleGroup);
  const noodleEmitterPosition = new THREE.Vector3(3.88, 5.56, 7.05);

  // --- MAHJONG & BAMBOO-CHAIR TEAHOUSE CORNER (坝坝茶 / 麻将) at X = -3.7, Z = 7.05, Y = 4.8 ---
  const mahjongGroup = new THREE.Group();
  mahjongGroup.position.set(-3.7, 4.8, 7.05);

  // Classic green-felt square mahjong table
  const mjFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.76), woodTableMat);
  mjFrame.position.y = 0.36;
  mjFrame.castShadow = true;
  mahjongGroup.add(mjFrame);

  const mjFelt = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.02, 0.64),
    new THREE.MeshStandardMaterial({ color: '#1b7a4a', roughness: 0.9 })
  );
  mjFelt.position.y = 0.405;
  mahjongGroup.add(mjFelt);

  const mjLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.14), timberMat);
  mjLeg.position.y = 0.18;
  mahjongGroup.add(mjLeg);

  // Tiny ivory mahjong tile walls on all 4 sides of the table!
  const tileMat = new THREE.MeshStandardMaterial({ color: '#f5efde', roughness: 0.4 });
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.035, 0.04), tileMat);
    wall.position.set(Math.sin(a) * 0.22, 0.43, Math.cos(a) * 0.22);
    wall.rotation.y = a;
    mahjongGroup.add(wall);
  }

  // 4 Bamboo chairs around the mahjong table
  const bambooMat = new THREE.MeshStandardMaterial({ color: '#c49d5a', roughness: 0.78 });
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const chair = new THREE.Group();
    chair.position.set(Math.sin(a) * 0.56, 0, Math.cos(a) * 0.56);
    chair.rotation.y = a + Math.PI;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.24), bambooMat);
    seat.position.y = 0.22;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.04), bambooMat);
    back.position.set(0, 0.36, -0.1);
    chair.add(seat, back);
    mahjongGroup.add(chair);
  }

  // Hanging teahouse lantern
  const teaLanternMat = new THREE.MeshStandardMaterial({
    color: '#f2b84b',
    emissive: '#ff9c2a',
    emissiveIntensity: 1.5,
  });
  nightEmissives.push({ mat: teaLanternMat, base: 0.3, night: 1.7 });
  const teaLantern = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), teaLanternMat);
  teaLantern.scale.set(0.9, 1.3, 0.9);
  teaLantern.position.set(0, 1.48, 0);
  mahjongGroup.add(teaLantern);

  hotpotRoot.add(mahjongGroup);

  let stokeBoost = 0;

  return {
    group,
    jiefangbeiRoot: jiefangbeiGroup,
    hotpotRoot,
    hotpotEmitterPositions,
    noodleEmitterPosition,
    stokeHotpot() {
      stokeBoost = 1.0;
    },
    update(time, nightFactor) {
      if (stokeBoost > 0.001) stokeBoost = Math.max(0, stokeBoost - 0.015);

      for (const item of nightEmissives) {
        item.mat.emissiveIntensity = item.base + nightFactor * item.night;
      }

      // Bubbling fiery chili hotpot broth pulse
      brothMat.emissiveIntensity =
        0.55 + nightFactor * 1.15 + Math.sin(time * 5.2) * 0.16 + stokeBoost * 1.5;

      hotpotWarmLight.intensity = nightFactor * 5.2 + stokeBoost * 6.0;
      monumentLight.intensity = nightFactor * 4.2;

      // Gentle breeze fluttering drying laundry on the old alley clothesline
      for (const l of laundryItems) {
        l.mesh.rotation.x = Math.sin(time * 2.6 + l.phase) * 0.14;
      }
    },
  };
}
