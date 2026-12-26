import * as THREE from 'three';
import {
  ROAD_Y,
  PROMENADE_Y,
  BRIDGE_X,
  PLATEAU_Y,
  riverNorthZ,
  riverSouthZ,
} from '../core/terrain.js';

export function buildStreetProps(textures) {
  const group = new THREE.Group();
  group.name = 'street-furniture-and-details';

  const emissiveMaterials = [];
  const lampHalos = [];

  const ironMat = new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.48, metalness: 0.7 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb63222, roughness: 0.55 });
  const greenBinMat = new THREE.MeshStandardMaterial({ color: 0x2d6e4c, roughness: 0.65 });
  const blueSignMat = new THREE.MeshStandardMaterial({ color: 0x1d5b96, roughness: 0.45 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8f887d, roughness: 0.86 });
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: 0xffebb8,
    emissive: 0xffb852,
    emissiveIntensity: 1.5,
    roughness: 0.25,
  });
  emissiveMaterials.push({ mat: lampBulbMat, base: 1.55, kind: 'lantern' });

  function addStreetLamp(x, y, z, rotY = 0, height = 1.85, withHalo = true) {
    const lp = new THREE.Group();
    lp.position.set(x, y, z);
    lp.rotation.y = rotY;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.052, height, 6), ironMat);
    pole.position.y = height * 0.5;
    pole.castShadow = true;
    lp.add(pole);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.46), ironMat);
    arm.position.set(0, height - 0.02, 0.2);
    lp.add(arm);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 7, 7), lampBulbMat);
    bulb.position.set(0, height - 0.1, 0.42);
    lp.add(bulb);
    if (withHalo) {
      const spMat = new THREE.SpriteMaterial({
        map: textures.glowSprite,
        color: 0xffbe68,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(spMat);
      halo.scale.setScalar(1.15);
      halo.position.copy(bulb.position);
      lp.add(halo);
      lampHalos.push({ mat: spMat, base: 0.36 });
    }
    group.add(lp);
  }

  // Binjiang Road & North Promenade streetlamps + iron river railings
  for (let x = -26; x <= 26; x += 6.5) {
    if (Math.abs(x - BRIDGE_X) < 1.8) continue;
    addStreetLamp(x, ROAD_Y, riverNorthZ(x) - 1.78, Math.PI, 1.95, true);
    addStreetLamp(x + 3.0, PROMENADE_Y, riverNorthZ(x + 3.0) - 0.18, 0, 1.35, false);
  }

  // Continuous curved riverfront metal safety railing along North & South levees
  const postGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.46, 5);
  for (const isNorth of [true, false]) {
    const zFn = isNorth ? (x) => riverNorthZ(x) - 0.1 : (x) => riverSouthZ(x) + 0.14;
    const baseY = isNorth ? PROMENADE_Y : PROMENADE_Y + 0.08;
    const pts = [];
    for (let x = -29; x <= 29; x += 2.0) {
      const z = zFn(x);
      pts.push(new THREE.Vector3(x, baseY + 0.44, z));
      const post = new THREE.Mesh(postGeo, ironMat);
      post.position.set(x, baseY + 0.22, z);
      group.add(post);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const bar = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.025, 4, false), ironMat);
    group.add(bar);
  }

  // South Bank scenic lantern lamps
  for (let x = -24; x <= 22; x += 7.5) {
    addStreetLamp(x, PROMENADE_Y + 0.08, riverSouthZ(x) + 0.28, Math.PI, 1.48, true);
  }

  // Jiefangbei plaza lamps & benches
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    addStreetLamp(-0.5 + Math.cos(a) * 3.8, PLATEAU_Y + 0.1, -14.2 + Math.sin(a) * 3.8, 0, 1.75, false);
  }

  // Iconic Chongqing Overhead Blue Highway Sign Gantry on Binjiang Road!
  const gantryX = -3.8;
  const gz = riverNorthZ(gantryX) - 3.35;
  for (const dz of [-1.75, 1.75]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 2.35, 6), ironMat);
    post.position.set(gantryX, ROAD_Y + 1.18, gz + dz);
    group.add(post);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.65), ironMat);
  beam.position.set(gantryX, ROAD_Y + 2.32, gz);
  group.add(beam);
  const gSign = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.65, 2.1), blueSignMat);
  gSign.position.set(gantryX, ROAD_Y + 2.32, gz);
  group.add(gSign);

  // Cute Street-Side Chongqing Noodle Cart (山城小面摊) on North Promenade near Hongyadong!
  const cartX = 5.4;
  const cartZ = riverNorthZ(cartX) - 1.15;
  const cartGrp = new THREE.Group();
  cartGrp.position.set(cartX, PROMENADE_Y, cartZ);
  const cartBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.68, 0.62), redMat);
  cartBody.position.y = 0.48;
  cartBody.castShadow = true;
  cartGrp.add(cartBody);
  const cartTop = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.07, 0.72), stoneMat);
  cartTop.position.y = 0.85;
  cartGrp.add(cartTop);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.18, 10), new THREE.MeshStandardMaterial({ color: 0xc2c8cc, metalness: 0.8, roughness: 0.25 }));
  pot.position.set(-0.22, 0.96, 0);
  cartGrp.add(pot);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.12, 0.88), new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.7 }));
  canopy.position.y = 1.62;
  canopy.castShadow = true;
  cartGrp.add(canopy);
  for (const sx of [-0.56, 0.56]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.82, 5), ironMat);
    p.position.set(sx, 1.24, -0.32);
    cartGrp.add(p);
  }
  const cartBulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), lampBulbMat);
  cartBulb.position.set(0, 1.48, 0.25);
  cartGrp.add(cartBulb);
  group.add(cartGrp);

  // Green recycling trash bins & stone benches along South Bank promenade
  for (const bx of [-10.0, -0.5, 8.2]) {
    const bz = riverSouthZ(bx) + 1.15;
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 0.36), stoneMat);
    bench.position.set(bx, PROMENADE_Y + 0.22, bz);
    bench.castShadow = true;
    group.add(bench);
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.38, 8), greenBinMat);
    bin.position.set(bx + 0.85, PROMENADE_Y + 0.24, bz);
    group.add(bin);
  }

  // Mooring bollards along the wooden South Bank dock
  const cleatMat = new THREE.MeshStandardMaterial({ color: 0x3b3834, roughness: 0.65 });
  for (const dx of [-1.25, 1.25]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.24, 8), cleatMat);
    b.position.set(-3.2 + dx, 0.62, riverSouthZ(-3.2) - 0.15);
    group.add(b);
  }

  // Delightful Micro-Surprise: Tiny Sitting Orange Street Cat overlooking the Jialing River!
  const catMat = new THREE.MeshStandardMaterial({ color: 0xe38b3b, roughness: 0.78 });
  const cat = new THREE.Group();
  cat.position.set(-2.35, 0.56, riverSouthZ(-3.2) - 1.9);
  const cBody = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), catMat);
  cBody.scale.set(0.9, 1.1, 1.15);
  cBody.position.y = 0.08;
  cat.add(cBody);
  const cHead = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), catMat);
  cHead.position.set(0, 0.2, 0.06);
  cat.add(cHead);
  for (const ex of [-0.045, 0.045]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.055, 4), catMat);
    ear.position.set(ex, 0.27, 0.06);
    cat.add(ear);
  }
  const cTail = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.22, 5), catMat);
  cTail.rotation.x = 0.65;
  cTail.position.set(0.04, 0.09, -0.14);
  cat.add(cTail);
  group.add(cat);

  return {
    group,
    emissiveMaterials,
    lampHalos,
    noodleCartSteamPos: new THREE.Vector3(cartX - 0.22, PROMENADE_Y + 1.12, cartZ),
  };
}
