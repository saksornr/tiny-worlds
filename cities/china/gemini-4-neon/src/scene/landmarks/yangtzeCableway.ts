import * as THREE from 'three';
import { createRoofTileTexture, createSignTexture } from '../proceduralTextures';

export interface YangtzeCablewayHandle {
  group: THREE.Group;
  clickableRoots: THREE.Object3D[];
  update: (dt: number, time: number, nightFactor: number) => void;
  getCabinWorldPos: (index: 0 | 1, out: THREE.Vector3) => THREE.Vector3;
}

/**
 * Builds the Iconic Yangtze River Cableway (长江索道 — "The Aerial Bus of Chongqing"):
 * - Yuzhong North Terminal perched on the stone bastion at (6.8, 5.2, 9.2)
 * - Nan'an South Bank Terminal on the rocky south headland at (10.8, 4.6, 17.8)
 * - Charming octagonal glowing Nanshan Pavilion (南山亭) perched on the Nan'an bluff at (15.4, 5.65, 18.2)
 * - Twin parallel steel catenary cables sagging gracefully across the amber Yangtze River
 * - Two iconic retro red-and-cream aerial tramway cabins gliding smoothly in opposite directions
 *   with gentle physical pendulum sway and glowing interior windows!
 */
export function buildYangtzeCableway(): YangtzeCablewayHandle {
  const group = new THREE.Group();
  group.name = 'YangtzeCableway';
  group.userData.landmarkId = 'cableway';

  const northAnchor = new THREE.Vector3(6.8, 7.32, 9.3);
  const southAnchor = new THREE.Vector3(10.8, 6.72, 17.7);

  const concreteMat = new THREE.MeshStandardMaterial({ color: '#d8d4c8', roughness: 0.72 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: '#b82c22', roughness: 0.42, metalness: 0.18 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#39414a', roughness: 0.45, metalness: 0.65 });
  const cableMat = new THREE.MeshStandardMaterial({ color: '#2b3138', roughness: 0.4, metalness: 0.7 });

  const spanDir = new THREE.Vector3().subVectors(southAnchor, northAnchor);
  const spanYaw = Math.atan2(spanDir.x, spanDir.z);
  const perp = new THREE.Vector3(-spanDir.z, 0, spanDir.x).normalize();

  // --- 1. Build Retro-Modernist Cableway Terminals (North & South) ---
  const signTex = createSignTexture({
    text: '长 江 索 道',
    subtext: 'YANGTZE CABLEWAY · 1987',
    bg: '#781913',
    border: '#f7d58b',
    textColor: '#fff4d6',
  });
  const signMat = new THREE.MeshStandardMaterial({
    map: signTex,
    emissiveMap: signTex,
    emissive: new THREE.Color('#ffba66'),
    emissiveIntensity: 0.9,
  });

  const buildTerminal = (pos: THREE.Vector3, groundY: number, facingYaw: number, showSign: boolean) => {
    const term = new THREE.Group();
    term.position.set(pos.x, groundY, pos.z);
    term.rotation.y = facingYaw;

    // Concrete bastion foundation extending cleanly into terrain
    const foundation = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.2, 2.3), concreteMat);
    foundation.position.y = 0.25;
    foundation.castShadow = true;
    foundation.receiveShadow = true;
    term.add(foundation);

    // Upper boarding hall with iconic red horizontal trim & cantilevered loading bay roof
    const hall = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.35, 1.95), concreteMat);
    hall.position.y = 1.9;
    hall.castShadow = true;
    term.add(hall);

    const redBand = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.22, 2.05), crimsonMat);
    redBand.position.y = 2.46;
    term.add(redBand);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.16, 2.75), concreteMat);
    canopy.position.set(0, 2.66, 0.35);
    canopy.castShadow = true;
    term.add(canopy);

    // Twin steel cable sheave wheels projecting from the loading bay aligned with cable anchors
    for (const side of [-0.55, 0.55]) {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 6, 14), steelMat);
      wheel.rotation.y = Math.PI / 2;
      wheel.position.set(side, 2.18, 1.12);
      term.add(wheel);
    }

    if (showSign) {
      const sign = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.56, 0.08), signMat);
      sign.position.set(0, 2.95, 1.15);
      term.add(sign);
    }

    group.add(term);
    return term;
  };

  const northTerm = buildTerminal(northAnchor, 5.15, spanYaw, true);
  const southTerm = buildTerminal(southAnchor, 4.55, spanYaw + Math.PI, true);

  // --- 2. Twin Parallel Catenary Steel Cables Across the Yangtze River ---
  const laneOffsets = [-0.55, 0.55];
  const cableSag = 1.25;

  const sampleCablePoint = (laneIdx: number, t: number, out = new THREE.Vector3()): THREE.Vector3 => {
    const off = laneOffsets[laneIdx];
    out.lerpVectors(northAnchor, southAnchor, t);
    out.addScaledVector(perp, off);
    // Natural parabolic catenary sag
    out.y -= cableSag * 4 * t * (1 - t);
    return out;
  };

  for (let l = 0; l < 2; l++) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      pts.push(sampleCablePoint(l, i / 24));
    }
    const cCurve = new THREE.CatmullRomCurve3(pts);
    const mainCable = new THREE.Mesh(new THREE.TubeGeometry(cCurve, 32, 0.026, 6, false), cableMat);
    group.add(mainCable);

    // Parallel haul rope slightly below the track cable
    const haulPts = pts.map((p) => new THREE.Vector3(p.x, p.y - 0.14, p.z));
    const haulCable = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(haulPts), 24, 0.014, 5, false),
      cableMat
    );
    group.add(haulCable);
  }

  // --- 3. Two Iconic Retro Red-and-Cream Aerial Tramway Cabins ---
  const creamMat = new THREE.MeshStandardMaterial({ color: '#f5efdf', roughness: 0.38 });
  const cabinWinMat = new THREE.MeshStandardMaterial({
    color: '#20313d',
    emissive: new THREE.Color('#ffcf78'),
    emissiveIntensity: 1.0,
    roughness: 0.2,
    metalness: 0.4,
  });

  const cabins: {
    carrier: THREE.Group;
    pendulum: THREE.Group;
    lane: number;
    light: THREE.PointLight;
  }[] = [];

  for (let i = 0; i < 2; i++) {
    const carrier = new THREE.Group();
    carrier.rotation.y = spanYaw;

    // Overhead roller bogie carriage gripping the steel cable
    const bogie = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.65), steelMat);
    carrier.add(bogie);

    // Pendulum-pivoted hanger arm + cabin body
    const pendulum = new THREE.Group();

    const hangerArm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 6), steelMat);
    hangerArm.position.y = -0.32;
    pendulum.add(hangerArm);

    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.14), steelMat);
    crossbar.position.y = -0.58;
    pendulum.add(crossbar);

    // Retro lower red skirt + upper cream roof + wrap-around glowing panoramic windows
    const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.34, 1.08), crimsonMat);
    lowerHull.position.y = -1.08;
    lowerHull.castShadow = true;
    pendulum.add(lowerHull);

    const windowBand = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.3, 1.04), cabinWinMat);
    windowBand.position.y = -0.78;
    pendulum.add(windowBand);

    const cabinRoof = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 1.14), creamMat);
    cabinRoof.position.y = -0.6;
    pendulum.add(cabinRoof);

    // Warm glowing cabin interior light
    const light = new THREE.PointLight('#ffbe64', 0, 5.5, 1.8);
    light.position.set(0, -0.82, 0);
    pendulum.add(light);

    carrier.add(pendulum);
    group.add(carrier);
    cabins.push({ carrier, pendulum, lane: i, light });
  }

  // --- 4. Charming Octagonal Glowing Nanshan Pavilion (南山亭) on the Nan'an Bluff ---
  const pavilion = new THREE.Group();
  pavilion.position.set(15.4, 5.62, 18.2);

  const pavBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.32, 0.45, 8),
    new THREE.MeshStandardMaterial({ color: '#9c9689', roughness: 0.85 })
  );
  pavBase.position.y = 0.22;
  pavBase.castShadow = true;
  pavilion.add(pavBase);

  const pavRoofMat = new THREE.MeshStandardMaterial({
    map: createRoofTileTexture(),
    color: '#2c333d',
    roughness: 0.7,
  });
  const pavGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe099',
    emissive: new THREE.Color('#ffaa3d'),
    emissiveIntensity: 1.35,
  });

  // 8 crimson pillars
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.1, 6), crimsonMat);
    col.position.set(Math.cos(a) * 0.82, 0.95, Math.sin(a) * 0.82);
    pavilion.add(col);
  }

  // Double-tiered octagonal Chinese pavilion roof with glowing golden eave rings!
  const roof1 = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.65, 8), pavRoofMat);
  roof1.position.y = 1.72;
  roof1.castShadow = true;
  pavilion.add(roof1);

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.04, 6, 8), pavGlowMat);
  ring1.rotation.x = Math.PI / 2;
  ring1.position.y = 1.44;
  pavilion.add(ring1);

  const roof2 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.58, 8), pavRoofMat);
  roof2.position.y = 2.28;
  pavilion.add(roof2);

  const pavLantern = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), pavGlowMat);
  pavLantern.position.y = 1.25;
  pavilion.add(pavLantern);

  group.add(pavilion);

  // Smooth ping-pong cycle with gentle terminal dwell
  let cyclePhase = 0.32;

  return {
    group,
    clickableRoots: [northTerm, southTerm, cabins[0].carrier, cabins[1].carrier],
    getCabinWorldPos(index: 0 | 1, out: THREE.Vector3) {
      return cabins[index].pendulum.getWorldPosition(out);
    },
    update(dt, time, nightFactor) {
      cyclePhase = (cyclePhase + dt * 0.055) % 1;

      // Smooth cosine ease with clear open-air dwell outside both station bastions (t in [0.18, 0.82])
      const raw = 0.5 - 0.5 * Math.cos(cyclePhase * Math.PI * 2);
      const t0 = 0.18 + raw * 0.64;
      const t1 = 1.0 - t0;
      const ts = [t0, t1];

      cabins.forEach((c, idx) => {
        sampleCablePoint(c.lane, ts[idx], c.carrier.position);
        // Gentle river-wind pendulum sway
        c.pendulum.rotation.z = Math.sin(time * 1.65 + idx * 2.4) * 0.045;
        c.pendulum.rotation.x = Math.cos(time * 1.2 + idx * 1.7) * 0.028;
        c.light.intensity = 0.3 + nightFactor * 2.2;
      });

      cabinWinMat.emissiveIntensity = 0.25 + nightFactor * 1.45;
      signMat.emissiveIntensity = 0.25 + nightFactor * 1.1;
      pavGlowMat.emissiveIntensity = 0.25 + nightFactor * 1.6;
    },
  };
}
