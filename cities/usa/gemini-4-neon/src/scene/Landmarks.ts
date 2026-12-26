import * as THREE from 'three';
import { tagLandmark, UpdateContext } from '../types';
import { textures } from './ProceduralTextures';

export class Landmarks {
  readonly group = new THREE.Group();
  private glowingWindows: { mat: THREE.MeshStandardMaterial; maxIntensity: number; offset: number }[] = [];
  private cafeLights: THREE.MeshBasicMaterial[] = [];
  private cathedralUplightMat!: THREE.MeshBasicMaterial;
  private signGlowMaterials: THREE.MeshStandardMaterial[] = [];

  constructor(scene: THREE.Scene) {
    this.buildStLouisCathedral();
    this.buildCabildoAndPresbytere();
    this.buildJacksonSquare();
    this.buildPontalbaBuildings();
    this.buildCafeDuMonde();
    this.buildWashingtonArtilleryPark();
    this.buildFrenchMarketStalls();
    this.buildRiverfrontGazebo();
    scene.add(this.group);
  }

  private createGlowingWindowMat(warmHex = '#ffd27d', maxIntensity = 1.35, offset = 0): THREE.MeshStandardMaterial {
    const win = textures.getWindowGlass(warmHex, Math.floor(offset * 17) + 1);
    const mat = new THREE.MeshStandardMaterial({
      map: win.map,
      emissive: new THREE.Color(warmHex),
      emissiveMap: win.emissive,
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.15,
    });
    this.glowingWindows.push({ mat, maxIntensity, offset });
    return mat;
  }

  private buildStLouisCathedral(): void {
    const cat = new THREE.Group();
    const stuccoMat = new THREE.MeshStandardMaterial({
      map: textures.getStucco('#f4ebd9', 11),
      roughness: 0.86,
    });
    const creamTrimMat = new THREE.MeshStandardMaterial({
      color: '#fbf5e8',
      roughness: 0.78,
    });
    const slateMat = new THREE.MeshStandardMaterial({
      map: textures.getSlateRoof('#547491', 3, 4),
      roughness: 0.56,
      metalness: 0.14,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#e6be58',
      roughness: 0.25,
      metalness: 0.9,
    });
    const doorWoodMat = new THREE.MeshStandardMaterial({
      color: '#5a3622',
      roughness: 0.72,
    });
    const stainedGlassMat = this.createGlowingWindowMat('#ffbe66', 1.85, 0.1);

    // Wide stone base & 3-tier entrance steps
    for (let i = 0; i < 3; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(7.9 - i * 0.35, 0.12, 0.55),
        new THREE.MeshStandardMaterial({ color: '#d7cdb9', roughness: 0.82 })
      );
      step.position.set(0, 0.22 + i * 0.11, 3.4 - i * 0.22);
      step.receiveShadow = true;
      cat.add(step);
    }

    // Main nave body
    const nave = new THREE.Mesh(new THREE.BoxGeometry(7.4, 5.1, 6.2), stuccoMat);
    nave.position.set(0, 2.75, 0);
    nave.castShadow = true;
    nave.receiveShadow = true;
    cat.add(nave);

    // Pitched slate sanctuary roof behind facade
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-3.8, 0);
    roofShape.lineTo(0, 2.1);
    roofShape.lineTo(3.8, 0);
    roofShape.closePath();
    const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 5.9, bevelEnabled: false });
    roofGeo.translate(0, 0, -2.95);
    const mainRoof = new THREE.Mesh(roofGeo, slateMat);
    mainRoof.position.set(0, 5.25, -0.15);
    mainRoof.castShadow = true;
    cat.add(mainRoof);

    // Classical horizontal cornice bands & front pilasters
    for (const cy of [2.7, 5.22]) {
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(7.72, 0.2, 6.45), creamTrimMat);
      cornice.position.set(0, cy, 0.05);
      cornice.castShadow = true;
      cat.add(cornice);
    }
    for (const px of [-3.52, -1.85, -1.05, 1.05, 1.85, 3.52]) {
      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.95, 0.26), creamTrimMat);
      pilaster.position.set(px, 2.75, 3.12);
      cat.add(pilaster);
    }

    // Central raised gable & clock tower base
    const centralBase = new THREE.Mesh(new THREE.BoxGeometry(2.65, 2.45, 2.3), stuccoMat);
    centralBase.position.set(0, 6.35, 2.15);
    centralBase.castShadow = true;
    cat.add(centralBase);

    // Triangular pediment frame above main facade
    const pedGeo = new THREE.ConeGeometry(2.05, 1.05, 4);
    pedGeo.rotateY(Math.PI / 4);
    const pediment = new THREE.Mesh(pedGeo, creamTrimMat);
    pediment.scale.set(1.22, 1.0, 0.26);
    pediment.position.set(0, 5.78, 3.16);
    cat.add(pediment);

    // Iconic Cathedral Clock Face
    const clockFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 24),
      new THREE.MeshStandardMaterial({
        map: textures.getClockFace(),
        emissive: new THREE.Color('#ffe2a8'),
        emissiveMap: textures.getClockFace(),
        emissiveIntensity: 0.22,
        roughness: 0.4,
      })
    );
    clockFace.position.set(0, 6.48, 3.33);
    this.glowingWindows.push({
      mat: clockFace.material as THREE.MeshStandardMaterial,
      maxIntensity: 0.72,
      offset: 0.5,
    });
    cat.add(clockFace);

    // Octagonal Belfry Lantern (with miniature bronze bell inside!)
    const belfryBase = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.28, 0.3, 8), creamTrimMat);
    belfryBase.position.set(0, 7.62, 2.15);
    cat.add(belfryBase);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.35, 6), creamTrimMat);
      col.position.set(Math.cos(a) * 0.94, 8.32, 2.15 + Math.sin(a) * 0.94);
      col.castShadow = true;
      cat.add(col);
    }

    // Miniature bronze church bell suspended inside the open belfry!
    const bell = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.46, 10),
      new THREE.MeshStandardMaterial({ color: '#a07834', roughness: 0.35, metalness: 0.8 })
    );
    bell.position.set(0, 8.32, 2.15);
    cat.add(bell);

    const belfryCap = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.2, 0.26, 8), creamTrimMat);
    belfryCap.position.set(0, 9.05, 2.15);
    cat.add(belfryCap);

    // Tall central slate-blue hexagonal spire
    const centralSpire = new THREE.Mesh(new THREE.ConeGeometry(1.06, 3.85, 6), slateMat);
    centralSpire.position.set(0, 11.08, 2.15);
    centralSpire.castShadow = true;
    cat.add(centralSpire);

    // Gilded cross at summit of central spire
    const addCross = (x: number, y: number, z: number, scale: number) => {
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.08 * scale, 0.72 * scale, 0.08 * scale), goldMat);
      vBar.position.set(x, y + 0.32 * scale, z);
      cat.add(vBar);
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.42 * scale, 0.08 * scale, 0.08 * scale), goldMat);
      hBar.position.set(x, y + 0.46 * scale, z);
      cat.add(hBar);
    };
    addCross(0, 12.95, 2.15, 1.1);

    // Two flanking towers & slate-blue hexagonal spires
    for (const sx of [-2.85, 2.85]) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.1, 1.65), stuccoMat);
      tower.position.set(sx, 6.22, 2.38);
      tower.castShadow = true;
      cat.add(tower);

      const towerTrim = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.22, 1.82), creamTrimMat);
      towerTrim.position.set(sx, 7.3, 2.38);
      cat.add(towerTrim);

      // Arched louvered bell openings on tower front
      const louver = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 1.05, 0.08),
        new THREE.MeshStandardMaterial({ color: '#3b4a52', roughness: 0.7 })
      );
      louver.position.set(sx, 6.26, 3.21);
      cat.add(louver);

      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.84, 3.0, 6), slateMat);
      spire.position.set(sx, 8.88, 2.38);
      spire.castShadow = true;
      cat.add(spire);

      addCross(sx, 10.34, 2.38, 0.78);
    }

    // Three arched entrance portals & glowing stained glass upper lancet windows
    for (const dx of [-2.65, 0, 2.65]) {
      const isMain = dx === 0;
      const w = isMain ? 1.25 : 0.85;
      const h = isMain ? 1.95 : 1.55;

      // Arched recess surround
      const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, h + 0.16, 0.18), creamTrimMat);
      frame.position.set(dx, 0.45 + h * 0.5, 3.12);
      cat.add(frame);

      const door = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.16), doorWoodMat);
      door.position.set(dx, 0.45 + h * 0.5, 3.16);
      cat.add(door);

      // Glowing stained glass arch above doorway
      const archWin = new THREE.Mesh(new THREE.CircleGeometry(w * 0.44, 16, 0, Math.PI), stainedGlassMat);
      archWin.position.set(dx, 0.45 + h, 3.26);
      cat.add(archWin);

      // Second-story stained-glass lancet window
      const upperWin = new THREE.Mesh(new THREE.PlaneGeometry(isMain ? 1.0 : 0.68, 1.48), stainedGlassMat);
      upperWin.position.set(dx, 3.92, 3.14);
      cat.add(upperWin);
    }

    // Side stained glass windows along nave walls
    for (const side of [-1, 1]) {
      for (const wz of [-1.8, -0.4, 1.0]) {
        const sw = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.75), stainedGlassMat);
        sw.position.set(side * 3.72, 3.25, wz);
        sw.rotation.y = (side * Math.PI) / 2;
        cat.add(sw);
      }
    }

    // Soft warm architectural uplight glow plane at facade base for Jazz Night
    this.cathedralUplightMat = new THREE.MeshBasicMaterial({
      map: textures.getSoftGlow(),
      color: '#ffcf86',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const uplight = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 6.2), this.cathedralUplightMat);
    uplight.position.set(0, 3.4, 3.38);
    cat.add(uplight);

    cat.position.set(0, 0.0, -8.9);
    tagLandmark(cat, 'cathedral');
    this.group.add(cat);
  }

  private buildCabildoAndPresbytere(): void {
    const creamStucco = new THREE.MeshStandardMaterial({
      map: textures.getStucco('#e8dcc6', 23),
      roughness: 0.86,
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: '#f3ead9', roughness: 0.8 });
    const slateMat = new THREE.MeshStandardMaterial({
      map: textures.getSlateRoof('#566a7e', 4, 2),
      roughness: 0.6,
    });
    const ironMat = new THREE.MeshStandardMaterial({ color: '#1b1f24', roughness: 0.42, metalness: 0.68 });
    const filigreeMat = new THREE.MeshStandardMaterial({
      map: textures.getWroughtIronFiligree(),
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.65,
    });
    const shutterMat = new THREE.MeshStandardMaterial({ color: '#2b5241', roughness: 0.72 });

    const configs = [
      { x: -6.55, seed: 1.2 }, // The Cabildo
      { x: 6.55, seed: 2.4 }, // The Presbytère
    ];

    for (const cfg of configs) {
      const b = new THREE.Group();
      const w = 5.0;
      const d = 5.6;
      const h = 4.25;

      // Main mass recessed slightly on ground floor for arched colonnade feel
      const upperBody = new THREE.Mesh(new THREE.BoxGeometry(w, 2.35, d), creamStucco);
      upperBody.position.set(0, 3.2, 0);
      upperBody.castShadow = true;
      upperBody.receiveShadow = true;
      b.add(upperBody);

      const innerCore = new THREE.Mesh(new THREE.BoxGeometry(w - 0.15, 2.0, d - 0.6), creamStucco);
      innerCore.position.set(0, 1.15, -0.26);
      innerCore.castShadow = true;
      b.add(innerCore);

      // Ground-floor arched arcade piers facing Chartres Street (+Z)
      const pierCount = 5;
      const bayW = w / (pierCount - 1);
      for (let i = 0; i < pierCount; i++) {
        const px = -w * 0.5 + i * bayW;
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.05, 0.42), trimMat);
        pier.position.set(px, 1.15, d * 0.5 - 0.15);
        pier.castShadow = true;
        b.add(pier);
      }

      // Cornice ledges
      for (const cy of [2.15, 4.38]) {
        const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.16, d + 0.24), trimMat);
        ledge.position.set(0, cy, 0);
        b.add(ledge);
      }

      // Steep French Mansard Slate Roof
      const mansardGeo = new THREE.CylinderGeometry(w * 0.52, w * 0.71, 1.48, 4);
      mansardGeo.rotateY(Math.PI / 4);
      const mansard = new THREE.Mesh(mansardGeo, slateMat);
      mansard.scale.set(1.0, 1.0, d / w);
      mansard.position.set(0, 5.15, 0);
      mansard.castShadow = true;
      b.add(mansard);

      // Central classical pediment
      const ped = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.72, 4), trimMat);
      ped.rotateY(Math.PI / 4);
      ped.scale.set(1.2, 1.0, 0.22);
      ped.position.set(0, 4.78, d * 0.5 + 0.04);
      b.add(ped);

      // 2nd-floor windows, green shutters & black iron balcony
      const winMat = this.createGlowingWindowMat('#ffd082', 1.35, cfg.seed);
      for (let i = 0; i < 4; i++) {
        const wx = -w * 0.5 + (i + 0.5) * bayW;
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.25), winMat);
        win.position.set(wx, 3.22, d * 0.5 + 0.02);
        b.add(win);

        // Shutters flanking each window
        for (const s of [-1, 1]) {
          const sh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.05), shutterMat);
          sh.position.set(wx + s * 0.42, 3.22, d * 0.5 + 0.03);
          b.add(sh);
        }

        // Ground arcade warm lantern windows inside colonnade
        const gWin = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 1.15), winMat);
        gWin.position.set(wx, 1.15, d * 0.5 - 0.54);
        b.add(gWin);
      }

      // Wrought-iron balcony floor & lace balustrade across 2nd story
      const balFloor = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.08, 0.65), ironMat);
      balFloor.position.set(0, 2.38, d * 0.5 + 0.32);
      b.add(balFloor);

      const balRail = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.1, 0.54), filigreeMat);
      balRail.position.set(0, 2.68, d * 0.5 + 0.64);
      b.add(balRail);

      // Mansard dormer windows with mini slate gable roofs
      for (const dx of [-1.4, 1.4]) {
        const dormer = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.66, 0.55), trimMat);
        dormer.position.set(dx, 4.98, d * 0.5 - 0.45);
        b.add(dormer);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.34, 4), slateMat);
        cap.rotateY(Math.PI / 4);
        cap.position.set(dx, 5.45, d * 0.5 - 0.45);
        b.add(cap);
        const dw = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.48), winMat);
        dw.position.set(dx, 4.98, d * 0.5 - 0.17);
        b.add(dw);
      }

      b.position.set(cfg.x, 0.0, -8.8);
      tagLandmark(b, 'cathedral');
      this.group.add(b);
    }
  }

  private buildJacksonSquare(): void {
    const sq = new THREE.Group();
    const w = 16.6;
    const d = 8.4;

    // Base raised brick terrace border
    const brickMat = new THREE.MeshStandardMaterial({
      map: textures.getBrick('#a8614c', '#cec0ab', 8, 4),
      roughness: 0.85,
    });
    const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.14, d + 0.4), brickMat);
    baseSlab.position.set(0, 0.16, 0);
    baseSlab.receiveShadow = true;
    sq.add(baseSlab);

    // Lush emerald manicured square lawn
    const grassMat = new THREE.MeshStandardMaterial({
      color: '#487941',
      roughness: 0.92,
    });
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(w - 0.55, 0.06, d - 0.55), grassMat);
    lawn.position.set(0, 0.24, 0);
    lawn.receiveShadow = true;
    sq.add(lawn);

    // Formal axial + diagonal brick garden pathways crossing at center
    const pathMat = new THREE.MeshStandardMaterial({
      map: textures.getBrick('#b77054', '#d4c6b0', 6, 2),
      roughness: 0.82,
    });
    const ewPath = new THREE.Mesh(new THREE.BoxGeometry(w - 0.2, 0.075, 1.15), pathMat);
    ewPath.position.set(0, 0.25, 0);
    ewPath.receiveShadow = true;
    sq.add(ewPath);

    const nsPath = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.075, d - 0.2), pathMat);
    nsPath.position.set(0, 0.25, 0);
    nsPath.receiveShadow = true;
    sq.add(nsPath);

    // Diagonal paths across the 4 lawn quadrants
    const diagLen = Math.hypot(w - 1.2, d - 1.2);
    const diagAngle = Math.atan2(d - 1.2, w - 1.2);
    for (const sign of [-1, 1]) {
      const diag = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.072, 0.72), pathMat);
      diag.position.set(0, 0.248, 0);
      diag.rotation.y = sign * diagAngle;
      diag.receiveShadow = true;
      sq.add(diag);
    }

    // Central circular flagstone plaza around the Andrew Jackson statue
    const plazaDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(2.65, 2.72, 0.085, 32),
      new THREE.MeshStandardMaterial({ map: textures.getFlagstone(4, 4), roughness: 0.8 })
    );
    plazaDisk.position.set(0, 0.26, 0);
    plazaDisk.receiveShadow = true;
    sq.add(plazaDisk);

    // Blooming circular garden flowerbed surrounding the monument pedestal
    const soilRing = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.62, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: '#453122', roughness: 0.95 })
    );
    soilRing.position.set(0, 0.34, 0);
    sq.add(soilRing);

    const bloomColors = ['#d94a64', '#f28b9c', '#f2c14e', '#e55c47', '#b84c8f'];
    const bloomGeo = new THREE.DodecahedronGeometry(0.14, 0);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = 1.05 + (i % 2) * 0.34;
      const flower = new THREE.Mesh(
        bloomGeo,
        new THREE.MeshStandardMaterial({ color: bloomColors[i % bloomColors.length], roughness: 0.82 })
      );
      flower.position.set(Math.cos(a) * r, 0.46, Math.sin(a) * r);
      flower.scale.set(1.1, 0.8, 1.1);
      sq.add(flower);
    }

    // Sculpted Bronze Equestrian Monument of Andrew Jackson
    const stoneMat = new THREE.MeshStandardMaterial({ color: '#dfd6c4', roughness: 0.76 });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: '#4b6e61', // authentic oxidized New Orleans verdigris bronze!
      roughness: 0.42,
      metalness: 0.76,
    });

    const ped1 = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.24, 1.55), stoneMat);
    ped1.position.set(0, 0.48, 0);
    ped1.castShadow = true;
    sq.add(ped1);

    const ped2 = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.02, 1.15), stoneMat);
    ped2.position.set(0, 1.08, 0);
    ped2.castShadow = true;
    sq.add(ped2);

    const pedCap = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.12, 1.28), stoneMat);
    pedCap.position.set(0, 1.64, 0);
    sq.add(pedCap);

    // Rearing horse & rider bronze sculpture
    const statue = new THREE.Group();
    const horseTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.56, 6, 10), bronzeMat);
    horseTorso.rotation.x = Math.PI / 2 - 0.32; // rearing upward!
    horseTorso.position.set(0, 0.56, 0.04);
    horseTorso.castShadow = true;
    statue.add(horseTorso);

    // Hind legs grounded firmly on pedestal
    for (const lx of [-0.09, 0.09]) {
      const hind = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.52, 6), bronzeMat);
      hind.position.set(lx, 0.26, -0.18);
      hind.rotation.x = -0.15;
      statue.add(hind);
    }
    // Raised rearing forelegs
    for (const lx of [-0.09, 0.09]) {
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.42, 6), bronzeMat);
      fore.position.set(lx, 0.65, 0.36);
      fore.rotation.x = 0.95;
      statue.add(fore);
    }
    // Horse neck, head & flowing tail
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.36, 8), bronzeMat);
    neck.position.set(0, 0.85, 0.32);
    neck.rotation.x = 0.25;
    statue.add(neck);

    const horseHead = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.26), bronzeMat);
    horseHead.position.set(0, 0.98, 0.42);
    horseHead.rotation.x = 0.35;
    statue.add(horseHead);

    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.42, 6), bronzeMat);
    tail.position.set(0, 0.36, -0.34);
    tail.rotation.x = -0.4;
    statue.add(tail);

    // Rider with raised bicorne hat saluting toward the river!
    const riderBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.42, 8), bronzeMat);
    riderBody.position.set(0, 0.92, -0.02);
    statue.add(riderBody);

    const riderHead = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), bronzeMat);
    riderHead.position.set(0, 1.18, -0.02);
    statue.add(riderHead);

    const raisedArm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.28, 6), bronzeMat);
    raisedArm.position.set(0.12, 1.16, 0.04);
    raisedArm.rotation.z = -0.55;
    statue.add(raisedArm);

    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.08, 4), bronzeMat);
    hat.position.set(0.22, 1.29, 0.06);
    hat.scale.set(1.5, 1.0, 0.7);
    statue.add(hat);

    statue.position.set(0, 1.7, 0);
    sq.add(statue);

    // Ornate Black Wrought-Iron Perimeter Fence & Brick Gate Piers
    const ironMat = new THREE.MeshStandardMaterial({ color: '#181c20', roughness: 0.45, metalness: 0.68 });
    const filigreeMat = new THREE.MeshStandardMaterial({
      map: textures.getWroughtIronFiligree(),
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.65,
    });

    const addFenceSegment = (x1: number, z1: number, x2: number, z2: number) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const cx = (x1 + x2) * 0.5;
      const cz = (z1 + z2) * 0.5;
      const angle = Math.atan2(z2 - z1, x2 - x1);

      const panel = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.68), filigreeMat);
      panel.position.set(cx, 0.56, cz);
      panel.rotation.y = -angle;
      sq.add(panel);

      // Solid top iron cap bar
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.05), ironMat);
      topBar.position.set(cx, 0.9, cz);
      topBar.rotation.y = -angle;
      sq.add(topBar);
    };

    const hw = w * 0.5;
    const hd = d * 0.5;
    const gateHalf = 0.85;

    // North & South fences (with central gate openings)
    for (const sz of [-hd, hd]) {
      addFenceSegment(-hw, sz, -gateHalf, sz);
      addFenceSegment(gateHalf, sz, hw, sz);
    }
    // West & East fences (with central gate openings)
    for (const sx of [-hw, hw]) {
      addFenceSegment(sx, -hd, sx, -gateHalf);
      addFenceSegment(sx, gateHalf, sx, hd);
    }

    // Brick gate piers at corners and gate openings
    const pierCoords: [number, number][] = [
      [-hw, -hd],
      [hw, -hd],
      [-hw, hd],
      [hw, hd],
      [-gateHalf, -hd],
      [gateHalf, -hd],
      [-gateHalf, hd],
      [gateHalf, hd],
      [-hw, -gateHalf],
      [-hw, gateHalf],
      [hw, -gateHalf],
      [hw, gateHalf],
    ];
    for (const [px, pz] of pierCoords) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.98, 0.32), brickMat);
      pier.position.set(px, 0.68, pz);
      pier.castShadow = true;
      sq.add(pier);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.4), stoneMat);
      cap.position.set(px, 1.2, pz);
      sq.add(cap);
    }

    // AUTHENTIC JACKSON SQUARE ARTISTS' GALLERY: Miniature framed paintings hung right on the iron fence!
    const frameMat = new THREE.MeshStandardMaterial({ color: '#6b4728', roughness: 0.65 });
    const addFenceArt = (x: number, z: number, rotY: number, variant: number) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.58, 0.045), frameMat);
      frame.position.set(x, 0.58, z);
      frame.rotation.y = rotY;
      frame.castShadow = true;

      const canvas = new THREE.Mesh(
        new THREE.PlaneGeometry(0.4, 0.5),
        new THREE.MeshStandardMaterial({
          map: textures.getMiniPainting(variant),
          roughness: 0.55,
        })
      );
      canvas.position.z = 0.026;
      frame.add(canvas);
      sq.add(frame);
    };

    // North fence facing Cathedral Plaza (most famous spot for Jackson Square painters!)
    const northXs = [-6.8, -5.6, -4.4, -3.2, -2.0, 2.0, 3.2, 4.4, 5.6, 6.8];
    northXs.forEach((ax, i) => addFenceArt(ax, -hd - 0.06, Math.PI, i));

    // West & East fences facing Pontalba walkways
    const sideZs = [-3.0, -2.0, 2.0, 3.0];
    sideZs.forEach((az, i) => {
      addFenceArt(-hw - 0.06, az, -Math.PI / 2, i + 2);
      addFenceArt(hw + 0.06, az, Math.PI / 2, i + 5);
    });

    // Small quadrant corner flowerbeds
    const qBedPositions: [number, number][] = [
      [-4.6, -2.1],
      [4.6, -2.1],
      [-4.6, 2.1],
      [4.6, 2.1],
    ];
    for (const [qx, qz] of qBedPositions) {
      for (let f = 0; f < 5; f++) {
        const fl = new THREE.Mesh(
          bloomGeo,
          new THREE.MeshStandardMaterial({
            color: bloomColors[(f + Math.abs(Math.round(qx))) % bloomColors.length],
            roughness: 0.8,
          })
        );
        fl.position.set(qx + Math.cos(f * 1.25) * 0.45, 0.34, qz + Math.sin(f * 1.25) * 0.35);
        sq.add(fl);
      }
    }

    sq.position.set(0, 0, 2.5);
    tagLandmark(sq, 'jackson-square');
    this.group.add(sq);
  }

  private buildPontalbaBuildings(): void {
    const brickMat = new THREE.MeshStandardMaterial({
      map: textures.getBrick('#9e4637', '#cfc1ad', 5, 3),
      roughness: 0.84,
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: '#e6dcc8', roughness: 0.78 });
    const slateMat = new THREE.MeshStandardMaterial({
      map: textures.getSlateRoof('#566b7e', 6, 3),
      roughness: 0.58,
    });
    const shutterMat = new THREE.MeshStandardMaterial({ color: '#214734', roughness: 0.72 });
    const ironMat = new THREE.MeshStandardMaterial({ color: '#171b20', roughness: 0.42, metalness: 0.7 });
    const filigreeMat = new THREE.MeshStandardMaterial({
      map: textures.getWroughtIronFiligree(),
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.42,
      metalness: 0.68,
    });
    const fernMat = new THREE.MeshStandardMaterial({ color: '#2f6e3a', roughness: 0.85 });
    const bougMat = new THREE.MeshStandardMaterial({ color: '#d43366', roughness: 0.78 });

    const configs = [
      { x: -14.1, faceDir: 1, awningA: '#1d563c', awningB: '#f4ebda', seed: 3.1 }, // Upper Pontalba (faces +X)
      { x: 14.1, faceDir: -1, awningA: '#7a2530', awningB: '#f4ebda', seed: 4.7 }, // Lower Pontalba (faces -X)
    ];

    for (const cfg of configs) {
      const pb = new THREE.Group();
      const w = 4.6;
      const d = 8.4;
      const h = 4.6;

      // Main brick mass
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brickMat);
      body.position.set(0, h * 0.5 + 0.2, 0);
      body.castShadow = true;
      body.receiveShadow = true;
      pb.add(body);

      // Steep pitched slate roof
      const roofShape = new THREE.Shape();
      roofShape.moveTo(-w * 0.52, 0);
      roofShape.lineTo(0, 1.35);
      roofShape.lineTo(w * 0.52, 0);
      roofShape.closePath();
      const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: d + 0.16, bevelEnabled: false });
      roofGeo.translate(0, 0, -(d + 0.16) * 0.5);
      const roof = new THREE.Mesh(roofGeo, slateMat);
      roof.position.set(0, h + 0.2, 0);
      roof.castShadow = true;
      pb.add(roof);

      // Brick chimneys along roofline
      for (const cz of [-2.8, 0, 2.8]) {
        const ch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.25, 0.52), brickMat);
        ch.position.set(-cfg.faceDir * 0.6, h + 1.18, cz);
        ch.castShadow = true;
        pb.add(ch);
      }

      // Dormer windows with pitched slate mini-roof caps along Jackson Square side
      const winMatA = this.createGlowingWindowMat('#ffd180', 1.4, cfg.seed);
      const winMatB = this.createGlowingWindowMat('#ffbe6b', 1.2, cfg.seed + 0.7);
      for (const dz of [-3.0, -1.0, 1.0, 3.0]) {
        const dormer = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.64, 0.6), trimMat);
        dormer.position.set(cfg.faceDir * 1.45, h + 0.62, dz);
        pb.add(dormer);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.34, 4), slateMat);
        cap.rotateY(Math.PI / 4);
        cap.position.set(cfg.faceDir * 1.45, h + 1.08, dz);
        pb.add(cap);
        const dw = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.46), winMatA);
        dw.position.set(cfg.faceDir * 1.77, h + 0.62, dz);
        dw.rotation.y = (cfg.faceDir * Math.PI) / 2;
        pb.add(dw);
      }

      // Continuous 2nd & 3rd floor iconic Pontalba cast-iron galleries facing Jackson Square!
      const faceX = cfg.faceDir * (w * 0.5);
      const balDepth = 0.72;
      for (const floorY of [1.75, 3.25]) {
        const floor = new THREE.Mesh(new THREE.BoxGeometry(balDepth, 0.08, d + 0.25), ironMat);
        floor.position.set(faceX + cfg.faceDir * (balDepth * 0.5), floorY, 0);
        floor.castShadow = true;
        pb.add(floor);

        // Lacy filigree railing along entire length
        const rail = new THREE.Mesh(new THREE.PlaneGeometry(d + 0.25, 0.52), filigreeMat);
        rail.position.set(faceX + cfg.faceDir * balDepth, floorY + 0.3, 0);
        rail.rotation.y = (cfg.faceDir * Math.PI) / 2;
        pb.add(rail);

        // End railing caps
        for (const ez of [-d * 0.5 - 0.12, d * 0.5 + 0.12]) {
          const endRail = new THREE.Mesh(new THREE.PlaneGeometry(balDepth, 0.52), filigreeMat);
          endRail.position.set(faceX + cfg.faceDir * (balDepth * 0.5), floorY + 0.3, ez);
          pb.add(endRail);
        }
      }

      // Slender cast-iron gallery support columns from ground to roof cornice
      for (let z = -d * 0.5; z <= d * 0.5 + 0.01; z += d / 5) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, h, 6), ironMat);
        col.position.set(faceX + cfg.faceDir * (balDepth - 0.05), h * 0.5 + 0.2, z);
        col.castShadow = true;
        pb.add(col);
      }

      // French doors, emerald shutters, shopfront windows & hanging ferns/bougainvillea
      const bayZs = [-3.3, -1.98, -0.66, 0.66, 1.98, 3.3];
      bayZs.forEach((bz, idx) => {
        const wm = idx % 2 === 0 ? winMatA : winMatB;
        // Ground-floor warm shopfront window
        const shopWin = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.12), wm);
        shopWin.position.set(faceX + cfg.faceDir * 0.02, 0.92, bz);
        shopWin.rotation.y = (cfg.faceDir * Math.PI) / 2;
        pb.add(shopWin);

        // 2nd & 3rd floor French doors with green shutters
        for (const wy of [2.42, 3.92]) {
          const door = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.08), wm);
          door.position.set(faceX + cfg.faceDir * 0.02, wy, bz);
          door.rotation.y = (cfg.faceDir * Math.PI) / 2;
          pb.add(door);

          for (const s of [-1, 1]) {
            const sh = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.08, 0.2), shutterMat);
            sh.position.set(faceX + cfg.faceDir * 0.04, wy, bz + s * 0.38);
            pb.add(sh);
          }
        }

        // Lush hanging ferns & pink bougainvillea spilling over the 2nd-floor balcony!
        if (idx % 2 === 0) {
          const fern = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), fernMat);
          fern.position.set(faceX + cfg.faceDir * (balDepth + 0.05), 2.1, bz);
          fern.scale.set(0.8, 1.25, 1.25);
          pb.add(fern);
          const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), bougMat);
          bloom.position.set(faceX + cfg.faceDir * (balDepth + 0.14), 2.22, bz + 0.1);
          pb.add(bloom);
        }
      });

      // Striped shopfront awnings on Decatur-facing end (+Z) and Square side
      const awningMat = new THREE.MeshStandardMaterial({
        map: textures.getAwningStripes(cfg.awningA, cfg.awningB, 10),
        roughness: 0.78,
        side: THREE.DoubleSide,
      });
      const southAwning = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, 0.08, 0.85), awningMat);
      southAwning.position.set(0, 1.56, d * 0.5 + 0.36);
      southAwning.rotation.x = 0.36;
      southAwning.castShadow = true;
      pb.add(southAwning);

      // Decatur-facing windows
      for (const sx of [-1.25, 0, 1.25]) {
        for (const wy of [2.42, 3.92]) {
          const wMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.08), winMatA);
          wMesh.position.set(sx, wy, d * 0.5 + 0.02);
          pb.add(wMesh);
          for (const s of [-1, 1]) {
            const sh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.08, 0.05), shutterMat);
            sh.position.set(sx + s * 0.38, wy, d * 0.5 + 0.03);
            pb.add(sh);
          }
        }
      }

      pb.position.set(cfg.x, 0, 2.5);
      tagLandmark(pb, 'pontalba');
      this.group.add(pb);
    }
  }

  private buildCafeDuMonde(): void {
    const cafe = new THREE.Group();
    const w = 9.8;
    const d = 3.5;

    // Raised warm tile patio floor
    const patio = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.4, 0.16, d + 0.4),
      new THREE.MeshStandardMaterial({ map: textures.getFlagstone(6, 2), color: '#ded4c2', roughness: 0.76 })
    );
    patio.position.set(0, 0.32, 0);
    patio.receiveShadow = true;
    cafe.add(patio);

    // Central brick coffee/beignet kitchen pavilion core at back
    const kitchenMat = new THREE.MeshStandardMaterial({
      map: textures.getStucco('#f2ead8', 42),
      roughness: 0.82,
    });
    const kitchen = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.65, 1.35), kitchenMat);
    kitchen.position.set(0, 1.22, -0.78);
    kitchen.castShadow = true;
    cafe.add(kitchen);

    // Warm glowing kitchen serving counter window
    const counterWin = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 0.78),
      this.createGlowingWindowMat('#ffe09e', 1.65, 0.25)
    );
    counterWin.position.set(0, 1.35, -0.09);
    cafe.add(counterWin);

    // Classic cream cast-iron canopy columns
    const colMat = new THREE.MeshStandardMaterial({ color: '#1b5037', roughness: 0.45, metalness: 0.4 });
    const colXs = [-4.6, -2.3, 0, 2.3, 4.6];
    const colZs = [-1.55, 1.55];
    for (const cx of colXs) {
      for (const cz of colZs) {
        if (Math.abs(cx) < 1.5 && cz < 0) continue; // kitchen core sits there
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 1.9, 8), colMat);
        col.position.set(cx, 1.32, cz);
        col.castShadow = true;
        cafe.add(col);
      }
    }

    // UNMISTAKABLE EMERALD-GREEN & WHITE STRIPED GABLED CANVAS AWNING!
    const stripeMat = new THREE.MeshStandardMaterial({
      map: textures.getAwningStripes('#16623d', '#f8f5ec', 26),
      roughness: 0.72,
      side: THREE.DoubleSide,
    });

    const slopeLen = Math.hypot(d * 0.56, 0.92);
    const slopeAngle = Math.atan2(0.92, d * 0.56);

    const northSlope = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.45, slopeLen), stripeMat);
    northSlope.position.set(0, 2.68, -d * 0.28);
    northSlope.rotation.x = -Math.PI / 2 + slopeAngle;
    northSlope.castShadow = true;
    northSlope.receiveShadow = true;
    cafe.add(northSlope);

    const southSlope = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.45, slopeLen), stripeMat);
    southSlope.position.set(0, 2.68, d * 0.28);
    southSlope.rotation.x = -Math.PI / 2 - slopeAngle;
    southSlope.castShadow = true;
    southSlope.receiveShadow = true;
    cafe.add(southSlope);

    // Crisp emerald-and-white vertical valance skirt hanging around the awning rim
    const valanceGeoFront = new THREE.PlaneGeometry(w + 0.45, 0.34);
    for (const vz of [-d * 0.55, d * 0.55]) {
      const val = new THREE.Mesh(valanceGeoFront, stripeMat);
      val.position.set(0, 2.12, vz);
      cafe.add(val);
    }

    // Iconic CAFÉ DU MONDE heritage green-and-gold marquee signs facing BOTH Decatur St & River!
    const signTex = textures.getSign(
      'cafe_du_monde',
      'CAFÉ DU MONDE',
      'ORIGINAL FRENCH MARKET · BEIGNETS & COFFEE',
      '#104d2f',
      '#fcf6e3',
      '#e5be5c',
      512,
      140
    );
    const signMat = new THREE.MeshStandardMaterial({
      map: signTex,
      emissive: new THREE.Color('#fff2cc'),
      emissiveMap: signTex,
      emissiveIntensity: 0.35,
      roughness: 0.4,
    });
    this.signGlowMaterials.push(signMat);

    for (const sz of [-d * 0.56 - 0.16, d * 0.56 + 0.16]) {
      const signBoard = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.72, 0.09), signMat);
      signBoard.position.set(0, 2.34, sz);
      cafe.add(signBoard);
    }

    // Warm miniature bistro string lights glowing underneath the awning
    const bulbGeo = new THREE.SphereGeometry(0.055, 6, 6);
    for (let x = -4.2; x <= 4.2; x += 0.84) {
      for (const bz of [-0.7, 0.85]) {
        const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffdf94' });
        this.cafeLights.push(bulbMat);
        const bulb = new THREE.Mesh(bulbGeo, bulbMat);
        bulb.position.set(x, 2.12 - Math.abs(Math.sin(x * 0.8)) * 0.08, bz);
        cafe.add(bulb);
      }
    }

    // 12 Tiny Marble-Top Café Tables with Wrought-Iron Chairs, Coffee Cups & Powdered Beignets!
    const marbleMat = new THREE.MeshStandardMaterial({ color: '#f5f1e8', roughness: 0.3 });
    const legMat = new THREE.MeshStandardMaterial({ color: '#1b2024', roughness: 0.5, metalness: 0.6 });
    const beignetMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 });
    const mugMat = new THREE.MeshStandardMaterial({ color: '#e6dcc5', roughness: 0.4 });

    const tableCoords: [number, number][] = [
      [-3.8, -0.75],
      [-2.5, -0.75],
      [-3.8, 0.65],
      [-2.5, 0.65],
      [-1.1, 0.72],
      [0.2, 0.72],
      [1.5, 0.72],
      [2.8, 0.65],
      [4.0, 0.65],
      [2.8, -0.75],
      [4.0, -0.75],
    ];

    for (const [tx, tz] of tableCoords) {
      const tbl = new THREE.Group();
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 12), marbleMat);
      top.position.y = 0.74;
      top.castShadow = true;
      tbl.add(top);

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.34, 6), legMat);
      leg.position.y = 0.56;
      tbl.add(leg);

      // Tiny plate with snowy white powdered-sugar beignets!
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.02, 8), mugMat);
      plate.position.set(-0.06, 0.77, 0.02);
      tbl.add(plate);

      for (const [bx, bz] of [
        [-0.08, 0.01],
        [-0.04, 0.04],
        [-0.05, -0.01],
      ]) {
        const beignet = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.032, 0.045), beignetMat);
        beignet.position.set(bx, 0.795, bz);
        beignet.rotation.y = bx * 14;
        tbl.add(beignet);
      }

      // Two café au lait cups
      for (const cx of [0.09, 0.03]) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.045, 6), mugMat);
        cup.position.set(cx, 0.785, -0.06);
        tbl.add(cup);
      }

      // Two little green/black café chairs
      for (const side of [-1, 1]) {
        const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 8), colMat);
        seat.position.set(side * 0.34, 0.58, 0);
        tbl.add(seat);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.18), legMat);
        back.position.set(side * 0.44, 0.7, 0);
        tbl.add(back);
      }

      tbl.position.set(tx, 0, tz);
      cafe.add(tbl);
    }

    cafe.position.set(13.2, 0, 13.95);
    tagLandmark(cafe, 'cafe-du-monde');
    this.group.add(cafe);
  }

  private buildWashingtonArtilleryPark(): void {
    const park = new THREE.Group();
    const brickMat = new THREE.MeshStandardMaterial({
      map: textures.getBrick('#a85d48', '#d2c2ac', 6, 2),
      roughness: 0.84,
    });
    const stoneMat = new THREE.MeshStandardMaterial({ color: '#dcd2bf', roughness: 0.78 });
    const railMat = new THREE.MeshStandardMaterial({ color: '#1b2024', roughness: 0.42, metalness: 0.65 });

    // Iconic stepped amphitheater tiers rising from Decatur Street toward the Moonwalk overlook!
    const tiers = 5;
    for (let i = 0; i < tiers; i++) {
      const tw = 11.4 - i * 0.65;
      const td = 3.5 - i * 0.48;
      const tier = new THREE.Mesh(new THREE.BoxGeometry(tw, 0.2, td), i % 2 === 0 ? brickMat : stoneMat);
      tier.position.set(0, 0.35 + i * 0.19, 0.24 * i);
      tier.receiveShadow = true;
      tier.castShadow = true;
      park.add(tier);
    }

    // Elevated top viewing terrace railing overlooking the Mississippi River
    const rail = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.05, 0.05), railMat);
    rail.position.set(0, 1.72, 1.65);
    park.add(rail);
    for (let rx = -4.2; rx <= 4.21; rx += 1.4) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.56, 6), railMat);
      post.position.set(rx, 1.46, 1.65);
      park.add(post);
    }

    // Historic miniature brass cannon monument on wooden carriage wheels!
    const cannonGroup = new THREE.Group();
    const brassMat = new THREE.MeshStandardMaterial({ color: '#8f7238', roughness: 0.35, metalness: 0.82 });
    const woodMat = new THREE.MeshStandardMaterial({ color: '#5b3c25', roughness: 0.8 });

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.12, 0.95, 10), brassMat);
    barrel.rotation.x = Math.PI / 2 - 0.14;
    barrel.position.set(0, 0.34, 0.06);
    barrel.castShadow = true;
    cannonGroup.add(barrel);

    const wheelGeo = new THREE.TorusGeometry(0.2, 0.035, 6, 14);
    for (const wx of [-0.22, 0.22]) {
      const wheel = new THREE.Mesh(wheelGeo, woodMat);
      wheel.rotation.y = Math.PI / 2;
      wheel.position.set(wx, 0.22, 0);
      cannonGroup.add(wheel);
    }
    const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.72), woodMat);
    carriage.position.set(0, 0.22, -0.14);
    cannonGroup.add(carriage);

    cannonGroup.position.set(0, 1.22, 0.92);
    park.add(cannonGroup);

    park.position.set(0, 0, 14.0);
    tagLandmark(park, 'jackson-square');
    this.group.add(park);
  }

  private buildFrenchMarketStalls(): void {
    const market = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: '#5c4028', roughness: 0.82 });
    const stallSpecs = [
      { x: 21.0, colA: '#b83d35', colB: '#f5ebd6', crateCol: '#e87e24' }, // Citrus & Spices
      { x: 23.8, colA: '#2a6f75', colB: '#f5ebd6', crateCol: '#69a84f' }, // Creole Produce
      { x: 26.6, colA: '#c98a2c', colB: '#f5ebd6', crateCol: '#c73a3a' }, // Hot Sauce & Crafts
    ];

    for (const s of stallSpecs) {
      const st = new THREE.Group();
      for (const px of [-1.05, 1.05]) {
        for (const pz of [-0.95, 0.95]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.55, 6), woodMat);
          post.position.set(px, 1.05, pz);
          post.castShadow = true;
          st.add(post);
        }
      }
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 0.12, 2.2),
        new THREE.MeshStandardMaterial({
          map: textures.getAwningStripes(s.colA, s.colB, 10),
          roughness: 0.78,
        })
      );
      canopy.position.set(0, 1.88, 0);
      canopy.rotation.x = 0.12;
      canopy.castShadow = true;
      st.add(canopy);

      // Market display tables with colorful fruit/spice mounds
      const table = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.72), woodMat);
      table.position.set(0, 0.55, 0.25);
      st.add(table);

      const produceMat = new THREE.MeshStandardMaterial({ color: s.crateCol, roughness: 0.65 });
      for (const cx of [-0.55, 0, 0.55]) {
        const mound = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), produceMat);
        mound.position.set(cx, 0.84, 0.25);
        mound.scale.set(1.2, 0.7, 1.1);
        st.add(mound);
      }

      st.position.set(s.x, 0, 14.0);
      market.add(st);
    }

    tagLandmark(market, 'cafe-du-monde');
    this.group.add(market);
  }

  private buildRiverfrontGazebo(): void {
    const gz = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({ color: '#f4efe4', roughness: 0.72 });
    const roofMat = new THREE.MeshStandardMaterial({ color: '#274d3d', roughness: 0.62 });

    const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.85, 0.34, 8), whiteMat);
    deck.position.y = 0.45;
    deck.receiveShadow = true;
    deck.castShadow = true;
    gz.add(deck);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 1.55, 6), whiteMat);
      col.position.set(Math.cos(a) * 1.52, 1.38, Math.sin(a) * 1.52);
      col.castShadow = true;
      gz.add(col);
    }

    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.05, 1.15, 8), roofMat);
    roof.position.y = 2.7;
    roof.castShadow = true;
    gz.add(roof);

    const finial = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshStandardMaterial({ color: '#dfba56', roughness: 0.3, metalness: 0.85 })
    );
    finial.position.y = 3.32;
    gz.add(finial);

    // Warm hanging pendant lantern inside gazebo
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffdf92' });
    this.cafeLights.push(bulbMat);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), bulbMat);
    bulb.position.y = 1.98;
    gz.add(bulb);

    gz.position.set(-15.5, 0, 14.0);
    this.group.add(gz);
  }

  update(ctx: UpdateContext): void {
    // Window warmth ramps smoothly from soft daylight reflection to glowing golden interiors at Golden Hour & Jazz Night
    const glowFactor = THREE.MathUtils.clamp(ctx.goldenFactor * 0.42 + ctx.nightFactor * 1.0, 0.03, 1.0);
    for (const w of this.glowingWindows) {
      const shimmer = 0.95 + 0.05 * Math.sin(ctx.time * 1.7 + w.offset * 10.0);
      w.mat.emissiveIntensity = w.maxIntensity * glowFactor * shimmer;
    }

    // Café du Monde string lights & gazebo pendant glow richly at Golden Hour & Jazz Night
    const lampCol = new THREE.Color().lerpColors(
      new THREE.Color('#c8baa0'),
      new THREE.Color('#ffe088'),
      THREE.MathUtils.clamp(ctx.goldenFactor * 0.75 + ctx.nightFactor * 1.0, 0, 1)
    );
    for (const m of this.cafeLights) {
      m.color.copy(lampCol);
    }

    // Subtle glowing marquee sign illumination
    for (const sm of this.signGlowMaterials) {
      sm.emissiveIntensity = THREE.MathUtils.lerp(0.12, 0.92, glowFactor);
    }

    // Cathedral soft architectural uplight glow at night
    this.cathedralUplightMat.opacity = ctx.nightFactor * 0.24 + ctx.goldenFactor * 0.06;
  }
}
