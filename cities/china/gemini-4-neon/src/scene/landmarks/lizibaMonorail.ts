import * as THREE from 'three';
import { getTerrainHeight } from '../terrainData';
import { createFacadeTextures, createSignTexture } from '../proceduralTextures';

export interface LizibaHandle {
  group: THREE.Group;
  clickableRoots: THREE.Object3D[];
  update: (dt: number, time: number, nightFactor: number) => void;
  triggerCameraFlashes: () => void;
  getTrainWorldPos: (out: THREE.Vector3) => THREE.Vector3;
}

/**
 * Builds Liziba Monorail Station (李子坝轻轨站):
 * - 15-story residential tower with a GENUINE HOLLOW THROUGH-TUNNEL on Floors 6–8
 * - Illuminated interior station platform, CRT Line 2 sign, safety line, tiny waiting passengers
 * - Sculpted curved concrete viaduct beamway on tall T-piers emerging from West cliff tunnel,
 *   gliding right THROUGH the apartment block, and entering the East cliff tunnel
 * - Articulated 4-car green-and-yellow CRT Line 2 straddle monorail that slows & stops in the tower!
 * - Liziba riverside viewing deck below with camera flashes from tiny sightseeing tourists!
 */
export function buildLizibaMonorail(): LizibaHandle {
  const group = new THREE.Group();
  group.name = 'LizibaMonorail';
  group.userData.landmarkId = 'liziba';

  const towerX = -14.0;
  const towerZ = -2.2;
  const railY = 6.55;

  // --- 1. Closed Smooth Catmull-Rom Monorail Path ---
  // Visible scenic half runs West Tunnel (-24.4) -> Curve along cliff -> Straight THROUGH Liziba (-14,-2.2) -> East Cliff Tunnel (-3.8)
  // Hidden mountain-core return loops behind the hillside so motion is 100% seamless forever!
  const curvePoints = [
    new THREE.Vector3(-24.6, railY, 0.4), // West cliff portal
    new THREE.Vector3(-20.4, railY, -2.05),
    new THREE.Vector3(-16.8, railY, -2.2), // Approach to Liziba
    new THREE.Vector3(-14.0, railY, -2.2), // CENTER OF LIZIBA STATION (inside building!)
    new THREE.Vector3(-11.2, railY, -2.2), // Exit east side of Liziba
    new THREE.Vector3(-7.6, railY, -3.15), // Scenic Jialing cliff viaduct
    new THREE.Vector3(-3.8, railY, -2.05), // East cliff portal (west of Hongyadong)
    // Underground return inside mountain core (completely concealed below Y=8.5 terrain)
    new THREE.Vector3(-4.5, railY - 1.2, 2.2),
    new THREE.Vector3(-14.0, railY - 1.4, 3.2),
    new THREE.Vector3(-23.2, railY - 1.0, 2.8),
  ];
  const railCurve = new THREE.CatmullRomCurve3(curvePoints, true, 'catmullrom', 0.45);

  // Build visible elevated concrete straddle beam for the front scenic segment (u in [0.0, 0.61])
  const concreteMat = new THREE.MeshStandardMaterial({
    color: '#c4c7c1',
    roughness: 0.78,
    metalness: 0.06,
  });
  const darkConcreteMat = new THREE.MeshStandardMaterial({
    color: '#7c8280',
    roughness: 0.85,
  });

  const visibleSamples = 72;
  const uStart = 0.0;
  const uEnd = 0.61;
  const beamShape = new THREE.Shape();
  beamShape.moveTo(-0.26, -0.46);
  beamShape.lineTo(0.26, -0.46);
  beamShape.lineTo(0.30, 0.08);
  beamShape.lineTo(-0.30, 0.08);
  beamShape.closePath();

  const visiblePts: THREE.Vector3[] = [];
  for (let i = 0; i <= visibleSamples; i++) {
    const u = uStart + (i / visibleSamples) * (uEnd - uStart);
    visiblePts.push(railCurve.getPointAt(u));
  }
  const visibleCurve = new THREE.CatmullRomCurve3(visiblePts);
  const beamGeo = new THREE.ExtrudeGeometry(beamShape, {
    steps: 96,
    bevelEnabled: false,
    extrudePath: visibleCurve,
  });
  const beamMesh = new THREE.Mesh(beamGeo, concreteMat);
  beamMesh.castShadow = true;
  beamMesh.receiveShadow = true;
  group.add(beamMesh);

  // Sculpted concrete T-piers supporting the viaduct (skip piers inside the Liziba building footprint)
  const pierUs = [0.06, 0.13, 0.19, 0.42, 0.49, 0.56];
  for (const u of pierUs) {
    const pt = railCurve.getPointAt(u);
    const tan = railCurve.getTangentAt(u);
    const groundY = getTerrainHeight(pt.x, pt.z) - 0.6;
    const pierH = Math.max(0.5, pt.y - 0.55 - groundY);

    const pierGroup = new THREE.Group();
    pierGroup.position.set(pt.x, groundY, pt.z);
    pierGroup.rotation.y = Math.atan2(tan.x, tan.z);

    const column = new THREE.Mesh(new THREE.BoxGeometry(0.55, pierH, 0.72), darkConcreteMat);
    column.position.y = pierH * 0.5;
    column.castShadow = true;
    column.receiveShadow = true;
    pierGroup.add(column);

    // Flared T-cap beneath the straddle beam
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 0.85), concreteMat);
    cap.position.y = pierH;
    cap.castShadow = true;
    pierGroup.add(cap);

    group.add(pierGroup);
  }

  // Rock Tunnel Portals at West (-24.5, 0.3) and East (-3.8, -2.05)
  const buildTunnelPortal = (u: number, flip: boolean) => {
    const pt = railCurve.getPointAt(u);
    const tan = railCurve.getTangentAt(u);
    const portal = new THREE.Group();
    portal.position.copy(pt);
    portal.rotation.y = Math.atan2(tan.x, tan.z) + (flip ? Math.PI : 0);

    const surround = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.5, 0.7), darkConcreteMat);
    surround.position.y = 0.65;
    surround.castShadow = true;
    portal.add(surround);

    const voidMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 1.85, 0.78),
      new THREE.MeshBasicMaterial({ color: '#0b0e14' })
    );
    voidMesh.position.set(0, 0.55, 0.04);
    portal.add(voidMesh);

    const portalLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.1, 0.1),
      new THREE.MeshStandardMaterial({
        color: '#88ffc2',
        emissive: '#35e88e',
        emissiveIntensity: 1.4,
      })
    );
    portalLight.position.set(0, 1.56, 0.38);
    portal.add(portalLight);

    group.add(portal);
  };
  buildTunnelPortal(0.015, false);
  buildTunnelPortal(0.60, true);

  // --- 2. THE ICONIC LIZIBA 15-STORY RESIDENTIAL TOWER WITH HOLLOW FLOORS 6–8 ---
  const towerGroup = new THREE.Group();
  towerGroup.position.set(towerX, 0, towerZ);

  const upperFacade = createFacadeTextures({
    seed: 2026,
    baseColor: '#dedbd0',
    trimColor: '#91a599',
    windowBg: '#273540',
    litColors: ['#ffd48a', '#fff0cf', '#ffb464', '#b8e3ff'],
    cols: 10,
    rows: 12,
    litRatio: 0.58,
    style: 'residential',
  });

  const towerUpperMat = new THREE.MeshStandardMaterial({
    map: upperFacade.map,
    emissiveMap: upperFacade.emissiveMap,
    emissive: new THREE.Color('#ffbd6b'),
    emissiveIntensity: 0.75,
    roughness: 0.78,
  });

  const lowerPodiumMat = new THREE.MeshStandardMaterial({
    color: '#c78c68',
    roughness: 0.82,
  });

  const trimBandMat = new THREE.MeshStandardMaterial({
    color: '#6b947f', // Classic CRT Line 2 / Liziba mint-green structural band!
    roughness: 0.7,
  });

  const towerW = 4.35;
  const towerD = 3.15;

  // Lower Podium (Floors 1–5: Y = 0.6 to Y = 5.85 — solid anchor into hillside)
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(towerW, 5.25, towerD), lowerPodiumMat);
  lowerBody.position.y = 0.6 + 5.25 * 0.5;
  lowerBody.castShadow = true;
  lowerBody.receiveShadow = true;
  towerGroup.add(lowerBody);

  // Decorative mint concrete slab cornice beneath the monorail floor
  const floorSlabBottom = new THREE.Mesh(
    new THREE.BoxGeometry(towerW + 0.25, 0.28, towerD + 0.25),
    trimBandMat
  );
  floorSlabBottom.position.y = 5.88;
  towerGroup.add(floorSlabBottom);

  // HOLLOW STATION SECTION (Floors 6–8: Y = 6.02 to Y = 8.95)
  // Built from separate front & back structural walls + columns so the train ACTUALLY PASSES THROUGH!
  const tunnelH = 2.95;
  const tunnelMidY = 6.02 + tunnelH * 0.5;

  // Back solid station wall (+Z side, behind the track)
  const backStationWall = new THREE.Mesh(
    new THREE.BoxGeometry(towerW, tunnelH, 0.75),
    concreteMat
  );
  backStationWall.position.set(0, tunnelMidY, towerD * 0.5 - 0.375);
  backStationWall.castShadow = true;
  towerGroup.add(backStationWall);

  // Front framing piers (-Z side facing the viewing deck) leaving wide viewing window + clean East/West train portals!
  const frontPierGeo = new THREE.BoxGeometry(0.52, tunnelH, 0.55);
  const pierL = new THREE.Mesh(frontPierGeo, trimBandMat);
  pierL.position.set(-towerW * 0.5 + 0.26, tunnelMidY, -towerD * 0.5 + 0.28);
  const pierR = pierL.clone();
  pierR.position.x = towerW * 0.5 - 0.26;
  const pierMid = new THREE.Mesh(new THREE.BoxGeometry(0.32, tunnelH, 0.42), concreteMat);
  pierMid.position.set(0, tunnelMidY, -towerD * 0.5 + 0.24);
  towerGroup.add(pierL, pierR, pierMid);

  // Interior Station Platform (back side of the track) + glowing yellow safety stripe
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(towerW - 0.2, 0.42, 0.9),
    new THREE.MeshStandardMaterial({ color: '#d5d8d4', roughness: 0.7 })
  );
  platform.position.set(0, 6.24, 0.75);
  towerGroup.add(platform);

  const safetyLine = new THREE.Mesh(
    new THREE.BoxGeometry(towerW - 0.4, 0.04, 0.1),
    new THREE.MeshStandardMaterial({ color: '#f5c724', emissive: '#e0a910', emissiveIntensity: 0.5 })
  );
  safetyLine.position.set(0, 6.46, 0.36);
  towerGroup.add(safetyLine);

  // Bright illuminated interior station ceiling panels
  const stationLightMat = new THREE.MeshStandardMaterial({
    color: '#f2fff8',
    emissive: '#c2ffe2',
    emissiveIntensity: 1.5,
  });
  const ceilingLight = new THREE.Mesh(
    new THREE.BoxGeometry(towerW - 0.6, 0.08, 1.5),
    stationLightMat
  );
  ceilingLight.position.set(0, 8.88, 0.1);
  towerGroup.add(ceilingLight);

  const stationPointLight = new THREE.PointLight('#d8ffe8', 3.5, 9, 1.5);
  stationPointLight.position.set(0, 8.1, -0.4);
  towerGroup.add(stationPointLight);

  // Iconic green/white "李子坝站 LIZIBA" station fascia sign facing the viewing deck!
  const lizibaSignTex = createSignTexture({
    text: '李 子 坝 站',
    subtext: 'LIZIBA STATION · CRT LINE 2',
    bg: '#0c5238',
    border: '#9cf5cc',
    textColor: '#ffffff',
  });
  const lizibaSignMat = new THREE.MeshStandardMaterial({
    map: lizibaSignTex,
    emissiveMap: lizibaSignTex,
    emissive: new THREE.Color('#6effb8'),
    emissiveIntensity: 0.85,
  });
  const stationSign = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.78, 0.12), lizibaSignMat);
  stationSign.position.set(0, 9.18, -towerD * 0.5 - 0.08);
  towerGroup.add(stationSign);

  // Upper slab cornice above station tunnel
  const floorSlabTop = new THREE.Mesh(
    new THREE.BoxGeometry(towerW + 0.25, 0.28, towerD + 0.25),
    trimBandMat
  );
  floorSlabTop.position.y = 9.02;
  towerGroup.add(floorSlabTop);

  // Upper Residential Tower (Floors 9–18: Y = 9.16 to Y = 15.2)
  const upperH = 6.05;
  const upperBody = new THREE.Mesh(new THREE.BoxGeometry(towerW, upperH, towerD), towerUpperMat);
  upperBody.position.y = 9.16 + upperH * 0.5;
  upperBody.castShadow = true;
  upperBody.receiveShadow = true;
  towerGroup.add(upperBody);

  // Terracotta vertical accent pilasters framing the residential tower
  const pilasterGeo = new THREE.BoxGeometry(0.28, upperH + 0.3, towerD + 0.16);
  const pilL = new THREE.Mesh(pilasterGeo, lowerPodiumMat);
  pilL.position.set(-towerW * 0.45, 9.16 + upperH * 0.5, 0);
  const pilR = pilL.clone();
  pilR.position.x = towerW * 0.45;
  towerGroup.add(pilL, pilR);

  // Rooftop parapet, stair penthouse, water tank & tiny rooftop antenna
  const roofParapet = new THREE.Mesh(new THREE.BoxGeometry(towerW + 0.16, 0.35, towerD + 0.16), trimBandMat);
  roofParapet.position.y = 15.32;
  towerGroup.add(roofParapet);

  const penthouse = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.85, 1.4), concreteMat);
  penthouse.position.set(-0.6, 15.65, 0.2);
  penthouse.castShadow = true;
  towerGroup.add(penthouse);

  const waterTank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.65, 10),
    new THREE.MeshStandardMaterial({ color: '#d0d7dd', metalness: 0.6, roughness: 0.35 })
  );
  waterTank.position.set(1.1, 15.72, -0.3);
  towerGroup.add(waterTank);

  group.add(towerGroup);

  // --- 3. LIZIBA RIVERSIDE VIEWING DECK (below the tower at Z = -5.7, Y = 1.08) ---
  const deckGroup = new THREE.Group();
  deckGroup.position.set(towerX, 1.08, -5.65);

  const deckSlab = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.22, 1.45),
    new THREE.MeshStandardMaterial({ color: '#9c988e', roughness: 0.85 })
  );
  deckSlab.receiveShadow = true;
  deckGroup.add(deckSlab);

  // Safety railing overlooking the Jialing River
  const railMat = new THREE.MeshStandardMaterial({ color: '#455159', metalness: 0.5, roughness: 0.4 });
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.05, 0.05), railMat);
  topRail.position.set(0, 0.48, -0.68);
  deckGroup.add(topRail);
  for (let i = 0; i <= 8; i++) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 0.05), railMat);
    post.position.set(-2.7 + (i / 8) * 5.4, 0.25, -0.68);
    deckGroup.add(post);
  }

  // Camera-flash sparkles from tiny sightseeing tourists photographing the train!
  const flashLights: { mesh: THREE.Mesh; timer: number }[] = [];
  const flashMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0,
  });
  const flashGeo = new THREE.SphereGeometry(0.16, 8, 8);
  for (let i = 0; i < 4; i++) {
    const fm = new THREE.Mesh(flashGeo, flashMat.clone());
    fm.position.set(-1.6 + i * 1.1, 0.62, 0.05);
    deckGroup.add(fm);
    flashLights.push({ mesh: fm, timer: 0 });
  }
  group.add(deckGroup);

  // --- 4. ARTICULATED 4-CAR CRT LINE 2 MONORAIL TRAIN ---
  const trainGreenMat = new THREE.MeshStandardMaterial({
    color: '#1b8a5a',
    roughness: 0.35,
    metalness: 0.25,
  });
  const trainYellowMat = new THREE.MeshStandardMaterial({
    color: '#f2c12e',
    roughness: 0.32,
    metalness: 0.2,
  });
  const trainCreamMat = new THREE.MeshStandardMaterial({
    color: '#f2f0e6',
    roughness: 0.4,
    metalness: 0.15,
  });
  const trainWindowMat = new THREE.MeshStandardMaterial({
    color: '#1a2833',
    emissive: new THREE.Color('#ffe2a6'),
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.5,
  });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff7d6',
    emissiveIntensity: 2.2,
  });
  const taillightMat = new THREE.MeshStandardMaterial({
    color: '#ff2b1a',
    emissive: '#ff2414',
    emissiveIntensity: 2.0,
  });

  const cars: THREE.Group[] = [];
  const carCount = 4;
  const carLength = 1.48;

  for (let i = 0; i < carCount; i++) {
    const car = new THREE.Group();

    // Lower straddle bogie skirt hugging the concrete beam
    const skirt = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.42, carLength * 0.94),
      new THREE.MeshStandardMaterial({ color: '#2b3238', roughness: 0.7 })
    );
    skirt.position.y = 0.05;
    car.add(skirt);

    // Main white/cream upper carriage body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.68, carLength), trainCreamMat);
    body.position.y = 0.58;
    body.castShadow = true;
    car.add(body);

    // Signature Chongqing Line 2 emerald green + bright yellow stripes
    const greenStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.89, 0.17, carLength + 0.01),
      trainGreenMat
    );
    greenStripe.position.y = 0.36;
    car.add(greenStripe);

    const yellowStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.895, 0.08, carLength + 0.015),
      trainYellowMat
    );
    yellowStripe.position.y = 0.48;
    car.add(yellowStripe);

    // Illuminated passenger window ribbon along both sides
    const winRibbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.89, 0.24, carLength * 0.84),
      trainWindowMat
    );
    winRibbon.position.y = 0.68;
    car.add(winRibbon);

    // Roof AC pods
    const acPod = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, carLength * 0.5), concreteMat);
    acPod.position.y = 0.97;
    car.add(acPod);

    // Sloped front/rear driver cab lights
    if (i === 0) {
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.52, 0.25), trainGreenMat);
      nose.position.set(0, 0.55, carLength * 0.5 + 0.08);
      car.add(nose);
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.06), headlightMat);
      hlL.position.set(-0.24, 0.46, carLength * 0.5 + 0.2);
      const hlR = hlL.clone();
      hlR.position.x = 0.24;
      car.add(hlL, hlR);
    }
    if (i === carCount - 1) {
      const tlL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.06), taillightMat);
      tlL.position.set(-0.24, 0.46, -(carLength * 0.5 + 0.02));
      const tlR = tlL.clone();
      tlR.position.x = 0.24;
      car.add(tlL, tlR);
    }

    group.add(car);
    cars.push(car);
  }

  // Headlight glow following the front car
  const trainHeadlight = new THREE.PointLight('#fff4d0', 2.0, 7, 1.8);
  cars[0].add(trainHeadlight);
  trainHeadlight.position.set(0, 0.5, 1.0);

  // Train state: starts just entering Liziba so user sees the magic right away!
  let trainU = 0.22;
  let stationDwell = 0;
  let hasStoppedThisLap = false;
  const stationCenterU = 0.305;
  const totalLen = railCurve.getLength();
  const carStepU = (carLength + 0.14) / totalLen;

  const tmpPos = new THREE.Vector3();
  const tmpNext = new THREE.Vector3();
  let flashBurstCooldown = 0;

  const triggerCameraFlashes = () => {
    flashLights.forEach((fl, idx) => {
      fl.timer = 0.35 + idx * 0.18;
    });
  };

  return {
    group,
    clickableRoots: [towerGroup, deckGroup],
    triggerCameraFlashes,
    getTrainWorldPos(out: THREE.Vector3) {
      return cars[0].getWorldPosition(out);
    },
    update(dt, time, nightFactor) {
      // Smooth deceleration & brief stop inside Liziba station!
      const distToStation = Math.abs(trainU - stationCenterU);
      let speed = 0.052; // ~19s full scenic loop

      if (distToStation < 0.012 && !hasStoppedThisLap) {
        stationDwell += dt;
        speed = 0;
        if (stationDwell > 2.4) {
          hasStoppedThisLap = true;
          stationDwell = 0;
          triggerCameraFlashes();
        }
      } else if (distToStation < 0.055 && !hasStoppedThisLap) {
        speed *= 0.25 + (distToStation / 0.055) * 0.75;
      } else if (trainU > 0.65) {
        // Slightly faster while hidden inside mountain core so train re-emerges frequently!
        speed = 0.13;
        hasStoppedThisLap = false;
      }

      // Automatic tourist camera flashes as train approaches/exits the tower!
      flashBurstCooldown -= dt;
      if (Math.abs(trainU - 0.24) < 0.015 && flashBurstCooldown <= 0) {
        triggerCameraFlashes();
        flashBurstCooldown = 6.0;
      }

      trainU = (trainU + speed * dt) % 1;

      for (let i = 0; i < cars.length; i++) {
        const uCar = (trainU - i * carStepU + 1) % 1;
        const uLook = (uCar + 0.005) % 1;
        railCurve.getPointAt(uCar, tmpPos);
        railCurve.getPointAt(uLook, tmpNext);

        // Hide cars smoothly while deep in mountain return tunnel
        const visible = uCar < 0.615 || uCar > 0.985;
        cars[i].visible = visible;
        cars[i].position.copy(tmpPos);
        cars[i].lookAt(tmpNext);
      }

      // Update camera flash sparkles
      for (const fl of flashLights) {
        const mat = fl.mesh.material as THREE.MeshBasicMaterial;
        if (fl.timer > 0) {
          fl.timer -= dt;
          const pulse = Math.max(0, Math.sin(fl.timer * 24));
          mat.opacity = fl.timer < 0.22 ? pulse * 0.95 : 0;
          fl.mesh.scale.setScalar(0.6 + pulse * 1.1);
        } else {
          mat.opacity = 0;
        }
      }

      // Day/night emissive scaling
      towerUpperMat.emissiveIntensity = 0.12 + nightFactor * 0.95;
      lizibaSignMat.emissiveIntensity = 0.35 + nightFactor * 1.1;
      trainWindowMat.emissiveIntensity = 0.3 + nightFactor * 1.2;
      stationPointLight.intensity = 1.2 + nightFactor * 4.2;
      trainHeadlight.intensity = 0.4 + nightFactor * 3.0;
      stationLightMat.emissiveIntensity = 0.8 + nightFactor * 1.1 + Math.sin(time * 3) * 0.05;
    },
  };
}
