import * as THREE from 'three';
import { tagLandmark, UpdateContext } from '../types';

interface ArticulatedPerson {
  root: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  torso: THREE.Group;
  umbrella?: THREE.Group;
}

interface WalkerAgent {
  person: ArticulatedPerson;
  waypoints: THREE.Vector3[];
  progress: number;
  speed: number;
  phase: number;
}

interface SecondLineMember {
  person: ArticulatedPerson;
  role: 'marshal' | 'sousaphone' | 'trombone' | 'trumpet' | 'drummer' | 'dancer';
  parasol?: THREE.Group;
  kerchief?: THREE.Mesh;
  offsetBehind: number;
  lateralOffset: number;
  phase: number;
}

interface IdlePerformer {
  person: ArticulatedPerson;
  mode: 'jazz' | 'artist' | 'balcony' | 'diner' | 'waiter' | 'listener' | 'sitter';
  baseY: number;
  phase: number;
}

const SKIN_TONES = ['#f1c7a6', '#e0ac84', '#c68b59', '#99603a', '#6b4024', '#d8a07c'];
const OUTFIT_COLORS = [
  '#d9534f',
  '#3b7ea1',
  '#e6a83a',
  '#2d6a4f',
  '#8c4a82',
  '#d97b54',
  '#4e6e81',
  '#c75b7a',
  '#e0c98b',
  '#325949',
];
const UMBRELLA_COLORS = ['#c93b3b', '#e5b23a', '#2e7d75', '#7b4899', '#d97254', '#38639c'];

export class Inhabitants {
  readonly group = new THREE.Group();

  private walkers: WalkerAgent[] = [];
  private secondLineMembers: SecondLineMember[] = [];
  private secondLinePath: THREE.Vector3[] = [];
  private secondLineProgress = 0.15;
  private secondLineExcitement = 0;

  private performers: IdlePerformer[] = [];
  private umbrellaGroups: THREE.Group[] = [];

  // Shared geometries for sleek 60fps performance across ~65 animated inhabitants!
  private legGeo = new THREE.CylinderGeometry(0.036, 0.03, 0.24, 6);
  private torsoGeo = new THREE.CylinderGeometry(0.075, 0.095, 0.26, 7);
  private armGeo = new THREE.CylinderGeometry(0.026, 0.022, 0.21, 5);
  private headGeo = new THREE.SphereGeometry(0.072, 8, 8);
  private brassMat = new THREE.MeshStandardMaterial({ color: '#ebc14b', roughness: 0.22, metalness: 0.92 });
  private darkPantsMat = new THREE.MeshStandardMaterial({ color: '#2b2d34', roughness: 0.85 });

  constructor(scene: THREE.Scene) {
    this.legGeo.translate(0, -0.12, 0);
    this.armGeo.translate(0, -0.1, 0);

    this.buildSecondLineParade();
    this.buildCathedralJazzTrio();
    this.buildJacksonSquareArtists();
    this.buildCafeDuMondeScene();
    this.buildBalconyRevelers();
    this.buildStrollingPedestrians();
    this.buildBenchSitters();

    scene.add(this.group);
  }

  getSecondLineCenter(): THREE.Vector3 {
    const idx = Math.floor(this.secondLineProgress * (this.secondLinePath.length - 1));
    return this.secondLinePath[idx].clone();
  }

  boostSecondLine(): void {
    this.secondLineExcitement = 1.0;
  }

  private createPerson(opts: {
    shirtHex: string;
    pantsHex?: string;
    skinHex?: string;
    hatHex?: string;
    withUmbrella?: boolean;
    umbrellaColor?: string;
    seated?: boolean;
    scale?: number;
  }): ArticulatedPerson {
    const root = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({
      color: opts.skinHex ?? SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)],
      roughness: 0.78,
    });
    const shirtMat = new THREE.MeshStandardMaterial({ color: opts.shirtHex, roughness: 0.78 });
    const pantsMat = opts.pantsHex
      ? new THREE.MeshStandardMaterial({ color: opts.pantsHex, roughness: 0.85 })
      : this.darkPantsMat;

    const leftLeg = new THREE.Mesh(this.legGeo, pantsMat);
    leftLeg.position.set(-0.044, 0.24, 0);
    leftLeg.castShadow = true;
    root.add(leftLeg);

    const rightLeg = new THREE.Mesh(this.legGeo, pantsMat);
    rightLeg.position.set(0.044, 0.24, 0);
    rightLeg.castShadow = true;
    root.add(rightLeg);

    if (opts.seated) {
      leftLeg.rotation.x = -Math.PI * 0.45;
      rightLeg.rotation.x = -Math.PI * 0.45;
    }

    const torso = new THREE.Group();
    torso.position.y = 0.24;
    root.add(torso);

    const body = new THREE.Mesh(this.torsoGeo, shirtMat);
    body.position.y = 0.13;
    body.castShadow = true;
    torso.add(body);

    const head = new THREE.Mesh(this.headGeo, skinMat);
    head.position.y = 0.34;
    head.castShadow = true;
    torso.add(head);

    if (opts.hatHex) {
      const hatMat = new THREE.MeshStandardMaterial({ color: opts.hatHex, roughness: 0.72 });
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.018, 8), hatMat);
      brim.position.y = 0.39;
      torso.add(brim);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.075, 0.075, 8), hatMat);
      crown.position.y = 0.43;
      torso.add(crown);
    }

    const leftArm = new THREE.Group();
    leftArm.position.set(-0.1, 0.23, 0);
    const lArmMesh = new THREE.Mesh(this.armGeo, shirtMat);
    leftArm.add(lArmMesh);
    torso.add(leftArm);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.1, 0.23, 0);
    const rArmMesh = new THREE.Mesh(this.armGeo, shirtMat);
    rightArm.add(rArmMesh);
    torso.add(rightArm);

    let umbrella: THREE.Group | undefined;
    if (opts.withUmbrella) {
      umbrella = new THREE.Group();
      const stick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 0.44, 5),
        new THREE.MeshStandardMaterial({ color: '#2b241f' })
      );
      stick.position.y = 0.22;
      umbrella.add(stick);

      const canopy = new THREE.Mesh(
        new THREE.ConeGeometry(0.26, 0.14, 8),
        new THREE.MeshStandardMaterial({
          color: opts.umbrellaColor ?? '#c93b3b',
          roughness: 0.65,
          side: THREE.DoubleSide,
        })
      );
      canopy.position.y = 0.43;
      canopy.castShadow = true;
      umbrella.add(canopy);

      umbrella.position.set(0.12, 0.18, 0.04);
      umbrella.scale.setScalar(0.001); // hidden until Bayou Sunshower!
      torso.add(umbrella);
      this.umbrellaGroups.push(umbrella);
    }

    if (opts.scale) {
      root.scale.setScalar(opts.scale);
    }

    return { root, leftLeg, rightLeg, leftArm, rightArm, torso, umbrella };
  }

  private buildSecondLineParade(): void {
    // Spacious closed oval parade route right down Royal Street Promenade (Z: -16.4 to -14.9, X: -22 to +22)!
    const rawPts = [
      new THREE.Vector3(-21, 0.14, -14.95),
      new THREE.Vector3(0, 0.14, -14.95),
      new THREE.Vector3(21, 0.14, -14.95),
      new THREE.Vector3(23.5, 0.14, -15.7),
      new THREE.Vector3(21, 0.14, -16.45),
      new THREE.Vector3(0, 0.14, -16.45),
      new THREE.Vector3(-21, 0.14, -16.45),
      new THREE.Vector3(-23.5, 0.14, -15.7),
    ];
    const curve = new THREE.CatmullRomCurve3(rawPts, true, 'centripetal', 0.25);
    this.secondLinePath = curve.getSpacedPoints(320);

    const paradeGroup = new THREE.Group();

    const lineup: {
      role: SecondLineMember['role'];
      shirt: string;
      pants: string;
      hat: string;
      offset: number;
      lat: number;
    }[] = [
      { role: 'marshal', shirt: '#faf6ec', pants: '#faf6ec', hat: '#faf6ec', offset: 0.0, lat: 0.0 },
      { role: 'sousaphone', shirt: '#1d222b', pants: '#1d222b', hat: '#1d222b', offset: 0.014, lat: -0.22 },
      { role: 'trumpet', shirt: '#faf6ec', pants: '#1d222b', hat: '#262b36', offset: 0.015, lat: 0.24 },
      { role: 'trombone', shirt: '#faf6ec', pants: '#1d222b', hat: '#1d222b', offset: 0.027, lat: -0.22 },
      { role: 'drummer', shirt: '#1d222b', pants: '#1d222b', hat: '#c92e2e', offset: 0.028, lat: 0.24 },
      { role: 'dancer', shirt: '#e6b83a', pants: '#34495e', hat: '#8c38c9', offset: 0.043, lat: -0.28 },
      { role: 'dancer', shirt: '#d94c6a', pants: '#2b2d34', hat: '#e6b83a', offset: 0.045, lat: 0.26 },
      { role: 'dancer', shirt: '#2b8a57', pants: '#faf6ec', hat: '#d94c6a', offset: 0.058, lat: -0.18 },
      { role: 'dancer', shirt: '#7d3fb5', pants: '#faf6ec', hat: '#2b8a57', offset: 0.06, lat: 0.24 },
    ];

    lineup.forEach((m, idx) => {
      const p = this.createPerson({
        shirtHex: m.shirt,
        pantsHex: m.pants,
        skinHex: SKIN_TONES[(idx + 2) % SKIN_TONES.length],
        hatHex: m.hat,
        scale: 1.08,
      });

      let parasol: THREE.Group | undefined;
      let kerchief: THREE.Mesh | undefined;

      if (m.role === 'marshal') {
        // Grand Marshal's flamboyant crimson-and-gold feathered parasol!
        parasol = new THREE.Group();
        const shaft = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.014, 0.65, 5),
          this.brassMat
        );
        shaft.position.y = 0.28;
        parasol.add(shaft);
        const dome = new THREE.Mesh(
          new THREE.ConeGeometry(0.32, 0.16, 10),
          new THREE.MeshStandardMaterial({ color: '#c92e3a', roughness: 0.6, side: THREE.DoubleSide })
        );
        dome.position.y = 0.58;
        dome.castShadow = true;
        parasol.add(dome);
        const trim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.025, 5, 12), this.brassMat);
        trim.rotation.x = Math.PI / 2;
        trim.position.y = 0.51;
        parasol.add(trim);

        parasol.position.set(0.14, 0.24, 0.06);
        p.torso.add(parasol);
        p.rightArm.rotation.x = -2.4;
      } else if (m.role === 'sousaphone') {
        // Big gleaming coiled brass sousaphone bell rising proudly over shoulder!
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.036, 6, 12), this.brassMat);
        coil.position.set(0, 0.2, 0.02);
        coil.rotation.y = Math.PI / 4;
        p.torso.add(coil);
        const bell = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.24, 10), this.brassMat);
        bell.position.set(-0.08, 0.45, 0.12);
        bell.rotation.x = -Math.PI / 2 + 0.35;
        p.torso.add(bell);
        p.leftArm.rotation.x = -1.1;
        p.rightArm.rotation.x = -1.1;
      } else if (m.role === 'trumpet' || m.role === 'trombone') {
        const len = m.role === 'trombone' ? 0.42 : 0.26;
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.06, len, 6), this.brassMat);
        horn.rotation.x = Math.PI / 2 - 0.18;
        horn.position.set(0, 0.3, 0.18 + len * 0.35);
        p.torso.add(horn);
        p.leftArm.rotation.x = -1.35;
        p.rightArm.rotation.x = -1.35;
      } else if (m.role === 'drummer') {
        const drum = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.13, 0.14, 10),
          new THREE.MeshStandardMaterial({ color: '#f4ebd4', roughness: 0.55 })
        );
        drum.position.set(0, 0.08, 0.18);
        p.torso.add(drum);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.016, 5, 10), this.brassMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(0, 0.14, 0.18);
        p.torso.add(rim);
      } else if (m.role === 'dancer') {
        // Waving white Second Line handkerchief raised high!
        kerchief = new THREE.Mesh(
          new THREE.PlaneGeometry(0.16, 0.16),
          new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.7 })
        );
        kerchief.position.set(0, -0.24, 0.02);
        p.rightArm.add(kerchief);
        p.rightArm.rotation.x = -2.65;
      }

      paradeGroup.add(p.root);
      this.secondLineMembers.push({
        person: p,
        role: m.role,
        parasol,
        kerchief,
        offsetBehind: m.offset,
        lateralOffset: m.lat,
        phase: idx * 0.9,
      });
    });

    tagLandmark(paradeGroup, 'second-line');
    this.group.add(paradeGroup);
  }

  private buildCathedralJazzTrio(): void {
    // Classic 3-piece New Orleans street jazz trio performing right in front of St. Louis Cathedral!
    const trioSpecs: { x: number; z: number; rotY: number; shirt: string; instrument: 'bass' | 'sax' | 'trumpet' }[] = [
      { x: -0.95, z: -4.45, rotY: 0.25, shirt: '#2b394a', instrument: 'bass' },
      { x: 0.0, z: -4.52, rotY: 0.0, shirt: '#8c2d3b', instrument: 'sax' },
      { x: 0.95, z: -4.45, rotY: -0.25, shirt: '#315743', instrument: 'trumpet' },
    ];

    const woodMat = new THREE.MeshStandardMaterial({ color: '#7a4222', roughness: 0.55 });

    trioSpecs.forEach((s, idx) => {
      const p = this.createPerson({
        shirtHex: s.shirt,
        pantsHex: '#1f2329',
        skinHex: SKIN_TONES[(idx + 3) % SKIN_TONES.length],
        hatHex: '#e6d4b0',
        scale: 1.06,
      });

      if (s.instrument === 'bass') {
        // Sculpted upright double bass!
        const bassBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.34, 6, 8), woodMat);
        bassBody.position.set(0.12, 0.22, 0.16);
        bassBody.scale.set(1.0, 1.0, 0.55);
        p.torso.add(bassBody);
        const bassNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.42, 5), woodMat);
        bassNeck.position.set(0.12, 0.54, 0.14);
        p.torso.add(bassNeck);
      } else if (s.instrument === 'sax') {
        const saxTube = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.045, 0.3, 6), this.brassMat);
        saxTube.position.set(0.04, 0.22, 0.16);
        saxTube.rotation.x = 0.45;
        p.torso.add(saxTube);
      } else {
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.055, 0.26, 6), this.brassMat);
        horn.rotation.x = Math.PI / 2 - 0.15;
        horn.position.set(0, 0.32, 0.22);
        p.torso.add(horn);
      }
      p.leftArm.rotation.x = -1.15;
      p.rightArm.rotation.x = -1.15;

      p.root.position.set(s.x, 0.15, s.z);
      p.root.rotation.y = s.rotY;
      tagLandmark(p.root, 'jackson-square');
      this.group.add(p.root);

      this.performers.push({ person: p, mode: 'jazz', baseY: 0.15, phase: idx * 1.4 });
    });

    // Small admiring semicircular crowd listening & bobbing to the Cathedral Jazz Trio!
    const listeners: [number, number, number][] = [
      [-1.85, -2.55, 2.75],
      [-0.95, -2.35, 3.0],
      [0.15, -2.28, Math.PI],
      [1.15, -2.4, -2.9],
      [2.05, -2.6, -2.65],
    ];
    listeners.forEach(([lx, lz, rotY], i) => {
      const p = this.createPerson({
        shirtHex: OUTFIT_COLORS[(i + 2) % OUTFIT_COLORS.length],
        skinHex: SKIN_TONES[i % SKIN_TONES.length],
        withUmbrella: true,
        umbrellaColor: UMBRELLA_COLORS[i % UMBRELLA_COLORS.length],
      });
      p.root.position.set(lx, 0.14, lz);
      p.root.rotation.y = rotY;
      this.group.add(p.root);
      this.performers.push({ person: p, mode: 'listener', baseY: 0.14, phase: i * 1.1 });
    });
  }

  private buildJacksonSquareArtists(): void {
    const artistSpots: [number, number, number][] = [
      [-5.35, -2.18, Math.PI + 0.2],
      [5.55, -2.18, Math.PI - 0.25],
      [-7.75, -2.12, Math.PI + 0.15],
    ];

    artistSpots.forEach(([ax, az, rotY], i) => {
      const p = this.createPerson({
        shirtHex: i === 1 ? '#5c4b8a' : '#d67e4c',
        pantsHex: '#3c434d',
        hatHex: '#2b2420', // classic artist beret/hat
        withUmbrella: true,
        umbrellaColor: UMBRELLA_COLORS[(i + 3) % UMBRELLA_COLORS.length],
      });
      p.root.position.set(ax, 0.14, az);
      p.root.rotation.y = rotY;
      this.group.add(p.root);
      this.performers.push({ person: p, mode: 'artist', baseY: 0.14, phase: i * 2.1 });
    });
  }

  private buildCafeDuMondeScene(): void {
    // Seated Café du Monde guests sipping chicory coffee & eating beignets!
    const guestSpots: [number, number, number][] = [
      [9.05, 13.2, Math.PI / 2],
      [9.75, 13.2, -Math.PI / 2],
      [10.35, 14.6, Math.PI / 2],
      [11.05, 14.6, -Math.PI / 2],
      [12.45, 14.67, Math.PI / 2],
      [13.75, 14.67, -Math.PI / 2],
      [15.65, 14.6, Math.PI / 2],
      [16.35, 14.6, -Math.PI / 2],
      [16.85, 13.2, Math.PI / 2],
    ];
    guestSpots.forEach(([gx, gz, rotY], i) => {
      const p = this.createPerson({
        shirtHex: OUTFIT_COLORS[(i + 5) % OUTFIT_COLORS.length],
        skinHex: SKIN_TONES[(i + 1) % SKIN_TONES.length],
        seated: true,
      });
      p.root.position.set(gx, 0.44, gz);
      p.root.rotation.y = rotY;
      this.group.add(p.root);
      this.performers.push({ person: p, mode: 'diner', baseY: 0.44, phase: i * 1.3 });
    });

    // 2 White-aproned Café du Monde waiters carrying silver coffee/beignet trays!
    const trayMat = new THREE.MeshStandardMaterial({ color: '#d8dde2', roughness: 0.2, metalness: 0.85 });
    for (const [wx, wz, rotY, idx] of [
      [11.8, 13.9, 0.5, 0],
      [14.8, 13.85, -0.7, 1],
    ] as [number, number, number, number][]) {
      const waiter = this.createPerson({
        shirtHex: '#faf8f2',
        pantsHex: '#1f2329',
        hatHex: '#155436', // signature Café du Monde green paper cap!
      });
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 8), trayMat);
      tray.position.set(0.12, 0.24, 0.16);
      waiter.torso.add(tray);
      waiter.rightArm.rotation.x = -1.25;

      waiter.root.position.set(wx, 0.4, wz);
      waiter.root.rotation.y = rotY;
      this.group.add(waiter.root);
      this.performers.push({ person: waiter, mode: 'waiter', baseY: 0.4, phase: idx * 2.5 });
    }
  }

  private buildBalconyRevelers(): void {
    // Cheerful locals waving from Pontalba & Royal Street wrought-iron balconies!
    const balconySpots: [number, number, number, number][] = [
      [-11.45, 1.8, 1.2, Math.PI / 2], // Upper Pontalba 2nd floor
      [-11.45, 3.3, 3.6, Math.PI / 2], // Upper Pontalba 3rd floor
      [11.45, 1.8, 2.2, -Math.PI / 2], // Lower Pontalba 2nd floor
      [-10.3, 1.72, -18.2, 0], // Royal St Jazz Club balcony
      [0.3, 1.72, -18.05, 0], // Royal St Brass Club balcony
      [10.9, 3.2, -18.15, 0], // Royal St Gumbo balcony 3rd floor
      [-14.8, 1.72, -4.95, 0], // Corner Jazz Bistro balcony
      [14.8, 1.72, -4.95, 0], // Corner Tavern balcony
    ];

    balconySpots.forEach(([bx, by, bz, rotY], i) => {
      const p = this.createPerson({
        shirtHex: OUTFIT_COLORS[(i + 1) % OUTFIT_COLORS.length],
        skinHex: SKIN_TONES[(i + 2) % SKIN_TONES.length],
        hatHex: i % 2 === 0 ? '#e5c158' : undefined,
      });
      p.root.position.set(bx, by, bz);
      p.root.rotation.y = rotY;
      this.group.add(p.root);
      this.performers.push({ person: p, mode: 'balcony', baseY: by, phase: i * 1.7 });
    });
  }

  private buildStrollingPedestrians(): void {
    // 22 lively pedestrians strolling naturally through Jackson Square, Moonwalk, Decatur, Levee & Royal!
    const routes: { pts: [number, number, number][]; count: number; speed: number }[] = [
      // Jackson Square diagonal & cross walkways
      {
        pts: [
          [-7.6, 0.28, 2.5],
          [-2.0, 0.28, 2.5],
          [0, 0.28, 0.5],
          [2.0, 0.28, 2.5],
          [7.6, 0.28, 2.5],
          [2.0, 0.28, 2.5],
          [0, 0.28, 4.5],
          [-2.0, 0.28, 2.5],
        ],
        count: 6,
        speed: 0.032,
      },
      // Moonwalk Riverfront Boardwalk scenic stroll watching Steamboat Natchez!
      {
        pts: [
          [-26.5, 0.43, 18.12],
          [26.5, 0.43, 18.12],
          [26.5, 0.43, 17.85],
          [-26.5, 0.43, 17.85],
        ],
        count: 6,
        speed: 0.016,
      },
      // Cathedral Plaza & Chartres St north sidewalk
      {
        pts: [
          [-16.5, 0.16, -2.25],
          [16.5, 0.16, -2.25],
          [16.5, 0.16, -4.45],
          [-16.5, 0.16, -4.45],
        ],
        count: 4,
        speed: 0.022,
      },
      // Royal Street North Sidewalk shoppers & music lovers
      {
        pts: [
          [-24.5, 0.22, -17.85],
          [24.5, 0.22, -17.85],
          [24.5, 0.22, -13.6],
          [-24.5, 0.22, -13.6],
        ],
        count: 4,
        speed: 0.019,
      },
      // Washington Artillery Park & Levee Promenade
      {
        pts: [
          [-19.0, 0.34, 12.6],
          [-6.5, 0.34, 12.6],
          [-6.5, 0.34, 15.2],
          [-19.0, 0.34, 15.2],
        ],
        count: 3,
        speed: 0.024,
      },
    ];

    let idx = 0;
    for (const r of routes) {
      const vecs = r.pts.map(([x, y, z]) => new THREE.Vector3(x, y, z));
      const curve = new THREE.CatmullRomCurve3(vecs, true, 'centripetal', 0.15);
      const spaced = curve.getSpacedPoints(160);

      for (let c = 0; c < r.count; c++) {
        const p = this.createPerson({
          shirtHex: OUTFIT_COLORS[idx % OUTFIT_COLORS.length],
          skinHex: SKIN_TONES[idx % SKIN_TONES.length],
          hatHex: idx % 3 === 0 ? '#e6d6b5' : undefined,
          withUmbrella: true,
          umbrellaColor: UMBRELLA_COLORS[idx % UMBRELLA_COLORS.length],
        });
        this.group.add(p.root);
        this.walkers.push({
          person: p,
          waypoints: spaced,
          progress: (c / r.count + idx * 0.07) % 1,
          speed: r.speed * (0.85 + (idx % 4) * 0.1),
          phase: idx * 1.6,
        });
        idx++;
      }
    }
  }

  private buildBenchSitters(): void {
    const seats: [number, number, number, number][] = [
      [-2.22, 0.42, 2.32, Math.PI / 2],
      [2.22, 0.42, 2.68, -Math.PI / 2],
      [-0.18, 0.42, 4.78, Math.PI],
      [-12.15, 0.56, 17.7, 0],
      [4.15, 0.56, 17.7, 0],
      [20.1, 0.56, 17.7, 0],
    ];

    seats.forEach(([sx, sy, sz, rotY], i) => {
      const p = this.createPerson({
        shirtHex: OUTFIT_COLORS[(i + 3) % OUTFIT_COLORS.length],
        skinHex: SKIN_TONES[(i + 4) % SKIN_TONES.length],
        seated: true,
      });
      p.root.position.set(sx, sy, sz);
      p.root.rotation.y = rotY;
      this.group.add(p.root);
      this.performers.push({ person: p, mode: 'sitter', baseY: sy, phase: i * 1.9 });
    });
  }

  update(ctx: UpdateContext): void {
    // Decay click excitement boost smoothly
    this.secondLineExcitement = Math.max(0, this.secondLineExcitement - ctx.dt * 0.35);

    // 1. Animate the Second Line Brass Band Parade along Royal Street!
    const paradeSpeed = 0.0155 * (1 + this.secondLineExcitement * 0.45);
    this.secondLineProgress = (this.secondLineProgress + ctx.dt * paradeSpeed) % 1;
    const pts = this.secondLinePath;
    const nPts = pts.length;
    const beat = ctx.time * (7.8 + this.secondLineExcitement * 3.5);

    for (const m of this.secondLineMembers) {
      let prog = (this.secondLineProgress - m.offsetBehind + 1) % 1;
      const fIdx = prog * (nPts - 1);
      const i0 = Math.floor(fIdx);
      const i1 = (i0 + 1) % nPts;
      const iAhead = (i0 + 3) % nPts;
      const frac = fIdx - i0;

      const basePos = pts[i0].clone().lerp(pts[i1], frac);
      const ahead = pts[iAhead];
      const dirX = ahead.x - basePos.x;
      const dirZ = ahead.z - basePos.z;
      const len = Math.hypot(dirX, dirZ) || 1;
      // Lateral normal perpendicular to travel direction
      const normX = -dirZ / len;
      const normZ = dirX / len;

      const bounce = Math.abs(Math.sin(beat + m.phase)) * (m.role === 'dancer' ? 0.085 : 0.045);
      m.person.root.position.set(
        basePos.x + normX * m.lateralOffset,
        basePos.y + bounce,
        basePos.z + normZ * m.lateralOffset
      );
      m.person.root.rotation.y = Math.atan2(dirX, dirZ);

      // Strutting legs
      const stride = Math.sin(beat + m.phase) * 0.55;
      m.person.leftLeg.rotation.x = stride;
      m.person.rightLeg.rotation.x = -stride;

      // Role-specific joyful animations!
      if (m.role === 'marshal' && m.parasol) {
        m.parasol.rotation.y += ctx.dt * (4.5 + this.secondLineExcitement * 5.0);
        m.person.torso.rotation.z = Math.sin(beat + m.phase) * 0.1;
      } else if (m.role === 'dancer') {
        m.person.rightArm.rotation.z = Math.sin(beat * 1.2 + m.phase) * 0.45 - 0.25;
        m.person.leftArm.rotation.x = Math.cos(beat + m.phase) * 0.5;
        m.person.torso.rotation.z = Math.sin(beat + m.phase) * 0.14;
      } else if (m.role === 'drummer') {
        m.person.leftArm.rotation.x = -0.95 + Math.sin(beat * 2) * 0.4;
        m.person.rightArm.rotation.x = -0.95 - Math.sin(beat * 2) * 0.4;
      } else {
        // Brass horn players bobbing in groove
        m.person.torso.rotation.x = Math.sin(beat * 0.5 + m.phase) * 0.08;
        m.person.torso.rotation.z = Math.sin(beat + m.phase) * 0.07;
      }
    }

    // 2. Animate strolling pedestrians along sidewalks, paths, and Moonwalk
    for (const w of this.walkers) {
      w.progress = (w.progress + ctx.dt * w.speed) % 1;
      const arr = w.waypoints;
      const f = w.progress * (arr.length - 1);
      const i0 = Math.floor(f);
      const i1 = (i0 + 1) % arr.length;
      const iLook = (i0 + 2) % arr.length;
      const pos = arr[i0].clone().lerp(arr[i1], f - i0);
      const look = arr[iLook];

      const step = ctx.time * 6.8 + w.phase;
      w.person.root.position.set(pos.x, pos.y + Math.abs(Math.sin(step)) * 0.025, pos.z);
      w.person.root.rotation.y = Math.atan2(look.x - pos.x, look.z - pos.z);

      const swing = Math.sin(step) * 0.48;
      w.person.leftLeg.rotation.x = swing;
      w.person.rightLeg.rotation.x = -swing;
      w.person.leftArm.rotation.x = -swing * 0.7;
      w.person.rightArm.rotation.x = ctx.rainFactor > 0.25 ? -0.95 : swing * 0.7;
    }

    // 3. Animate stationary lively performers, painters, café guests & balcony revelers
    for (const perf of this.performers) {
      const t = ctx.time;
      if (perf.mode === 'jazz') {
        perf.person.torso.rotation.z = Math.sin(t * 3.4 + perf.phase) * 0.11;
        perf.person.torso.rotation.x = Math.sin(t * 1.9 + perf.phase) * 0.07;
        perf.person.rightArm.rotation.x = -1.1 + Math.sin(t * 5.0 + perf.phase) * 0.18;
      } else if (perf.mode === 'artist') {
        // Gentle paintbrush stroke motion
        perf.person.rightArm.rotation.x = -1.15 + Math.sin(t * 4.2 + perf.phase) * 0.24;
        perf.person.rightArm.rotation.z = Math.cos(t * 2.8 + perf.phase) * 0.16;
      } else if (perf.mode === 'balcony') {
        // Periodic friendly waving from French Quarter iron balconies!
        const waveActive = Math.sin(t * 0.7 + perf.phase) > 0.1;
        if (waveActive) {
          perf.person.rightArm.rotation.x = -2.4;
          perf.person.rightArm.rotation.z = -0.35 + Math.sin(t * 7.5 + perf.phase) * 0.35;
        } else {
          perf.person.rightArm.rotation.x = THREE.MathUtils.lerp(perf.person.rightArm.rotation.x, -0.3, ctx.dt * 4);
          perf.person.rightArm.rotation.z = THREE.MathUtils.lerp(perf.person.rightArm.rotation.z, 0, ctx.dt * 4);
        }
      } else if (perf.mode === 'diner' || perf.mode === 'sitter') {
        perf.person.torso.rotation.y = Math.sin(t * 1.1 + perf.phase) * 0.14;
        perf.person.rightArm.rotation.x = -0.55 + Math.sin(t * 1.8 + perf.phase) * 0.18;
      } else if (perf.mode === 'waiter') {
        perf.person.torso.rotation.y = Math.sin(t * 0.9 + perf.phase) * 0.45;
      } else if (perf.mode === 'listener') {
        perf.person.torso.rotation.z = Math.sin(t * 3.6 + perf.phase) * 0.06;
        perf.person.root.position.y = perf.baseY + Math.abs(Math.sin(t * 3.6 + perf.phase)) * 0.022;
      }
    }

    // 4. Delightful Bayou Sunshower detail: tiny colorful umbrellas smoothly pop open!
    const targetUmbrella = ctx.rainFactor > 0.18 ? THREE.MathUtils.smoothstep(ctx.rainFactor, 0.18, 0.65) : 0.001;
    for (const u of this.umbrellaGroups) {
      const nextScale = THREE.MathUtils.lerp(u.scale.x, targetUmbrella, Math.min(1, ctx.dt * 6.5));
      u.scale.setScalar(Math.max(0.001, nextScale));
      u.visible = nextScale > 0.02;
    }
  }
}
