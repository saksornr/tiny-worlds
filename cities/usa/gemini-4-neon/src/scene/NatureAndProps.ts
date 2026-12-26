import * as THREE from 'three';
import { UpdateContext } from '../types';
import { textures } from './ProceduralTextures';

interface SwayItem {
  obj: THREE.Object3D;
  baseRotZ: number;
  baseRotX: number;
  amp: number;
  speed: number;
  phase: number;
}

interface LampFlame {
  mesh: THREE.Mesh;
  halo: THREE.Sprite;
  phase: number;
}

export class NatureAndProps {
  readonly group = new THREE.Group();
  private swayItems: SwayItem[] = [];
  private flames: LampFlame[] = [];
  private streetLights: { light: THREE.PointLight; baseIntensity: number }[] = [];

  private barkMat = new THREE.MeshStandardMaterial({ color: '#563f2c', roughness: 0.92 });
  private mossMat = new THREE.MeshStandardMaterial({
    color: '#9db594',
    roughness: 0.94,
    side: THREE.DoubleSide,
  });
  private ironMat = new THREE.MeshStandardMaterial({ color: '#191e22', roughness: 0.42, metalness: 0.68 });
  private woodBenchMat = new THREE.MeshStandardMaterial({ color: '#274f3b', roughness: 0.72 });

  constructor(scene: THREE.Scene) {
    this.buildTreesAndFlora();
    this.buildGasStreetlamps();
    this.buildStreetSigns();
    this.buildBenchesAndStreetFurniture();
    this.buildArtistsEasels();
    scene.add(this.group);
  }

  private buildLiveOak(x: number, z: number, scale = 1.0, seed = 1): void {
    const tree = new THREE.Group();

    // Sculpted gnarled main trunk with root flare
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.38, 1.38, 8), this.barkMat);
    trunk.position.y = 0.78;
    trunk.rotation.z = Math.sin(seed * 2.1) * 0.08;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    tree.add(trunk);

    // Four spreading gnarled Live Oak limbs + rich handcrafted multi-cluster foliage crown!
    const limbAngles = [0.25 + seed, 1.85 + seed, 3.4 + seed, 5.0 + seed];
    const leafColors = ['#356137', '#487640', '#2b522f', '#578548', '#3c6b3a'];
    const clusterGeo = new THREE.IcosahedronGeometry(0.54, 0); // crisp handcrafted miniature facets!

    const canopyGroup = new THREE.Group();
    canopyGroup.position.y = 1.42;
    tree.add(canopyGroup);

    limbAngles.forEach((a, idx) => {
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.15, 1.22, 6), this.barkMat);
      limb.position.set(Math.cos(a) * 0.45, 0.24, Math.sin(a) * 0.45);
      limb.rotation.z = -Math.cos(a) * 0.78;
      limb.rotation.x = Math.sin(a) * 0.78;
      limb.castShadow = true;
      canopyGroup.add(limb);

      // Pair of overlapping faceted foliage puffs on each bough
      for (let p = 0; p < 2; p++) {
        const mat = new THREE.MeshStandardMaterial({
          color: leafColors[(idx * 2 + p + Math.floor(seed * 3)) % leafColors.length],
          roughness: 0.88,
          flatShading: true,
        });
        const puff = new THREE.Mesh(clusterGeo, mat);
        const rad = p === 0 ? 0.88 : 1.24;
        const pa = a + (p === 0 ? -0.18 : 0.22);
        puff.position.set(Math.cos(pa) * rad, 0.68 + p * 0.16 + (idx % 2) * 0.1, Math.sin(pa) * rad);
        puff.scale.set(1.22 - p * 0.22, 0.72, 1.15 - p * 0.18);
        puff.rotation.set(seed + idx, pa, p * 0.5);
        puff.castShadow = true;
        puff.receiveShadow = true;
        canopyGroup.add(puff);
      }

      // UNMISTAKABLE LOUISIANA SPANISH MOSS tendrils draping visibly from live oak boughs!
      for (let m = 0; m < 2; m++) {
        const ma = a + (m - 0.5) * 0.45;
        const mr = 0.84 + m * 0.34;
        const mossPivot = new THREE.Group();
        mossPivot.position.set(Math.cos(ma) * mr, 0.48, Math.sin(ma) * mr);

        const mossMesh = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.92, 5), this.mossMat);
        mossMesh.rotation.x = Math.PI;
        mossMesh.position.y = -0.44;
        mossMesh.scale.set(0.92, 1.0, 0.7);
        mossPivot.add(mossMesh);

        const wisp = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.62, 5), this.mossMat);
        wisp.rotation.x = Math.PI;
        wisp.position.set(0.08, -0.68, 0.04);
        mossPivot.add(wisp);

        canopyGroup.add(mossPivot);
        this.swayItems.push({
          obj: mossPivot,
          baseRotZ: 0,
          baseRotX: 0,
          amp: 0.15,
          speed: 1.55 + m * 0.3,
          phase: seed * 3.1 + idx + m,
        });
      }
    });

    // Multi-tiered dappled central upper crown
    const crownSpecs: [number, number, number, number, string][] = [
      [0, 1.16, 0, 1.28, '#41703d'],
      [-0.45, 1.02, 0.32, 0.92, '#538246'],
      [0.48, 1.04, -0.28, 0.94, '#366337'],
    ];
    for (const [cx, cy, cz, cs, hex] of crownSpecs) {
      const crown = new THREE.Mesh(
        clusterGeo,
        new THREE.MeshStandardMaterial({ color: hex, roughness: 0.88, flatShading: true })
      );
      crown.position.set(cx, cy, cz);
      crown.scale.set(cs * 1.18, cs * 0.72, cs * 1.12);
      crown.rotation.y = cx * 2.5 + seed;
      crown.castShadow = true;
      crown.receiveShadow = true;
      canopyGroup.add(crown);
    }

    this.swayItems.push({
      obj: canopyGroup,
      baseRotZ: 0,
      baseRotX: 0,
      amp: 0.028,
      speed: 0.95,
      phase: seed * 1.9,
    });

    tree.position.set(x, 0.2, z);
    tree.scale.setScalar(scale);
    this.group.add(tree);
  }

  private buildSabalPalm(x: number, z: number, height = 2.6, seed = 1): void {
    const palm = new THREE.Group();
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#78624d', roughness: 0.92 });
    const frondMat = new THREE.MeshStandardMaterial({
      color: '#43753d',
      roughness: 0.78,
      side: THREE.DoubleSide,
    });

    // Gently curving ringed palm trunk
    const segs = 5;
    let curX = 0;
    let curY = 0;
    const curveDir = Math.sin(seed * 3.7) * 0.12;
    for (let i = 0; i < segs; i++) {
      const sh = height / segs;
      const rTop = 0.085 - i * 0.008;
      const rBot = 0.115 - i * 0.008;
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, sh + 0.04, 7), trunkMat);
      seg.position.set(curX, curY + sh * 0.5, 0);
      seg.rotation.z = -curveDir * (i + 1) * 0.3;
      seg.castShadow = true;
      palm.add(seg);
      curX += Math.sin(curveDir * (i + 1) * 0.3) * sh;
      curY += sh;
    }

    const crown = new THREE.Group();
    crown.position.set(curX, curY, 0);
    palm.add(crown);

    const frondCount = 9;
    for (let i = 0; i < frondCount; i++) {
      const a = (i / frondCount) * Math.PI * 2 + seed;
      const frondGroup = new THREE.Group();
      frondGroup.rotation.y = a;

      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.15, 4), frondMat);
      blade.scale.set(0.45, 1.0, 0.15);
      blade.position.set(0, 0.18, 0.48);
      blade.rotation.x = 1.12 + (i % 2) * 0.24;
      blade.castShadow = true;
      frondGroup.add(blade);

      crown.add(frondGroup);
    }

    this.swayItems.push({
      obj: crown,
      baseRotZ: 0,
      baseRotX: 0,
      amp: 0.075,
      speed: 1.45,
      phase: seed * 2.7,
    });

    palm.position.set(x, 0.2, z);
    this.group.add(palm);
  }

  private buildFloweringTree(x: number, z: number, bloomHex: string, scale = 0.85, seed = 1): void {
    const t = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 1.0, 6), this.barkMat);
    trunk.position.y = 0.5;
    trunk.castShadow = true;
    t.add(trunk);

    const canopy = new THREE.Group();
    canopy.position.y = 1.15;
    t.add(canopy);

    const foliageMat = new THREE.MeshStandardMaterial({ color: '#396b3d', roughness: 0.85 });
    const bloomMat = new THREE.MeshStandardMaterial({ color: bloomHex, roughness: 0.78 });

    const offsets: [number, number, number, number][] = [
      [0, 0.25, 0, 0.65],
      [-0.4, 0.05, 0.25, 0.48],
      [0.42, 0.08, -0.22, 0.5],
      [0.05, 0.1, 0.42, 0.44],
    ];
    for (const [ox, oy, oz, r] of offsets) {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), foliageMat);
      leaf.position.set(ox, oy, oz);
      leaf.castShadow = true;
      canopy.add(leaf);

      const blossom = new THREE.Mesh(new THREE.DodecahedronGeometry(r * 0.56, 0), bloomMat);
      blossom.position.set(ox * 1.18, oy + 0.22, oz * 1.18);
      canopy.add(blossom);
    }

    this.swayItems.push({
      obj: canopy,
      baseRotZ: 0,
      baseRotX: 0,
      amp: 0.045,
      speed: 1.2,
      phase: seed * 4.1,
    });

    t.position.set(x, 0.2, z);
    t.scale.setScalar(scale);
    this.group.add(t);
  }

  private buildTreesAndFlora(): void {
    // 4 Majestic Live Oaks anchoring the 4 corners of Jackson Square!
    this.buildLiveOak(-5.8, -0.1, 1.08, 1);
    this.buildLiveOak(5.8, -0.1, 1.05, 2);
    this.buildLiveOak(-5.8, 5.1, 1.12, 3);
    this.buildLiveOak(5.8, 5.1, 1.08, 4);

    // Majestic Live Oaks in the West Levee Park & Cathedral St. Anthony's Garden!
    this.buildLiveOak(-24.8, 14.1, 1.18, 5);
    this.buildLiveOak(-19.8, 13.8, 1.02, 6);
    this.buildLiveOak(-10.2, 14.1, 1.06, 7);
    this.buildLiveOak(-2.4, -12.6, 0.92, 8);
    this.buildLiveOak(2.4, -12.6, 0.92, 9);

    // Stately Louisiana Sabal Palms around Jackson Square, Artillery Park, Café du Monde & Levee
    const palms: [number, number, number][] = [
      [-2.7, -0.6, 2.8],
      [2.7, -0.6, 2.7],
      [-2.7, 5.6, 2.6],
      [2.7, 5.6, 2.85],
      [-7.2, 13.6, 3.0],
      [7.1, 13.5, 2.95],
      [18.8, 13.5, 2.75],
      [28.6, 13.8, 2.8],
      [-27.8, 13.6, 2.6],
      [-12.2, 13.5, 2.55],
      [-17.6, -1.0, 2.45],
      [17.6, -1.0, 2.5],
      [-8.5, -12.4, 2.6],
      [8.5, -12.4, 2.6],
    ];
    palms.forEach(([px, pz, ph], idx) => this.buildSabalPalm(px, pz, ph, idx + 1));

    // Flowering Creamy-White Southern Magnolias & Rosy Pink Crepe Myrtles!
    this.buildFloweringTree(-3.4, 2.5, '#f490b0', 0.72, 1); // Crepe Myrtle in Jackson Square
    this.buildFloweringTree(3.4, 2.5, '#f490b0', 0.72, 2);
    this.buildFloweringTree(-12.6, 14.8, '#fff7e6', 0.86, 3); // Magnolia by gazebo
    this.buildFloweringTree(-22.2, 14.6, '#f285a8', 0.82, 4);
    this.buildFloweringTree(-5.2, 13.0, '#fff7e6', 0.68, 5); // Artillery park magnolia
    this.buildFloweringTree(5.2, 13.0, '#fff7e6', 0.68, 6);
    this.buildFloweringTree(-17.6, 6.2, '#f28ca8', 0.74, 7);
    this.buildFloweringTree(17.6, 6.2, '#f28ca8', 0.74, 8);
  }

  private buildGasStreetlamps(): void {
    const postGeo = new THREE.CylinderGeometry(0.032, 0.058, 1.72, 6);
    const lanternGeo = new THREE.CylinderGeometry(0.11, 0.075, 0.24, 6);
    const capGeo = new THREE.ConeGeometry(0.14, 0.14, 6);
    const flameGeo = new THREE.SphereGeometry(0.055, 6, 6);

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#ffe5a3',
      transparent: true,
      opacity: 0.48,
      roughness: 0.2,
    });
    const glowTex = textures.getSoftGlow();

    // 28 Iconic French Quarter gas streetlamps framing every promenade & street!
    const lampCoords: [number, number][] = [
      // Royal Street
      [-22, -17.55],
      [-14, -17.55],
      [-6, -17.55],
      [2, -17.55],
      [10, -17.55],
      [18, -17.55],
      [-18, -13.85],
      [-2, -13.85],
      [14, -13.85],
      // Cathedral Plaza & Chartres St
      [-8.2, -4.65],
      [-3.8, -4.65],
      [3.8, -4.65],
      [8.2, -4.65],
      // Jackson Square inner plaza corners
      [-2.1, 0.4],
      [2.1, 0.4],
      [-2.1, 4.6],
      [2.1, 4.6],
      // St. Peter & St. Ann corners
      [-8.7, 7.1],
      [8.7, 7.1],
      // Decatur Street & Riverfront Promenade
      [-20, 12.1],
      [-11, 12.1],
      [-4.2, 12.1],
      [4.2, 12.1],
      [19.2, 12.1],
      // Moonwalk Riverfront Boardwalk
      [-21, 17.55],
      [-9, 17.55],
      [3, 17.55],
      [15, 17.55],
      [25, 17.55],
    ];

    lampCoords.forEach(([lx, lz], idx) => {
      const lamp = new THREE.Group();
      const post = new THREE.Mesh(postGeo, this.ironMat);
      post.position.y = 0.96;
      post.castShadow = true;
      lamp.add(post);

      const lantern = new THREE.Mesh(lanternGeo, glassMat);
      lantern.position.y = 1.92;
      lamp.add(lantern);

      const cap = new THREE.Mesh(capGeo, this.ironMat);
      cap.position.y = 2.1;
      lamp.add(cap);

      const flameMat = new THREE.MeshBasicMaterial({ color: '#ffcb6b' });
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.y = 1.91;
      lamp.add(flame);

      const haloMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: '#ffbe55',
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.y = 1.92;
      halo.scale.set(1.15, 1.15, 1);
      lamp.add(halo);

      lamp.position.set(lx, 0.16, lz);
      this.group.add(lamp);

      this.flames.push({ mesh: flame, halo, phase: idx * 1.37 });
    });

    // Strategic pooled real PointLights for lush golden pools at Golden Hour & Jazz Night (fast 60fps!)
    const poolCoords: [number, number, number, number, string][] = [
      [0, 3.6, 2.5, 16, '#ffb85c'], // Jackson Square warm glow
      [0, 3.8, -4.6, 15, '#ffbe66'], // Cathedral Plaza & Jazz Trio
      [-10, 3.6, -15.6, 16, '#ff9854'], // Royal St West Jazz & Second Line
      [10, 3.6, -15.6, 16, '#ffae54'], // Royal St East
      [13.2, 2.8, 13.9, 14, '#ffd27a'], // Café du Monde warm hospitality glow
      [-6, 3.2, 17.5, 16, '#ffb95c'], // Moonwalk & Riverfront
    ];
    for (const [x, y, z, dist, col] of poolCoords) {
      const pl = new THREE.PointLight(col, 0, dist, 1.6);
      pl.position.set(x, y, z);
      this.group.add(pl);
      this.streetLights.push({ light: pl, baseIntensity: 18 });
    }
  }

  private buildStreetSigns(): void {
    const signConfigs: [number, number, string, string][] = [
      [-11.3, -13.6, 'ROYAL ST', 'ST. PETER'],
      [11.3, -13.6, 'ROYAL ST', 'ST. ANN'],
      [-11.3, -2.0, 'CHARTRES ST', 'ST. PETER'],
      [11.3, 8.35, 'DECATUR ST', 'ST. ANN'],
      [-11.3, 8.35, 'DECATUR ST', 'ST. PETER'],
    ];

    for (const [sx, sz, nameA, nameB] of signConfigs) {
      const g = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.65, 6), this.ironMat);
      pole.position.y = 0.94;
      g.add(pole);

      const bladeA = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.16, 0.03),
        new THREE.MeshStandardMaterial({
          map: textures.getSign(`st_${nameA}`, nameA, null, '#15442d', '#ffffff', '#e6d8b5', 256, 64),
          roughness: 0.45,
        })
      );
      bladeA.position.y = 1.66;
      g.add(bladeA);

      const bladeB = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.16, 0.03),
        new THREE.MeshStandardMaterial({
          map: textures.getSign(`st_${nameB}`, nameB, null, '#15442d', '#ffffff', '#e6d8b5', 256, 64),
          roughness: 0.45,
        })
      );
      bladeB.position.y = 1.5;
      bladeB.rotation.y = Math.PI / 2;
      g.add(bladeB);

      g.position.set(sx, 0.16, sz);
      this.group.add(g);
    }
  }

  private buildBenchesAndStreetFurniture(): void {
    // Classic French Quarter green wooden benches with cast-iron legs
    const makeBench = (x: number, y: number, z: number, rotY: number) => {
      const b = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 0.28), this.woodBenchMat);
      seat.position.y = 0.28;
      seat.castShadow = true;
      b.add(seat);

      const back = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.26, 0.045), this.woodBenchMat);
      back.position.set(0, 0.44, -0.12);
      back.rotation.x = -0.16;
      back.castShadow = true;
      b.add(back);

      for (const lx of [-0.36, 0.36]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.26), this.ironMat);
        leg.position.set(lx, 0.14, 0);
        b.add(leg);
      }
      b.position.set(x, y, z);
      b.rotation.y = rotY;
      this.group.add(b);
    };

    // Jackson Square benches facing monument
    makeBench(-2.3, 0.28, 2.5, Math.PI / 2);
    makeBench(2.3, 0.28, 2.5, -Math.PI / 2);
    makeBench(0, 0.28, 0.15, 0);
    makeBench(0, 0.28, 4.85, Math.PI);

    // Moonwalk riverfront benches facing the Mississippi River!
    for (const bx of [-24, -12, -4, 4, 10, 20, 26]) {
      makeBench(bx, 0.42, 17.65, 0);
    }

    // Classic New Orleans red fire hydrants & blue USPS mailboxes at key corners!
    const hydrantMat = new THREE.MeshStandardMaterial({ color: '#c4312b', roughness: 0.45, metalness: 0.35 });
    const mailboxMat = new THREE.MeshStandardMaterial({ color: '#214d8a', roughness: 0.42, metalness: 0.45 });

    for (const [hx, hz] of [
      [-11.6, 8.2],
      [11.6, 8.2],
      [-11.5, -13.5],
      [18.2, 8.2],
    ]) {
      const hyd = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 0.34, 8), hydrantMat);
      hyd.position.set(hx, 0.36, hz);
      hyd.castShadow = true;
      this.group.add(hyd);
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.072, 8, 6), hydrantMat);
      top.position.set(hx, 0.54, hz);
      this.group.add(top);
    }

    for (const [mx, mz] of [
      [-11.6, -4.4],
      [11.6, 7.6],
    ]) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.22), mailboxMat);
      box.position.set(mx, 0.44, mz);
      box.castShadow = true;
      this.group.add(box);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 8), mailboxMat);
      roof.rotation.z = Math.PI / 2;
      roof.position.set(mx, 0.65, mz);
      this.group.add(roof);
    }
  }

  private buildArtistsEasels(): void {
    // 3 charming Jackson Square outdoor painters' wooden easels on Cathedral Plaza & Square walk!
    const woodMat = new THREE.MeshStandardMaterial({ color: '#7a5230', roughness: 0.75 });
    const easelSpots: [number, number, number, number][] = [
      [-5.2, -2.55, 0.25, 0],
      [5.4, -2.55, -0.3, 1],
      [-7.6, -2.5, 0.18, 2],
    ];

    for (const [ex, ez, rotY, variant] of easelSpots) {
      const e = new THREE.Group();
      for (const lx of [-0.14, 0.14]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.82, 0.03), woodMat);
        leg.position.set(lx, 0.4, 0.06);
        leg.rotation.x = -0.18;
        e.add(leg);
      }
      const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.8, 0.03), woodMat);
      backLeg.position.set(0, 0.39, -0.14);
      backLeg.rotation.x = 0.25;
      e.add(backLeg);

      const canvas = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.48, 0.03),
        new THREE.MeshStandardMaterial({ map: textures.getMiniPainting(variant + 4), roughness: 0.55 })
      );
      canvas.position.set(0, 0.58, 0.06);
      canvas.rotation.x = -0.18;
      canvas.castShadow = true;
      e.add(canvas);

      e.position.set(ex, 0.14, ez);
      e.rotation.y = rotY;
      this.group.add(e);
    }
  }

  update(ctx: UpdateContext): void {
    // Gentle Louisiana breeze swaying live oaks, palms, Spanish moss & magnolias (stronger in sunshower!)
    const windMult = 1.0 + ctx.rainFactor * 0.9;
    for (const s of this.swayItems) {
      const wave = Math.sin(ctx.time * s.speed + s.phase) * s.amp * windMult;
      const wave2 = Math.cos(ctx.time * s.speed * 0.72 + s.phase * 1.4) * s.amp * 0.55 * windMult;
      s.obj.rotation.z = s.baseRotZ + wave;
      s.obj.rotation.x = s.baseRotX + wave2;
    }

    // Authentic flickering French Quarter gas lamp flames!
    const lampVisibility = THREE.MathUtils.clamp(ctx.goldenFactor * 0.72 + ctx.nightFactor * 1.1, 0.0, 1.05);
    for (const f of this.flames) {
      const flicker =
        0.88 +
        0.12 * Math.sin(ctx.time * 9.5 + f.phase) * Math.cos(ctx.time * 5.2 + f.phase * 1.7);
      f.mesh.visible = lampVisibility > 0.08;
      f.mesh.scale.set(0.85, 1.15 * flicker, 0.85);
      (f.halo.material as THREE.SpriteMaterial).opacity = lampVisibility * 0.62 * flicker;
      const haloScale = (0.75 + lampVisibility * 0.65) * (0.94 + 0.06 * flicker);
      f.halo.scale.set(haloScale, haloScale, 1);
    }

    // Smoothly warm up the pooled PointLights at Golden Hour & Jazz Night
    const lightPower = ctx.goldenFactor * 0.35 + ctx.nightFactor * 1.0;
    for (const sl of this.streetLights) {
      sl.light.intensity = sl.baseIntensity * lightPower;
    }
  }
}
