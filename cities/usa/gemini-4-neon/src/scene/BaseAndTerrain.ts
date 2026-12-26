import * as THREE from 'three';
import { UpdateContext } from '../types';
import { textures } from './ProceduralTextures';
import { WaterSystem } from './WaterSystem';

export class BaseAndTerrain {
  readonly group = new THREE.Group();
  private wettableMaterials: { mat: THREE.MeshStandardMaterial; baseRoughness: number; wetRoughness: number }[] = [];

  constructor(scene: THREE.Scene) {
    this.buildWalnutPlinth();
    this.buildEarthCutaway();
    this.buildStreetsAndSidewalks();
    this.buildStreetcarTrackBed();
    this.buildMoonwalkWharf();
    this.buildBrassPlaque();
    scene.add(this.group);
  }

  private trackWettable(mat: THREE.MeshStandardMaterial, baseRoughness: number, wetRoughness = 0.16): void {
    mat.roughness = baseRoughness;
    this.wettableMaterials.push({ mat, baseRoughness, wetRoughness });
  }

  private buildWalnutPlinth(): void {
    const walnutTex = textures.getWoodPlanks('#3b2416', '#21120a', 6, 3);
    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughness: 0.42,
      metalness: 0.08,
    });
    const darkWalnutMat = new THREE.MeshStandardMaterial({
      color: '#25150c',
      roughness: 0.36,
      metalness: 0.12,
    });
    const brassTrimMat = new THREE.MeshStandardMaterial({
      color: '#c9a148',
      roughness: 0.3,
      metalness: 0.85,
    });

    // Lower wide stepped plinth foot (centered at Z = +0.8, spanning X: -31.8..+31.8, Z: -25.8..+27.4)
    const foot = new THREE.Mesh(new THREE.BoxGeometry(63.6, 0.72, 53.2), darkWalnutMat);
    foot.position.set(0, -3.08, 0.8);
    foot.receiveShadow = true;
    foot.castShadow = true;
    this.group.add(foot);

    // Main bevelled walnut display tray
    const tray = new THREE.Mesh(new THREE.BoxGeometry(62.2, 0.56, 51.8), walnutMat);
    tray.position.set(0, -2.48, 0.8);
    tray.receiveShadow = true;
    tray.castShadow = true;
    this.group.add(tray);

    // Thin subtle inlaid brass fillet strip around the walnut plinth
    const fillet = new THREE.Mesh(new THREE.BoxGeometry(62.45, 0.07, 52.05), brassTrimMat);
    fillet.position.set(0, -2.72, 0.8);
    this.group.add(fillet);
  }

  private buildEarthCutaway(): void {
    // Rich Louisiana alluvial clay/loam geological cross-section under the land mass (Z: -24.0..+18.6)
    const landDepth = 42.6;
    const landCenterZ = -2.7; // (-24.0 + 18.6) / 2

    // Lower dark bayou clay stratum
    const deepEarthMat = new THREE.MeshStandardMaterial({
      color: '#3e2f24',
      roughness: 0.94,
    });
    const deepBlock = new THREE.Mesh(new THREE.BoxGeometry(60.0, 1.32, landDepth), deepEarthMat);
    deepBlock.position.set(0, -1.56, landCenterZ);
    deepBlock.receiveShadow = true;
    this.group.add(deepBlock);

    // Upper warm sandstone/soil foundation stratum
    const upperEarthMat = new THREE.MeshStandardMaterial({
      color: '#5c4938',
      roughness: 0.92,
    });
    const upperBlock = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.92, landDepth), upperEarthMat);
    upperBlock.position.set(0, -0.46, landCenterZ);
    upperBlock.receiveShadow = true;
    this.group.add(upperBlock);

    // Sub-riverbank masonry retaining wall visible through the translucent water under the wharf
    const wallMat = new THREE.MeshStandardMaterial({
      map: textures.getBrick('#6c5646', '#4a3d33', 16, 2),
      roughness: 0.9,
    });
    const retainingWall = new THREE.Mesh(new THREE.BoxGeometry(60.0, 2.25, 0.45), wallMat);
    retainingWall.position.set(0, -1.12, 18.62);
    this.group.add(retainingWall);
  }

  private buildStreetsAndSidewalks(): void {
    // Base city grade slab (ground level Y = 0.0)
    const baseFlagstoneMat = new THREE.MeshStandardMaterial({
      map: textures.getFlagstone(24, 16),
      roughness: 0.84,
      metalness: 0.04,
    });
    this.trackWettable(baseFlagstoneMat, 0.84, 0.22);

    const citySlab = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.16, 42.6), baseFlagstoneMat);
    citySlab.position.set(0, 0.04, -2.7);
    citySlab.receiveShadow = true;
    this.group.add(citySlab);

    // Cobblestone material for Royal St, Chartres St, St. Peter, St. Ann, Carriage Stand
    const cobbleMat = new THREE.MeshStandardMaterial({
      map: textures.getCobblestone(16, 2),
      roughness: 0.82,
      metalness: 0.06,
    });
    this.trackWettable(cobbleMat, 0.82, 0.14);

    // Royal Street roadway (Z: -17.4..-14.0, center -15.7, width 3.4)
    const royalRoad = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.04, 3.4), cobbleMat);
    royalRoad.position.set(0, 0.11, -15.7);
    royalRoad.receiveShadow = true;
    this.group.add(royalRoad);

    // Chartres Street (Z: -4.8..-2.0, center -3.4, width 2.8)
    const chartresMat = new THREE.MeshStandardMaterial({
      map: textures.getCobblestone(16, 2),
      color: '#d8cfc2',
      roughness: 0.82,
      metalness: 0.05,
    });
    this.trackWettable(chartresMat, 0.82, 0.16);
    const chartresRoad = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.04, 2.8), chartresMat);
    chartresRoad.position.set(0, 0.11, -3.4);
    chartresRoad.receiveShadow = true;
    this.group.add(chartresRoad);

    // Cathedral Pedestrian Flagstone Plaza inlay right in front of St. Louis Cathedral
    const plazaMat = new THREE.MeshStandardMaterial({
      map: textures.getFlagstone(6, 2),
      color: '#e6dcc8',
      roughness: 0.78,
      metalness: 0.04,
    });
    this.trackWettable(plazaMat, 0.78, 0.18);
    const cathedralPlaza = new THREE.Mesh(new THREE.BoxGeometry(19.6, 0.05, 2.7), plazaMat);
    cathedralPlaza.position.set(0, 0.115, -3.4);
    cathedralPlaza.receiveShadow = true;
    this.group.add(cathedralPlaza);

    // Cross streets: St. Peter (X = -10.0), St. Ann (X = +10.0), and subtle outer alleys (X = ±17.6)
    const crossCobbleMat = new THREE.MeshStandardMaterial({
      map: textures.getCobblestone(2, 10),
      roughness: 0.82,
      metalness: 0.06,
    });
    this.trackWettable(crossCobbleMat, 0.82, 0.14);

    for (const xPos of [-10.0, 10.0]) {
      const road = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.045, 22.8), crossCobbleMat);
      road.position.set(xPos, 0.112, -2.7); // runs from Royal (-14.1) to Decatur (+8.7)
      road.receiveShadow = true;
      this.group.add(road);
    }

    // Cozy narrow side alleys between Pontalbas and outer blocks
    for (const xPos of [-17.6, 17.6]) {
      const alley = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.042, 10.6), crossCobbleMat);
      alley.position.set(xPos, 0.112, 2.5);
      alley.receiveShadow = true;
      this.group.add(alley);
    }

    // Jackson Square South Carriage Lane (Z: +7.0..+8.6, center +7.8)
    const carriageLane = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.045, 1.55), cobbleMat);
    carriageLane.position.set(0, 0.112, 7.82);
    carriageLane.receiveShadow = true;
    this.group.add(carriageLane);

    // Decatur Street Main Avenue (Z: +8.6..+12.0, center +10.3, width 3.4)
    const asphaltMat = new THREE.MeshStandardMaterial({
      map: textures.getAsphalt(18, 2),
      roughness: 0.85,
      metalness: 0.05,
    });
    this.trackWettable(asphaltMat, 0.85, 0.14);

    const decaturRoad = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.045, 3.4), asphaltMat);
    decaturRoad.position.set(0, 0.112, 10.3);
    decaturRoad.receiveShadow = true;
    this.group.add(decaturRoad);

    // Crisp dashed golden-yellow centerline down Decatur Street
    const yellowLineMat = new THREE.MeshStandardMaterial({
      color: '#e5b543',
      roughness: 0.65,
    });
    const dashGeo = new THREE.PlaneGeometry(1.15, 0.1);
    dashGeo.rotateX(-Math.PI / 2);
    for (let x = -28.5; x <= 28.5; x += 2.4) {
      // Skip directly inside crosswalk zones
      if (Math.abs(x - -10) < 1.3 || Math.abs(x) < 1.5 || Math.abs(x - 10) < 1.3) continue;
      const dash = new THREE.Mesh(dashGeo, yellowLineMat);
      dash.position.set(x, 0.14, 10.3);
      this.group.add(dash);
    }

    // Crisp white zebra crosswalks across Decatur Street at St. Peter, Jackson Sq Center, St. Ann
    const whitePaintMat = new THREE.MeshStandardMaterial({
      color: '#ebe6da',
      roughness: 0.72,
    });
    const stripeGeo = new THREE.PlaneGeometry(1.25, 0.24);
    stripeGeo.rotateX(-Math.PI / 2);
    for (const cx of [-10.0, 0.0, 10.0]) {
      for (let s = -1.2; s <= 1.21; s += 0.48) {
        const stripe = new THREE.Mesh(stripeGeo, whitePaintMat);
        stripe.position.set(cx, 0.142, 10.3 + s);
        this.group.add(stripe);
      }
    }

    // Raised stone curbs & banquettes (sidewalk islands) for authentic miniature relief
    const curbMat = new THREE.MeshStandardMaterial({
      map: textures.getFlagstone(6, 4),
      color: '#d9d1c3',
      roughness: 0.8,
    });
    this.trackWettable(curbMat, 0.8, 0.22);

    const sidewalkBlocks: [number, number, number, number][] = [
      // [centerX, centerZ, width, depth]
      [0, -20.8, 60.0, 6.8], // Royal St North sidewalk + building pads
      [-20.7, -9.2, 18.6, 8.8], // Middle-left block pad
      [0, -9.2, 17.4, 8.8], // Cathedral block pad
      [20.7, -9.2, 18.6, 8.8], // Middle-right block pad
      [-24.2, 2.5, 11.6, 9.0], // Far-left front block
      [-14.1, 2.5, 5.4, 9.0], // Upper Pontalba pad
      [14.1, 2.5, 5.4, 9.0], // Lower Pontalba pad
      [24.2, 2.5, 11.6, 9.0], // Far-right front block
    ];
    for (const [cx, cz, w, d] of sidewalkBlocks) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), curbMat);
      pad.position.set(cx, 0.16, cz);
      pad.receiveShadow = true;
      this.group.add(pad);
    }

    // Antique cast-iron bollards separating Jackson Square carriage stand from Decatur Street
    const bollardMat = new THREE.MeshStandardMaterial({
      color: '#1f2326',
      roughness: 0.45,
      metalness: 0.65,
    });
    const bollardGeo = new THREE.CylinderGeometry(0.055, 0.075, 0.46, 8);
    const bollardCapGeo = new THREE.SphereGeometry(0.075, 8, 6);
    for (let x = -8.2; x <= 8.2; x += 2.05) {
      if (Math.abs(x) < 1.2) continue; // opening for center crosswalk
      const post = new THREE.Mesh(bollardGeo, bollardMat);
      post.position.set(x, 0.35, 8.58);
      post.castShadow = true;
      this.group.add(post);

      const cap = new THREE.Mesh(bollardCapGeo, bollardMat);
      cap.position.set(x, 0.59, 8.58);
      this.group.add(cap);
    }

    // Riverfront Strip (Z: +12.0..+16.0): Grassy Levee Park on West, Brick Terrace on East
    const grassMat = new THREE.MeshStandardMaterial({
      color: '#4f7a44',
      roughness: 0.92,
      metalness: 0.0,
    });
    const westLevee = new THREE.Mesh(new THREE.BoxGeometry(23.2, 0.24, 4.0), grassMat);
    westLevee.position.set(-18.4, 0.22, 14.0);
    westLevee.receiveShadow = true;
    this.group.add(westLevee);

    // Gentle green turf mound accents in levee park
    const moundGeo = new THREE.CylinderGeometry(3.2, 4.2, 0.28, 16);
    const mound1 = new THREE.Mesh(moundGeo, grassMat);
    mound1.position.set(-22.5, 0.36, 13.9);
    mound1.scale.set(1.4, 1, 0.42);
    mound1.receiveShadow = true;
    this.group.add(mound1);

    // Brick promenade terrace for Café du Monde & French Market (X: +6.8..+30.0)
    const brickPlazaMat = new THREE.MeshStandardMaterial({
      map: textures.getBrick('#a5644e', '#cbbba6', 10, 3),
      roughness: 0.84,
    });
    this.trackWettable(brickPlazaMat, 0.84, 0.2);
    const eastTerrace = new THREE.Mesh(new THREE.BoxGeometry(23.2, 0.22, 4.0), brickPlazaMat);
    eastTerrace.position.set(18.4, 0.21, 14.0);
    eastTerrace.receiveShadow = true;
    this.group.add(eastTerrace);

    // Center base pad under Washington Artillery Park
    const centerPad = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.22, 4.0), curbMat);
    centerPad.position.set(0, 0.21, 14.0);
    centerPad.receiveShadow = true;
    this.group.add(centerPad);
  }

  private buildStreetcarTrackBed(): void {
    // Dedicated Riverfront Streetcar Line along Z = 16.7 (X: -30..+30)
    const ballastMat = new THREE.MeshStandardMaterial({
      color: '#6b655c',
      roughness: 0.94,
    });
    const ballast = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.16, 1.45), ballastMat);
    ballast.position.set(0, 0.18, 16.7);
    ballast.receiveShadow = true;
    this.group.add(ballast);

    // Wooden railroad ties using InstancedMesh for ultra-crisp 60fps geometry
    const tieCount = 120;
    const tieGeo = new THREE.BoxGeometry(0.14, 0.06, 0.98);
    const tieMat = new THREE.MeshStandardMaterial({ color: '#4c3828', roughness: 0.9 });
    const ties = new THREE.InstancedMesh(tieGeo, tieMat, tieCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tieCount; i++) {
      const x = -29.75 + i * 0.5;
      dummy.position.set(x, 0.27, 16.7);
      dummy.updateMatrix();
      ties.setMatrixAt(i, dummy.matrix);
    }
    ties.receiveShadow = true;
    this.group.add(ties);

    // Twin gleaming steel rails
    const railMat = new THREE.MeshStandardMaterial({
      color: '#c2c7cc',
      roughness: 0.28,
      metalness: 0.88,
    });
    for (const rz of [16.4, 17.0]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.065, 0.055), railMat);
      rail.position.set(0, 0.32, rz);
      this.group.add(rail);
    }

    // Historic New Orleans dark-green cast-iron catenary poles & overhead wire
    const poleMat = new THREE.MeshStandardMaterial({
      color: '#1e352a',
      roughness: 0.42,
      metalness: 0.65,
    });
    const wireMat = new THREE.MeshStandardMaterial({
      color: '#2d3136',
      roughness: 0.5,
      metalness: 0.7,
    });

    const poleGeo = new THREE.CylinderGeometry(0.045, 0.075, 2.75, 8);
    const armGeo = new THREE.BoxGeometry(0.05, 0.05, 0.95);
    const poleXs = [-27, -19.5, -12, -4.5, 3, 10.5, 18, 25.5];
    for (const px of poleXs) {
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(px, 1.56, 15.96);
      pole.castShadow = true;
      this.group.add(pole);

      const arm = new THREE.Mesh(armGeo, poleMat);
      arm.position.set(px, 2.76, 16.42);
      this.group.add(arm);

      // Decorative curved iron scroll bracket
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.55), poleMat);
      brace.position.set(px, 2.58, 16.22);
      brace.rotation.x = 0.58;
      this.group.add(brace);
    }

    // Overhead contact wire
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 60.0, 6), wireMat);
    wire.rotation.z = Math.PI / 2;
    wire.position.set(0, 2.72, 16.7);
    this.group.add(wire);

    // Charming little wooden Streetcar Passenger Stop Shelter near Café du Monde (X = +12.5)
    const shelter = new THREE.Group();
    const shelterWood = new THREE.MeshStandardMaterial({ color: '#244736', roughness: 0.6 });
    const shelterRoofMat = new THREE.MeshStandardMaterial({ color: '#394c57', roughness: 0.7 });
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.14, 0.85),
      new THREE.MeshStandardMaterial({ color: '#9c9284', roughness: 0.85 })
    );
    platform.position.set(0, 0.25, 0);
    shelter.add(platform);

    for (const sx of [-1.35, 1.35]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.25, 6), shelterWood);
      post.position.set(sx, 0.92, -0.25);
      post.castShadow = true;
      shelter.add(post);
    }
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.09, 0.9), shelterRoofMat);
    canopy.position.set(0, 1.55, -0.05);
    canopy.rotation.x = 0.14;
    canopy.castShadow = true;
    shelter.add(canopy);

    const stopSign = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.24, 0.05),
      new THREE.MeshStandardMaterial({
        map: textures.getSign('streetcar_stop', 'STREETCAR STOP', 'FRENCH MARKET', '#18422e', '#f8ebd0', '#d8ae4e', 256, 80),
        roughness: 0.45,
      })
    );
    stopSign.position.set(0, 1.35, 0.32);
    shelter.add(stopSign);

    shelter.position.set(12.2, 0, 15.82);
    this.group.add(shelter);
  }

  private buildMoonwalkWharf(): void {
    // Weathered cypress plank Moonwalk boardwalk along Z: +17.4..+18.8
    const deckTex = textures.getWoodPlanks('#886649', '#573c26', 22, 2);
    const deckMat = new THREE.MeshStandardMaterial({
      map: deckTex,
      roughness: 0.86,
    });
    this.trackWettable(deckMat, 0.86, 0.25);

    const boardwalk = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.18, 1.5), deckMat);
    boardwalk.position.set(0, 0.34, 18.12);
    boardwalk.receiveShadow = true;
    boardwalk.castShadow = true;
    this.group.add(boardwalk);

    // Heavy wharf apron & submerged timber pilings plunging down into the Mississippi riverbed
    const pilingMat = new THREE.MeshStandardMaterial({
      color: '#423022',
      roughness: 0.92,
    });
    const pilingGeo = new THREE.CylinderGeometry(0.11, 0.13, 2.85, 8);
    for (let x = -29.0; x <= 29.0; x += 2.35) {
      const piling = new THREE.Mesh(pilingGeo, pilingMat);
      piling.position.set(x, -0.78, 18.82);
      piling.castShadow = true;
      this.group.add(piling);
    }

    // Horizontal wharf timber fender beam right above the waterline
    const fender = new THREE.Mesh(new THREE.BoxGeometry(60.0, 0.18, 0.16), pilingMat);
    fender.position.set(0, 0.16, 18.86);
    this.group.add(fender);

    // Classic cast-iron riverfront safety railing along the Moonwalk edge (with scenic openings)
    const railMat = new THREE.MeshStandardMaterial({
      color: '#20262a',
      roughness: 0.45,
      metalness: 0.65,
    });
    const postGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.62, 6);
    for (let x = -29.2; x <= 29.2; x += 2.0) {
      // Leave a boat-dock opening near X = -18..-15
      if (x > -18.2 && x < -14.8) continue;
      const post = new THREE.Mesh(postGeo, railMat);
      post.position.set(x, 0.72, 18.78);
      this.group.add(post);
    }

    // Rail bars left & right of boat landing opening
    const addRailSpan = (xStart: number, xEnd: number) => {
      const len = xEnd - xStart;
      const cx = (xStart + xEnd) * 0.5;
      for (const ry of [0.98, 0.72]) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.035, 0.04), railMat);
        bar.position.set(cx, ry, 18.78);
        this.group.add(bar);
      }
    };
    addRailSpan(-29.2, -18.4);
    addRailSpan(-14.6, 29.2);

    // Heavy riverboat mooring bollards along the timber edge
    const bollardMat = new THREE.MeshStandardMaterial({
      color: '#1b1d20',
      roughness: 0.4,
      metalness: 0.75,
    });
    for (const bx of [-22, -14.2, -6, 6, 15, 23]) {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.34, 8), bollardMat);
      base.position.set(bx, 0.56, 18.62);
      this.group.add(base);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.08, 8), bollardMat);
      top.position.set(bx, 0.74, 18.62);
      this.group.add(top);
    }

    // Small wooden floating pier & steps on west wharf (X = -16.5) for moored skiff
    const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 1.35), deckMat);
    pierDeck.position.set(-16.5, WaterSystem.WATER_Y + 0.22, 19.45);
    pierDeck.receiveShadow = true;
    this.group.add(pierDeck);

    // Wooden ramp from boardwalk down to pier
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 1.45), deckMat);
    ramp.position.set(-16.5, 0.05, 18.92);
    ramp.rotation.x = 0.45;
    this.group.add(ramp);

    // 4 short pier pilings
    for (const [px, pz] of [
      [-17.95, 20.0],
      [-15.05, 20.0],
    ]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 2.5, 8), pilingMat);
      p.position.set(px, -0.9, pz);
      this.group.add(p);
    }
  }

  private buildBrassPlaque(): void {
    const plaqueFrameMat = new THREE.MeshStandardMaterial({
      color: '#2a180d',
      roughness: 0.38,
      metalness: 0.15,
    });
    const plaqueTex = textures.getBrassPlaque();
    const brassFaceMat = new THREE.MeshStandardMaterial({
      map: plaqueTex,
      roughness: 0.28,
      metalness: 0.78,
    });

    const plaqueGroup = new THREE.Group();
    const backing = new THREE.Mesh(new THREE.BoxGeometry(8.9, 1.04, 0.18), plaqueFrameMat);
    plaqueGroup.add(backing);

    const face = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 0.88), brassFaceMat);
    face.position.z = 0.095;
    plaqueGroup.add(face);

    // Mount proudly on the front walnut bevel directly facing the viewer
    plaqueGroup.position.set(0, -2.76, 27.36);
    plaqueGroup.rotation.x = -0.34;
    this.group.add(plaqueGroup);
  }

  update(ctx: UpdateContext): void {
    // Glistening wet cobblestones, flagstones, asphalt, and wooden boardwalk during Bayou Sunshower
    for (const item of this.wettableMaterials) {
      item.mat.roughness = THREE.MathUtils.lerp(item.baseRoughness, item.wetRoughness, ctx.rainFactor);
      item.mat.metalness = THREE.MathUtils.lerp(0.05, 0.22, ctx.rainFactor);
    }
  }
}
