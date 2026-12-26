import * as THREE from 'three';
import { createRng, ROAD_Y, riverNorthZ } from '../core/terrain.js';

// Helper to create a curved upturned Bayu flying-eave tiled roof (飞檐)
function createBayuRoof(width, depth, height, roofMat, trimMat, ridgeMat, { curved = true, hip = true } = {}) {
  const grp = new THREE.Group();
  const segX = 16;
  const segZ = 8;
  const geo = new THREE.BoxGeometry(width, height, depth, segX, 1, segZ);
  const pos = geo.attributes.position;
  const hw = width * 0.5;
  const hd = depth * 0.5;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const nx = x / hw; // -1..1
    const nz = z / hd; // -1..1
    const edgeZ = Math.abs(nz);
    const edgeX = Math.abs(nx);

    if (y > 0) {
      // Slope downward toward front/back eaves with concave traditional sweep
      const slopeZ = hip ? Math.pow(edgeZ, 0.85) : edgeZ;
      y = height * 0.5 * (1 - slopeZ * 0.92);
      if (hip) {
        // Gentle hip taper at gable ends
        const taper = Math.max(0, edgeX - 0.65) / 0.35;
        y -= taper * height * 0.38 * (1 - edgeZ * 0.35);
      }
      // Subtle upturned dragon-horn eaves at corners!
      if (curved) {
        const corner = Math.pow(edgeX, 2.2) * Math.pow(edgeZ, 1.8);
        y += corner * height * 0.62;
        x += Math.sign(nx) * corner * 0.22;
        z += Math.sign(nz) * corner * 0.22;
      }
    } else {
      // Slightly hollow/lift corner soffit to match curved top
      if (curved) {
        const corner = Math.pow(edgeX, 2.2) * Math.pow(edgeZ, 1.8);
        y += corner * height * 0.42;
        x += Math.sign(nx) * corner * 0.22;
        z += Math.sign(nz) * corner * 0.22;
      }
      y = -height * 0.14 + (y + height * 0.5) * 0.1;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  const roof = new THREE.Mesh(geo, roofMat);
  roof.position.y = height * 0.22;
  roof.castShadow = true;
  roof.receiveShadow = true;
  grp.add(roof);

  // Ornamental golden-glowing ridge beam along top crest
  const ridgeLen = hip ? width * 0.72 : width * 0.98;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.14, 0.22), ridgeMat);
  ridge.position.y = height * 0.72;
  grp.add(ridge);

  // Subtle curved corner finials (chiwen)
  for (const sx of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.18), trimMat);
    fin.position.set(sx * (ridgeLen * 0.5 + 0.02), height * 0.82, 0);
    fin.rotation.z = sx * -0.25;
    grp.add(fin);
  }
  return grp;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

// Create an ornate multi-tier octagonal pagoda-style turret roof for Hongyadong corners
function createCornerTurretRoof(radius, height, roofMat, trimMat) {
  const grp = new THREE.Group();
  const geo = new THREE.ConeGeometry(radius, height, 6, 3);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const normH = clamp01((y + height * 0.5) / height); // 0 at base, 1 at peak
    // Concave flare at eaves (clamped to prevent NaN from Math.pow on negative epsilon!)
    const flare = Math.pow(Math.max(0, 1 - normH), 2.2) * 0.24;
    const scale = 1 + flare;
    const lift = r > radius * 0.65 ? Math.pow(r / radius, 2) * 0.16 : 0;
    pos.setXYZ(i, x * scale, y + lift, z * scale);
  }
  geo.computeVertexNormals();
  const cone = new THREE.Mesh(geo, roofMat);
  cone.castShadow = true;
  cone.receiveShadow = true;
  grp.add(cone);

  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.1, 0.65, 8), trimMat);
  finial.position.y = height * 0.5 + 0.25;
  grp.add(finial);
  return grp;
}

export function buildHongyadong(textures) {
  const group = new THREE.Group();
  group.name = 'hongyadong-complex';
  const rng = createRng(88816);

  const emissiveMaterials = [];
  const lanterns = [];
  const glowHalos = [];
  const hotpotPositions = [];

  // Core Bayu architectural materials
  const timberDarkMat = new THREE.MeshStandardMaterial({ color: 0x361e16, roughness: 0.76, metalness: 0.05 });
  const timberWarmMat = new THREE.MeshStandardMaterial({ color: 0x5c311f, roughness: 0.72 });
  const vermilionMat = new THREE.MeshStandardMaterial({ color: 0xa62a1d, roughness: 0.52, metalness: 0.06 });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe3b155,
    emissive: 0x7c4a12,
    emissiveIntensity: 0.35,
    roughness: 0.36,
    metalness: 0.65,
  });
  emissiveMaterials.push({ mat: goldTrimMat, base: 0.52, kind: 'sign' });

  const ridgeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd175,
    emissive: 0xff9f38,
    emissiveIntensity: 1.05,
    roughness: 0.35,
  });
  emissiveMaterials.push({ mat: ridgeGlowMat, base: 1.15, kind: 'lantern' });

  const roofMat = new THREE.MeshStandardMaterial({
    map: textures.roofTiles,
    bumpMap: textures.roofTiles,
    bumpScale: 0.08,
    color: 0x525b6e,
    roughness: 0.52,
    metalness: 0.22,
  });
  const baseStoneMat = new THREE.MeshStandardMaterial({
    map: textures.masonry,
    bumpMap: textures.masonry,
    bumpScale: 0.12,
    color: 0x7a7168,
    roughness: 0.88,
  });
  const latticeMat = new THREE.MeshStandardMaterial({
    map: textures.lattice.map,
    emissiveMap: textures.lattice.emissiveMap,
    emissive: 0xffaf4c,
    emissiveIntensity: 1.15,
    roughness: 0.5,
  });
  emissiveMaterials.push({ mat: latticeMat, base: 1.18, kind: 'window' });

  // Helper to generate properly proportioned square-tiled lattice windows per width!
  function makeTiledLatticeMat(repeatX, repeatY = 1) {
    const map = textures.lattice.map.clone();
    const emap = textures.lattice.emissiveMap.clone();
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    emap.wrapS = emap.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
    emap.repeat.set(repeatX, repeatY);
    map.needsUpdate = true;
    emap.needsUpdate = true;
    const mat = new THREE.MeshStandardMaterial({
      map,
      emissiveMap: emap,
      emissive: 0xffa642,
      emissiveIntensity: 1.2,
      roughness: 0.45,
    });
    emissiveMaterials.push({ mat, base: 1.22, kind: 'window' });
    return mat;
  }

  const lanternRedMat = new THREE.MeshStandardMaterial({
    color: 0xe6291a,
    emissive: 0xff3b14,
    emissiveIntensity: 1.85,
    roughness: 0.42,
  });
  emissiveMaterials.push({ mat: lanternRedMat, base: 1.85, kind: 'lantern' });

  const lanternGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffaa2b,
    emissive: 0xff8218,
    emissiveIntensity: 1.55,
    roughness: 0.4,
  });
  emissiveMaterials.push({ mat: lanternGoldMat, base: 1.55, kind: 'lantern' });

  // Helper to hang a glowing lantern with tiny cord, caps, and soft additive halo
  const lanternBodyGeo = new THREE.SphereGeometry(0.16, 10, 8);
  lanternBodyGeo.scale(1, 1.18, 1);
  const lanternCapGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.05, 8);

  function addLantern(x, y, z, gold = false, withHalo = true, scale = 1.0) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);

    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.18, 4),
      timberDarkMat
    );
    cord.position.y = -0.09;
    pivot.add(cord);

    const bulb = new THREE.Mesh(lanternBodyGeo, gold ? lanternGoldMat : lanternRedMat);
    bulb.scale.setScalar(scale);
    bulb.position.y = -0.26 * scale - 0.06;
    pivot.add(bulb);

    const topCap = new THREE.Mesh(lanternCapGeo, goldTrimMat);
    topCap.position.y = -0.09 * scale - 0.05;
    pivot.add(topCap);

    const botCap = new THREE.Mesh(lanternCapGeo, goldTrimMat);
    botCap.position.y = -0.44 * scale - 0.06;
    pivot.add(botCap);

    // Subtle tassel
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.03, 0.14 * scale, 5), goldTrimMat);
    tassel.position.y = -0.54 * scale - 0.06;
    pivot.add(tassel);

    if (withHalo) {
      const spMat = new THREE.SpriteMaterial({
        map: textures.glowSprite,
        color: gold ? 0xffc668 : 0xff6229,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(spMat);
      halo.scale.setScalar(1.38 * scale);
      halo.position.y = bulb.position.y;
      pivot.add(halo);
      glowHalos.push({ mat: spMat, base: 0.42, phase: rng() * Math.PI * 2 });
    }

    group.add(pivot);
    lanterns.push({ pivot, phase: rng() * Math.PI * 2, amp: 0.04 + rng() * 0.035 });
  }

  // Helper to build a single carved Bayu bay facade segment with pillars, balcony railing, struts & glowing windows
  function addBayuTier({ cx, cz, yBottom, width, depth, height, overhang = 0.0, addRoof = true, roofH = 1.0, stilts = true, lanternStep = 1.35 }) {
    const tier = new THREE.Group();
    tier.position.set(cx, yBottom, cz);

    // Backing cliff masonry mass
    const back = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth - overhang), timberDarkMat);
    back.position.set(0, height * 0.5, -overhang * 0.5);
    back.castShadow = true;
    back.receiveShadow = true;
    tier.add(back);

    // Cantilevered warm lattice front chamber (square tiled pattern!)
    const bayLattice = makeTiledLatticeMat(Math.max(2, Math.round((width - 0.5) / 1.4)), 1);
    const winBody = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.5, height * 0.72, 0.25),
      bayLattice
    );
    winBody.position.set(0, height * 0.48, depth * 0.5 - 0.38);
    tier.add(winBody);

    // Balcony floor slab jutting out
    const deck = new THREE.Mesh(new THREE.BoxGeometry(width + 0.35, 0.16, depth + 0.45), timberWarmMat);
    deck.position.set(0, 0.08, 0.18);
    deck.castShadow = true;
    deck.receiveShadow = true;
    tier.add(deck);

    // Diagonal timber stilts under overhang (signature Diaojiaolou look!)
    if (stilts) {
      const colCount = Math.max(4, Math.round(width / 1.8));
      for (let i = 0; i <= colCount; i++) {
        const sx = -width * 0.48 + (i / colCount) * width * 0.96;
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.05, 0.11), timberWarmMat);
        strut.position.set(sx, -0.34, depth * 0.5 - 0.16);
        strut.rotation.x = 0.52;
        strut.castShadow = true;
        tier.add(strut);

        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, height, 6), vermilionMat);
        col.position.set(sx, height * 0.5, depth * 0.5 + 0.16);
        col.castShadow = true;
        tier.add(col);
      }
    }

    // Side pillars & lattice side windows so 3/4 views look just as lush as straight-on!
    for (const side of [-1, 1]) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.2, height * 0.68, depth * 0.62), latticeMat);
      sw.position.set(side * (width * 0.5 - 0.06), height * 0.48, -0.1);
      tier.add(sw);
    }

    // Ornate vermilion balcony railing
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(width + 0.42, 0.09, 0.1), vermilionMat);
    railTop.position.set(0, 0.54, depth * 0.5 + 0.34);
    tier.add(railTop);
    const railMid = new THREE.Mesh(new THREE.BoxGeometry(width + 0.42, 0.05, 0.06), goldTrimMat);
    railMid.position.set(0, 0.32, depth * 0.5 + 0.34);
    tier.add(railMid);
    const balCount = Math.max(6, Math.round(width / 0.8));
    for (let i = 0; i <= balCount; i++) {
      const bx = -width * 0.5 + (i / balCount) * width;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.06), vermilionMat);
      post.position.set(bx, 0.31, depth * 0.5 + 0.34);
      tier.add(post);
    }

    // Flying-eave roof overhanging the balcony
    if (addRoof) {
      const roof = createBayuRoof(width + 1.45, depth + 1.55, roofH, roofMat, goldTrimMat, ridgeGlowMat);
      roof.position.set(0, height - 0.02, 0.24);
      tier.add(roof);
    }

    group.add(tier);

    // Hang glowing lanterns neatly under the front eaves!
    const lCount = Math.max(3, Math.floor(width / lanternStep));
    for (let i = 0; i < lCount; i++) {
      const lx = cx - width * 0.46 + (i / Math.max(1, lCount - 1)) * width * 0.92;
      const ly = yBottom + height - 0.05;
      const lz = cz + depth * 0.5 + 0.58;
      addLantern(lx, ly, lz, i % 4 === 2, i % 2 === 0, 0.92);
    }
  }

  // === Centerpiece Footprint (X: -6.0 .. +9.0, center X = 1.5, anchored cleanly behind Binjiang Road) ===
  const baseX = 1.5;
  const frontZ = -3.15;

  // Tier 1: Monumental Sandstone Archway Ground Arcade (Y = 1.82 .. 3.92)
  const arcade = new THREE.Mesh(new THREE.BoxGeometry(15.2, 2.2, 6.8), baseStoneMat);
  arcade.position.set(baseX, ROAD_Y + 1.02, frontZ - 3.4);
  arcade.castShadow = true;
  arcade.receiveShadow = true;
  group.add(arcade);

  // Glowing ground-level shopfront arches along Binjiang Road
  const archDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e110c, roughness: 0.9 });
  for (let x = -4.8; x <= 7.8; x += 2.52) {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.52, 0.34), latticeMat);
    bay.position.set(x, ROAD_Y + 0.78, frontZ - 0.05);
    group.add(bay);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.04, 1.82, 0.22), archDarkMat);
    frame.position.set(x, ROAD_Y + 0.88, frontZ - 0.14);
    group.add(frame);
  }
  // Ornate Pailou-style main entrance awning at X = 1.5
  const gateRoof = createBayuRoof(4.6, 1.9, 0.92, roofMat, goldTrimMat, ridgeGlowMat);
  gateRoof.position.set(baseX, ROAD_Y + 2.02, frontZ + 0.52);
  group.add(gateRoof);
  for (const sx of [-1.7, 1.7]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 2.1, 10), vermilionMat);
    col.position.set(baseX + sx, ROAD_Y + 1.05, frontZ + 0.98);
    col.castShadow = true;
    group.add(col);
  }
  // Iconic Horizontal Main Signboard: 洪崖洞 (cleanly mounted ABOVE entrance awning, never clipped!)
  const mainSignMat = new THREE.MeshStandardMaterial({
    map: textures.signs.hongyadongMain,
    emissiveMap: textures.signs.hongyadongMain,
    emissive: 0xffa845,
    emissiveIntensity: 1.45,
    roughness: 0.35,
  });
  emissiveMaterials.push({ mat: mainSignMat, base: 1.48, kind: 'sign' });
  const mainSign = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.08, 0.18), mainSignMat);
  mainSign.position.set(baseX, ROAD_Y + 2.95, frontZ + 1.15);
  group.add(mainSign);

  // Also mount a grand rooftop plaque facing river so it's readable from afar!
  const upperSign = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.42, 0.2), mainSignMat);
  upperSign.position.set(baseX, 8.95, frontZ + 1.25);
  group.add(upperSign);

  // Tier 2: Lower Cantilevered Diaojiaolou Row (Y = 3.92 .. 5.82)
  addBayuTier({ cx: baseX - 0.1, cz: frontZ - 2.65, yBottom: 3.9, width: 14.8, depth: 5.9, height: 1.9, overhang: 0.7, roofH: 0.85, lanternStep: 1.25 });

  // Tier 3: Dramatic Stepped Wing + Deeper Cantilever (Y = 5.8 .. 7.75)
  addBayuTier({ cx: baseX - 3.6, cz: frontZ - 2.9, yBottom: 5.8, width: 7.4, depth: 5.4, height: 1.95, overhang: 0.85, roofH: 0.92, lanternStep: 1.2 });
  addBayuTier({ cx: baseX + 3.65, cz: frontZ - 2.8, yBottom: 5.8, width: 7.3, depth: 5.6, height: 1.95, overhang: 0.85, roofH: 0.92, lanternStep: 1.2 });
  // Central bridging pavilion protruding forward!
  addBayuTier({ cx: baseX, cz: frontZ - 1.9, yBottom: 5.8, width: 4.5, depth: 3.8, height: 2.05, overhang: 0.9, roofH: 0.98, lanternStep: 1.05 });

  // Tier 4: Wide Upper Viewing Gallery (Y = 7.75 .. 9.65)
  addBayuTier({ cx: baseX, cz: frontZ - 3.6, yBottom: 7.75, width: 13.6, depth: 5.4, height: 1.9, overhang: 0.7, roofH: 0.95, lanternStep: 1.3 });

  // Tier 5: Upper Cliff Plaza Deck (flush with Plateau Y = 11.5!) & Grand Triple-Eaved Hongya Pavilion
  const rooftopDeck = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.55, 7.6), baseStoneMat);
  rooftopDeck.position.set(baseX, 11.28, frontZ - 4.4);
  rooftopDeck.receiveShadow = true;
  rooftopDeck.castShadow = true;
  group.add(rooftopDeck);

  // Carved stone rooftop balustrade overlooking the river
  const balustradeTop = new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.14, 0.22), baseStoneMat);
  balustradeTop.position.set(baseX, 11.98, frontZ - 0.72);
  group.add(balustradeTop);
  for (let x = baseX - 7.5; x <= baseX + 7.5; x += 1.5) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.58, 0.26), baseStoneMat);
    post.position.set(x, 11.78, frontZ - 0.72);
    group.add(post);
  }

  // Grand central double-eaved crown pavilion atop Hongyadong!
  const crownBase = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.25, 3.8), timberDarkMat);
  crownBase.position.set(baseX, 12.6, frontZ - 3.2);
  crownBase.castShadow = true;
  group.add(crownBase);
  const crownLattice = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.55, 4.0), latticeMat);
  crownLattice.position.set(baseX, 12.65, frontZ - 3.2);
  group.add(crownLattice);
  for (const cxOff of [-2.55, -0.85, 0.85, 2.55]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 2.25, 8), vermilionMat);
    p.position.set(baseX + cxOff, 12.6, frontZ - 1.25);
    group.add(p);
  }
  const crownRoof1 = createBayuRoof(7.4, 5.4, 1.05, roofMat, goldTrimMat, ridgeGlowMat);
  crownRoof1.position.set(baseX, 13.7, frontZ - 3.15);
  group.add(crownRoof1);
  const crownTopBody = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.15, 2.4), latticeMat);
  crownTopBody.position.set(baseX, 14.48, frontZ - 3.2);
  group.add(crownTopBody);
  const crownRoof2 = createBayuRoof(5.0, 3.8, 1.22, roofMat, goldTrimMat, ridgeGlowMat);
  crownRoof2.position.set(baseX, 15.05, frontZ - 3.2);
  group.add(crownRoof2);
  addLantern(baseX - 2.9, 13.68, frontZ - 0.85, true, true, 1.08);
  addLantern(baseX + 2.9, 13.68, frontZ - 0.85, true, true, 1.08);
  addLantern(baseX - 1.4, 13.68, frontZ - 0.85, false, false, 1.0);
  addLantern(baseX + 1.4, 13.68, frontZ - 0.85, false, false, 1.0);

  // Twin Hexagonal Corner Turret Pavilions flanking East & West edges!
  for (const side of [-1, 1]) {
    const tx = baseX + side * 7.65;
    const tz = frontZ - 1.65;
    // Tall timber turret pier supporting turret down to arcade
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(2.1, 7.6, 2.1), timberDarkMat);
    shaft.position.set(tx, 7.65, tz);
    shaft.castShadow = true;
    group.add(shaft);
    for (const ty of [4.8, 6.8, 8.8]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.36, 1.25, 6), latticeMat);
      band.position.set(tx, ty, tz);
      group.add(band);
      const eave = createCornerTurretRoof(2.05, 0.92, roofMat, goldTrimMat);
      eave.position.set(tx, ty + 0.98, tz);
      group.add(eave);
    }
    // Crown hexagonal pagoda roof
    const topCupola = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 1.6, 6), latticeMat);
    topCupola.position.set(tx, 12.15, tz);
    group.add(topCupola);
    const cap = createCornerTurretRoof(2.15, 1.45, roofMat, goldTrimMat);
    cap.position.set(tx, 13.52, tz);
    group.add(cap);
    addLantern(tx + side * 1.1, 12.82, tz + 0.9, false, true, 1.0);
    addLantern(tx, 9.2, tz + 1.35, true, true, 0.95);
  }

  // Tall Glowing Vertical Neon Signboards mounted cleanly forward beyond eaves
  const verticalSignDefs = [
    { tex: textures.signs.hotpot, x: -4.9, y: 6.75, z: frontZ + 1.28, h: 3.1, w: 1.05 },
    { tex: textures.signs.noodles, x: -1.8, y: 7.05, z: frontZ + 1.38, h: 2.75, w: 0.92 },
    { tex: textures.signs.teahouse, x: 5.1, y: 6.85, z: frontZ + 1.3, h: 2.6, w: 0.9 },
    { tex: textures.signs.hotpot, x: 7.6, y: 5.15, z: frontZ + 1.35, h: 2.4, w: 0.84 },
    { tex: textures.signs.streetSign, x: -7.1, y: 6.1, z: frontZ + 0.55, h: 2.1, w: 0.82 },
  ];
  for (const s of verticalSignDefs) {
    const sMat = new THREE.MeshStandardMaterial({
      map: s.tex,
      emissiveMap: s.tex,
      emissive: 0xffffff,
      emissiveIntensity: 1.4,
      roughness: 0.3,
    });
    emissiveMaterials.push({ mat: sMat, base: 1.45, kind: 'sign' });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, 0.14), sMat);
    mesh.position.set(s.x, s.y, s.z);
    group.add(mesh);

    // Subtle steel mounting brackets
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.72), timberDarkMat);
    br.position.set(s.x, s.y + s.h * 0.35, s.z - 0.35);
    group.add(br);
    const br2 = br.clone();
    br2.position.y = s.y - s.h * 0.35;
    group.add(br2);
  }

  // Diagonal cascading string lights along Hongyadong roofline edge
  const warmBulbGeo = new THREE.SphereGeometry(0.06, 6, 6);
  const warmBulbMat = new THREE.MeshBasicMaterial({ color: 0xffe09c });
  for (const yLine of [3.95, 5.85, 7.8, 9.7]) {
    for (let x = -5.6; x <= 8.6; x += 0.65) {
      const b = new THREE.Mesh(warmBulbGeo, warmBulbMat);
      b.position.set(x, yLine + Math.sin(x * 0.9) * 0.08, frontZ + 0.45);
      group.add(b);
    }
  }

  // === HOTPOT STREET TERRACE (重庆老火锅) right beside Hongyadong's West flank! ===
  const hpGroup = new THREE.Group();
  hpGroup.name = 'hotpot-terrace';
  const hpCenterX = -10.1;
  const hpCenterZ = riverNorthZ(hpCenterX) - 6.7;
  const hpY = ROAD_Y + 0.03;

  // Cozy low wooden restaurant stall backing the terrace
  const stallBody = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.3, 1.9), timberDarkMat);
  stallBody.position.set(hpCenterX, hpY + 1.15, hpCenterZ - 2.15);
  stallBody.castShadow = true;
  stallBody.receiveShadow = true;
  hpGroup.add(stallBody);
  const stallWin = new THREE.Mesh(new THREE.BoxGeometry(6.0, 1.5, 0.2), latticeMat);
  stallWin.position.set(hpCenterX, hpY + 1.15, hpCenterZ - 1.18);
  hpGroup.add(stallWin);
  const stallRoof = createBayuRoof(7.5, 2.8, 0.78, roofMat, goldTrimMat, ridgeGlowMat);
  stallRoof.position.set(hpCenterX, hpY + 2.3, hpCenterZ - 1.9);
  hpGroup.add(stallRoof);
  // Dedicated Hotpot horizontal awning sign: 老火锅 · CHONGQING HOTPOT
  const hpSignMat = new THREE.MeshStandardMaterial({
    map: textures.signs.hotpotHoriz,
    emissiveMap: textures.signs.hotpotHoriz,
    emissive: 0xff9e38,
    emissiveIntensity: 1.32,
    roughness: 0.35,
  });
  emissiveMaterials.push({ mat: hpSignMat, base: 1.32, kind: 'sign' });
  const hpBanner = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.92, 0.12), hpSignMat);
  hpBanner.position.set(hpCenterX, hpY + 2.45, hpCenterZ - 0.52);
  hpGroup.add(hpBanner);

  // 4 Chongqing outdoor hotpot tables with glowing Yuanyang red split-pots & tiny red stools!
  const tableWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b3c22, roughness: 0.78 });
  const potMetalMat = new THREE.MeshStandardMaterial({ color: 0xb6bec4, roughness: 0.3, metalness: 0.82 });
  const brothRedMat = new THREE.MeshStandardMaterial({
    color: 0xcc2414,
    emissive: 0xff3b14,
    emissiveIntensity: 1.2,
    roughness: 0.25,
  });
  emissiveMaterials.push({ mat: brothRedMat, base: 1.1, kind: 'lantern' });
  const brothClearMat = new THREE.MeshStandardMaterial({
    color: 0xf4dca0,
    emissive: 0xffcb68,
    emissiveIntensity: 0.55,
    roughness: 0.25,
  });
  const umbrellaMat = new THREE.MeshStandardMaterial({ color: 0xb82b1e, roughness: 0.72, side: THREE.DoubleSide });
  const stoolMat = new THREE.MeshStandardMaterial({ color: 0xc23824, roughness: 0.65 });

  const tableCoords = [
    [hpCenterX - 2.1, hpCenterZ - 0.15],
    [hpCenterX - 0.4, hpCenterZ + 0.35],
    [hpCenterX + 1.35, hpCenterZ - 0.1],
    [hpCenterX + 2.35, hpCenterZ + 0.85],
  ];

  tableCoords.forEach(([tx, tz], idx) => {
    const tGrp = new THREE.Group();
    tGrp.position.set(tx, hpY, tz);

    // Table top & legs
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.92), tableWoodMat);
    top.position.y = 0.46;
    top.castShadow = true;
    tGrp.add(top);
    for (const [lx, lz] of [[-0.36, -0.36], [0.36, -0.36], [-0.36, 0.36], [0.36, 0.36]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.44, 0.07), timberDarkMat);
      leg.position.set(lx, 0.22, lz);
      tGrp.add(leg);
    }

    // Iconic Yuanyang (Yin-Yang) split hotpot!
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.19, 0.11, 14), potMetalMat);
    pot.position.y = 0.54;
    tGrp.add(pot);
    const halfRed = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 12, 1, false, 0, Math.PI), brothRedMat);
    halfRed.position.y = 0.59;
    tGrp.add(halfRed);
    const halfCream = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 12, 1, false, Math.PI, Math.PI), brothClearMat);
    halfCream.position.y = 0.59;
    tGrp.add(halfCream);

    // Stools around table
    for (const [sx, sz] of [[0, 0.62], [0, -0.62], [0.62, 0], [-0.62, 0]]) {
      const stool = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.2), stoolMat);
      stool.position.set(sx, 0.13, sz);
      tGrp.add(stool);
    }

    // Red patio umbrella on 2 of the tables
    if (idx % 2 === 0) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 6), timberDarkMat);
      pole.position.set(0.45, 0.78, -0.42);
      tGrp.add(pole);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.98, 0.32, 8), umbrellaMat);
      canopy.position.set(0.45, 1.55, -0.42);
      canopy.castShadow = true;
      tGrp.add(canopy);
    }

    hpGroup.add(tGrp);
    hotpotPositions.push(new THREE.Vector3(tx, hpY + 0.68, tz));
  });

  // Overhead warm string festoon across Hotpot terrace
  for (let i = 0; i < 9; i++) {
    const lx = hpCenterX - 3.1 + i * 0.76;
    const ly = hpY + 2.38 - Math.sin((i / 8) * Math.PI) * 0.28;
    const lz = hpCenterZ + 0.25;
    addLantern(lx, ly, lz, i % 2 === 0, i % 3 === 0, 0.66);
  }
  group.add(hpGroup);

  // Subtle warm local PointLight bathing Hongyadong cliffside & Binjiang Road
  const warmGlow1 = new THREE.PointLight(0xff7e30, 12, 22, 1.5);
  warmGlow1.position.set(baseX, 6.2, frontZ + 2.6);
  group.add(warmGlow1);

  const warmGlow2 = new THREE.PointLight(0xff6028, 7, 14, 1.6);
  warmGlow2.position.set(hpCenterX, hpY + 2.8, hpCenterZ + 0.8);
  group.add(warmGlow2);

  return {
    group,
    emissiveMaterials,
    lanterns,
    glowHalos,
    hotpotPositions,
    hotpotTableCenters: tableCoords.map(([tx, tz]) => ({ x: tx, y: hpY, z: tz })),
    warmLights: [
      { light: warmGlow1, base: 14 },
      { light: warmGlow2, base: 8 },
    ],
  };
}
