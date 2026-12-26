import * as THREE from 'three';
import { tagLandmark, UpdateContext } from '../types';
import { textures } from './ProceduralTextures';
import { WaterSystem } from './WaterSystem';

interface CarAgent {
  group: THREE.Group;
  wheels: THREE.Mesh[];
  headlights: THREE.MeshBasicMaterial[];
  taillights: THREE.MeshBasicMaterial[];
  dir: 1 | -1;
  laneZ: number;
  x: number;
  speed: number;
}

export class Vehicles {
  readonly group = new THREE.Group();

  // Steamboat Natchez
  private steamboat = new THREE.Group();
  private paddlewheel!: THREE.Group;
  private steamboatFlag!: THREE.Mesh;
  private steamboatDeckLightMats: THREE.MeshBasicMaterial[] = [];
  private steamboatWinMats: THREE.MeshStandardMaterial[] = [];
  steamboatX = -6.0;
  private steamboatSpeed = 1.45;
  readonly smokestackOffsets: THREE.Vector3[] = [
    new THREE.Vector3(2.3, 3.85, -0.52),
    new THREE.Vector3(2.3, 3.85, 0.52),
  ];

  // Tugboat & Barge
  private tugGroup = new THREE.Group();
  tugX = 16.0;
  private tugSpeed = 0.95;

  // Moored skiff
  private mooredSkiff = new THREE.Group();

  // Heritage Red Riverfront Streetcar
  private streetcar = new THREE.Group();
  streetcarX = 2.0;
  private streetcarDir: 1 | -1 = 1;
  private streetcarSpeed = 0;
  private streetcarPauseTimer = 0;
  private streetcarStopCooldown = 0;
  private streetcarHeadFront!: THREE.MeshBasicMaterial;
  private streetcarHeadRear!: THREE.MeshBasicMaterial;
  private streetcarWinMat!: THREE.MeshStandardMaterial;
  private streetcarBellPulse = 0;
  private streetcarBellHalo!: THREE.Sprite;

  // Horse-Drawn Mule Carriage
  private carriage = new THREE.Group();
  private carriageWheels: THREE.Mesh[] = [];
  private horseLegs: THREE.Mesh[] = [];
  private horseHead!: THREE.Group;
  private carriageLanternMats: THREE.MeshBasicMaterial[] = [];
  private carriagePathPoints: THREE.Vector3[] = [];
  private carriageProgress = 0.08;

  // Decatur Street Vintage Cars & Yellow Checker Cabs
  private cars: CarAgent[] = [];

  constructor(scene: THREE.Scene) {
    this.buildSteamboatNatchez();
    this.buildTugboatAndBarge();
    this.buildMooredSkiff();
    this.buildHeritageStreetcar();
    this.buildHorseCarriage();
    this.buildDecaturCars();
    scene.add(this.group);
  }

  getSteamboatStackWorldPositions(): THREE.Vector3[] {
    return this.smokestackOffsets.map((off) => off.clone().applyMatrix4(this.steamboat.matrixWorld));
  }

  getStreetcarPosition(): THREE.Vector3 {
    return this.streetcar.position.clone();
  }

  pulseStreetcarBell(): void {
    this.streetcarBellPulse = 1.0;
  }

  private buildSteamboatNatchez(): void {
    const whiteMat = new THREE.MeshStandardMaterial({ color: '#faf6ec', roughness: 0.62 });
    const deckWoodMat = new THREE.MeshStandardMaterial({ color: '#9c714d', roughness: 0.78 });
    const crimsonMat = new THREE.MeshStandardMaterial({ color: '#c42e28', roughness: 0.45, metalness: 0.15 });
    const blackStackMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.42, metalness: 0.55 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#e2b84f', roughness: 0.3, metalness: 0.85 });

    const boatWinMat = new THREE.MeshStandardMaterial({
      color: '#2c3d4d',
      emissive: new THREE.Color('#ffd076'),
      emissiveIntensity: 0.35,
      roughness: 0.25,
    });
    this.steamboatWinMats.push(boatWinMat);

    // Sleek pointed riverboat hull (oriented along +X)
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-4.6, -1.25);
    hullShape.lineTo(2.9, -1.25);
    hullShape.quadraticCurveTo(4.7, -0.75, 5.2, 0);
    hullShape.quadraticCurveTo(4.7, 0.75, 2.9, 1.25);
    hullShape.lineTo(-4.6, 1.25);
    hullShape.closePath();

    const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.55, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04 });
    hullGeo.rotateX(Math.PI / 2);
    const hull = new THREE.Mesh(hullGeo, whiteMat);
    hull.position.y = 0.42;
    hull.castShadow = true;
    hull.receiveShadow = true;
    this.steamboat.add(hull);

    // Crimson waterline hull band sculpted cleanly to match the exact curved bow!
    const waterlineGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.16, bevelEnabled: false });
    waterlineGeo.rotateX(Math.PI / 2);
    const waterline = new THREE.Mesh(waterlineGeo, crimsonMat);
    waterline.position.set(0, 0.14, 0);
    waterline.scale.set(1.01, 1.0, 1.02);
    this.steamboat.add(waterline);

    // Main deck wood promenade
    const deck1 = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.08, 2.38), deckWoodMat);
    deck1.position.set(-0.4, 0.46, 0);
    this.steamboat.add(deck1);

    // 1st Deck Cabin
    const cabin1 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.72, 1.72), whiteMat);
    cabin1.position.set(-0.3, 0.85, 0);
    cabin1.castShadow = true;
    this.steamboat.add(cabin1);

    // 2nd Deck (Boiler Deck) & Cabin
    const deck2 = new THREE.Mesh(new THREE.BoxGeometry(7.7, 0.08, 2.26), whiteMat);
    deck2.position.set(-0.2, 1.24, 0);
    deck2.castShadow = true;
    this.steamboat.add(deck2);

    const cabin2 = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.68, 1.56), whiteMat);
    cabin2.position.set(-0.2, 1.62, 0);
    cabin2.castShadow = true;
    this.steamboat.add(cabin2);

    // 3rd Deck (Texas Deck) & Elevated Pilothouse
    const deck3 = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.08, 1.92), whiteMat);
    deck3.position.set(-0.1, 2.0, 0);
    deck3.castShadow = true;
    this.steamboat.add(deck3);

    const pilotHouse = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.76, 1.16), whiteMat);
    pilotHouse.position.set(0.75, 2.42, 0);
    pilotHouse.castShadow = true;
    this.steamboat.add(pilotHouse);

    const pilotRoof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 1.38), crimsonMat);
    pilotRoof.position.set(0.75, 2.84, 0);
    this.steamboat.add(pilotRoof);

    // Glowing windows along all decks & pilothouse
    for (const side of [-1, 1]) {
      for (let x = -3.0; x <= 2.4; x += 0.68) {
        const w1 = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.38), boatWinMat);
        w1.position.set(x, 0.88, side * 0.87);
        if (side < 0) w1.rotation.y = Math.PI;
        this.steamboat.add(w1);
      }
      for (let x = -2.4; x <= 2.0; x += 0.68) {
        const w2 = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), boatWinMat);
        w2.position.set(x, 1.64, side * 0.79);
        if (side < 0) w2.rotation.y = Math.PI;
        this.steamboat.add(w2);
      }
      const pw = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.36), boatWinMat);
      pw.position.set(0.75, 2.48, side * 0.59);
      if (side < 0) pw.rotation.y = Math.PI;
      this.steamboat.add(pw);

      // Iconic "NATCHEZ" crimson-and-gold nameboards along sides
      const boardTex = textures.getSign('natchez_board', 'NATCHEZ', null, '#b82824', '#fff7e0', '#e6bd56', 256, 64);
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.34, 0.04),
        new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.4 })
      );
      board.position.set(-0.2, 2.18, side * 0.96);
      this.steamboat.add(board);
    }

    // Pilothouse front window
    const pfWin = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.36), boatWinMat);
    pfWin.position.set(1.51, 2.48, 0);
    pfWin.rotation.y = Math.PI / 2;
    this.steamboat.add(pfWin);

    // Slender white deck stanchions, lacy horizontal deck railings & warm golden festoon lights
    const bulbGeo = new THREE.SphereGeometry(0.055, 6, 6);
    for (const side of [-1, 1]) {
      // Crisp white railings along Boiler & Texas decks
      const rail1 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.045, 0.04), whiteMat);
      rail1.position.set(-0.2, 1.5, side * 1.1);
      this.steamboat.add(rail1);
      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.045, 0.04), whiteMat);
      rail2.position.set(-0.1, 2.24, side * 0.93);
      this.steamboat.add(rail2);
    }
    // Miniature golden Steam Calliope Organ pipes on top deck behind pilothouse!
    for (let p = 0; p < 5; p++) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.34 + p * 0.07, 6), goldMat);
      pipe.position.set(-1.75 + p * 0.12, 2.24 + p * 0.035, 0);
      this.steamboat.add(pipe);
    }

    for (let x = -3.6; x <= 3.1; x += 0.95) {
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.76, 5), whiteMat);
        post.position.set(x, 0.85, side * 1.1);
        this.steamboat.add(post);

        const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffe08a' });
        this.steamboatDeckLightMats.push(bulbMat);
        const bulb = new THREE.Mesh(bulbGeo, bulbMat);
        bulb.position.set(x, 1.24, side * 1.14);
        this.steamboat.add(bulb);
      }
    }

    // Twin iconic tall black fluted smokestacks with decorative crown tops!
    for (const sz of [-0.52, 0.52]) {
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 2.45, 10), blackStackMat);
      stack.position.set(2.3, 2.58, sz);
      stack.castShadow = true;
      this.steamboat.add(stack);

      // Decorative gilded crown band at stack summit
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.16, 0.2, 8), goldMat);
      crown.position.set(2.3, 3.78, sz);
      this.steamboat.add(crown);
    }

    // Crossbar connecting twin stacks with golden star ornament
    const crossBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.04), blackStackMat);
    crossBar.position.set(2.3, 3.15, 0);
    this.steamboat.add(crossBar);

    // Bow flagpole & fluttering crimson pennant!
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 1.45, 6), whiteMat);
    mast.position.set(4.5, 1.1, 0);
    this.steamboat.add(mast);

    this.steamboatFlag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.28),
      new THREE.MeshStandardMaterial({ color: '#c92e2e', side: THREE.DoubleSide, roughness: 0.7 })
    );
    this.steamboatFlag.position.set(4.18, 1.66, 0);
    this.steamboat.add(this.steamboatFlag);

    // ICONIC BRIGHT CRIMSON ROTATING STERN PADDLEWHEEL!
    this.paddlewheel = new THREE.Group();
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.95, 8), crimsonMat);
    wheelHub.rotation.x = Math.PI / 2;
    this.paddlewheel.add(wheelHub);

    for (const wz of [-0.88, 0, 0.88]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.045, 6, 16), crimsonMat);
      rim.position.z = wz;
      this.paddlewheel.add(rim);
    }
    const plankCount = 10;
    for (let i = 0; i < plankCount; i++) {
      const a = (i / plankCount) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 0.05), crimsonMat);
      spoke.rotation.z = a;
      spoke.position.z = 0.88;
      this.paddlewheel.add(spoke);
      const spoke2 = spoke.clone();
      spoke2.position.z = -0.88;
      this.paddlewheel.add(spoke2);

      const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 1.82), crimsonMat);
      paddle.position.set(Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0);
      paddle.rotation.z = a + Math.PI / 2;
      paddle.castShadow = true;
      this.paddlewheel.add(paddle);
    }
    this.paddlewheel.position.set(-4.85, 0.56, 0);
    this.steamboat.add(this.paddlewheel);

    this.steamboat.position.set(this.steamboatX, WaterSystem.WATER_Y, 21.65);
    tagLandmark(this.steamboat, 'steamboat');
    this.group.add(this.steamboat);
  }

  private buildTugboatAndBarge(): void {
    const hullMat = new THREE.MeshStandardMaterial({ color: '#24292e', roughness: 0.65 });
    const redMat = new THREE.MeshStandardMaterial({ color: '#a8362c', roughness: 0.58 });
    const creamMat = new THREE.MeshStandardMaterial({ color: '#ebe2cf', roughness: 0.68 });
    const bargeMat = new THREE.MeshStandardMaterial({ color: '#543f32', roughness: 0.85 });

    // Working Mississippi tugboat facing -X (pushing barge upstream!)
    const tugHull = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.45, 1.05), hullMat);
    tugHull.position.set(1.2, 0.22, 0);
    tugHull.castShadow = true;
    this.tugGroup.add(tugHull);

    const tugDeck = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.48, 0.84), redMat);
    tugDeck.position.set(1.15, 0.66, 0);
    tugDeck.castShadow = true;
    this.tugGroup.add(tugDeck);

    const wheelHouse = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.54, 0.68), creamMat);
    wheelHouse.position.set(1.0, 1.15, 0);
    wheelHouse.castShadow = true;
    this.tugGroup.add(wheelHouse);

    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.65, 8), redMat);
    funnel.position.set(1.62, 1.18, 0);
    this.tugGroup.add(funnel);

    // Pushed low cargo barge ahead of tug (-X side)
    const barge = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.34, 1.15), bargeMat);
    barge.position.set(-1.25, 0.18, 0);
    barge.castShadow = true;
    this.tugGroup.add(barge);

    // Colorful canvas-tarped cargo crates on barge
    const crateCols = ['#c88e42', '#4c7566', '#b05644'];
    crateCols.forEach((c, i) => {
      const crate = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.32, 0.72),
        new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 })
      );
      crate.position.set(-2.05 + i * 0.78, 0.48, 0);
      crate.castShadow = true;
      this.tugGroup.add(crate);
    });

    this.tugGroup.position.set(this.tugX, WaterSystem.WATER_Y, 24.05);
    this.group.add(this.tugGroup);
  }

  private buildMooredSkiff(): void {
    const woodMat = new THREE.MeshStandardMaterial({ color: '#9c6e46', roughness: 0.82 });
    const trimMat = new THREE.MeshStandardMaterial({ color: '#2b5e66', roughness: 0.65 });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.24, 0.58), woodMat);
    hull.position.y = 0.08;
    hull.castShadow = true;
    this.mooredSkiff.add(hull);

    const gunwale = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.62), trimMat);
    gunwale.position.y = 0.2;
    this.mooredSkiff.add(gunwale);

    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.54), woodMat);
    bench.position.set(0, 0.16, 0);
    this.mooredSkiff.add(bench);

    this.mooredSkiff.position.set(-16.5, WaterSystem.WATER_Y + 0.04, 20.42);
    this.mooredSkiff.rotation.y = 0.08;
    this.group.add(this.mooredSkiff);
  }

  private buildHeritageStreetcar(): void {
    const redMat = new THREE.MeshStandardMaterial({ color: '#a82323', roughness: 0.36, metalness: 0.25 });
    const creamMat = new THREE.MeshStandardMaterial({ color: '#f3e7cf', roughness: 0.52 });
    const roofMat = new THREE.MeshStandardMaterial({ color: '#5c4b3d', roughness: 0.65 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#dfba55', roughness: 0.28, metalness: 0.85 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: '#1e2124', roughness: 0.45, metalness: 0.72 });

    this.streetcarWinMat = new THREE.MeshStandardMaterial({
      color: '#2e3b47',
      emissive: new THREE.Color('#ffd480'),
      emissiveIntensity: 0.45,
      roughness: 0.2,
    });

    // Undercarriage bogie & wheels
    const under = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22, 0.72), darkMetal);
    under.position.y = 0.24;
    this.streetcar.add(under);

    const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.08, 12);
    wheelGeo.rotateX(Math.PI / 2);
    for (const wx of [-1.4, -0.9, 0.9, 1.4]) {
      for (const wz of [-0.32, 0.32]) {
        const w = new THREE.Mesh(wheelGeo, darkMetal);
        w.position.set(wx, 0.14, wz);
        this.streetcar.add(w);
      }
    }

    // Lower crimson car body
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.56, 0.94), redMat);
    lowerBody.position.y = 0.62;
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    this.streetcar.add(lowerBody);

    // Gold pinstripe belt
    const belt = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.06, 0.97), goldMat);
    belt.position.y = 0.9;
    this.streetcar.add(belt);

    // Cream window band
    const upperBody = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.5, 0.9), creamMat);
    upperBody.position.y = 1.15;
    upperBody.castShadow = true;
    this.streetcar.add(upperBody);

    // Side glowing passenger windows (7 arched panes per side!)
    for (const side of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const wx = -1.68 + i * 0.56;
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.36), this.streetcarWinMat);
        pane.position.set(wx, 1.15, side * 0.46);
        if (side < 0) pane.rotation.y = Math.PI;
        this.streetcar.add(pane);
      }
    }

    // Front & rear windshields
    for (const end of [-1, 1]) {
      const fWin = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.38), this.streetcarWinMat);
      fWin.position.set(end * 2.19, 1.15, 0);
      fWin.rotation.y = (end * Math.PI) / 2;
      this.streetcar.add(fWin);

      // Cowcatcher bumper
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.86), darkMetal);
      bumper.position.set(end * 2.3, 0.32, 0);
      this.streetcar.add(bumper);
    }

    // Classic curved New Orleans clerestory arch roof
    const mainRoof = new THREE.Mesh(new THREE.BoxGeometry(4.56, 0.14, 0.98), roofMat);
    mainRoof.position.y = 1.46;
    mainRoof.castShadow = true;
    this.streetcar.add(mainRoof);

    const clerestory = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.18, 0.56), redMat);
    clerestory.position.y = 1.62;
    this.streetcar.add(clerestory);

    // Angled trolley pole rising up to touch the overhead catenary wire at y = 2.72!
    const polePivot = new THREE.Group();
    polePivot.position.set(0, 1.72, 0);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 1.32, 6), darkMetal);
    pole.position.set(-0.48, 0.36, 0);
    pole.rotation.z = 0.92;
    polePivot.add(pole);
    this.streetcar.add(polePivot);

    // Brass headlights / taillights at both ends (swap glow on reverse!)
    this.streetcarHeadFront = new THREE.MeshBasicMaterial({ color: '#fff3b8' });
    this.streetcarHeadRear = new THREE.MeshBasicMaterial({ color: '#e63a35' });

    const lampFront = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), this.streetcarHeadFront);
    lampFront.position.set(2.25, 0.66, 0);
    this.streetcar.add(lampFront);

    const lampRear = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), this.streetcarHeadRear);
    lampRear.position.set(-2.25, 0.66, 0);
    this.streetcar.add(lampRear);

    // Visual chime shimmer ring when bell rings!
    this.streetcarBellHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.getSoftGlow(),
        color: '#ffe585',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.streetcarBellHalo.position.set(0, 2.05, 0);
    this.streetcar.add(this.streetcarBellHalo);

    this.streetcar.position.set(this.streetcarX, 0.34, 16.7);
    tagLandmark(this.streetcar, 'streetcar');
    this.group.add(this.streetcar);
  }

  private buildHorseCarriage(): void {
    // Authentic French Quarter Mule-Drawn Tourist Carriage looping around Jackson Square!
    const burgundyMat = new THREE.MeshStandardMaterial({ color: '#7a1f2b', roughness: 0.58 });
    const creamTrim = new THREE.MeshStandardMaterial({ color: '#f0e2c4', roughness: 0.7 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#3b2516', roughness: 0.72 });
    const horseMat = new THREE.MeshStandardMaterial({ color: '#7d5438', roughness: 0.82 });
    const maneMat = new THREE.MeshStandardMaterial({ color: '#2b1b12', roughness: 0.9 });

    // Carriage body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.36, 1.15), burgundyMat);
    body.position.set(0, 0.44, -0.35);
    body.castShadow = true;
    this.carriage.add(body);

    // Fringed surrey canopy roof
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 1.12), burgundyMat);
    canopy.position.set(0, 1.06, -0.38);
    canopy.castShadow = true;
    this.carriage.add(canopy);

    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.06, 1.14), creamTrim);
    fringe.position.set(0, 1.0, -0.38);
    this.carriage.add(fringe);

    // Canopy posts
    for (const px of [-0.32, 0.32]) {
      for (const pz of [-0.88, 0.14]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 5), wheelMat);
        p.position.set(px, 0.78, pz);
        this.carriage.add(p);
      }
    }

    // Four rotating spoked wheels
    const wheelGeo = new THREE.TorusGeometry(0.22, 0.03, 6, 12);
    const wheelSpots: [number, number, number][] = [
      [-0.38, 0.24, -0.78],
      [0.38, 0.24, -0.78],
      [-0.38, 0.2, 0.08],
      [0.38, 0.2, 0.08],
    ];
    for (const [wx, wy, wz] of wheelSpots) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.y = Math.PI / 2;
      w.position.set(wx, wy, wz);
      if (wz > 0) w.scale.setScalar(0.84);
      this.carriage.add(w);
      this.carriageWheels.push(w);
    }

    // Brass coach lanterns on front corners
    for (const lx of [-0.34, 0.34]) {
      const lm = new THREE.MeshBasicMaterial({ color: '#ffd97a' });
      this.carriageLanternMats.push(lm);
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), lm);
      l.position.set(lx, 0.68, 0.24);
      this.carriage.add(l);
    }

    // Little carriage driver in top hat
    const driver = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 0.28, 6),
      new THREE.MeshStandardMaterial({ color: '#242c38', roughness: 0.75 })
    );
    driver.position.set(0, 0.68, 0.02);
    this.carriage.add(driver);
    const dHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 6, 6),
      new THREE.MeshStandardMaterial({ color: '#e6b896', roughness: 0.75 })
    );
    dHead.position.set(0, 0.87, 0.02);
    this.carriage.add(dHead);

    // Articulated Mule / Horse pulling ahead (+Z local)!
    const horseTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 6, 8), horseMat);
    horseTorso.rotation.x = Math.PI / 2;
    horseTorso.position.set(0, 0.52, 0.88);
    horseTorso.castShadow = true;
    this.carriage.add(horseTorso);

    // Articulated horse head & ears
    this.horseHead = new THREE.Group();
    this.horseHead.position.set(0, 0.62, 1.14);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.26, 6), horseMat);
    neck.position.set(0, 0.1, 0.06);
    neck.rotation.x = 0.42;
    this.horseHead.add(neck);
    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 0.24), horseMat);
    muzzle.position.set(0, 0.18, 0.18);
    muzzle.rotation.x = 0.3;
    this.horseHead.add(muzzle);
    for (const ex of [-0.04, 0.04]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.1, 4), horseMat);
      ear.position.set(ex, 0.28, 0.11);
      this.horseHead.add(ear);
    }
    this.carriage.add(this.horseHead);

    // Tail
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.28, 5), maneMat);
    tail.position.set(0, 0.44, 0.56);
    tail.rotation.x = -0.35;
    this.carriage.add(tail);

    // 4 animated trotting legs!
    const legGeo = new THREE.CylinderGeometry(0.032, 0.024, 0.42, 6);
    legGeo.translate(0, -0.21, 0);
    const legSpots: [number, number][] = [
      [-0.08, 1.06],
      [0.08, 1.06],
      [-0.08, 0.68],
      [0.08, 0.68],
    ];
    for (const [lx, lz] of legSpots) {
      const leg = new THREE.Mesh(legGeo, horseMat);
      leg.position.set(lx, 0.46, lz);
      this.carriage.add(leg);
      this.horseLegs.push(leg);
    }

    // Build smooth closed loop around Jackson Square (St. Peter X=-10.0, Chartres Z=-3.1, St. Ann X=+10.0, Carriage Stand Z=+7.85)
    const rawCorners = [
      new THREE.Vector3(-10.0, 0.15, 7.2),
      new THREE.Vector3(-10.0, 0.15, -2.5),
      new THREE.Vector3(-9.3, 0.15, -3.1),
      new THREE.Vector3(9.3, 0.15, -3.1),
      new THREE.Vector3(10.0, 0.15, -2.5),
      new THREE.Vector3(10.0, 0.15, 7.2),
      new THREE.Vector3(9.3, 0.15, 7.85),
      new THREE.Vector3(-9.3, 0.15, 7.85),
    ];
    const curve = new THREE.CatmullRomCurve3(rawCorners, true, 'centripetal', 0.2);
    this.carriagePathPoints = curve.getSpacedPoints(220);

    tagLandmark(this.carriage, 'jackson-square');
    this.group.add(this.carriage);
  }

  private buildDecaturCars(): void {
    const specs: {
      bodyHex: string;
      roofHex: string;
      isTaxi: boolean;
      dir: 1 | -1;
      laneZ: number;
      startX: number;
      speed: number;
    }[] = [
      { bodyHex: '#f2be2c', roofHex: '#f2be2c', isTaxi: true, dir: 1, laneZ: 11.05, startX: -18, speed: 3.1 },
      { bodyHex: '#7ac7b4', roofHex: '#f8f2e4', isTaxi: false, dir: 1, laneZ: 11.05, startX: 11, speed: 3.1 },
      { bodyHex: '#de6f5e', roofHex: '#faf4e6', isTaxi: false, dir: -1, laneZ: 9.55, startX: 20, speed: 2.85 },
      { bodyHex: '#4f7fa8', roofHex: '#eef2f5', isTaxi: false, dir: -1, laneZ: 9.55, startX: -8, speed: 2.85 },
    ];

    const wheelMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.8 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: '#e2e6ea', roughness: 0.2, metalness: 0.92 });
    const glassMat = new THREE.MeshStandardMaterial({ color: '#2b3e4f', roughness: 0.18, metalness: 0.35 });

    for (const s of specs) {
      const car = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: s.bodyHex, roughness: 0.34, metalness: 0.25 });
      const roofMat = new THREE.MeshStandardMaterial({ color: s.roofHex, roughness: 0.38, metalness: 0.18 });

      // Retro 1950s sculpted two-tone cruiser silhouette (facing +X locally)
      const lower = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.34, 0.78), bodyMat);
      lower.position.y = 0.28;
      lower.castShadow = true;
      car.add(lower);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.28, 0.68), roofMat);
      cabin.position.set(-0.08, 0.56, 0);
      cabin.castShadow = true;
      car.add(cabin);

      const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.2, 0.64), glassMat);
      windshield.position.set(-0.08, 0.54, 0);
      car.add(windshield);

      // Chrome bumpers front & rear
      for (const bx of [-0.88, 0.88]) {
        const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.82), chromeMat);
        bumper.position.set(bx, 0.2, 0);
        car.add(bumper);
      }

      // Yellow Checker Cab rooftop "TAXI" beacon!
      if (s.isTaxi) {
        const beacon = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.11, 0.32),
          new THREE.MeshBasicMaterial({ color: '#ffe678' })
        );
        beacon.position.set(-0.05, 0.74, 0);
        car.add(beacon);
      }

      // 4 wheels with whitewall hubcaps!
      const wheels: THREE.Mesh[] = [];
      const wGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.1, 10);
      wGeo.rotateX(Math.PI / 2);
      for (const wx of [-0.54, 0.54]) {
        for (const wz of [-0.38, 0.38]) {
          const w = new THREE.Mesh(wGeo, wheelMat);
          w.position.set(wx, 0.15, wz);
          car.add(w);
          wheels.push(w);
        }
      }

      // Headlights (+X) & Taillights (-X)
      const headlights: THREE.MeshBasicMaterial[] = [];
      const taillights: THREE.MeshBasicMaterial[] = [];
      for (const lz of [-0.24, 0.24]) {
        const hm = new THREE.MeshBasicMaterial({ color: '#fff3c4' });
        headlights.push(hm);
        const h = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), hm);
        h.position.set(0.87, 0.32, lz);
        car.add(h);

        const tm = new THREE.MeshBasicMaterial({ color: '#e6332e' });
        taillights.push(tm);
        const t = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), tm);
        t.position.set(-0.87, 0.32, lz);
        car.add(t);
      }

      car.rotation.y = s.dir === 1 ? 0 : Math.PI;
      car.position.set(s.startX, 0.14, s.laneZ);
      this.group.add(car);

      this.cars.push({
        group: car,
        wheels,
        headlights,
        taillights,
        dir: s.dir,
        laneZ: s.laneZ,
        x: s.startX,
        speed: s.speed,
      });
    }
  }

  update(ctx: UpdateContext): void {
    const nightOrDusk = THREE.MathUtils.clamp(ctx.goldenFactor * 0.55 + ctx.nightFactor * 1.0, 0, 1);

    // 1. Steamboat Natchez cruising smoothly along the Mississippi River
    this.steamboatX += this.steamboatSpeed * ctx.dt;
    if (this.steamboatX > 32.5) this.steamboatX = -32.5;

    // Smooth scale-in / scale-out near diorama edge so it glides organically out of the river cutaway
    const boatEdge = Math.abs(this.steamboatX);
    const boatScale = boatEdge > 25.5 ? Math.max(0.01, 1 - (boatEdge - 25.5) / 6.5) : 1.0;
    this.steamboat.scale.setScalar(boatScale);
    this.steamboat.visible = boatScale > 0.04;

    this.steamboat.position.set(
      this.steamboatX,
      WaterSystem.WATER_Y + Math.sin(ctx.time * 1.6) * 0.045,
      21.65
    );
    this.steamboat.rotation.z = Math.sin(ctx.time * 1.1) * 0.015;
    this.steamboat.rotation.x = Math.cos(ctx.time * 1.35) * 0.018;

    // Spin the red paddlewheel naturally!
    this.paddlewheel.rotation.z -= ctx.dt * 2.85;
    this.steamboatFlag.rotation.y = Math.sin(ctx.time * 5.2) * 0.22;

    // Steamboat warm deck lights & cabin windows
    const deckBulbCol = new THREE.Color().lerpColors(
      new THREE.Color('#c7bba6'),
      new THREE.Color('#ffe082'),
      nightOrDusk
    );
    for (const m of this.steamboatDeckLightMats) m.color.copy(deckBulbCol);
    for (const wm of this.steamboatWinMats) wm.emissiveIntensity = 0.1 + nightOrDusk * 1.3;

    // 2. River Tugboat & Barge heading upstream (-X)
    this.tugX -= this.tugSpeed * ctx.dt;
    if (this.tugX < -31.5) this.tugX = 31.5;
    const tugEdge = Math.abs(this.tugX);
    const tugScale = tugEdge > 25.5 ? Math.max(0.01, 1 - (tugEdge - 25.5) / 5.5) : 1.0;
    this.tugGroup.scale.setScalar(tugScale);
    this.tugGroup.visible = tugScale > 0.04;
    this.tugGroup.position.set(
      this.tugX,
      WaterSystem.WATER_Y + Math.cos(ctx.time * 1.85) * 0.035,
      24.05
    );
    this.tugGroup.rotation.x = Math.sin(ctx.time * 1.5) * 0.02;

    // 3. Moored wooden skiff gentle river bob
    this.mooredSkiff.position.y = WaterSystem.WATER_Y + 0.04 + Math.sin(ctx.time * 2.1 + 1.0) * 0.038;
    this.mooredSkiff.rotation.z = Math.sin(ctx.time * 1.7) * 0.045;

    // 4. Riverfront Heritage Red Streetcar (bidirectional with realistic stop at Café du Monde X = +12.2!)
    this.streetcarStopCooldown = Math.max(0, this.streetcarStopCooldown - ctx.dt);

    if (this.streetcarPauseTimer > 0) {
      this.streetcarPauseTimer -= ctx.dt;
      this.streetcarSpeed = THREE.MathUtils.lerp(this.streetcarSpeed, 0, Math.min(1, ctx.dt * 5));
    } else {
      const targetSpeed = 3.2;
      // Gently decelerate when approaching Café du Monde stop (X = 12.2) or line endpoints (±26.2)
      const distToCafe = Math.abs(this.streetcarX - 12.2);
      const nearEnd = (this.streetcarDir === 1 && this.streetcarX > 22.5) || (this.streetcarDir === -1 && this.streetcarX < -22.5);

      if (this.streetcarStopCooldown <= 0 && distToCafe < 0.25) {
        this.streetcarPauseTimer = 3.4;
        this.streetcarStopCooldown = 12.0;
        this.pulseStreetcarBell();
      } else if (this.streetcarDir === 1 && this.streetcarX >= 26.2) {
        this.streetcarDir = -1;
        this.streetcarPauseTimer = 2.0;
      } else if (this.streetcarDir === -1 && this.streetcarX <= -26.2) {
        this.streetcarDir = 1;
        this.streetcarPauseTimer = 2.0;
      }

      const desired =
        (this.streetcarStopCooldown <= 0 && distToCafe < 2.8) || nearEnd ? targetSpeed * 0.42 : targetSpeed;
      this.streetcarSpeed = THREE.MathUtils.lerp(this.streetcarSpeed, desired, Math.min(1, ctx.dt * 2.4));
    }

    this.streetcarX += this.streetcarDir * this.streetcarSpeed * ctx.dt;
    this.streetcar.position.x = this.streetcarX;
    this.streetcar.position.y = 0.34 + Math.sin(ctx.time * 14.0) * 0.005 * (this.streetcarSpeed / 3.2);

    // Swap front/rear headlamp vs crimson taillight based on travel direction!
    const headCol = new THREE.Color('#fff5bf');
    const tailCol = new THREE.Color('#e0312b');
    this.streetcarHeadFront.color.copy(this.streetcarDir === 1 ? headCol : tailCol);
    this.streetcarHeadRear.color.copy(this.streetcarDir === -1 ? headCol : tailCol);
    this.streetcarWinMat.emissiveIntensity = 0.14 + nightOrDusk * 1.35;

    // Streetcar bell chime shimmer pulse
    if (this.streetcarBellPulse > 0) {
      this.streetcarBellPulse = Math.max(0, this.streetcarBellPulse - ctx.dt * 1.4);
      const s = 0.5 + (1 - this.streetcarBellPulse) * 2.4;
      this.streetcarBellHalo.scale.set(s, s, 1);
      (this.streetcarBellHalo.material as THREE.SpriteMaterial).opacity = this.streetcarBellPulse * 0.85;
    } else {
      (this.streetcarBellHalo.material as THREE.SpriteMaterial).opacity = 0;
    }

    // 5. Horse-Drawn Mule Carriage looping gracefully around Jackson Square
    this.carriageProgress = (this.carriageProgress + ctx.dt * 0.017) % 1;
    const pts = this.carriagePathPoints;
    const fIdx = this.carriageProgress * (pts.length - 1);
    const i0 = Math.floor(fIdx);
    const i1 = (i0 + 1) % pts.length;
    const iNext = (i0 + 4) % pts.length;
    const frac = fIdx - i0;

    const pos = pts[i0].clone().lerp(pts[i1], frac);
    const look = pts[iNext];
    this.carriage.position.copy(pos);
    this.carriage.rotation.y = Math.atan2(look.x - pos.x, look.z - pos.z);

    // Animate spoked carriage wheels & trotting horse legs!
    for (const w of this.carriageWheels) {
      w.rotation.x += ctx.dt * 3.6;
    }
    const trot = ctx.time * 6.5;
    this.horseLegs[0].rotation.x = Math.sin(trot) * 0.42;
    this.horseLegs[1].rotation.x = -Math.sin(trot) * 0.42;
    this.horseLegs[2].rotation.x = -Math.sin(trot) * 0.38;
    this.horseLegs[3].rotation.x = Math.sin(trot) * 0.38;
    this.horseHead.rotation.x = Math.sin(trot * 2) * 0.09;

    for (const lm of this.carriageLanternMats) {
      lm.color.set(nightOrDusk > 0.25 ? '#ffe082' : '#baa885');
    }

    // 6. Decatur Street Vintage 1950s Cars & Yellow Checker Cabs
    for (const car of this.cars) {
      car.x += car.dir * car.speed * ctx.dt;
      if (car.x > 29.8) car.x = -29.8;
      if (car.x < -29.8) car.x = 29.8;

      const edge = Math.abs(car.x);
      const scale = edge > 27.2 ? Math.max(0.01, 1 - (edge - 27.2) / 2.4) : 1.0;
      car.group.scale.setScalar(scale);
      car.group.visible = scale > 0.04;
      car.group.position.x = car.x;
      car.group.position.y = 0.14 + Math.sin(ctx.time * 18 + car.laneZ) * 0.005;

      for (const w of car.wheels) {
        w.rotation.z -= ctx.dt * car.speed * 3.2;
      }

      const hlCol = nightOrDusk > 0.2 ? '#fff4c4' : '#d5d0c4';
      const tlCol = nightOrDusk > 0.2 ? '#ff352e' : '#8f2925';
      for (const hm of car.headlights) hm.color.set(hlCol);
      for (const tm of car.taillights) tm.color.set(tlCol);
    }
  }
}
