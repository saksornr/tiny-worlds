import * as THREE from 'three';

export interface InhabitantsHandle {
  group: THREE.Group;
  update: (dt: number, time: number) => void;
}

interface PersonRig {
  root: THREE.Group;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  head: THREE.Object3D;
  phase: number;
}

interface Walker {
  rig: PersonRig;
  pA: THREE.Vector3;
  pB: THREE.Vector3;
  t: number;
  dir: 1 | -1;
  speed: number;
}

type StaticBehavior = 'hotpot' | 'mahjong' | 'noodle' | 'photo' | 'taichi' | 'chat';

interface SeatedOrActionActor {
  rig: PersonRig;
  behavior: StaticBehavior;
  extraObj?: THREE.Object3D;
}

/**
 * Builds stylized, readable, articulated tiny Chongqing inhabitants performing authentic daily-life actions:
 * - Strolling pedestrians along Hongyadong 1F/11F, Jiefangbei Square, Chaotianmen Prow & waterfronts
 * - Bangbang Army Porters (棒棒军) carrying bamboo shoulder poles up and down the steep Shancheng stone steps!
 * - Nine-Grid Hotpot Diners dipping chopsticks around bubbling glowing copper pots
 * - Mahjong Players clacking tiles beneath the spreading Huangjue Banyan tree
 * - Xiaomian Noodle Eaters seated on low plastic stools + steaming noodle vendor
 * - Liziba Sightseers holding glowing phones up toward the monorail tower!
 * - Riverside Tai Chi / Fan Exercisers doing synchronized flowing arcs at Chaotianmen!
 */
export function buildInhabitants(): InhabitantsHandle {
  const group = new THREE.Group();
  group.name = 'ChongqingInhabitants';

  const skinMat = new THREE.MeshStandardMaterial({ color: '#f0c8a4', roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#1b1918', roughness: 0.85 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#2b323d', roughness: 0.85 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: '#c7a454', roughness: 0.75 });
  const hatMat = new THREE.MeshStandardMaterial({ color: '#d8bc78', roughness: 0.88 });
  const phoneGlowMat = new THREE.MeshBasicMaterial({ color: '#d4f3ff' });
  const fanRedMat = new THREE.MeshStandardMaterial({
    color: '#d92f22',
    side: THREE.DoubleSide,
    roughness: 0.6,
  });

  const shirtPalette = [
    '#d9483b',
    '#2f739e',
    '#e8a838',
    '#f2ede4',
    '#3e8762',
    '#8c4e72',
    '#d66f38',
    '#4c5d78',
  ];

  // Shared miniature geometry primitives
  const torsoGeo = new THREE.BoxGeometry(0.14, 0.19, 0.085);
  const headGeo = new THREE.SphereGeometry(0.062, 8, 8);
  const limbGeo = new THREE.BoxGeometry(0.045, 0.15, 0.045);

  const createPerson = (options: {
    colorIdx: number;
    seated?: boolean;
    hasStrawHat?: boolean;
    hasBangbangPole?: boolean;
    hasPhone?: boolean;
    hasFan?: boolean;
    scale?: number;
  }): { rig: PersonRig; extraObj?: THREE.Object3D } => {
    const root = new THREE.Group();
    const sc = options.scale ?? 1.0;
    root.scale.setScalar(sc);

    const shirtMat = new THREE.MeshStandardMaterial({
      color: shirtPalette[options.colorIdx % shirtPalette.length],
      roughness: 0.78,
    });

    const hipY = options.seated ? 0.19 : 0.17;

    const torso = new THREE.Mesh(torsoGeo, shirtMat);
    torso.position.y = hipY + 0.1;
    torso.castShadow = true;
    root.add(torso);

    const head = new THREE.Group();
    head.position.y = hipY + 0.245;
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    head.add(headMesh);

    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.064, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
    hair.position.y = 0.012;
    head.add(hair);

    if (options.hasStrawHat) {
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.065, 10), hatMat);
      hat.position.y = 0.062;
      head.add(hat);
    }
    root.add(head);

    // Articulated arms pivoted at shoulder
    const makeLimb = (x: number, y: number, mat: THREE.Material) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, 0);
      const m = new THREE.Mesh(limbGeo, mat);
      m.position.y = -0.07;
      pivot.add(m);
      root.add(pivot);
      return pivot;
    };

    const leftArm = makeLimb(-0.092, hipY + 0.175, shirtMat);
    const rightArm = makeLimb(0.092, hipY + 0.175, shirtMat);
    const leftLeg = makeLimb(-0.04, hipY, pantsMat);
    const rightLeg = makeLimb(0.04, hipY, pantsMat);

    if (options.seated) {
      leftLeg.rotation.x = -Math.PI * 0.48;
      rightLeg.rotation.x = -Math.PI * 0.48;
    }

    let extraObj: THREE.Object3D | undefined;

    // Iconic Chongqing Bangbang Porter bamboo shoulder pole + slung parcel!
    if (options.hasBangbangPole) {
      const poleGroup = new THREE.Group();
      poleGroup.position.set(0.08, hipY + 0.2, 0);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.68, 5), bambooMat);
      pole.rotation.x = Math.PI / 2;
      poleGroup.add(pole);

      const bundleFront = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.12, 0.12),
        new THREE.MeshStandardMaterial({ color: '#9c6c3c', roughness: 0.9 })
      );
      bundleFront.position.set(0, -0.1, 0.28);
      const bundleBack = bundleFront.clone();
      bundleBack.position.z = -0.28;
      poleGroup.add(bundleFront, bundleBack);

      root.add(poleGroup);
      rightArm.rotation.x = -0.9;
      extraObj = poleGroup;
    }

    if (options.hasPhone) {
      const phone = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.055, 0.01), phoneGlowMat);
      phone.position.set(0, -0.15, 0.04);
      rightArm.add(phone);
      extraObj = phone;
    }

    if (options.hasFan) {
      const fan = new THREE.Mesh(new THREE.CircleGeometry(0.11, 8, 0, Math.PI * 0.85), fanRedMat);
      fan.position.set(0, -0.15, 0.03);
      rightArm.add(fan);
      extraObj = fan;
    }

    return {
      rig: {
        root,
        leftArm,
        rightArm,
        leftLeg,
        rightLeg,
        head,
        phase: Math.random() * Math.PI * 2,
      },
      extraObj,
    };
  };

  const walkers: Walker[] = [];
  const actors: SeatedOrActionActor[] = [];

  const addWalker = (
    pA: [number, number, number],
    pB: [number, number, number],
    speed: number,
    colorIdx: number,
    opts?: { bangbang?: boolean; startT?: number }
  ) => {
    const { rig } = createPerson({
      colorIdx,
      hasStrawHat: opts?.bangbang,
      hasBangbangPole: opts?.bangbang,
      scale: 1.08,
    });
    group.add(rig.root);
    walkers.push({
      rig,
      pA: new THREE.Vector3(...pA),
      pB: new THREE.Vector3(...pB),
      t: opts?.startT ?? Math.random(),
      dir: Math.random() > 0.5 ? 1 : -1,
      speed,
    });
  };

  const addStaticActor = (
    pos: [number, number, number],
    rotY: number,
    behavior: StaticBehavior,
    colorIdx: number,
    opts?: { seated?: boolean; phone?: boolean; fan?: boolean }
  ) => {
    const { rig, extraObj } = createPerson({
      colorIdx,
      seated: opts?.seated,
      hasPhone: opts?.phone,
      hasFan: opts?.fan,
      scale: 1.08,
    });
    rig.root.position.set(...pos);
    rig.root.rotation.y = rotY;
    group.add(rig.root);
    actors.push({ rig, behavior, extraObj });
  };

  // --- 1. Bangbang Porters (棒棒军) climbing Chongqing's steep stone stairways! ---
  addWalker([2.55, 9.02, 3.85], [2.2, 4.86, 5.95], 0.14, 2, { bangbang: true, startT: 0.35 });
  addWalker([1.6, 4.84, 8.05], [1.6, 1.42, 9.8], 0.15, 7, { bangbang: true, startT: 0.7 });
  addWalker([-4.75, 8.55, 4.0], [-4.55, 4.86, 6.1], 0.13, 3, { bangbang: true, startT: 0.5 });

  // --- 2. Bustling Pedestrians across Multi-Level Chongqing ---
  // Jiefangbei Upper Square (Y = 9.0)
  addWalker([-0.6, 9.02, 0.5], [4.9, 9.02, 0.6], 0.12, 0);
  addWalker([0.4, 9.02, 2.2], [4.6, 9.02, 2.4], 0.11, 1);
  addWalker([1.4, 9.02, -0.7], [4.4, 9.02, -0.7], 0.1, 4); // Walking on Hongyadong 11F roof terrace!
  addWalker([-0.4, 9.02, -0.8], [2.6, 9.02, -0.8], 0.09, 5);

  // Hongyadong Lower Riverside Promenade (Y = 1.12)
  addWalker([-0.8, 1.12, -5.6], [5.4, 1.12, -5.5], 0.13, 6);
  addWalker([0.2, 1.12, -5.85], [4.8, 1.12, -5.75], 0.11, 3);

  // Old Quarter Hotpot & Teahouse Alley Promenade (Y = 4.82)
  addWalker([-5.4, 4.82, 7.65], [4.8, 4.82, 7.65], 0.1, 0);
  addWalker([-4.8, 4.82, 6.5], [3.2, 4.82, 6.5], 0.09, 2);

  // Chaotianmen Stepped Confluence Plaza
  addWalker([16.4, 2.95, -1.6], [16.4, 2.95, 1.4], 0.12, 1);
  addWalker([17.5, 2.02, -1.2], [17.5, 2.02, 1.1], 0.11, 4);

  // Jiangbei North Bank Riverside Park
  addWalker([-8.0, 1.25, -15.3], [4.0, 1.25, -15.3], 0.08, 5);

  // --- 3. Nine-Grid Hotpot Terrace Diners (Y = 4.8, lifting chopsticks over bubbling pots!) ---
  const hotpotTables: [number, number][] = [
    [-0.95, 7.05],
    [0.55, 7.15],
    [1.85, 7.05],
  ];
  hotpotTables.forEach(([tx, tz], tIdx) => {
    for (let s = 0; s < 3; s++) {
      const a = (s / 4) * Math.PI * 2 + 0.35 + tIdx * 0.6;
      const px = tx + Math.cos(a) * 0.56;
      const pz = tz + Math.sin(a) * 0.56;
      const faceCenter = Math.atan2(tx - px, tz - pz);
      addStaticActor([px, 4.82, pz], faceCenter, 'hotpot', tIdx * 3 + s, { seated: true });
    }
  });

  // --- 4. Mahjong Players under the Spreading Huangjue Banyan Tree (X = -3.7, Z = 7.05, Y = 4.8) ---
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const px = -3.7 + Math.sin(a) * 0.54;
    const pz = 7.05 + Math.cos(a) * 0.54;
    addStaticActor([px, 4.82, pz], a + Math.PI, 'mahjong', i + 2, { seated: true });
  }

  // --- 5. Chongqing Xiaomian Noodle Stall Diners + Chef (X = 4.1, Z = 7.05, Y = 4.8) ---
  addStaticActor([3.8, 4.82, 8.03], Math.PI, 'noodle', 0, { seated: true });
  addStaticActor([4.55, 4.82, 8.03], Math.PI, 'noodle', 4, { seated: true });
  addStaticActor([3.95, 4.82, 6.58], 0, 'mahjong', 3, { seated: false }); // Noodle chef stirring pot!

  // --- 6. Liziba Viewing Deck Tourists photographing the Monorail-Through-Building! ---
  const deckX = -14.0;
  for (let i = 0; i < 6; i++) {
    const tx = deckX - 1.9 + i * 0.76;
    const tz = -5.55 + (i % 2) * 0.22;
    // Facing +Z toward Liziba apartment building!
    addStaticActor([tx, 1.18, tz], 0.05 * (i - 2.5), 'photo', i + 1, { phone: true });
  }

  // --- 7. Chaotianmen & Riverside Tai Chi / Red-Fan Morning Dancers ---
  for (let i = 0; i < 4; i++) {
    addStaticActor([15.2, 3.42, -3.1 + i * 0.52], Math.PI * 0.5, 'taichi', 0, { fan: true });
  }

  // --- 8. Liziba Station Interior Waiting Commuters ---
  for (let i = 0; i < 3; i++) {
    addStaticActor([-14.8 + i * 0.8, 6.48, -1.42], Math.PI, 'chat', i + 4);
  }

  return {
    group,
    update(dt, time) {
      // Animate walking pedestrians & Bangbang porters
      for (const w of walkers) {
        w.t += w.speed * w.dir * dt;
        if (w.t >= 1) {
          w.t = 1;
          w.dir = -1;
        } else if (w.t <= 0) {
          w.t = 0;
          w.dir = 1;
        }
        w.rig.root.position.lerpVectors(w.pA, w.pB, w.t);
        const target = w.dir === 1 ? w.pB : w.pA;
        w.rig.root.lookAt(target.x, w.rig.root.position.y, target.z);

        const stride = Math.sin(time * 8.5 + w.rig.phase);
        w.rig.leftLeg.rotation.x = stride * 0.55;
        w.rig.rightLeg.rotation.x = -stride * 0.55;
        w.rig.leftArm.rotation.x = -stride * 0.45;
        // Keep Bangbang porter's right arm holding the bamboo pole steady while left arm swings!
        w.rig.rightArm.rotation.x = stride * 0.45;
        // Subtle natural walking bob
        w.rig.root.position.y += Math.abs(stride) * 0.018;
      }

      // Animate seated & daily-life actors
      for (const a of actors) {
        const p = a.rig.phase;
        switch (a.behavior) {
          case 'hotpot': {
            // Dipping chopsticks into bubbling hotpot and raising to eat!
            const dip = Math.sin(time * 2.4 + p);
            a.rig.rightArm.rotation.x = -0.95 + dip * 0.48;
            a.rig.leftArm.rotation.x = -0.45 + Math.cos(time * 1.9 + p) * 0.15;
            a.rig.head.rotation.x = Math.max(0, dip) * 0.2;
            break;
          }
          case 'mahjong': {
            // Lively mahjong tile shuffling & placing!
            const shuf = Math.sin(time * 3.8 + p);
            a.rig.rightArm.rotation.x = -0.85 + shuf * 0.32;
            a.rig.leftArm.rotation.x = -0.85 - shuf * 0.32;
            a.rig.rightArm.rotation.z = shuf * 0.18;
            a.rig.head.rotation.x = 0.22;
            break;
          }
          case 'noodle': {
            // Slurping Chongqing Xiaomian noodles!
            const slurp = Math.sin(time * 3.2 + p);
            a.rig.rightArm.rotation.x = -1.1 + slurp * 0.38;
            a.rig.head.rotation.x = 0.25 + Math.max(0, -slurp) * 0.22;
            break;
          }
          case 'photo': {
            // Holding glowing smartphones high toward Liziba Station!
            a.rig.rightArm.rotation.x = -2.25 + Math.sin(time * 1.5 + p) * 0.12;
            a.rig.head.rotation.x = -0.35;
            a.rig.head.rotation.y = Math.sin(time * 0.9 + p) * 0.18;
            break;
          }
          case 'taichi': {
            // Synchronized graceful red-fan Tai Chi sweep!
            const wave = Math.sin(time * 1.35);
            a.rig.rightArm.rotation.x = -1.2 + wave * 0.75;
            a.rig.rightArm.rotation.z = -0.45 + Math.cos(time * 1.35) * 0.45;
            a.rig.leftArm.rotation.x = -0.9 - wave * 0.55;
            a.rig.root.rotation.y = Math.PI * 0.5 + wave * 0.22;
            break;
          }
          case 'chat': {
            a.rig.head.rotation.y = Math.sin(time * 1.4 + p) * 0.28;
            a.rig.rightArm.rotation.x = -0.35 + Math.sin(time * 2.1 + p) * 0.2;
            break;
          }
        }
      }
    },
  };
}
