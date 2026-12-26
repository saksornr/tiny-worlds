import * as THREE from 'three';
import {
  DIORAMA,
  shoreZ,
  STREETCAR_LOOP,
  ROAD_LOOP,
  ROAD_HALF_WIDTH,
  CARRIAGE_LOOP,
  mulberry32,
} from './constants.js';

// Helper to create a flat closed ribbon mesh along a loop sampled from our rounded-rect helper
function buildLoopRibbon(loop, { innerOffset, outerOffset, y, samples = 180, uvScaleU = 1.6, uvScaleV = 1.0 }) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];
  const total = loop.totalLength;
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const pIn = loop.sample(u, innerOffset);
    const pOut = loop.sample(u, outerOffset);
    pos.push(pIn.x, y, pIn.z);
    pos.push(pOut.x, y, pOut.z);
    uv.push((u * total) / uvScaleU, 0);
    uv.push((u * total) / uvScaleU, uvScaleV);
  }
  for (let i = 0; i < samples; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    // Counter-clockwise upward-facing winding (+Y normal)
    idx.push(a, b, c, b, d, c);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Helper for raised extruded curb wall strips along a loop
function buildCurbWall(loop, offset, yBot, yTop, samples = 180, faceOutward = true) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const idx = [];
  for (let i = 0; i <= samples; i++) {
    const p = loop.sample(i / samples, offset);
    pos.push(p.x, yBot, p.z);
    pos.push(p.x, yTop, p.z);
  }
  for (let i = 0; i < samples; i++) {
    const a = i * 2;
    if (faceOutward) idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    else idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

export function buildTerrainAndRoads(scene, tex) {
  const rng = mulberry32(31415);
  const group = new THREE.Group();
  const halfW = DIORAMA.halfW;
  const minZ = -DIORAMA.halfD;

  // --- Base land slab covering north edge down to shoreZ(x) ---
  const segX = 64;
  const landGeo = new THREE.BufferGeometry();
  const lPos = [];
  const lUV = [];
  const lIdx = [];
  for (let iz = 0; iz <= 1; iz++) {
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const x = -halfW + vx * halfW * 2;
      const z = iz === 0 ? minZ : shoreZ(x);
      lPos.push(x, DIORAMA.roadY - 0.04, z);
      lUV.push(vx * 8, iz * 6);
    }
  }
  for (let ix = 0; ix < segX; ix++) {
    const a = ix;
    const b = ix + 1;
    const c = ix + segX + 1;
    const d = c + 1;
    lIdx.push(a, c, b, b, c, d);
  }
  landGeo.setAttribute('position', new THREE.Float32BufferAttribute(lPos, 3));
  landGeo.setAttribute('uv', new THREE.Float32BufferAttribute(lUV, 2));
  landGeo.setIndex(lIdx);
  landGeo.computeVertexNormals();

  const turfMat = new THREE.MeshStandardMaterial({
    map: tex.grass,
    roughness: 0.94,
    metalness: 0.0,
    color: 0x9cb38c,
  });
  const landMesh = new THREE.Mesh(landGeo, turfMat);
  landMesh.receiveShadow = true;
  group.add(landMesh);

  // --- Sloped stone levee riprap embankment dropping from Moonwalk down into river ---
  const leveeGeo = new THREE.BufferGeometry();
  const lvPos = [];
  const lvUV = [];
  const lvIdx = [];
  for (let iz = 0; iz <= 2; iz++) {
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const x = -halfW + vx * halfW * 2;
      const sz = shoreZ(x);
      let z, y;
      if (iz === 0) {
        z = sz - 0.8;
        y = DIORAMA.moonwalkY;
      } else if (iz === 1) {
        z = sz + 0.05;
        y = DIORAMA.waterY + 0.08;
      } else {
        z = sz + 1.4;
        y = DIORAMA.waterY - 0.85;
      }
      lvPos.push(x, y, z);
      lvUV.push(vx * 14, iz);
    }
  }
  for (let iz = 0; iz < 2; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + 1;
      const c = a + segX + 1;
      const d = c + 1;
      lvIdx.push(a, c, b, b, c, d);
    }
  }
  leveeGeo.setAttribute('position', new THREE.Float32BufferAttribute(lvPos, 3));
  leveeGeo.setAttribute('uv', new THREE.Float32BufferAttribute(lvUV, 2));
  leveeGeo.setIndex(lvIdx);
  leveeGeo.computeVertexNormals();
  const leveeMat = new THREE.MeshStandardMaterial({
    map: tex.cobble,
    bumpMap: tex.cobbleBump,
    bumpScale: 0.14,
    color: 0xa49b8e,
    roughness: 0.9,
  });
  const leveeMesh = new THREE.Mesh(leveeGeo, leveeMat);
  leveeMesh.receiveShadow = true;
  group.add(leveeMesh);

  // --- Curved Moonwalk Timber Boardwalk along the Mississippi Levee Crest ---
  const mwGeo = new THREE.BufferGeometry();
  const mwPos = [];
  const mwUV = [];
  const mwIdx = [];
  for (let iz = 0; iz <= 1; iz++) {
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX;
      const x = -27.5 + vx * 55.0;
      const sz = shoreZ(x);
      const z = iz === 0 ? Math.max(11.65, sz - 3.65) : sz - 0.72;
      mwPos.push(x, DIORAMA.moonwalkY, z);
      mwUV.push(vx, iz);
    }
  }
  for (let ix = 0; ix < segX; ix++) {
    const a = ix;
    const b = ix + 1;
    const c = ix + segX + 1;
    const d = c + 1;
    mwIdx.push(a, c, b, b, c, d);
  }
  mwGeo.setAttribute('position', new THREE.Float32BufferAttribute(mwPos, 3));
  mwGeo.setAttribute('uv', new THREE.Float32BufferAttribute(mwUV, 2));
  mwGeo.setIndex(mwIdx);
  mwGeo.computeVertexNormals();
  const boardwalkMat = new THREE.MeshStandardMaterial({
    map: tex.boardwalk,
    roughness: 0.84,
    metalness: 0.04,
  });
  const moonwalk = new THREE.Mesh(mwGeo, boardwalkMat);
  moonwalk.receiveShadow = true;
  group.add(moonwalk);

  // Gentle vertical edge skirt along back of Moonwalk down to neutral ground
  const skirtGeo = new THREE.BufferGeometry();
  const skPos = [];
  const skIdx = [];
  for (let ix = 0; ix <= segX; ix++) {
    const x = -27.5 + (ix / segX) * 55.0;
    const zBack = Math.max(11.65, shoreZ(x) - 3.65);
    skPos.push(x, DIORAMA.roadY - 0.02, zBack);
    skPos.push(x, DIORAMA.moonwalkY, zBack);
  }
  for (let ix = 0; ix < segX; ix++) {
    const a = ix * 2;
    skIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  skirtGeo.setAttribute('position', new THREE.Float32BufferAttribute(skPos, 3));
  skirtGeo.setIndex(skIdx);
  skirtGeo.computeVertexNormals();
  const skirtMat = new THREE.MeshStandardMaterial({ color: 0x5c4736, roughness: 0.92 });
  group.add(new THREE.Mesh(skirtGeo, skirtMat));

  // Moonwalk safety wrought-iron balustrade + wooden bollards along river edge
  const railMat = new THREE.MeshStandardMaterial({ color: 0x20252a, roughness: 0.48, metalness: 0.72 });
  const bollardGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.56, 8);
  const railPts = [];
  for (let x = -26.5; x <= 26.5; x += 2.65) {
    const sz = shoreZ(x) - 0.86;
    // Leave small stairway gap centered at pier x = -8.6 .. -5.2
    if (x > -9.2 && x < -4.8) continue;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.08), railMat);
    post.position.set(x, DIORAMA.moonwalkY + 0.31, sz);
    post.castShadow = true;
    group.add(post);
    railPts.push(new THREE.Vector3(x, DIORAMA.moonwalkY + 0.58, sz));
    if (Math.abs(x) < 22 && Math.round(x) % 5 === 0) {
      const bol = new THREE.Mesh(bollardGeo, railMat);
      bol.position.set(x + 0.7, DIORAMA.moonwalkY + 0.28, sz + 0.12);
      bol.castShadow = true;
      group.add(bol);
    }
  }
  // Top continuous railing segments (left and right of pier opening)
  for (const [x0, x1] of [
    [-26.5, -9.2],
    [-4.8, 26.5],
  ]) {
    const curvePts = [];
    for (let x = x0; x <= x1; x += 0.8) {
      curvePts.push(new THREE.Vector3(x, DIORAMA.moonwalkY + 0.58, shoreZ(x) - 0.86));
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.045, 6, false), railMat);
    group.add(tube);
    const midPts = curvePts.map((p) => new THREE.Vector3(p.x, p.y - 0.25, p.z));
    const midTube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(midPts), 36, 0.025, 5, false), railMat);
    group.add(midTube);
  }

  // Timber stairs & riverfront landing pier jutting toward the bobbing skiff
  const pierGroup = new THREE.Group();
  const pierX = -7.0;
  const pierZ0 = shoreZ(pierX) - 0.72;
  // Stairs descending from Moonwalk (0.68) to Pier (-0.05)
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.42), skirtMat);
    step.position.set(pierX, THREE.MathUtils.lerp(DIORAMA.moonwalkY - 0.06, DIORAMA.pierY + 0.04, t), pierZ0 + t * 1.9);
    step.receiveShadow = true;
    step.castShadow = true;
    pierGroup.add(step);
  }
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.16, 2.5), boardwalkMat);
  deck.position.set(pierX, DIORAMA.pierY, pierZ0 + 3.0);
  deck.receiveShadow = true;
  deck.castShadow = true;
  pierGroup.add(deck);
  // Pier pilings reaching down into riverbed
  const pileMat = new THREE.MeshStandardMaterial({ color: 0x3f3023, roughness: 0.94 });
  for (const dx of [-1.85, 1.85]) {
    for (const dz of [2.1, 4.05]) {
      const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 3.6, 8), pileMat);
      pile.position.set(pierX + dx, DIORAMA.pierY - 1.25, pierZ0 + dz);
      pile.castShadow = true;
      pierGroup.add(pile);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 8), pileMat);
      top.position.set(pierX + dx, DIORAMA.pierY + 0.56, pierZ0 + dz);
      pierGroup.add(top);
    }
  }
  group.add(pierGroup);

  // Subtle decorative benches lining Moonwalk facing the Steamboat Natchez
  const benchWood = new THREE.MeshStandardMaterial({ color: 0x6b472d, roughness: 0.78 });
  for (const bx of [-18.5, -12.5, -1.5, 4.5, 11.2, 18.0]) {
    const bz = shoreZ(bx) - 2.35;
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.42), benchWood);
    seat.position.y = 0.28;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 0.07), benchWood);
    back.position.set(0, 0.48, -0.18);
    back.rotation.x = -0.16;
    for (const lx of [-0.58, 0.58]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.36), railMat);
      leg.position.set(lx, 0.14, 0);
      bench.add(leg);
    }
    bench.add(seat, back);
    bench.position.set(bx, DIORAMA.moonwalkY, bz);
    bench.castShadow = true;
    group.add(bench);
  }

  // Broad riverfront stone staircase connecting Decatur / Streetcar crossing up to Moonwalk
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const st = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.18, 0.44),
      new THREE.MeshStandardMaterial({ color: 0x9b9284, roughness: 0.88 })
    );
    st.position.set(0, THREE.MathUtils.lerp(0.1, DIORAMA.moonwalkY - 0.04, t), 11.8 + t * 1.15);
    st.receiveShadow = true;
    group.add(st);
  }

  // --- Historic Riverfront Streetcar Track Loop (Neutral Ground + Twin Steel Rails + Catenary!) ---
  const gravelMat = new THREE.MeshStandardMaterial({ color: 0x5c5b53, roughness: 0.96 });
  const trackBed = new THREE.Mesh(
    buildLoopRibbon(STREETCAR_LOOP, { innerOffset: -0.92, outerOffset: 0.92, y: DIORAMA.roadY + 0.015, samples: 200, uvScaleU: 2 }),
    gravelMat
  );
  trackBed.receiveShadow = true;
  group.add(trackBed);

  // Twin steel rails
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xb9bec2, roughness: 0.32, metalness: 0.88 });
  for (const roff of [-0.42, 0.42]) {
    const pts = STREETCAR_LOOP.getPoints(180, roff).map((p) => new THREE.Vector3(p.x, DIORAMA.roadY + 0.075, p.z));
    pts.pop();
    const curve = new THREE.CatmullRomCurve3(pts, true);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, 220, 0.036, 4, true), steelMat);
    group.add(rail);
  }

  // Wooden sleepers / crossties instanced around loop
  const tieCount = 260;
  const tieMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1.18, 0.045, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x453324, roughness: 0.95 }),
    tieCount
  );
  const dummy = new THREE.Object3D();
  for (let i = 0; i < tieCount; i++) {
    const p = STREETCAR_LOOP.sample(i / tieCount, 0);
    dummy.position.set(p.x, DIORAMA.roadY + 0.035, p.z);
    dummy.rotation.set(0, p.angle, 0);
    dummy.updateMatrix();
    tieMesh.setMatrixAt(i, dummy.matrix);
  }
  tieMesh.receiveShadow = true;
  group.add(tieMesh);

  // Overhead trolley catenary wire + vintage cast-iron green support poles
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x263f35, roughness: 0.48, metalness: 0.65 });
  const wirePts = STREETCAR_LOOP.getPoints(140, 0).map((p) => new THREE.Vector3(p.x, 3.05, p.z));
  wirePts.pop();
  const wireCurve = new THREE.CatmullRomCurve3(wirePts, true);
  const overheadWire = new THREE.Mesh(
    new THREE.TubeGeometry(wireCurve, 160, 0.015, 4, true),
    new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.6, metalness: 0.7 })
  );
  group.add(overheadWire);

  for (let i = 0; i < 20; i++) {
    const p = STREETCAR_LOOP.sample(i / 20, 1.05);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 3.25, 8), poleMat);
    pole.position.set(p.x, 1.62, p.z);
    pole.castShadow = true;
    group.add(pole);
    // Horizontal bracket arm reaching to track center wire
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.15), poleMat);
    arm.position.set(p.x - p.nx * 0.52, 3.08, p.z - p.nz * 0.52);
    arm.rotation.y = Math.atan2(p.nx, p.nz);
    group.add(arm);
    // Subtle decorative finial
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), poleMat);
    fin.position.set(p.x, 3.28, p.z);
    group.add(fin);
  }

  // Quaint historic streetcar stop shelter right in front of Jackson Square!
  const shelter = new THREE.Group();
  const shRoof = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.14, 1.15),
    new THREE.MeshStandardMaterial({ color: 0x204d3a, roughness: 0.55, metalness: 0.35 })
  );
  shRoof.position.y = 1.65;
  shRoof.castShadow = true;
  const shPad = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.12, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x9b9284, roughness: 0.88 })
  );
  shPad.position.y = 0.06;
  shPad.receiveShadow = true;
  for (const sx of [-1.45, 1.45]) {
    for (const sz of [-0.38, 0.38]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.6, 6), poleMat);
      col.position.set(sx, 0.86, sz);
      col.castShadow = true;
      shelter.add(col);
    }
  }
  const stopSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.32, 0.06),
    new THREE.MeshStandardMaterial({
      map: tex.createSignTexture({ text: 'STREETCAR STOP', bg: '#a72226', fg: '#f6e7c2', border: '#e8c77b', w: 280, h: 64, font: 'bold 28px Georgia, serif' }),
    })
  );
  stopSign.position.set(0, 1.82, 0.52);
  shelter.add(shRoof, shPad, stopSign);
  shelter.position.set(5.4, 0, 9.35);
  group.add(shelter);

  // --- Decatur & French Quarter Two-Lane Cobblestone Avenue Loop ---
  const roadMat = new THREE.MeshStandardMaterial({
    map: tex.cobble,
    bumpMap: tex.cobbleBump,
    bumpScale: 0.08,
    color: 0x6f6962,
    roughness: 0.86,
    metalness: 0.05,
  });
  const roadMesh = new THREE.Mesh(
    buildLoopRibbon(ROAD_LOOP, { innerOffset: -ROAD_HALF_WIDTH, outerOffset: ROAD_HALF_WIDTH, y: DIORAMA.roadY + 0.025, samples: 200, uvScaleU: 2.2, uvScaleV: 1.5 }),
    roadMat
  );
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  // Subtle dashed amber center lane markings
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xceb06b, transparent: true, opacity: 0.72 });
  const dashCount = 72;
  const dashes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.02, 0.72), stripeMat, dashCount);
  for (let i = 0; i < dashCount; i++) {
    const p = ROAD_LOOP.sample(i / dashCount, 0);
    dummy.position.set(p.x, DIORAMA.roadY + 0.032, p.z);
    dummy.rotation.set(0, p.angle, 0);
    dummy.updateMatrix();
    dashes.setMatrixAt(i, dummy.matrix);
  }
  group.add(dashes);

  // Crosswalk zebra stripes across Decatur St in front of Jackson Square & Café du Monde
  const cwMat = new THREE.MeshBasicMaterial({ color: 0xe7dfd0, transparent: true, opacity: 0.78 });
  for (const cx of [-7.5, 0.0, 10.6]) {
    for (let s = -2; s <= 2; s++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 2.7), cwMat);
      bar.position.set(cx + s * 0.44, DIORAMA.roadY + 0.033, 7.2);
      group.add(bar);
    }
  }

  // Raised granite outer & inner road curbs
  const curbMat = new THREE.MeshStandardMaterial({ color: 0xa49c8f, roughness: 0.85 });
  const innerDeckMat = new THREE.MeshStandardMaterial({
    map: tex.flagstone,
    color: 0xd0c6b5,
    roughness: 0.86,
  });
  group.add(new THREE.Mesh(buildCurbWall(ROAD_LOOP, -ROAD_HALF_WIDTH, DIORAMA.roadY, DIORAMA.sidewalkY, 180, false), curbMat));
  group.add(new THREE.Mesh(buildCurbWall(ROAD_LOOP, ROAD_HALF_WIDTH, DIORAMA.roadY, DIORAMA.roadY + 0.14, 180, true), curbMat));
  // Subtle sidewalk collar lining outer road edge
  const outerWalk = new THREE.Mesh(
    buildLoopRibbon(ROAD_LOOP, { innerOffset: ROAD_HALF_WIDTH, outerOffset: ROAD_HALF_WIDTH + 0.48, y: DIORAMA.roadY + 0.14, samples: 180, uvScaleU: 2.2, uvScaleV: 0.4 }),
    innerDeckMat
  );
  outerWalk.receiveShadow = true;
  group.add(outerWalk);

  // --- Interior French Quarter Raised Flagstone Platform inside the road loop ---
  const coreShape = new THREE.Shape();
  const corePts = ROAD_LOOP.getPoints(140, -ROAD_HALF_WIDTH);
  coreShape.moveTo(corePts[0].x, corePts[0].z);
  for (let i = 1; i < corePts.length; i++) coreShape.lineTo(corePts[i].x, corePts[i].z);
  const coreGeo = new THREE.ShapeGeometry(coreShape, 1);
  // Rotate from XY to XZ carefully (flip sign on Z so +Y normal)
  const corePos = coreGeo.attributes.position;
  const coreUV = [];
  for (let i = 0; i < corePos.count; i++) {
    const x = corePos.getX(i);
    const z = corePos.getY(i);
    corePos.setXYZ(i, x, DIORAMA.sidewalkY, z);
    coreUV.push(x * 0.22, z * 0.22);
  }
  coreGeo.setAttribute('uv', new THREE.Float32BufferAttribute(coreUV, 2));
  // Flip triangle winding so normal points +Y
  const idxArr = coreGeo.index.array;
  for (let i = 0; i < idxArr.length; i += 3) {
    const tmp = idxArr[i + 1];
    idxArr[i + 1] = idxArr[i + 2];
    idxArr[i + 2] = tmp;
  }
  coreGeo.computeVertexNormals();
  const corePlatform = new THREE.Mesh(coreGeo, innerDeckMat);
  corePlatform.receiveShadow = true;
  group.add(corePlatform);

  // --- Cobblestone Horse-Drawn Carriage Loop ringing Jackson Square ---
  const carriageMat = new THREE.MeshStandardMaterial({
    map: tex.cobble,
    bumpMap: tex.cobbleBump,
    bumpScale: 0.06,
    color: 0x8b8075,
    roughness: 0.88,
  });
  const carriagePath = new THREE.Mesh(
    buildLoopRibbon(CARRIAGE_LOOP, { innerOffset: -0.78, outerOffset: 0.78, y: DIORAMA.sidewalkY + 0.012, samples: 120, uvScaleU: 1.5, uvScaleV: 1 }),
    carriageMat
  );
  carriagePath.receiveShadow = true;
  group.add(carriagePath);

  // --- Charming recessed cobblestone side alleys in West & East Quarters ---
  const alleyMat = new THREE.MeshStandardMaterial({
    map: tex.cobble,
    color: 0x7a7066,
    roughness: 0.9,
  });
  // West horizontal alley (between LaBranche row and Preservation Hall)
  const wAlley = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 2.2), alleyMat);
  wAlley.rotation.x = -Math.PI / 2;
  wAlley.position.set(-16.6, DIORAMA.sidewalkY + 0.01, -6.1);
  wAlley.receiveShadow = true;
  group.add(wAlley);
  // East pocket courtyard plaza
  const eAlley = new THREE.Mesh(new THREE.PlaneGeometry(12.0, 2.0), alleyMat);
  eAlley.rotation.x = -Math.PI / 2;
  eAlley.position.set(17.2, DIORAMA.sidewalkY + 0.01, -8.3);
  eAlley.receiveShadow = true;
  group.add(eAlley);

  // --- Tiny street-corner ceramic blue-and-white tile markers embedded on curbs! ---
  const streetTiles = [
    ['DECATUR ST', -10.8, 5.1, 0],
    ['CHARTRES ST', 10.2, -9.9, 0],
    ['ROYAL ST', -11.4, -5.2, Math.PI / 2],
    ['ST. PETER ST', -10.2, 1.5, Math.PI / 2],
    ['ST. ANN ST', 10.4, 2.2, -Math.PI / 2],
    ['BOURBON ST', 12.2, -9.1, 0],
  ];
  for (const [label, tx, tz, rot] of streetTiles) {
    const tile = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.42),
      new THREE.MeshStandardMaterial({ map: tex.createStreetTile(label), roughness: 0.4 })
    );
    tile.rotation.x = -Math.PI / 2;
    tile.rotation.z = rot;
    tile.position.set(tx, DIORAMA.sidewalkY + 0.018, tz);
    group.add(tile);
  }

  // Scattered subtle riverside grass tufts & drainage grates along road curb
  const grateMat = new THREE.MeshStandardMaterial({ color: 0x2a2d30, roughness: 0.65, metalness: 0.6 });
  for (const gx of [-18, -6, 6, 18]) {
    const g = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.02, 0.34), grateMat);
    g.position.set(gx, DIORAMA.roadY + 0.033, 5.78);
    group.add(g);
  }
  // Organic low riverside grass/reed clumps tucked softly along the levee riprap (no sharp traffic cones!)
  const reedMats = [
    new THREE.MeshStandardMaterial({ color: 0x455e36, roughness: 0.94 }),
    new THREE.MeshStandardMaterial({ color: 0x566e3d, roughness: 0.92 }),
  ];
  const clumpGeo = new THREE.DodecahedronGeometry(0.22, 0);
  for (let i = 0; i < 36; i++) {
    const x = -28 + rng() * 56;
    const z = shoreZ(x) - 0.15 + rng() * 0.55;
    if (x > -9.5 && x < -4.5) continue;
    const clump = new THREE.Mesh(clumpGeo, reedMats[i % 2]);
    clump.scale.set(1.2 + rng() * 0.6, 0.45 + rng() * 0.35, 0.9 + rng() * 0.5);
    clump.position.set(x, DIORAMA.waterY + 0.35 + rng() * 0.28, z);
    clump.rotation.set(0, rng() * Math.PI, 0);
    group.add(clump);
  }

  scene.add(group);
  return { group };
}
