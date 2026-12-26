import * as THREE from 'three';
import { DIORAMA, PALETTE, mulberry32 } from './constants.js';

// Helper to drape a gentle catenary strand of glowing festoon bulbs or Mardi Gras beads between two points
function addStringLights(parent, pA, pB, { count = 9, sag = 0.35, color = 0xffe29c, size = 0.055, registerBulb } = {}) {
  const curvePts = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const p = new THREE.Vector3().lerpVectors(pA, pB, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    curvePts.push(p);
  }
  const curve = new THREE.CatmullRomCurve3(curvePts);
  const wire = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 16, 0.012, 4, false),
    new THREE.MeshBasicMaterial({ color: 0x1b1d20 })
  );
  parent.add(wire);

  const bulbGeo = new THREE.SphereGeometry(size, 6, 5);
  for (let i = 1; i < count; i++) {
    const pt = curve.getPoint(i / count);
    const mat = new THREE.MeshBasicMaterial({ color });
    const bulb = new THREE.Mesh(bulbGeo, mat);
    bulb.position.copy(pt).y -= size * 0.6;
    parent.add(bulb);
    if (registerBulb) registerBulb(mat);
  }
}

// Helper to hang Mardi Gras purple-green-gold bead strands along a balcony edge
function addMardiBeads(parent, x0, x1, y, z, rng) {
  const cols = [PALETTE.mardiPurple, PALETTE.mardiGreen, PALETTE.mardiGold];
  const segs = 3;
  const span = (x1 - x0) / segs;
  for (let i = 0; i < segs; i++) {
    const a = new THREE.Vector3(x0 + i * span, y, z);
    const b = new THREE.Vector3(x0 + (i + 1) * span, y, z);
    const mid = new THREE.Vector3().lerpVectors(a, b, 0.5);
    mid.y -= 0.14 + rng() * 0.12;
    const curve = new THREE.CatmullRomCurve3([a, mid, b]);
    const mesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 10, 0.028, 4, false),
      new THREE.MeshStandardMaterial({
        color: cols[(i + Math.floor(rng() * 3)) % 3],
        roughness: 0.25,
        metalness: 0.55,
      })
    );
    parent.add(mesh);
  }
}

// Procedural handcrafted French Quarter Creole Townhouse with cast-iron filigree balconies,
// louvered shutters, awnings, dormers, chimneys, hanging ferns, and Mardi Gras beads!
function buildCreoleTownhouse(spec, tex, registerWarmMat, rng) {
  const {
    w = 3.2,
    d = 3.4,
    floors = 2,
    wallColor = PALETTE.stuccoBlush,
    shutterColor = PALETTE.shutterGreen,
    useBrick = false,
    awningTex = null,
    balconyFront = true,
    balconySide = null, // 'left' | 'right'
    mardiBeads = false,
    roundedCorner = false,
    roofType = 'hip', // 'hip' | 'mansard'
    signTex = null,
    signSide = 'front',
    isNeon = false,
    bladeSign = null,
  } = spec;

  const g = new THREE.Group();
  const baseY = DIORAMA.sidewalkY;
  const floorH = floors === 3 ? 1.55 : 1.72;
  const H = floors * floorH;

  const wallMat = new THREE.MeshStandardMaterial({
    color: useBrick ? 0xffffff : wallColor,
    map: useBrick ? tex.brick : tex.stucco,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.03,
    roughness: 0.84,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({
    map: tex.slateRoof,
    color: 0x5c6875,
    roughness: 0.64,
  });
  const shutterMat = new THREE.MeshStandardMaterial({
    color: shutterColor,
    map: tex.shutter,
    roughness: 0.72,
  });
  const ironPostMat = new THREE.MeshStandardMaterial({ color: 0x1d2226, roughness: 0.45, metalness: 0.75 });
  const ironLaceMat = new THREE.MeshStandardMaterial({
    map: tex.ironLace,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.48,
    metalness: 0.72,
  });
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x262d36,
    emissive: new THREE.Color(rng() > 0.3 ? 0xffd27d : 0xffb85e),
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.25,
  });
  registerWarmMat(winMat, 0.78);
  const doorMat = new THREE.MeshStandardMaterial({ color: shutterColor, roughness: 0.68 });

  // Main masonry shell
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), wallMat);
  body.position.y = baseY + H * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Subtle base plinth band
  const socle = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.28, d + 0.08), trimMat);
  socle.position.y = baseY + 0.14;
  g.add(socle);

  // Windows, shutters & ground shopfront doors along front (+Z) & rear (-Z)
  const cols = Math.max(2, Math.round(w / 1.15));
  const stepX = w / cols;
  for (const sz of [1, -1]) {
    const zF = sz * (d * 0.5 + 0.02);
    for (let f = 0; f < floors; f++) {
      const fy = baseY + f * floorH;
      for (let c = 0; c < cols; c++) {
        const wx = -w * 0.5 + (c + 0.5) * stepX;
        if (f === 0) {
          // Ground shopfront door / arched window
          const isDoor = c === Math.floor(cols / 2) && sz === 1;
          const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(isDoor ? 0.56 : 0.62, isDoor ? 1.24 : 1.04, 0.07),
            isDoor ? doorMat : winMat
          );
          mesh.position.set(wx, fy + (isDoor ? 0.62 : 0.78), zF);
          g.add(mesh);
          if (isDoor) {
            const transom = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.2, 0.06), winMat);
            transom.position.set(wx, fy + 1.36, zF);
            g.add(transom);
          }
        } else {
          // Tall French doors with louvered shutters opening onto gallery!
          const wMesh = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.06, 0.07), winMat);
          wMesh.position.set(wx, fy + 0.62, zF);
          g.add(wMesh);
          for (const sgn of [-1, 1]) {
            const sh = new THREE.Mesh(new THREE.BoxGeometry(0.17, 1.04, 0.04), shutterMat);
            sh.position.set(wx + sgn * 0.32, fy + 0.62, zF + sz * 0.025);
            g.add(sh);
          }
        }
      }
    }
  }

  // Side windows so alleyways & 360° orbits look handcrafted
  const sideCols = Math.max(2, Math.round(d / 1.35));
  const stepZ = d / sideCols;
  for (const sx of [-1, 1]) {
    for (let f = 1; f < floors; f++) {
      for (let c = 0; c < sideCols; c++) {
        const wz = -d * 0.5 + (c + 0.5) * stepZ;
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 0.44), winMat);
        win.position.set(sx * (w * 0.5 + 0.02), baseY + f * floorH + 0.66, wz);
        g.add(win);
      }
    }
  }

  // Ground-floor striped fabric awning
  if (awningTex) {
    const aw = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.92, 0.92),
      new THREE.MeshStandardMaterial({ map: awningTex, side: THREE.DoubleSide, roughness: 0.8 })
    );
    aw.position.set(0, baseY + 1.46, d * 0.5 + 0.38);
    aw.rotation.x = -Math.PI * 0.3;
    aw.castShadow = true;
    g.add(aw);
  }

  // Signature multi-tier cast-iron lace wrap-around balconies!
  const balDepth = 0.62;
  if (balconyFront) {
    for (let f = 1; f < floors; f++) {
      const by = baseY + f * floorH;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.09, balDepth), trimMat);
      deck.position.set(0, by, d * 0.5 + balDepth * 0.5);
      deck.castShadow = true;
      deck.receiveShadow = true;
      g.add(deck);

      const rail = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.08, 0.58), ironLaceMat);
      rail.position.set(0, by + 0.32, d * 0.5 + balDepth);
      g.add(rail);

      // Vertical thin iron gallery posts reaching up to next balcony or eaves!
      const postH = floorH;
      const postCount = Math.max(3, cols + 1);
      for (let i = 0; i < postCount; i++) {
        const px = -w * 0.48 + (i / (postCount - 1)) * w * 0.96;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, postH, 5), ironPostMat);
        post.position.set(px, by + postH * 0.5, d * 0.5 + balDepth - 0.03);
        g.add(post);
      }

      // Hanging fern baskets tucked under balcony eaves!
      if (f === floors - 1) {
        const fernMat = new THREE.MeshStandardMaterial({ color: 0x3b6c34, roughness: 0.9 });
        for (const fx of [-w * 0.28, w * 0.28]) {
          const fern = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), fernMat);
          fern.position.set(fx, by + floorH - 0.34, d * 0.5 + balDepth - 0.14);
          g.add(fern);
        }
      }

      // Draped purple-green-gold Mardi Gras beads!
      if (mardiBeads && f === 1) {
        addMardiBeads(g, -w * 0.48, w * 0.48, by + 0.52, d * 0.5 + balDepth + 0.04, rng);
      }

      // Ground-floor gallery support columns on first upper tier
      if (f === 1) {
        for (let i = 0; i < postCount; i++) {
          const px = -w * 0.48 + (i / (postCount - 1)) * w * 0.96;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, floorH, 6), ironPostMat);
          col.position.set(px, baseY + floorH * 0.5, d * 0.5 + balDepth - 0.03);
          col.castShadow = true;
          g.add(col);
        }
      }

      // Upper canopy roof overhanging top balcony!
      if (f === floors - 1) {
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 0.08, balDepth + 0.08), ironPostMat);
        canopy.position.set(0, by + floorH - 0.02, d * 0.5 + balDepth * 0.5);
        canopy.rotation.x = 0.08;
        g.add(canopy);
      }
    }

    // Optional iconic side wrap-around gallery (like LaBranche House!)
    if (balconySide) {
      const sgn = balconySide === 'right' ? 1 : -1;
      for (let f = 1; f < floors; f++) {
        const by = baseY + f * floorH;
        const sDeck = new THREE.Mesh(new THREE.BoxGeometry(balDepth, 0.09, d + balDepth), trimMat);
        sDeck.position.set(sgn * (w * 0.5 + balDepth * 0.5), by, balDepth * 0.5);
        const sRail = new THREE.Mesh(new THREE.PlaneGeometry(d + balDepth, 0.58), ironLaceMat);
        sRail.rotation.y = Math.PI / 2;
        sRail.position.set(sgn * (w * 0.5 + balDepth), by + 0.32, balDepth * 0.5);
        g.add(sDeck, sRail);
        if (roundedCorner) {
          const curveCap = new THREE.Mesh(
            new THREE.CylinderGeometry(balDepth, balDepth, 0.58, 12, 1, true, 0, Math.PI * 0.5),
            ironLaceMat
          );
          curveCap.position.set(sgn * w * 0.5, by + 0.32, d * 0.5);
          curveCap.rotation.y = sgn > 0 ? 0 : -Math.PI / 2;
          g.add(curveCap);
        }
        if (f === 1 && mardiBeads) {
          addMardiBeads(g, 0, 1.4, by + 0.52, d * 0.5 + balDepth + 0.05, rng);
        }
        for (let i = 0; i < 3; i++) {
          const pz = -d * 0.42 + (i / 2) * d * 0.84;
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, floorH, 5), ironPostMat);
          post.position.set(sgn * (w * 0.5 + balDepth - 0.03), by + floorH * 0.5, pz);
          g.add(post);
          if (f === 1) {
            const c = post.clone();
            c.position.y = baseY + floorH * 0.5;
            g.add(c);
          }
        }
        if (f === floors - 1) {
          const sc = new THREE.Mesh(new THREE.BoxGeometry(balDepth + 0.08, 0.08, d + balDepth), ironPostMat);
          sc.position.set(sgn * (w * 0.5 + balDepth * 0.5), by + floorH - 0.02, balDepth * 0.5);
          g.add(sc);
        }
      }
    }
  }

  // Cornice & Roof
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.16, d + 0.24), trimMat);
  cornice.position.y = baseY + H + 0.06;
  g.add(cornice);

  const roofH = roofType === 'mansard' ? 1.25 : 1.15;
  const roof = new THREE.Mesh(
    new THREE.CylinderGeometry(roofType === 'mansard' ? Math.min(w, d) * 0.42 : 0.02, Math.max(w, d) * 0.68, roofH, 4),
    roofMat
  );
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
  roof.position.y = baseY + H + 0.14 + roofH * 0.5;
  roof.castShadow = true;
  roof.receiveShadow = true;
  g.add(roof);

  // Cute dormer window facing street
  const dm = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.58), trimMat);
  dm.position.set(0, baseY + H + 0.6, d * 0.34);
  const dw = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.06), winMat);
  dw.position.set(0, baseY + H + 0.6, d * 0.34 + 0.3);
  const dr = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.28, 4), roofMat);
  dr.rotation.y = Math.PI / 4;
  dr.position.set(0, baseY + H + 1.05, d * 0.34);
  g.add(dm, dw, dr);

  // Weathered brick chimney stack
  const chim = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 1.05, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x8d4d3e, map: tex.brick, roughness: 0.9 })
  );
  chim.position.set((rng() > 0.5 ? 1 : -1) * w * 0.32, baseY + H + 1.05, -d * 0.25);
  chim.castShadow = true;
  g.add(chim);

  // Optional mounted shop sign / vintage neon blade sign!
  if (signTex) {
    const smat = new THREE.MeshStandardMaterial({
      map: signTex,
      emissiveMap: signTex,
      emissive: new THREE.Color(isNeon ? 0xffffff : 0xffe4a8),
      emissiveIntensity: isNeon ? 1.15 : 0.32,
      roughness: 0.35,
    });
    if (isNeon) registerWarmMat(smat, 1.45);
    const sMesh = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.85, 2.3), 0.72, 0.09), smat);
    sMesh.position.set(0, baseY + 1.88, (signSide === 'front' ? 1 : -1) * (d * 0.5 + (balconyFront ? 0.68 : 0.14)));
    g.add(sMesh);
  }
  if (bladeSign) {
    const bMat = new THREE.MeshStandardMaterial({
      map: bladeSign.tex,
      emissiveMap: bladeSign.tex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 1.25,
      roughness: 0.25,
    });
    registerWarmMat(bMat, 1.65);
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.6), ironPostMat);
    bracket.position.set(bladeSign.xOff || 0, baseY + 2.65, d * 0.5 + 0.8);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 1.18), bMat);
    blade.position.set(bladeSign.xOff || 0, baseY + 2.48, d * 0.5 + 1.15);
    g.add(bracket, blade);
  }

  return g;
}

// Build iconic Café du Monde open-air pavilion on Decatur St!
function buildCafeDuMonde(tex, registerWarmMat, registerBulb) {
  const g = new THREE.Group();
  const baseY = DIORAMA.sidewalkY;
  const W = 7.4;
  const D = 5.0;

  // Checkered historic tile patio floor
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(W, 0.12, D),
    new THREE.MeshStandardMaterial({ map: tex.checkerTile, roughness: 0.52 })
  );
  floor.position.y = baseY + 0.06;
  floor.receiveShadow = true;
  g.add(floor);

  // Dark green steel posts holding iconic scalloped awning roof
  const postMat = new THREE.MeshStandardMaterial({ color: 0x1e4d37, roughness: 0.45, metalness: 0.55 });
  for (const px of [-3.4, -1.15, 1.15, 3.4]) {
    for (const pz of [-2.25, 2.25]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 2.15, 8), postMat);
      col.position.set(px, baseY + 1.16, pz);
      col.castShadow = true;
      g.add(col);
    }
  }

  // Green & white scalloped canvas striped roof sloping gracefully outward on all sides!
  const awMat = new THREE.MeshStandardMaterial({
    map: tex.awningCafe,
    roughness: 0.72,
    side: THREE.DoubleSide,
  });
  const topRoof = new THREE.Mesh(new THREE.BoxGeometry(W - 0.8, 0.24, D - 0.8), new THREE.MeshStandardMaterial({ color: 0x225a3f, roughness: 0.65 }));
  topRoof.position.y = baseY + 2.55;
  topRoof.castShadow = true;
  g.add(topRoof);

  // Front & back sloped striped flaps forming a crisp 4-sided scalloped canopy!
  for (const sz of [1, -1]) {
    const flap = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.56, 1.48), awMat);
    flap.position.set(0, baseY + 2.24, sz * (D * 0.5 - 0.12));
    flap.rotation.x = sz * -Math.PI * 0.34;
    flap.castShadow = true;
    g.add(flap);
    // Scalloped hanging valance fringe
    const val = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.56, 0.34), awMat);
    val.position.set(0, baseY + 1.88, sz * (D * 0.5 + 0.48));
    g.add(val);
  }
  // Left & right sloped striped awnings (YXZ rotation order so they slope outward cleanly!)
  for (const sx of [-1, 1]) {
    const sideF = new THREE.Mesh(new THREE.PlaneGeometry(D + 0.56, 1.48), awMat);
    sideF.position.set(sx * (W * 0.5 - 0.12), baseY + 2.24, 0);
    sideF.rotation.order = 'YXZ';
    sideF.rotation.y = Math.PI / 2;
    sideF.rotation.x = sx * Math.PI * 0.34;
    sideF.castShadow = true;
    g.add(sideF);
    const sideVal = new THREE.Mesh(new THREE.PlaneGeometry(D + 0.56, 0.34), awMat);
    sideVal.position.set(sx * (W * 0.5 + 0.48), baseY + 1.88, 0);
    sideVal.rotation.y = Math.PI / 2;
    g.add(sideVal);
  }

  // Iconic green-and-gold Café du Monde signboard facing Decatur St & Jackson Square
  const signMat = new THREE.MeshStandardMaterial({
    map: tex.signCafeDuMonde,
    emissiveMap: tex.signCafeDuMonde,
    emissive: new THREE.Color(0xffe9b8),
    emissiveIntensity: 0.25,
    roughness: 0.42,
  });
  registerWarmMat(signMat, 0.48);
  const sFront = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.88, 0.14), signMat);
  sFront.position.set(0, baseY + 2.75, D * 0.5 + 0.08);
  const sWest = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 3.0), signMat);
  sWest.position.set(-W * 0.5 - 0.06, baseY + 2.72, 0);
  g.add(sFront, sWest);

  // Small white-tiled central kitchen kiosk puffing warm beignet steam!
  const kiosk = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 1.85, 1.8),
    new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.6 })
  );
  kiosk.position.set(1.6, baseY + 1.0, -0.5);
  kiosk.castShadow = true;
  const vent = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.22, 0.65, 8),
    new THREE.MeshStandardMaterial({ color: 0x7c8588, metalness: 0.7, roughness: 0.35 })
  );
  vent.position.set(1.6, baseY + 2.86, -0.5);
  g.add(kiosk, vent);

  // Marble-topped bistro tables with powdered-sugar beignet plates & tiny coffee cups!
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf5f2eb, roughness: 0.28 });
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  const sugarMat = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.9 });
  const cupMat = new THREE.MeshStandardMaterial({ color: 0xd9c39b, roughness: 0.45 });
  const tableLocs = [
    [-2.5, 1.2],
    [-1.1, 1.3],
    [0.3, 1.3],
    [1.8, 1.3],
    [-2.4, -0.8],
    [-0.9, -0.7],
  ];
  for (const [tx, tz] of tableLocs) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.45, 6), postMat);
    leg.position.set(tx, baseY + 0.34, tz);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 12), marbleMat);
    top.position.set(tx, baseY + 0.58, tz);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.025, 10), plateMat);
    plate.position.set(tx - 0.08, baseY + 0.62, tz);
    const beignet = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.08), sugarMat);
    beignet.position.set(tx - 0.08, baseY + 0.65, tz);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.07, 8), cupMat);
    cup.position.set(tx + 0.12, baseY + 0.64, tz + 0.05);
    g.add(leg, top, plate, beignet, cup);
  }

  // Spinning ceiling fans under the open-air pavilion!
  const fans = [];
  for (const fx of [-2.0, 0.4]) {
    const fan = new THREE.Group();
    fan.position.set(fx, baseY + 2.02, 0.5);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 8), postMat);
    fan.add(hub);
    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.02, 0.12), new THREE.MeshStandardMaterial({ color: 0x5c3c22 }));
      blade.rotation.y = (b / 4) * Math.PI * 2;
      blade.position.x = Math.cos((b / 4) * Math.PI * 2) * 0.42;
      blade.position.z = -Math.sin((b / 4) * Math.PI * 2) * 0.42;
      fan.add(blade);
    }
    g.add(fan);
    fans.push(fan);
  }

  // Warm café string lights lining perimeter eaves
  addStringLights(g, new THREE.Vector3(-3.6, baseY + 1.85, 2.65), new THREE.Vector3(3.6, baseY + 1.85, 2.65), {
    count: 11,
    sag: 0.08,
    size: 0.05,
    registerBulb,
  });

  g.position.set(14.8, 0, 1.3);
  return {
    group: g,
    fans,
    steamOrigin: new THREE.Vector3(14.8 + 1.6, baseY + 3.25, 1.3 - 0.5),
  };
}

// Build iconic long open-air French Market Arcade along the East riverfront side
function buildFrenchMarket(tex, registerWarmMat, rng) {
  const g = new THREE.Group();
  const baseY = DIORAMA.sidewalkY;
  const W = 3.2;
  const D = 10.6;

  const stuccoMat = new THREE.MeshStandardMaterial({ color: 0xe6d4b5, map: tex.stucco, roughness: 0.85 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xa4573e, roughness: 0.72 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0x523e30, roughness: 0.8 });

  const pad = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, D), new THREE.MeshStandardMaterial({ map: tex.flagstone, roughness: 0.86 }));
  pad.position.y = baseY + 0.07;
  pad.receiveShadow = true;
  g.add(pad);

  // Colonnade pillars along both long sides
  for (let i = 0; i <= 5; i++) {
    const z = -D * 0.45 + (i / 5) * D * 0.9;
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.0, 0.26), stuccoMat);
      p.position.set(sx * (W * 0.44), baseY + 1.14, z);
      p.castShadow = true;
      g.add(p);
    }
  }

  // Pitched terracotta Spanish-tile arcade roof + green fascia + clerestory ridge vent!
  const roofMatDark = new THREE.MeshStandardMaterial({ color: 0x8a4630, roughness: 0.78 });
  const fasciaMat = new THREE.MeshStandardMaterial({ color: 0x24523d, roughness: 0.6 });
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(W + 0.35, 0.16, D + 0.35), fasciaMat);
  fascia.position.y = baseY + 2.16;
  g.add(fascia);
  // Stepped terracotta roof ribs & neat crest ridge along the French Market arcade
  const rGeo = new THREE.ConeGeometry(2.55, 1.22, 4);
  rGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(rGeo, roofMat);
  roof.scale.set(1.06, 1.0, D / 3.4);
  roof.position.y = baseY + 2.78;
  roof.castShadow = true;
  g.add(roof);
  const ridgeCap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, D * 0.72), fasciaMat);
  ridgeCap.position.y = baseY + 3.24;
  ridgeCap.castShadow = true;
  const ridgeRoof = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.09, D * 0.76), roofMatDark);
  ridgeRoof.position.y = baseY + 3.4;
  g.add(ridgeCap, ridgeRoof);

  // French Market header sign facing Decatur St south!
  const fmSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 0.72, 0.14),
    new THREE.MeshStandardMaterial({
      map: tex.signFrenchMarket,
      emissiveMap: tex.signFrenchMarket,
      emissive: new THREE.Color(0xffe1a6),
      emissiveIntensity: 0.22,
      roughness: 0.45,
    })
  );
  registerWarmMat(fmSign.material, 0.48);
  fmSign.position.set(0, baseY + 2.4, D * 0.5 + 0.05);
  g.add(fmSign);

  // Colorful vendor stalls inside with citrus, flowers, spices & crawfish crates!
  const stallCols = [tex.awningCoral, tex.awningGold, tex.awningNavy];
  const produceCols = [0xe88a2e, 0xd43b3b, 0x4b9944, 0xdf6ca2, 0xe8c73f];
  for (let i = 0; i < 4; i++) {
    const sz = -D * 0.34 + i * 2.4;
    const tbl = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.48, 0.95), postMat);
    tbl.position.set(0, baseY + 0.38, sz);
    tbl.castShadow = true;
    g.add(tbl);
    const aw = new THREE.Mesh(
      new THREE.PlaneGeometry(2.05, 0.72),
      new THREE.MeshStandardMaterial({ map: stallCols[i % 3], side: THREE.DoubleSide })
    );
    aw.position.set(-W * 0.46, baseY + 1.68, sz);
    aw.rotation.y = Math.PI / 2;
    aw.rotation.x = 0.45;
    g.add(aw);
    for (let k = 0; k < 4; k++) {
      const crate = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.18, 0.32),
        new THREE.MeshStandardMaterial({ color: produceCols[(i + k + Math.floor(rng() * 3)) % produceCols.length], roughness: 0.75 })
      );
      crate.position.set(-0.55 + k * 0.38, baseY + 0.7, sz + (k % 2 === 0 ? -0.18 : 0.18));
      g.add(crate);
    }
  }

  g.position.set(21.4, 0, -1.6);
  return g;
}

// Build iconic colorful New Orleans Shotgun Houses with gingerbread trim & porch swing!
function buildShotgunHouse(x, z, colorHex, trimHex, hasSwing = false) {
  const g = new THREE.Group();
  const baseY = DIORAMA.sidewalkY;
  const W = 2.05;
  const D = 4.6;
  const H = 1.9;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(W, H, D),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.78 })
  );
  body.position.y = baseY + H * 0.5 + 0.18;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Raised brick piers
  const pier = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.2, D - 0.1), new THREE.MeshStandardMaterial({ color: 0x6f4338, roughness: 0.9 }));
  pier.position.y = baseY + 0.1;
  g.add(pier);

  // Steep narrow gable tin roof
  const rShape = new THREE.Shape();
  rShape.moveTo(-W * 0.58, 0);
  rShape.lineTo(0, 1.05);
  rShape.lineTo(W * 0.58, 0);
  rShape.closePath();
  const roof = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rShape, { depth: D + 0.65, bevelEnabled: false }),
    new THREE.MeshStandardMaterial({ color: 0x455059, roughness: 0.52, metalness: 0.35 })
  );
  roof.position.set(0, baseY + H + 0.16, -(D + 0.65) * 0.5 + 0.3);
  roof.castShadow = true;
  g.add(roof);

  // Covered front porch with delicate cream posts
  const porch = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, 0.85), new THREE.MeshStandardMaterial({ color: 0x735641, roughness: 0.8 }));
  porch.position.set(0, baseY + 0.14, D * 0.5 + 0.35);
  g.add(porch);
  const trimMat = new THREE.MeshStandardMaterial({ color: trimHex, roughness: 0.6 });
  for (const px of [-W * 0.44, W * 0.44]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.75, 0.08), trimMat);
    post.position.set(px, baseY + 1.05, D * 0.5 + 0.72);
    g.add(post);
  }
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.25, 0.06), new THREE.MeshStandardMaterial({ color: trimHex, roughness: 0.65 }));
  door.position.set(-0.35, baseY + 0.84, D * 0.5 + 0.02);
  g.add(door);

  // Rear window, door & side windows so 360-degree rear orbit looks finished!
  const rWinMat = new THREE.MeshStandardMaterial({ color: 0x3b4852, emissive: 0xffd082, emissiveIntensity: 0.3, roughness: 0.3 });
  const backWin = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.06), rWinMat);
  backWin.position.set(0.32, baseY + 1.12, -D * 0.5 - 0.02);
  const backDoor = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.2, 0.06), new THREE.MeshStandardMaterial({ color: trimHex, roughness: 0.65 }));
  backDoor.position.set(-0.38, baseY + 0.82, -D * 0.5 - 0.02);
  g.add(backWin, backDoor);
  for (const sx of [-1, 1]) {
    for (const wz of [-1.0, 0.9]) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.52), rWinMat);
      sw.position.set(sx * (W * 0.5 + 0.02), baseY + 1.12, wz);
      g.add(sw);
    }
  }

  // Animated wooden front porch swing hanging from eaves!
  let swingPivot = null;
  if (hasSwing) {
    swingPivot = new THREE.Group();
    swingPivot.position.set(0.42, baseY + 1.75, D * 0.5 + 0.42);
    const ropeMat = new THREE.MeshBasicMaterial({ color: 0x4b3b2d });
    for (const rx of [-0.26, 0.26]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.0, 4), ropeMat);
      rope.position.set(rx, -0.5, 0);
      swingPivot.add(rope);
    }
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.28), new THREE.MeshStandardMaterial({ color: 0xf0e8d8, roughness: 0.7 }));
    bench.position.set(0, -1.0, 0);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.06), new THREE.MeshStandardMaterial({ color: 0xf0e8d8, roughness: 0.7 }));
    back.position.set(0, -0.88, -0.11);
    swingPivot.add(bench, back);
    g.add(swingPivot);
  }

  g.position.set(x, 0, z);
  return { group: g, swingPivot };
}

export function buildNeighborhoods(scene, tex, registerWarmMat) {
  const rng = mulberry32(1862);
  const group = new THREE.Group();
  const stringBulbs = [];
  const registerBulb = (mat) => stringBulbs.push(mat);

  // --- Café du Monde ---
  const cafe = buildCafeDuMonde(tex, registerWarmMat, registerBulb);
  group.add(cafe.group);

  // --- French Market Arcade ---
  const market = buildFrenchMarket(tex, registerWarmMat, rng);
  group.add(market);

  // --- WEST QUARTER (Royal St & St. Peter St) ---
  // Iconic LaBranche Corner Rounded-Gallery House facing Jackson Square & Decatur St!
  const labranche = buildCreoleTownhouse(
    {
      w: 3.6,
      d: 3.8,
      floors: 3,
      useBrick: true,
      shutterColor: PALETTE.shutterGreen,
      awningTex: tex.awningBurgundy,
      balconyFront: true,
      balconySide: 'right',
      roundedCorner: true,
      mardiBeads: true,
      roofType: 'mansard',
      signTex: tex.signRoyal,
    },
    tex,
    registerWarmMat,
    rng
  );
  labranche.position.set(-12.8, 0, 1.5);
  group.add(labranche);

  // Royal Street / Decatur south-west townhouse row
  const westSouthSpecs = [
    { x: -16.6, z: 1.5, w: 3.5, d: 3.6, floors: 3, wallColor: PALETTE.stuccoBlush, shutterColor: PALETTE.shutterNavy, awningTex: tex.awningNavy, mardiBeads: true, signTex: tex.signPoBoys, isNeon: true },
    { x: -20.5, z: 1.4, w: 3.6, d: 3.7, floors: 2, wallColor: PALETTE.stuccoButter, shutterColor: PALETTE.shutterGreen, awningTex: tex.awningGold, mardiBeads: false, bladeSign: { tex: tex.signNeonJazz, xOff: 0.9 } },
  ];
  for (const s of westSouthSpecs) {
    const h = buildCreoleTownhouse(s, tex, registerWarmMat, rng);
    h.position.set(s.x, 0, s.z);
    group.add(h);
  }

  // Preservation Hall & North-West Royal Street Jazz Houses
  const presHall = buildCreoleTownhouse(
    {
      w: 4.0,
      d: 3.4,
      floors: 2,
      wallColor: 0xc2b29b,
      shutterColor: 0x3b2c25,
      balconyFront: true,
      mardiBeads: true,
      signTex: tex.signPreservation,
      isNeon: true,
    },
    tex,
    registerWarmMat,
    rng
  );
  presHall.position.set(-14.0, 0, -9.2);
  group.add(presHall);

  const westMid = buildCreoleTownhouse(
    {
      w: 3.6,
      d: 3.3,
      floors: 3,
      wallColor: PALETTE.stuccoLavender,
      shutterColor: PALETTE.shutterSlate,
      balconyFront: true,
      roofType: 'mansard',
      awningTex: tex.awningCoral,
    },
    tex,
    registerWarmMat,
    rng
  );
  westMid.position.set(-20.6, 0, -3.2);
  westMid.rotation.y = Math.PI / 2;
  group.add(westMid);

  // Cute hidden West Courtyard fountain peeking behind Preservation Hall!
  const courtF = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.72, 0.25, 16),
    new THREE.MeshStandardMaterial({ color: 0x9c9488, roughness: 0.8 })
  );
  courtF.position.set(-18.2, DIORAMA.sidewalkY + 0.12, -9.8);
  const courtW = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.14, 16), new THREE.MeshBasicMaterial({ color: 0x4b9aa0 }));
  courtW.position.set(-18.2, DIORAMA.sidewalkY + 0.21, -9.8);
  group.add(courtF, courtW);

  // Vibrant Trio of Shotgun Houses along the North-West historic edge!
  const sg1 = buildShotgunHouse(-21.2, -15.3, PALETTE.stuccoAqua, 0xf6efe2, true);
  const sg2 = buildShotgunHouse(-18.4, -15.3, PALETTE.stuccoCoral, 0xfaf0d8, false);
  const sg3 = buildShotgunHouse(-15.6, -15.3, 0xe8c460, 0x264d3b, false);
  group.add(sg1.group, sg2.group, sg3.group);

  // --- EAST QUARTER (Bourbon / Chartres Jazz Clubs & Creole Row) ---
  const eastSpecs = [
    { x: 13.8, z: -13.6, w: 3.4, d: 3.8, floors: 3, wallColor: PALETTE.stuccoOchre, shutterColor: PALETTE.shutterGreen, awningTex: tex.awningBurgundy, mardiBeads: true, signTex: tex.signNeonBourbon, isNeon: true, bladeSign: { tex: tex.signNeonBlues, xOff: -0.9 } },
    { x: 17.5, z: -13.6, w: 3.5, d: 3.6, floors: 2, wallColor: PALETTE.stuccoSage, shutterColor: PALETTE.shutterBurgundy, awningTex: tex.awningGold, mardiBeads: true, signTex: tex.signNeonJazz, isNeon: true },
    { x: 21.1, z: -13.6, w: 3.3, d: 3.8, floors: 3, useBrick: true, shutterColor: PALETTE.shutterNavy, roofType: 'mansard', mardiBeads: true, signTex: tex.signOysters, isNeon: true },
  ];
  for (const s of eastSpecs) {
    const h = buildCreoleTownhouse(s, tex, registerWarmMat, rng);
    h.position.set(s.x, 0, s.z);
    group.add(h);
  }

  // Charming rooftop cypress water tower peeking above East Quarter club!
  const wt = new THREE.Group();
  wt.position.set(21.1, DIORAMA.sidewalkY + 5.7, -14.1);
  const wtLegMat = new THREE.MeshStandardMaterial({ color: 0x2b2623, roughness: 0.7 });
  for (const lx of [-0.36, 0.36]) {
    for (const lz of [-0.36, 0.36]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.9, 5), wtLegMat);
      leg.position.set(lx, 0.45, lz);
      wt.add(leg);
    }
  }
  const wtTank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.58, 0.98, 12),
    new THREE.MeshStandardMaterial({ color: 0x70513b, roughness: 0.88 })
  );
  wtTank.position.y = 1.32;
  const wtRoof = new THREE.Mesh(
    new THREE.ConeGeometry(0.64, 0.48, 12),
    new THREE.MeshStandardMaterial({ color: 0x454e56, roughness: 0.65 })
  );
  wtRoof.position.y = 2.02;
  wt.add(wtTank, wtRoof);
  group.add(wt);

  // Cute Oyster & Gumbo pocket café gazebo nestled beneath East courtyard Live Oak!
  const kiosk = buildCreoleTownhouse(
    {
      w: 2.8,
      d: 2.4,
      floors: 2,
      wallColor: PALETTE.stuccoCerulean,
      shutterColor: 0xf0e8d6,
      balconyFront: true,
      awningTex: tex.awningCoral,
      signTex: tex.signOysters,
      isNeon: true,
    },
    tex,
    registerWarmMat,
    rng
  );
  kiosk.position.set(17.8, 0, -4.6);
  kiosk.rotation.y = -Math.PI / 2;
  group.add(kiosk);

  // --- Overhead Festoon String Lights spanning French Quarter Alleys & Courtyards! ---
  addStringLights(group, new THREE.Vector3(-11.2, 3.3, -12.0), new THREE.Vector3(-11.2, 3.3, -16.8), { count: 8, sag: 0.35, registerBulb });
  addStringLights(group, new THREE.Vector3(11.2, 3.3, -12.0), new THREE.Vector3(11.2, 3.3, -16.8), { count: 8, sag: 0.35, registerBulb });
  // West Royal St alley festoons!
  for (const ax of [-13.5, -16.2, -18.8]) {
    addStringLights(group, new THREE.Vector3(ax, 3.15, -0.6), new THREE.Vector3(ax, 3.15, -7.2), { count: 9, sag: 0.45, color: 0xffd782, registerBulb });
  }
  // Pirate's Alley & Père Antoine Alley hugging St. Louis Cathedral!
  addStringLights(group, new THREE.Vector3(-4.5, 3.4, -12.2), new THREE.Vector3(-5.1, 3.4, -16.4), { count: 7, sag: 0.25, color: 0xffde94, registerBulb });
  addStringLights(group, new THREE.Vector3(4.5, 3.4, -12.2), new THREE.Vector3(5.1, 3.4, -16.4), { count: 7, sag: 0.25, color: 0xffde94, registerBulb });
  // East Bourbon St alley festoons!
  for (const ax of [13.5, 16.5, 19.6]) {
    addStringLights(group, new THREE.Vector3(ax, 3.0, -7.2), new THREE.Vector3(ax, 3.0, -11.5), { count: 7, sag: 0.38, color: 0xffc77d, registerBulb });
  }

  scene.add(group);

  function update(elapsed, moodState) {
    // Spinning ceiling fans at Café du Monde
    for (const f of cafe.fans) f.rotation.y = elapsed * 2.8;

    // Gentle Shotgun House porch swing rocking
    if (sg1.swingPivot) sg1.swingPivot.rotation.x = Math.sin(elapsed * 1.4) * 0.14;

    // String bulbs glow brightly as twilight falls
    const bulbGlow = 0.55 + 0.45 * moodState.lampIntensity;
    for (const m of stringBulbs) {
      m.color.setRGB(1.0 * bulbGlow, 0.85 * bulbGlow, 0.56 * bulbGlow);
    }
  }

  return {
    group,
    cafeSteamOrigin: cafe.steamOrigin,
    update,
  };
}
