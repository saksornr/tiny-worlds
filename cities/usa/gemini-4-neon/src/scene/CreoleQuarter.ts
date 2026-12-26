import * as THREE from 'three';
import { LandmarkId, tagLandmark, UpdateContext } from '../types';
import { textures } from './ProceduralTextures';

interface TownhouseSpec {
  x: number;
  z: number;
  w: number;
  d: number;
  floors: 2 | 3;
  color: string;
  shutterColor: string;
  roofStyle: 'slate' | 'terracotta' | 'parapet';
  faceDir: 'south' | 'north' | 'east' | 'west';
  hasBalcony: boolean;
  wrapCorner?: 'left' | 'right';
  awningColor?: string;
  neon?: { text: string; glow: string };
  hasBeads?: boolean;
  landmarkTag?: LandmarkId;
  seed: number;
}

export class CreoleQuarter {
  readonly group = new THREE.Group();
  private windowMats: { mat: THREE.MeshStandardMaterial; maxGlow: number; phase: number }[] = [];
  private neonMats: { mat: THREE.MeshStandardMaterial; flicker: boolean; phase: number }[] = [];
  private stringBulbMats: THREE.MeshBasicMaterial[] = [];

  private ironMat: THREE.MeshStandardMaterial;
  private filigreeMat: THREE.MeshStandardMaterial;
  private trimMat: THREE.MeshStandardMaterial;
  private fernMat: THREE.MeshStandardMaterial;
  private bougMat: THREE.MeshStandardMaterial;

  constructor(scene: THREE.Scene) {
    this.ironMat = new THREE.MeshStandardMaterial({ color: '#171b20', roughness: 0.42, metalness: 0.68 });
    this.filigreeMat = new THREE.MeshStandardMaterial({
      map: textures.getWroughtIronFiligree(),
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.65,
    });
    this.trimMat = new THREE.MeshStandardMaterial({ color: '#f2e8d4', roughness: 0.8 });
    this.fernMat = new THREE.MeshStandardMaterial({ color: '#2f6e3a', roughness: 0.85 });
    this.bougMat = new THREE.MeshStandardMaterial({ color: '#d8386d', roughness: 0.78 });

    const houses = this.getTownhouseLayout();
    for (const spec of houses) {
      const building = this.buildTownhouse(spec);
      if (spec.landmarkTag) {
        tagLandmark(building, spec.landmarkTag);
      }
      this.group.add(building);
    }

    // Add festive glowing overhead string lights zigzagging across Royal Street!
    this.buildRoyalStreetFestoonLights();

    scene.add(this.group);
  }

  private getTownhouseLayout(): TownhouseSpec[] {
    return [
      // === ROYAL STREET NORTH ROW (Z = -21.1, facing south +Z toward Royal Street!) ===
      {
        x: -26.2,
        z: -21.1,
        w: 5.2,
        d: 4.8,
        floors: 3,
        color: '#df9c78', // warm Creole terracotta peach
        shutterColor: '#214738',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        awningColor: '#7a2730',
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 1,
      },
      {
        x: -20.8,
        z: -21.1,
        w: 5.0,
        d: 4.6,
        floors: 2,
        color: '#e6c06a', // sunlit Creole ochre
        shutterColor: '#263a4f',
        roofStyle: 'terracotta',
        faceDir: 'south',
        hasBalcony: true,
        neon: { text: 'PO-BOYS', glow: '#ff9447' },
        landmarkTag: 'royal-jazz',
        seed: 2,
      },
      {
        x: -15.6,
        z: -21.1,
        w: 4.8,
        d: 4.9,
        floors: 3,
        color: '#8db5a0', // French Quarter mint sage
        shutterColor: '#1f362c',
        roofStyle: 'parapet',
        faceDir: 'south',
        hasBalcony: true,
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 3,
      },
      {
        x: -10.3,
        z: -21.1,
        w: 5.2,
        d: 4.7,
        floors: 3,
        color: '#b45a4a', // aged rose brick stucco
        shutterColor: '#253b31',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        awningColor: '#1c533c',
        neon: { text: 'JAZZ', glow: '#ff528e' },
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 4,
      },
      {
        x: -4.9,
        z: -21.1,
        w: 5.0,
        d: 4.6,
        floors: 2,
        color: '#ebd8b2', // buttercream parchment
        shutterColor: '#4a232b',
        roofStyle: 'terracotta',
        faceDir: 'south',
        hasBalcony: true,
        landmarkTag: 'royal-jazz',
        seed: 5,
      },
      {
        x: 0.3,
        z: -21.1,
        w: 4.9,
        d: 5.0,
        floors: 3,
        color: '#6ea3a8', // colonial bayou turquoise
        shutterColor: '#1c2b36',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        neon: { text: 'BRASS', glow: '#4ce8ff' },
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 6,
      },
      {
        x: 5.5,
        z: -21.1,
        w: 5.0,
        d: 4.7,
        floors: 2,
        color: '#e5a499', // French Quarter blush coral
        shutterColor: '#264d3b',
        roofStyle: 'parapet',
        faceDir: 'south',
        hasBalcony: true,
        awningColor: '#284966',
        landmarkTag: 'royal-jazz',
        seed: 7,
      },
      {
        x: 10.9,
        z: -21.1,
        w: 5.2,
        d: 4.8,
        floors: 3,
        color: '#d89b49', // honey mustard
        shutterColor: '#2a3e31',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        neon: { text: 'GUMBO', glow: '#ffd24c' },
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 8,
      },
      {
        x: 16.3,
        z: -21.1,
        w: 5.0,
        d: 4.6,
        floors: 2,
        color: '#b7acc4', // soft twilight lavender stucco
        shutterColor: '#27243b',
        roofStyle: 'terracotta',
        faceDir: 'south',
        hasBalcony: true,
        landmarkTag: 'royal-jazz',
        seed: 9,
      },
      {
        x: 21.5,
        z: -21.1,
        w: 4.9,
        d: 4.9,
        floors: 3,
        color: '#d97a5b', // warm rust salmon
        shutterColor: '#1d4434',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        neon: { text: 'BLUES', glow: '#6aa4ff' },
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 10,
      },
      {
        x: 26.5,
        z: -21.1,
        w: 4.6,
        d: 4.6,
        floors: 2,
        color: '#c7d4ad', // celery green stucco
        shutterColor: '#3a2a24',
        roofStyle: 'parapet',
        faceDir: 'south',
        hasBalcony: true,
        landmarkTag: 'royal-jazz',
        seed: 11,
      },

      // === MIDDLE-LEFT BLOCK (X: -28..-11.8, Z: -13.0..-5.0) ===
      {
        x: -14.8,
        z: -9.0,
        w: 5.2,
        d: 7.0,
        floors: 3,
        color: '#e0b063', // corner Creole ochre jazz bistro
        shutterColor: '#1f4937',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        wrapCorner: 'right',
        awningColor: '#7a2530',
        neon: { text: 'JAZZ', glow: '#ff608a' },
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 12,
      },
      {
        x: -20.5,
        z: -9.0,
        w: 5.4,
        d: 6.8,
        floors: 2,
        color: '#e5a394', // blush pink antique townhouse
        shutterColor: '#274254',
        roofStyle: 'terracotta',
        faceDir: 'south',
        hasBalcony: true,
        seed: 13,
      },
      {
        x: -26.0,
        z: -9.0,
        w: 4.8,
        d: 6.8,
        floors: 3,
        color: '#7da8a1', // seafoam turquoise
        shutterColor: '#23332d',
        roofStyle: 'parapet',
        faceDir: 'south',
        hasBalcony: true,
        hasBeads: true,
        seed: 14,
      },

      // === MIDDLE-RIGHT BLOCK (X: +11.8..+28, Z: -13.0..-5.0) ===
      {
        x: 14.8,
        z: -9.0,
        w: 5.2,
        d: 7.0,
        floors: 3,
        color: '#c96f55', // terracotta corner tavern
        shutterColor: '#1e4234',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        wrapCorner: 'left',
        awningColor: '#1a523b',
        neon: { text: 'GUMBO', glow: '#ffc845' },
        hasBeads: true,
        landmarkTag: 'royal-jazz',
        seed: 15,
      },
      {
        x: 20.5,
        z: -9.0,
        w: 5.4,
        d: 6.8,
        floors: 2,
        color: '#ebd5a3', // warm cream Creole bakery
        shutterColor: '#4f2730',
        roofStyle: 'terracotta',
        faceDir: 'south',
        hasBalcony: true,
        seed: 16,
      },
      {
        x: 26.0,
        z: -9.0,
        w: 4.8,
        d: 6.8,
        floors: 3,
        color: '#8fb28c', // sage green gallery
        shutterColor: '#24352a',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        seed: 17,
      },

      // === FRONT OUTER LEFT BLOCK (X: -28.5..-18.6, Z: -1.6..+6.8) ===
      {
        x: -21.2,
        z: 2.5,
        w: 4.6,
        d: 7.8,
        floors: 2,
        color: '#e5be76', // golden Creole corner café
        shutterColor: '#1f4534',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        awningColor: '#235940',
        hasBeads: true,
        seed: 18,
      },
      {
        x: -26.3,
        z: 2.5,
        w: 4.6,
        d: 7.6,
        floors: 3,
        color: '#cf7d6e', // dusky coral townhouse
        shutterColor: '#243447',
        roofStyle: 'parapet',
        faceDir: 'south',
        hasBalcony: true,
        neon: { text: 'MUSIC', glow: '#ff70a6' },
        seed: 19,
      },

      // === FRONT OUTER RIGHT BLOCK (X: +18.6..+28.5, Z: -1.6..+6.8) ===
      {
        x: 21.2,
        z: 2.5,
        w: 4.6,
        d: 7.8,
        floors: 2,
        color: '#7daea8', // river turquoise house
        shutterColor: '#223836',
        roofStyle: 'terracotta',
        faceDir: 'south',
        hasBalcony: true,
        awningColor: '#8c3138',
        hasBeads: true,
        seed: 20,
      },
      {
        x: 26.3,
        z: 2.5,
        w: 4.6,
        d: 7.6,
        floors: 3,
        color: '#e8c488', // warm apricot Creole house
        shutterColor: '#224735',
        roofStyle: 'slate',
        faceDir: 'south',
        hasBalcony: true,
        neon: { text: 'PRALINE', glow: '#ffd666' },
        seed: 21,
      },
    ];
  }

  private createWindowMaterial(seed: number): THREE.MeshStandardMaterial {
    const tones = ['#ffd27d', '#ffbe66', '#ffe4a8', '#ffb35c'];
    const tone = tones[seed % tones.length];
    const w = textures.getWindowGlass(tone, seed + 5);
    const mat = new THREE.MeshStandardMaterial({
      map: w.map,
      emissive: new THREE.Color(tone),
      emissiveMap: w.emissive,
      emissiveIntensity: 0.25,
      roughness: 0.22,
      metalness: 0.14,
    });
    // Vary room brightness slightly so the city looks genuinely lived-in
    const maxGlow = 0.75 + ((seed * 37) % 10) * 0.095;
    this.windowMats.push({ mat, maxGlow, phase: seed * 1.37 });
    return mat;
  }

  private buildTownhouse(spec: TownhouseSpec): THREE.Group {
    const g = new THREE.Group();
    const floorH = 1.48;
    const h = spec.floors * floorH;

    const wallMat = new THREE.MeshStandardMaterial({
      map: textures.getStucco(spec.color, spec.seed),
      roughness: 0.87,
    });
    const shutterMat = new THREE.MeshStandardMaterial({
      color: spec.shutterColor,
      roughness: 0.72,
    });

    // Main stucco building volume
    const body = new THREE.Mesh(new THREE.BoxGeometry(spec.w, h, spec.d), wallMat);
    body.position.y = h * 0.5 + 0.2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Subtle decorative cornice trim under roof
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.16, 0.15, spec.d + 0.16), this.trimMat);
    cornice.position.y = h + 0.2;
    g.add(cornice);

    // Roof silhouette
    if (spec.roofStyle === 'slate' || spec.roofStyle === 'terracotta') {
      const roofCol = spec.roofStyle === 'slate' ? '#586d80' : '#b45c42';
      const roofMat = new THREE.MeshStandardMaterial({
        map: textures.getSlateRoof(roofCol, 3, 2),
        roughness: 0.62,
      });
      const rShape = new THREE.Shape();
      rShape.moveTo(-spec.d * 0.52, 0);
      rShape.lineTo(0, 1.15);
      rShape.lineTo(spec.d * 0.52, 0);
      rShape.closePath();
      const rGeo = new THREE.ExtrudeGeometry(rShape, { depth: spec.w + 0.14, bevelEnabled: false });
      rGeo.rotateY(Math.PI / 2);
      rGeo.translate(-(spec.w + 0.14) * 0.5, 0, 0);
      const roof = new THREE.Mesh(rGeo, roofMat);
      roof.position.y = h + 0.24;
      roof.castShadow = true;
      g.add(roof);

      // Cute brick chimney
      const chimney = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 1.15, 0.42),
        new THREE.MeshStandardMaterial({ color: '#9c4b3a', roughness: 0.85 })
      );
      chimney.position.set(spec.w * 0.25, h + 1.05, -spec.d * 0.18);
      chimney.castShadow = true;
      g.add(chimney);

      // Dormer windows with pitched mini-gable roof caps facing street (+Z)
      const dormerWinMat = this.createWindowMaterial(spec.seed + 50);
      for (const dx of [-spec.w * 0.24, spec.w * 0.24]) {
        const dormer = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.58, 0.56), this.trimMat);
        dormer.position.set(dx, h + 0.55, spec.d * 0.34);
        g.add(dormer);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.32, 4), roofMat);
        cap.rotateY(Math.PI / 4);
        cap.position.set(dx, h + 0.97, spec.d * 0.34);
        g.add(cap);
        const dw = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.4), dormerWinMat);
        dw.position.set(dx, h + 0.55, spec.d * 0.34 + 0.29);
        g.add(dw);
      }
    } else {
      // Stepped Creole parapet roof
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.08, 0.46, 0.26), wallMat);
      parapet.position.set(0, h + 0.44, spec.d * 0.5 - 0.1);
      g.add(parapet);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.2, 0.1, 0.34), this.trimMat);
      cap.position.set(0, h + 0.7, spec.d * 0.5 - 0.1);
      g.add(cap);
    }

    // Front (+Z) & Back (-Z) windows & shutters
    const winMatPrimary = this.createWindowMaterial(spec.seed);
    const winMatSecondary = this.createWindowMaterial(spec.seed + 17);
    const cols = spec.w >= 5.0 ? 3 : 2;
    const colSpacing = spec.w / (cols + 0.4);

    for (let fl = 0; fl < spec.floors; fl++) {
      const wy = 0.2 + fl * floorH + 0.78;
      for (let c = 0; c < cols; c++) {
        const wx = (c - (cols - 1) * 0.5) * colSpacing;
        const wm = (fl + c) % 2 === 0 ? winMatPrimary : winMatSecondary;

        // Street-facing front (+Z)
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.05), wm);
        win.position.set(wx, wy, spec.d * 0.5 + 0.02);
        g.add(win);

        // Louvered wooden shutters (skip on ground floor center door)
        if (!(fl === 0 && c === Math.floor(cols / 2))) {
          for (const s of [-1, 1]) {
            const sh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.05, 0.05), shutterMat);
            sh.position.set(wx + s * 0.42, wy, spec.d * 0.5 + 0.03);
            g.add(sh);
          }
        }

        // Back wall windows (-Z) so orbiting behind the diorama still looks detailed!
        if (fl > 0) {
          const backWin = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.96), wm);
          backWin.position.set(wx, wy, -spec.d * 0.5 - 0.02);
          backWin.rotation.y = Math.PI;
          g.add(backWin);
        }
      }
    }

    // Iconic New Orleans Cast-Iron Balcony Galleries on 2nd (and 3rd) floors
    if (spec.hasBalcony) {
      const balD = 0.76;
      const balW = spec.w - 0.12;
      const floorLevels = spec.floors === 3 ? [1, 2] : [1];

      for (const fl of floorLevels) {
        const by = 0.2 + fl * floorH;
        const deck = new THREE.Mesh(new THREE.BoxGeometry(balW, 0.075, balD), this.ironMat);
        deck.position.set(0, by, spec.d * 0.5 + balD * 0.5);
        deck.castShadow = true;
        g.add(deck);

        const rail = new THREE.Mesh(new THREE.PlaneGeometry(balW, 0.5), this.filigreeMat);
        rail.position.set(0, by + 0.28, spec.d * 0.5 + balD);
        g.add(rail);

        // Side end rails
        for (const sx of [-balW * 0.5, balW * 0.5]) {
          const sr = new THREE.Mesh(new THREE.PlaneGeometry(balD, 0.5), this.filigreeMat);
          sr.position.set(sx, by + 0.28, spec.d * 0.5 + balD * 0.5);
          sr.rotation.y = Math.PI / 2;
          g.add(sr);
        }

        // Hanging emerald ferns & splashes of bougainvillea on 2nd floor gallery!
        if (fl === 1) {
          for (const fx of [-balW * 0.3, balW * 0.3]) {
            const fern = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 1), this.fernMat);
            fern.position.set(fx, by + 0.32, spec.d * 0.5 + balD + 0.06);
            fern.scale.set(1.2, 1.0, 0.85);
            g.add(fern);
            if ((spec.seed + Math.round(fx)) % 2 === 0) {
              const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), this.bougMat);
              bloom.position.set(fx + 0.1, by + 0.42, spec.d * 0.5 + balD + 0.12);
              g.add(bloom);
            }
          }
        }
      }

      // Slender gallery posts running down to sidewalk
      const postH = floorLevels[floorLevels.length - 1] * floorH + 0.55;
      for (const px of [-balW * 0.48, 0, balW * 0.48]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, postH, 6), this.ironMat);
        post.position.set(px, 0.2 + postH * 0.5, spec.d * 0.5 + balD - 0.04);
        post.castShadow = true;
        g.add(post);
      }

      // Wraparound corner gallery for iconic French Quarter corner jazz bistros!
      if (spec.wrapCorner) {
        const sideSign = spec.wrapCorner === 'right' ? 1 : -1;
        const sx = sideSign * (spec.w * 0.5);
        for (const fl of floorLevels) {
          const by = 0.2 + fl * floorH;
          const sDeck = new THREE.Mesh(new THREE.BoxGeometry(balD, 0.075, spec.d * 0.82), this.ironMat);
          sDeck.position.set(sx + sideSign * (balD * 0.5), by, 0.2);
          g.add(sDeck);

          const sRail = new THREE.Mesh(new THREE.PlaneGeometry(spec.d * 0.82, 0.5), this.filigreeMat);
          sRail.position.set(sx + sideSign * balD, by + 0.28, 0.2);
          sRail.rotation.y = Math.PI / 2;
          g.add(sRail);
        }
      }

      // Festive draped Mardi Gras bead strands (purple, gold, emerald!) hanging over railings!
      if (spec.hasBeads) {
        const beadColors = ['#8c38c9', '#f5c73d', '#24a85a'];
        for (let b = 0; b < 3; b++) {
          const beadLoop = new THREE.Mesh(
            new THREE.TorusGeometry(0.16, 0.025, 5, 10, Math.PI),
            new THREE.MeshStandardMaterial({
              color: beadColors[b],
              roughness: 0.25,
              metalness: 0.55,
            })
          );
          beadLoop.rotation.z = Math.PI;
          beadLoop.position.set(-0.9 + b * 0.9, 0.2 + floorH + 0.44, spec.d * 0.5 + balD + 0.04);
          g.add(beadLoop);
        }
      }
    }

    // Striped shopfront awning on select buildings
    if (spec.awningColor) {
      const awningMat = new THREE.MeshStandardMaterial({
        map: textures.getAwningStripes(spec.awningColor, '#f7efdf', 10),
        roughness: 0.78,
        side: THREE.DoubleSide,
      });
      const awning = new THREE.Mesh(new THREE.BoxGeometry(spec.w * 0.72, 0.07, 0.78), awningMat);
      awning.position.set(0, 1.56, spec.d * 0.5 + 0.36);
      awning.rotation.x = 0.35;
      awning.castShadow = true;
      g.add(awning);
    }

    // Glowing vintage projecting neon sign!
    if (spec.neon) {
      const nTex = textures.getNeonSign(spec.neon.text, spec.neon.glow);
      const nMat = new THREE.MeshStandardMaterial({
        map: nTex,
        emissive: new THREE.Color(spec.neon.glow),
        emissiveMap: nTex,
        emissiveIntensity: 0.85,
        roughness: 0.3,
      });
      this.neonMats.push({
        mat: nMat,
        flicker: spec.seed % 3 === 1,
        phase: spec.seed * 2.1,
      });

      const signBox = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.62, 0.14), nMat);
      signBox.position.set(spec.w * 0.32, 0.2 + floorH * 1.45, spec.d * 0.5 + 0.88);
      g.add(signBox);

      // Bracket arm
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.9), this.ironMat);
      arm.position.set(spec.w * 0.32, 0.2 + floorH * 1.45, spec.d * 0.5 + 0.42);
      g.add(arm);
    }

    g.position.set(spec.x, 0, spec.z);
    return g;
  }

  private buildRoyalStreetFestoonLights(): void {
    // Warm overhead café string lights draped gracefully across Royal Street between balconies!
    const wireMat = new THREE.LineBasicMaterial({ color: '#24201c', transparent: true, opacity: 0.65 });
    const bulbGeo = new THREE.SphereGeometry(0.055, 6, 6);

    const anchorXs = [-24, -18, -12, -6, 0, 6, 12, 18, 24];
    for (let i = 0; i < anchorXs.length - 1; i++) {
      const x1 = anchorXs[i];
      const x2 = anchorXs[i + 1];
      const z1 = i % 2 === 0 ? -18.2 : -13.1;
      const z2 = i % 2 === 0 ? -13.1 : -18.2;

      const pts: THREE.Vector3[] = [];
      const steps = 10;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const sag = Math.sin(t * Math.PI) * 0.42;
        const p = new THREE.Vector3(
          THREE.MathUtils.lerp(x1, x2, t),
          3.45 - sag,
          THREE.MathUtils.lerp(z1, z2, t)
        );
        pts.push(p);

        if (s > 0 && s < steps && s % 2 === 0) {
          const bMat = new THREE.MeshBasicMaterial({ color: '#ffe18f' });
          this.stringBulbMats.push(bMat);
          const bulb = new THREE.Mesh(bulbGeo, bMat);
          bulb.position.copy(p);
          this.group.add(bulb);
        }
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      this.group.add(new THREE.Line(lineGeo, wireMat));
    }
  }

  update(ctx: UpdateContext): void {
    const windowGlow = THREE.MathUtils.clamp(ctx.goldenFactor * 0.44 + ctx.nightFactor * 1.05, 0.02, 1.08);
    for (const w of this.windowMats) {
      const subtleBreath = 0.94 + 0.06 * Math.sin(ctx.time * 1.3 + w.phase);
      w.mat.emissiveIntensity = w.maxGlow * windowGlow * subtleBreath;
    }

    // Neon signs come brilliantly alive at Golden Hour & Jazz Night (with tiny authentic neon buzz!)
    const neonBase = THREE.MathUtils.clamp(0.18 + ctx.goldenFactor * 0.85 + ctx.nightFactor * 1.65, 0.15, 1.9);
    for (const n of this.neonMats) {
      let flick = 1.0;
      if (n.flicker && (ctx.nightFactor > 0.3 || ctx.goldenFactor > 0.3)) {
        const wave = Math.sin(ctx.time * 13.0 + n.phase) * Math.sin(ctx.time * 29.0 + n.phase);
        if (wave > 0.93) flick = 0.42;
      }
      n.mat.emissiveIntensity = neonBase * flick;
    }

    // Festoon street string lights
    const bulbColor = new THREE.Color().lerpColors(
      new THREE.Color('#9c917e'),
      new THREE.Color('#ffe182'),
      THREE.MathUtils.clamp(ctx.goldenFactor * 0.72 + ctx.nightFactor * 1.0, 0, 1)
    );
    for (const bm of this.stringBulbMats) {
      bm.color.copy(bulbColor);
    }
  }
}
