import * as THREE from 'three';
import { createFacadeTextures, createSignTexture } from '../proceduralTextures';

export interface RafflesCityHandle {
  group: THREE.Group;
  clickableRoots: THREE.Object3D[];
  update: (time: number, nightFactor: number) => void;
}

/**
 * Creates a gracefully curved billowing sail skyscraper (朝天扬帆 — Raffles City Chongqing)
 * by displacing a segmented box column along a wind-curved sail spine.
 */
function createSailTowerGeometry(
  widthX: number,
  depthZ: number,
  height: number,
  curveX: number,
  taperTop = 0.76
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(widthX, height, depthZ, 4, 24, 4);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const t = Math.max(0, Math.min(1, (y + height * 0.5) / height)); // 0 at base, 1 at crown
    // Billowing sail curve leaning gracefully eastward (+X)
    const bend = Math.sin(t * Math.PI * 0.88) * curveX;
    // Slight sculptural sail taper near the top
    const scaleX = 1 - Math.pow(t, 1.7) * (1 - taperTop);
    const scaleZ = 1 - Math.pow(t, 2.0) * 0.14;

    x = x * scaleX + bend;
    z = z * scaleZ;
    // Diagonal slanted architectural crown facing east
    if (t > 0.92) {
      y += (x - bend) * 0.22;
    }

    pos.setXYZ(i, x, y + height * 0.5, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds Chaotianmen Waterfront Stepped Prow Plaza (朝天门广场) & Raffles City Chongqing (来福士):
 * - Grand curving granite steps descending down to the emerald-meets-amber confluence
 * - 6 iconic curved silver-blue glass sail towers
 * - The Crystal (水晶连廊): glowing curved horizontal glass skybridge spanning the 4 front towers!
 */
export function buildRafflesCity(): RafflesCityHandle {
  const group = new THREE.Group();
  group.name = 'ChaotianmenRafflesCity';
  group.userData.landmarkId = 'raffles';

  const baseY = 3.22;

  // --- 1. Architectural Podium Base & Stepped Chaotianmen Prow Plaza ---
  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#9e9c96',
    roughness: 0.78,
    metalness: 0.08,
  });
  const warmStoneMat = new THREE.MeshStandardMaterial({
    color: '#b4afa4',
    roughness: 0.74,
  });

  // Sculpted multi-tiered Raffles City podium mall with warm glass atrium ring
  const podium = new THREE.Mesh(
    new THREE.CylinderGeometry(4.25, 4.65, 1.38, 24),
    stoneMat
  );
  podium.scale.set(0.88, 1, 1.06);
  podium.position.set(13.6, baseY + 0.16, 0.45);
  podium.castShadow = true;
  podium.receiveShadow = true;
  group.add(podium);

  // Upper landscaped podium terrace deck + glowing atrium skylight collar
  const podiumDeck = new THREE.Mesh(
    new THREE.CylinderGeometry(3.85, 4.05, 0.36, 24),
    warmStoneMat
  );
  podiumDeck.scale.set(0.86, 1, 1.04);
  podiumDeck.position.set(13.6, baseY + 0.92, 0.45);
  podiumDeck.receiveShadow = true;
  group.add(podiumDeck);

  const atriumGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe8bf',
    emissive: new THREE.Color('#ffba66'),
    emissiveIntensity: 0.7,
    roughness: 0.25,
  });
  const atriumBand = new THREE.Mesh(
    new THREE.CylinderGeometry(4.32, 4.44, 0.38, 24, 1, true),
    atriumGlowMat
  );
  atriumBand.scale.set(0.88, 1, 1.06);
  atriumBand.position.set(13.6, baseY + 0.42, 0.45);
  group.add(atriumBand);

  // Grand terraced steps descending eastward from podium to Chaotianmen water prow (X = 16.5 .. 19.3)
  for (let s = 0; s < 6; s++) {
    const t = s / 5;
    const sx = 16.3 + t * 2.65;
    const sy = 2.85 - t * 2.05;
    const rad = 2.95 - t * 1.55;
    const step = new THREE.Mesh(
      new THREE.CylinderGeometry(rad, rad + 0.18, 0.45, 14, 1, false, -Math.PI * 0.42, Math.PI * 0.84),
      warmStoneMat
    );
    step.rotation.y = Math.PI * 0.5;
    step.position.set(sx, sy, -0.15);
    step.receiveShadow = true;
    step.castShadow = true;
    group.add(step);
  }

  // Chaotianmen Monument Plaque right at the stepped river prow!
  const plaqueTex = createSignTexture({
    text: '朝 天 门',
    subtext: 'CHAOTIANMEN · TWO RIVERS CONFLUENCE',
    bg: '#1c2b3a',
    border: '#f0c86d',
    textColor: '#fff0c2',
  });
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex,
    emissiveMap: plaqueTex,
    emissive: new THREE.Color('#ffd380'),
    emissiveIntensity: 0.75,
  });
  const prowSign = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.65, 2.05), plaqueMat);
  prowSign.position.set(17.55, 2.55, -0.15);
  group.add(prowSign);

  // --- 2. Six Curved Silver-Glass Sail Skyscrapers (朝天扬帆) ---
  const glassTex = createFacadeTextures({
    seed: 9012,
    baseColor: '#7691a6',
    trimColor: '#c8d7e3',
    windowBg: '#2b4054',
    litColors: ['#fff1d4', '#cfe7ff', '#ffd594', '#a8d8ff'],
    cols: 8,
    rows: 16,
    litRatio: 0.56,
    style: 'glass',
  });

  const sailGlassMat = new THREE.MeshStandardMaterial({
    map: glassTex.map,
    emissiveMap: glassTex.emissiveMap,
    emissive: new THREE.Color('#d8eaff'),
    emissiveIntensity: 0.65,
    roughness: 0.22,
    metalness: 0.68,
  });

  const finMat = new THREE.MeshStandardMaterial({
    color: '#d8e3ec',
    roughness: 0.28,
    metalness: 0.78,
  });

  const towerY = baseY + 0.75;

  // Front row of 4 sail towers supporting The Crystal skybridge
  const frontTowers: { x: number; z: number; h: number }[] = [
    { x: 14.3, z: -2.25, h: 12.1 },
    { x: 14.95, z: -0.68, h: 12.4 },
    { x: 14.95, z: 0.92, h: 12.4 },
    { x: 14.25, z: 2.48, h: 12.1 },
  ];

  const lobbyCollarMat = new THREE.MeshStandardMaterial({
    color: '#c9d4de',
    emissive: new THREE.Color('#ffda9c'),
    emissiveIntensity: 0.35,
    roughness: 0.32,
    metalness: 0.45,
  });

  for (const ft of frontTowers) {
    const geo = createSailTowerGeometry(1.18, 0.95, ft.h, 0.85, 0.78);
    const mesh = new THREE.Mesh(geo, sailGlassMat);
    mesh.position.set(ft.x, towerY, ft.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    // Bright architectural lobby skirt collar anchoring each sail tower cleanly into the podium
    const collar = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.78, 1.02), lobbyCollarMat);
    collar.position.set(ft.x + 0.04, towerY + 0.36, ft.z);
    group.add(collar);

    // Sleek silver spine fin along the curved eastern prow edge
    const finGeo = createSailTowerGeometry(0.14, 0.16, ft.h + 0.25, 0.92, 0.85);
    const fin = new THREE.Mesh(finGeo, finMat);
    fin.position.set(ft.x + 0.58, towerY, ft.z);
    group.add(fin);
  }

  // Back row of 2 soaring twin landmark sail towers rising even higher behind The Crystal!
  const backTowers: { x: number; z: number; h: number }[] = [
    { x: 11.95, z: -1.15, h: 16.6 },
    { x: 11.95, z: 1.55, h: 16.6 },
  ];

  for (const bt of backTowers) {
    const geo = createSailTowerGeometry(1.42, 1.16, bt.h, 1.05, 0.72);
    const mesh = new THREE.Mesh(geo, sailGlassMat);
    mesh.position.set(bt.x, towerY, bt.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    const finGeo = createSailTowerGeometry(0.16, 0.18, bt.h + 0.35, 1.12, 0.82);
    const fin = new THREE.Mesh(finGeo, finMat);
    fin.position.set(bt.x + 0.72, towerY, bt.z);
    group.add(fin);
  }

  // --- 3. THE CRYSTAL (水晶连廊) — Iconic Curved Horizontal Skybridge ---
  const crystalY = towerY + 12.25;
  const crystalCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(14.55, crystalY, -3.15),
    new THREE.Vector3(15.25, crystalY, -1.5),
    new THREE.Vector3(15.65, crystalY, 0.12),
    new THREE.Vector3(15.22, crystalY, 1.72),
    new THREE.Vector3(14.48, crystalY, 3.35),
  ]);

  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: '#d4ebff',
    emissive: new THREE.Color('#ffda9e'),
    emissiveIntensity: 0.75,
    roughness: 0.16,
    metalness: 0.35,
    clearcoat: 0.8,
  });

  // Oval/chamfered tube cross-section for The Crystal conservatory
  const localCurve = new THREE.CatmullRomCurve3(
    crystalCurve.points.map((p) => new THREE.Vector3(p.x, p.y - crystalY, p.z))
  );
  const localCrystalGeo = new THREE.TubeGeometry(localCurve, 36, 0.56, 10, false);
  localCrystalGeo.scale(1.0, 0.85, 1.0);
  const crystalMesh = new THREE.Mesh(localCrystalGeo, crystalMat);
  crystalMesh.position.y = crystalY;
  crystalMesh.castShadow = true;
  group.add(crystalMesh);

  // Crisp metallic structural ribs wrapping around The Crystal conservatory
  const ribMat = new THREE.MeshStandardMaterial({
    color: '#e5edf4',
    roughness: 0.25,
    metalness: 0.85,
  });
  for (let i = 0; i <= 14; i++) {
    const u = i / 14;
    const pt = localCurve.getPointAt(u);
    const tan = localCurve.getTangentAt(u);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.04, 6, 12), ribMat);
    ring.scale.set(1.0, 0.86, 1.0);
    ring.position.set(pt.x, crystalY + pt.y, pt.z);
    ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan.normalize());
    group.add(ring);
  }

  // Cap BOTH cantilevered ends of The Crystal with panoramic curved glass observation domes!
  const capGeo = new THREE.SphereGeometry(0.56, 14, 10);
  capGeo.scale(1.0, 0.85, 0.65);
  for (const endU of [0.0, 1.0]) {
    const pt = localCurve.getPointAt(endU);
    const tan = localCurve.getTangentAt(endU).normalize();
    const cap = new THREE.Mesh(capGeo, crystalMat);
    cap.position.set(pt.x, crystalY + pt.y, pt.z);
    cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
    group.add(cap);
  }

  // Luminous top LED strip along The Crystal
  const crystalGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff4d6',
    emissive: new THREE.Color('#ffca70'),
    emissiveIntensity: 1.05,
  });
  const glowCurve = new THREE.CatmullRomCurve3(
    localCurve.points.map((p) => new THREE.Vector3(p.x + 0.32, p.y + 0.35, p.z))
  );
  const crystalStrip = new THREE.Mesh(
    new THREE.TubeGeometry(glowCurve, 28, 0.055, 6, false),
    crystalGlowMat
  );
  crystalStrip.position.y = crystalY;
  group.add(crystalStrip);

  // Subtle architectural crown point light
  const crystalLight = new THREE.PointLight('#ffdca3', 0, 16, 1.5);
  crystalLight.position.set(16.2, crystalY + 0.5, 0.1);
  group.add(crystalLight);

  return {
    group,
    clickableRoots: [group],
    update(time, nightFactor) {
      sailGlassMat.emissiveIntensity = 0.08 + nightFactor * 0.78;
      crystalMat.emissiveIntensity = 0.14 + nightFactor * 0.72;
      crystalGlowMat.emissiveIntensity =
        0.25 + nightFactor * 1.15 + Math.sin(time * 1.8) * 0.12 * nightFactor;
      atriumGlowMat.emissiveIntensity = 0.12 + nightFactor * 0.85;
      plaqueMat.emissiveIntensity = 0.25 + nightFactor * 0.95;
      crystalLight.intensity = nightFactor * 5.8;
    },
  };
}
