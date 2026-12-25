import * as THREE from 'three';
import { groundHeight, WATER_Y } from './terrain.js';
import {
  createRoofGeometry, roofHipBeam, setShadow, glowSprite, instanced,
} from './utils.js';
import { roofTileTexture, woodTexture, stoneTexture, lanternTexture, plaqueTexture } from './textures.js';

export function createArchitecture() {
  const group = new THREE.Group();
  const lanternMaterials = [];
  const lanternGlows = [];
  const swayLanterns = [];
  const landmarks = [];
  const waterlineAnimated = [];

  // ---- Shared materials -------------------------------------------------
  const vermilion = new THREE.MeshStandardMaterial({ color: 0xa4362a, roughness: 0.52, metalness: 0.06 });
  const darkWood = new THREE.MeshStandardMaterial({ map: woodTexture('#4c2a1d', '#2a150e'), roughness: 0.68 });
  const redWood = new THREE.MeshStandardMaterial({ color: 0x7c2b22, roughness: 0.6 });
  const plaster = new THREE.MeshStandardMaterial({ color: 0xe9dfcb, roughness: 0.94 });
  const stone = new THREE.MeshStandardMaterial({ map: stoneTexture('#c9c3b4', '#8a8579'), roughness: 0.9 });
  const darkStone = new THREE.MeshStandardMaterial({ map: stoneTexture('#8a8a82', '#5d5d57'), roughness: 0.92 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd4ab5c, roughness: 0.32, metalness: 0.72 });
  const jadeRoofMat = new THREE.MeshStandardMaterial({
    map: roofTileTexture('#2e6360', '#1c4040', '#7da9a0'),
    roughness: 0.45, metalness: 0.14, side: THREE.DoubleSide,
  });
  const slateRoofMat = new THREE.MeshStandardMaterial({
    map: roofTileTexture('#3b444b', '#252c32', '#737f88'),
    roughness: 0.62, metalness: 0.08, side: THREE.DoubleSide,
  });
  const silkMat = new THREE.MeshStandardMaterial({
    map: lanternTexture(),
    color: 0xffd3a0,
    emissive: 0xff5a1c,
    emissiveIntensity: 0.75,
    roughness: 0.75,
  });
  lanternMaterials.push(silkMat);
  const latticeMat = new THREE.MeshStandardMaterial({ color: 0x5c3322, roughness: 0.7 });

  // ---- Helper builders --------------------------------------------------
  function makeLantern(scale = 1, { withGlow = true, string = false } = {}) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.14 * scale, 12, 9), silkMat);
    body.scale.set(1, 1.22, 1);
    g.add(body);
    const capGeo = new THREE.CylinderGeometry(0.07 * scale, 0.07 * scale, 0.035 * scale, 10);
    const capTop = new THREE.Mesh(capGeo, gold); capTop.position.y = 0.17 * scale;
    const capBot = new THREE.Mesh(capGeo, gold); capBot.position.y = -0.17 * scale;
    g.add(capTop, capBot);
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.012 * scale, 0.028 * scale, 0.13 * scale, 6), redWood);
    tassel.position.y = -0.245 * scale;
    g.add(tassel);
    if (!string) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 4), darkWood);
      cord.position.y = 0.27 * scale;
      g.add(cord);
    }
    if (withGlow) {
      const glow = glowSprite(1.0 * scale, 0xff9a4d, 0.45);
      glow.userData.baseScale = 1.0 * scale;
      lanternGlows.push(glow);
      g.add(glow);
    }
    swayLanterns.push({ obj: g, phase: Math.random() * 6.28, amp: 0.045 + Math.random() * 0.03 });
    return g;
  }
  group.makeLantern = makeLantern;

  function balustrade(w, d, y, { openingFront = true, mat = stone } = {}) {
    const g = new THREE.Group();
    const railH = 0.22;
    const postGeo = new THREE.BoxGeometry(0.075, railH + 0.08, 0.075);
    const finialGeo = new THREE.SphereGeometry(0.055, 7, 5);
    const addRail = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.035, 0.045), mat);
      bar.position.set((x0 + x1) / 2, y + railH, (z0 + z1) / 2);
      bar.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
      g.add(bar);
      const n = Math.max(2, Math.round(len / 0.42));
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const p = new THREE.Mesh(postGeo, mat);
        p.position.set(x0 + (x1 - x0) * t, y + railH / 2, z0 + (z1 - z0) * t);
        g.add(p);
        if (i === 0 || i === n || i % 2 === 0) {
          const f = new THREE.Mesh(finialGeo, mat);
          f.position.set(p.position.x, y + railH + 0.075, p.position.z);
          g.add(f);
        }
      }
    };
    const hw = w / 2, hd = d / 2;
    addRail(-hw, -hd, hw, -hd);
    addRail(-hw, hd, hw, hd);
    addRail(-hw, -hd, -hw, hd);
    addRail(hw, -hd, hw, hd);
    if (openingFront) {
      // Remove central front rail by drawing two half rails instead — handled by caller via flag
    }
    setShadow(g);
    return g;
  }

  /** Lattice screen panel for doors / windows. */
  function latticePanel(w, h, { bars = 4 } = {}) {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.045, 0.045), latticeMat);
    frame.position.y = h / 2; g.add(frame);
    const frameB = frame.clone(); frameB.position.y = -h / 2; g.add(frameB);
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.045, h, 0.045), latticeMat);
    frameL.position.x = -w / 2; g.add(frameL);
    const frameR = frameL.clone(); frameR.position.x = w / 2; g.add(frameR);
    for (let i = 1; i < bars; i++) {
      const t = i / bars;
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.022, h, 0.025), latticeMat);
      v.position.set(-w / 2 + w * t, 0, 0); g.add(v);
      const hbar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.022, 0.025), latticeMat);
      hbar.position.set(0, -h / 2 + h * t, 0); g.add(hbar);
    }
    // diagonal diamond accents
    const diag = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w, h) * 1.15, 0.018, 0.02), latticeMat);
    diag.rotation.z = Math.PI / 4; g.add(diag);
    const diag2 = diag.clone(); diag2.rotation.z = -Math.PI / 4; g.add(diag2);
    return g;
  }

  /** Complete Chinese pavilion / hall with sweeping upturned eaves. */
  function makePavilion({
    x, z, baseY, w = 3.2, d = 2.5, levels = 1,
    roof = jadeRoofMat, hall = true, plaque = 'NANBEIGE',
    lanternCount = 4, stepDir = 1,
  } = {}) {
    const root = new THREE.Group();
    root.position.set(x, baseY, z);

    // Two-tier stone terrace
    const plat1 = new THREE.Mesh(new THREE.BoxGeometry(w + 1.15, 0.16, d + 1.15), darkStone);
    plat1.position.y = 0.08;
    const plat2 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 0.16, d + 0.7), stone);
    plat2.position.y = 0.24;
    root.add(plat1, plat2);
    setShadow(root);

    // Balustrade with front stair opening
    const railY = 0.32;
    const bw = w + 0.7, bd = d + 0.7;
    const postGeo = new THREE.BoxGeometry(0.07, 0.26, 0.07);
    const finialGeo = new THREE.SphereGeometry(0.05, 6, 5);
    const railSeg = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.032, 0.04), stone);
      bar.position.set((x0 + x1) / 2, railY + 0.21, (z0 + z1) / 2);
      bar.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
      root.add(bar);
      const n = Math.max(1, Math.round(len / 0.5));
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const p = new THREE.Mesh(postGeo, stone);
        p.position.set(x0 + (x1 - x0) * t, railY + 0.1, z0 + (z1 - z0) * t);
        root.add(p);
        if (i === 0 || i === n) {
          const f = new THREE.Mesh(finialGeo, stone);
          f.position.set(p.position.x, railY + 0.26, p.position.z);
          root.add(f);
        }
      }
    };
    const hw = bw / 2, hd = bd / 2;
    const gap = w * 0.24;
    railSeg(-hw, -hd, hw, -hd);
    railSeg(-hw, hd, -gap, hd);
    railSeg(gap, hd, hw, hd);
    railSeg(-hw, -hd, -hw, hd);
    railSeg(hw, -hd, hw, hd);

    // Front staircase
    for (let i = 0; i < 4; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(gap * 2, 0.075, 0.2), stone);
      st.position.set(0, 0.28 - i * 0.075, hd + 0.1 + i * 0.2 * stepDir);
      root.add(st);
      setShadow(st);
    }

    let levelY = 0.32;
    let curW = w, curD = d;
    for (let lv = 0; lv < levels; lv++) {
      const floor = new THREE.Group();
      floor.position.y = levelY;

      // Wooden floor deck
      const deck = new THREE.Mesh(new THREE.BoxGeometry(curW + 0.15, 0.07, curD + 0.15), darkWood);
      deck.position.y = 0.035;
      floor.add(deck);

      const colH = levels > 1 && lv === 0 ? 1.12 : 0.98;
      const colR = 0.065 - lv * 0.008;
      // Columns along perimeter
      const colXs = [-curW / 2, 0, curW / 2];
      const colZs = [-curD / 2, curD / 2];
      for (const cx of colXs) for (const cz of colZs) {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(colR * 1.7, colR * 1.9, 0.08, 10), stone);
        base.position.set(cx, 0.07, cz);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(colR, colR * 1.08, colH, 10), vermilion);
        col.position.set(cx, 0.07 + colH / 2, cz);
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(colR * 1.25, colR * 1.25, 0.035, 10), gold);
        ring.position.set(cx, 0.07 + colH - 0.05, cz);
        floor.add(base, col, ring);
        // Dougong bracket cluster under eaves
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.14), darkWood);
        b1.position.set(cx, colH + 0.09, cz);
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.28), darkWood);
        b2.position.set(cx, colH + 0.145, cz);
        floor.add(b1, b2);
      }

      // Walls / lattice screens
      if (hall && lv === 0) {
        const backWall = new THREE.Mesh(new THREE.BoxGeometry(curW, colH * 0.88, 0.07), plaster);
        backWall.position.set(0, 0.07 + colH * 0.44, -curD / 2 + 0.04);
        floor.add(backWall);
        for (const sx of [-1, 1]) {
          const side = new THREE.Mesh(new THREE.BoxGeometry(0.07, colH * 0.88, curD * 0.55), plaster);
          side.position.set(sx * (curW / 2 - 0.04), 0.07 + colH * 0.44, -curD * 0.22);
          floor.add(side);
          const win = latticePanel(curD * 0.38, colH * 0.5, { bars: 3 });
          win.rotation.y = Math.PI / 2;
          win.position.set(sx * (curW / 2 - 0.01), 0.07 + colH * 0.52, curD * 0.24);
          floor.add(win);
        }
        // Front lattice doors flanking the entrance
        for (const sx of [-1, 1]) {
          const door = latticePanel(curW * 0.27, colH * 0.82, { bars: 3 });
          door.position.set(sx * (curW * 0.36), 0.07 + colH * 0.46, curD / 2 - 0.02);
          floor.add(door);
        }
        // Plaque over entrance
        const pl = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, 0.34, 0.05),
          new THREE.MeshStandardMaterial({ map: plaqueTexture(plaque), roughness: 0.45 })
        );
        pl.position.set(0, colH + 0.03, curD / 2 + 0.06);
        floor.add(pl);
      } else if (levels > 1) {
        // Upper veranda balustrade
        const vrail = balustrade(curW + 0.06, curD + 0.06, 0.04, { mat: redWood });
        floor.add(vrail);
        for (const sx of [-1, 1]) {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.06, colH * 0.8, curD * 0.7), plaster);
          wall.position.set(sx * (curW / 2 - 0.04), 0.07 + colH * 0.4, -curD * 0.15);
          floor.add(wall);
        }
      }

      // Sweeping roof
      const eaveW = curW / 2 + 0.62, eaveD = curD / 2 + 0.62;
      const roofH = 0.72 + (levels - lv) * 0.08;
      const roofGeo = createRoofGeometry(eaveW, eaveD, roofH, { cornerLift: 0.42, ridgeRatio: 0.38 });
      const roofMesh = new THREE.Mesh(roofGeo, roof);
      roofMesh.position.y = colH + 0.14;
      floor.add(roofMesh);

      // Ridge beam & hip ribs with gilded upturned tips
      const ridgeLen = eaveW * 0.76;
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.09, 0.11), darkStone);
      ridge.position.y = colH + 0.14 + roofH + 0.03;
      floor.add(ridge);
      for (const sx of [-1, 1]) {
        const finial = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.19, 5), gold);
        finial.position.set(sx * (ridgeLen / 2 + 0.04), colH + 0.14 + roofH + 0.11, 0);
        finial.rotation.z = -sx * 0.28;
        floor.add(finial);
      }
      const hipMat = darkStone;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const beam = roofHipBeam(
          sx * ridgeLen * 0.38, 0,
          sx * eaveW, sz * eaveD,
          roofH, 0.42, 0.038, hipMat
        );
        beam.position.y = colH + 0.14;
        floor.add(beam);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), gold);
        tip.position.set(sx * eaveW, colH + 0.14 + 0.42 + 0.07, sz * eaveD);
        floor.add(tip);
      }

      // Hanging lanterns under the eaves
      if (lanternCount > 0 && lv === levels - 1) {
        const positions = [
          [-eaveW * 0.72, eaveD * 0.78], [eaveW * 0.72, eaveD * 0.78],
          [-eaveW * 0.72, -eaveD * 0.78], [eaveW * 0.72, -eaveD * 0.78],
        ].slice(0, lanternCount);
        for (const [lx, lz] of positions) {
          const lan = makeLantern(0.82);
          lan.position.set(lx, colH + 0.06, lz);
          floor.add(lan);
        }
      }

      root.add(floor);
      setShadow(floor);
      levelY += colH + roofH * 0.48;
      curW *= 0.72;
      curD *= 0.72;
    }
    return root;
  }

  /** Three-tier moon-gazing pagoda. */
  function makePagoda(x, z, baseY) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    let y = 0;
    for (let lv = 0; lv < 3; lv++) {
      const w = 2.05 - lv * 0.42;
      const colH = 0.92 - lv * 0.06;
      const tier = new THREE.Group();
      tier.position.y = y;
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.55, 0.14, w + 0.55), stone);
      plinth.position.y = 0.07;
      tier.add(plinth);
      const rail = balustrade(w + 0.3, w + 0.3, 0.14, { mat: stone });
      tier.add(rail);
      const core = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, colH, w * 0.72), plaster);
      core.position.y = 0.14 + colH / 2;
      tier.add(core);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, colH, 8), vermilion);
        col.position.set(sx * w / 2, 0.14 + colH / 2, sz * w / 2);
        tier.add(col);
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.14), darkWood);
        b.position.set(sx * w / 2, 0.14 + colH + 0.03, sz * w / 2);
        tier.add(b);
      }
      const win = latticePanel(w * 0.36, colH * 0.56, { bars: 3 });
      win.position.set(0, 0.14 + colH * 0.52, w * 0.36 + 0.02);
      tier.add(win);
      const eave = w / 2 + 0.48;
      const rh = 0.58 - lv * 0.05;
      const roof = new THREE.Mesh(
        createRoofGeometry(eave, eave, rh, { cornerLift: 0.36, ridgeRatio: 0.25 }),
        lv % 2 ? slateRoofMat : jadeRoofMat
      );
      roof.position.y = 0.14 + colH + 0.06;
      tier.add(roof);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), gold);
        tip.position.set(sx * eave, 0.14 + colH + 0.06 + 0.36 + 0.06, sz * eave);
        tier.add(tip);
      }
      if (lv < 2) {
        const lan = makeLantern(0.62);
        lan.position.set(0, 0.14 + colH - 0.04, eave * 0.82);
        tier.add(lan);
      }
      g.add(tier);
      setShadow(tier);
      y += 0.14 + colH + rh * 0.58;
    }
    // Gilded finial (宝顶)
    const spire = new THREE.Group();
    spire.position.y = y;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.14, 10), gold);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), gold);
    orb.position.y = 0.19;
    const needle = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.44, 8), gold);
    needle.position.y = 0.5;
    spire.add(base, orb, needle);
    g.add(spire);
    return g;
  }

  /** White courtyard wall with circular moon gate. */
  function makeMoonGate(x, z, baseY, angle = 0) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    g.rotation.y = angle;
    const wallW = 4.4, wallH = 1.35, thick = 0.22;
    const holeR = 0.66;
    const holeY = holeR * 0.88;
    // White plaster wall with a true circular moon-gate opening
    const shape = new THREE.Shape();
    shape.moveTo(-wallW / 2, 0);
    shape.lineTo(wallW / 2, 0);
    shape.lineTo(wallW / 2, wallH);
    shape.lineTo(-wallW / 2, wallH);
    shape.closePath();
    const hole = new THREE.Path();
    hole.absarc(0, holeY, holeR, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    const wallGeo = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 32 });
    const wall = new THREE.Mesh(wallGeo, plaster);
    wall.position.z = -thick / 2;
    g.add(wall);
    // Stone ring framing the moon gate
    const ring = new THREE.Mesh(new THREE.TorusGeometry(holeR, 0.075, 8, 32), darkStone);
    ring.position.y = holeY;
    g.add(ring);
    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(holeR - 0.06, 0.025, 6, 32), stone);
    ringInner.position.y = holeY;
    g.add(ringInner);
    // Grey tiled wall coping
    const coping = new THREE.Mesh(createRoofGeometry(wallW / 2 + 0.12, thick / 2 + 0.16, 0.16, { cornerLift: 0.03 }), slateRoofMat);
    coping.position.y = wallH;
    g.add(coping);
    setShadow(g);
    return g;
  }

  /** Traditional arched stone bridge spanning north-south across the river. */
  function makeArchBridge(x, zCenter, span = 4.4, width = 1.15) {
    const g = new THREE.Group();
    g.position.set(x, 0, zCenter);
    const arch = (t) => Math.sin(Math.PI * t) * 0.62 + 0.14;

    // Solid stone arch side walls with a semicircular cutout
    const shape = new THREE.Shape();
    const hw = span / 2;
    shape.moveTo(-hw, -0.9);
    shape.lineTo(-hw, 0.14);
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      shape.lineTo(-hw + t * span, arch(t));
    }
    shape.lineTo(hw, -0.9);
    shape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(-hw * 0.72, -0.9);
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      hole.lineTo(-hw * 0.72 + t * hw * 1.44, Math.sin(Math.PI * t) * 0.62 - 0.18);
    }
    hole.lineTo(hw * 0.72, -0.9);
    hole.closePath();
    shape.holes.push(hole);
    const sideGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
    for (const sx of [-1, 1]) {
      const side = new THREE.Mesh(sideGeo, stone);
      side.rotation.y = Math.PI / 2;
      side.position.set(sx * (width / 2) - (sx > 0 ? 0 : 0.14), 0, 0);
      g.add(side);
      setShadow(side);
    }

    // Deck slabs following the arch
    const n = 22;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const z = -hw + t * span;
      const y = arch(t) + 0.04;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(width, 0.075, span / n + 0.02), i % 3 === 0 ? darkStone : stone);
      slab.position.set(0, y, z);
      const slope = Math.cos(Math.PI * t) * (Math.PI * 0.62 / span);
      slab.rotation.x = -Math.atan(slope);
      g.add(slab);
      setShadow(slab);
      // Balusters & railings on both sides
      if (i % 2 === 0) for (const sx of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.28, 0.075), stone);
        post.position.set(sx * (width / 2), y + 0.16, z);
        g.add(post);
      }
    }
    // Curved top rails
    for (const sx of [-1, 1]) {
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        pts.push(new THREE.Vector3(sx * (width / 2), arch(t) + 0.32, -hw + t * span));
      }
      const rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.045, 6, false), stone);
      g.add(rail);
      for (const sz of [-1, 1]) {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), stone);
        cap.position.set(sx * (width / 2), arch(sz > 0 ? 1 : 0) + 0.38, sz * hw);
        g.add(cap);
      }
    }
    return g;
  }

  /** Zigzag wooden bridge with red railings across the western channel. */
  function makeZigzagBridge(x, zStart, zEnd, segs = 4) {
    const g = new THREE.Group();
    g.position.set(x, 0, 0);
    const y = 0.28;
    const dz = (zEnd - zStart) / segs;
    const offsets = [0, 0.48, -0.38, 0.42, 0];
    let px = offsets[0], pz = zStart;
    for (let i = 0; i < segs; i++) {
      const nx = offsets[i + 1], nz = zStart + dz * (i + 1);
      const len = Math.hypot(nx - px, nz - pz);
      const ang = Math.atan2(nx - px, nz - pz);
      const seg = new THREE.Group();
      seg.position.set((px + nx) / 2, y, (pz + nz) / 2);
      seg.rotation.y = ang;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.09, len + 0.12), redWood);
      seg.add(deck);
      for (const sx of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, len + 0.05), vermilion);
        rail.position.set(sx * 0.4, 0.3, 0);
        seg.add(rail);
        for (let k = 0; k <= 2; k++) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.34, 0.065), vermilion);
          post.position.set(sx * 0.4, 0.15, (k / 2 - 0.5) * len);
          seg.add(post);
        }
      }
      g.add(seg);
      setShadow(seg);
      // Stone pier in the water
      const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.6, 7), darkStone);
      pier.position.set(nx, -0.55, nz);
      g.add(pier);
      if (i === 1 || i === 2) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.9, 6), vermilion);
        post.position.set(nx + 0.45, y + 0.42, nz);
        g.add(post);
        const lan = makeLantern(0.6);
        lan.position.set(nx + 0.45, y + 0.86, nz);
        g.add(lan);
      }
      px = nx; pz = nz;
    }
    return g;
  }

  /** Small traditional cottage (white walls, dark tiled roof). */
  function makeCottage(x, z, baseY, angle = 0, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    g.rotation.y = angle;
    g.scale.setScalar(scale);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.85, 1.2), plaster);
    body.position.y = 0.44;
    g.add(body);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.12, 1.38), darkStone);
    plinth.position.y = 0.06;
    g.add(plinth);
    const roof = new THREE.Mesh(createRoofGeometry(1.12, 0.86, 0.54, { cornerLift: 0.24, ridgeRatio: 0.24 }), slateRoofMat);
    roof.position.y = 0.88;
    g.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.6, 0.05), darkWood);
    door.position.set(0, 0.36, 0.61);
    g.add(door);
    const win = latticePanel(0.34, 0.3, { bars: 2 });
    win.position.set(0.52, 0.52, 0.61);
    g.add(win);
    const lan = makeLantern(0.5, { withGlow: false });
    lan.position.set(-0.55, 0.78, 0.72);
    g.add(lan);
    setShadow(g);
    return g;
  }

  /** Carved stone lantern along garden paths. */
  function makeStoneLantern(x, z, baseY) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.1, 6), darkStone);
    ped.position.y = 0.05;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.42, 6), stone);
    shaft.position.y = 0.31;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.19, 0.2), stone);
    box.position.y = 0.61;
    const core = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.13, 0.13),
      new THREE.MeshBasicMaterial({ color: 0xffc67a })
    );
    core.position.y = 0.61;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.16, 6), darkStone);
    cap.position.y = 0.78;
    const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), darkStone);
    jewel.position.y = 0.89;
    g.add(ped, shaft, box, core, cap, jewel);
    const glow = glowSprite(0.72, 0xffb45a, 0.28);
    glow.position.y = 0.62;
    glow.userData.baseScale = 0.72;
    lanternGlows.push(glow);
    g.add(glow);
    return g;
  }

  /** String of lanterns hanging on a catenary between two poles. */
  function makeLanternString(x0, z0, x1, z1, baseY, count = 6, height = 1.55) {
    const g = new THREE.Group();
    for (const [px, pz] of [[x0, z0], [x1, z1]]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, height, 7), darkWood);
      pole.position.set(px, baseY + height / 2, pz);
      g.add(pole);
      const fin = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), gold);
      fin.position.set(px, baseY + height + 0.04, pz);
      g.add(fin);
    }
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      pts.push(new THREE.Vector3(
        x0 + (x1 - x0) * t,
        baseY + height - 0.28 * Math.sin(Math.PI * t),
        z0 + (z1 - z0) * t
      ));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.008, 4, false), darkWood);
    g.add(wire);
    for (let i = 1; i <= count; i++) {
      const t = i / (count + 1);
      const p = curve.getPoint(t);
      const lan = makeLantern(0.52, { withGlow: true, string: true });
      lan.position.set(p.x, p.y - 0.2, p.z);
      g.add(lan);
    }
    setShadow(g);
    return g;
  }

  /** Small wooden dock by the pond. */
  function makeDock(x, z, angle = 0) {
    const g = new THREE.Group();
    g.position.set(x, 0.24, z);
    g.rotation.y = angle;
    for (let i = 0; i < 6; i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.055, 0.22), darkWood);
      plank.position.set(0, 0, i * 0.26);
      g.add(plank);
      setShadow(plank);
    }
    for (const sx of [-1, 1]) for (const i of [0, 3, 5]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.0, 6), darkWood);
      post.position.set(sx * 0.42, -0.32, i * 0.26);
      g.add(post);
    }
    const lan = makeLantern(0.6);
    lan.position.set(0.42, 0.52, 1.25);
    g.add(lan);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.8, 6), darkWood);
    pole.position.set(0.42, 0.24, 1.25);
    g.add(pole);
    return g;
  }

  // ---- Place the landmarks ---------------------------------------------
  const hallY = groundHeight(-5.4, -4.7);
  const hall = makePavilion({
    x: -5.4, z: -4.7, baseY: hallY - 0.12,
    w: 3.5, d: 2.7, levels: 2, roof: jadeRoofMat, hall: true,
    plaque: 'NANBEIGE', lanternCount: 4, stepDir: 1,
  });
  group.add(hall);
  landmarks.push({
    name: 'Hall of Listening Rain', cn: '听雨轩',
    poem: 'Where rain is heard on jade tiles, and tea is never hurried.',
    position: new THREE.Vector3(-5.4, hallY + 2.6, -4.7),
    focus: new THREE.Vector3(-5.4, hallY + 1.1, -4.7), dist: 9.5,
  });

  const pagodaY = groundHeight(5.2, -4.9);
  group.add(makePagoda(5.2, -4.9, pagodaY - 0.06));
  landmarks.push({
    name: 'Moon-Gazing Pagoda', cn: '望月塔',
    poem: 'Three tiers of eaves that catch the first silver of the moon.',
    position: new THREE.Vector3(5.2, pagodaY + 3.0, -4.9),
    focus: new THREE.Vector3(5.2, pagodaY + 1.6, -4.9), dist: 9.0,
  });

  const teaY = groundHeight(6.3, 5.0);
  const teaPavilion = makePavilion({
    x: 6.3, z: 5.0, baseY: teaY - 0.1,
    w: 2.35, d: 2.1, levels: 1, roof: slateRoofMat, hall: false,
    plaque: 'TEA', lanternCount: 4, stepDir: -1,
  });
  group.add(teaPavilion);
  // Tea tables inside the waterside pavilion
  for (const [dx, dz] of [[-0.45, 0.1], [0.55, -0.2]]) {
    const table = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.06, 10), darkWood);
    table.position.set(6.3 + dx, teaY + 0.35, 5.0 + dz);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.3, 6), darkWood);
    leg.position.set(6.3 + dx, teaY + 0.2, 5.0 + dz);
    group.add(table, leg);
    for (let k = 0; k < 2; k++) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.04, 7), plaster);
      cup.position.set(6.3 + dx + (k ? 0.09 : -0.09), teaY + 0.39, 5.0 + dz + (k ? 0.04 : -0.04));
      group.add(cup);
    }
  }
  landmarks.push({
    name: 'Lotus Breeze Pavilion', cn: '荷风亭',
    poem: 'A cup of tea, a breeze across the pond, and nowhere else to be.',
    position: new THREE.Vector3(6.3, teaY + 2.0, 5.0),
    focus: new THREE.Vector3(6.3, teaY + 0.8, 5.0), dist: 7.5,
  });

  // Moon gate courtyard on SW hill
  const courtY = groundHeight(-6.8, 5.4);
  group.add(makeMoonGate(-6.8, 3.65, courtY - 0.05, 0.08));
  const courtWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.1, 3.0), plaster);
  courtWall.position.set(-8.95, courtY + 0.5, 5.1);
  group.add(courtWall);
  const courtCap = new THREE.Mesh(createRoofGeometry(0.3, 1.65, 0.16, { cornerLift: 0.02 }), slateRoofMat);
  courtCap.position.set(-8.95, courtY + 1.05, 5.1);
  group.add(courtCap);
  setShadow(courtWall);
  // Courtyard paving slabs
  for (let ix = -2; ix <= 2; ix++) for (let iz = -1; iz <= 1; iz++) {
    const px = -6.8 + ix * 0.72, pz = 5.5 + iz * 0.72;
    if (groundHeight(px, pz) < WATER_Y + 0.1) continue;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.66), stone);
    slab.position.set(px, groundHeight(px, pz) + 0.015, pz);
    group.add(slab);
  }
  landmarks.push({
    name: 'Moon Gate Courtyard', cn: '月门小院',
    poem: 'A round door through which the garden becomes a painting.',
    position: new THREE.Vector3(-6.8, courtY + 1.5, 3.7),
    focus: new THREE.Vector3(-6.8, courtY + 0.8, 5.0), dist: 7.5,
  });

  // Bridges
  group.add(makeArchBridge(4.6, 0.15, 4.6, 1.18));
  landmarks.push({
    name: 'Bridge of Many Reflections', cn: '映月桥',
    poem: 'One arch, two worlds: the feet above, the moon below.',
    position: new THREE.Vector3(4.6, 1.0, 0.15),
    focus: new THREE.Vector3(4.6, 0.6, 0.15), dist: 7.2,
  });
  group.add(makeZigzagBridge(-5.7, -1.2, 3.7, 4));
  landmarks.push({
    name: 'Nine-Turn Bridge', cn: '九曲桥',
    poem: 'The winding way is the point of the journey.',
    position: new THREE.Vector3(-5.5, 0.9, 1.25),
    focus: new THREE.Vector3(-5.5, 0.45, 1.25), dist: 7.5,
  });

  // Cottages along north & south slopes
  const cottages = [
    [-8.4, -6.8, 0.35, 0.95],
    [-2.0, -8.1, -0.15, 0.85],
    [2.2, -7.5, 0.25, 0.9],
    [8.6, -6.9, -0.4, 0.85],
    [9.2, 6.0, 0.3, 0.9],
  ];
  for (const [cx, cz, ang, sc] of cottages) {
    const h = groundHeight(cx, cz);
    if (h > WATER_Y + 0.1) group.add(makeCottage(cx, cz, h - 0.02, ang, sc));
  }

  // Stone lanterns along paths
  const stoneLanternPts = [
    [-3.9, -2.0], [-1.0, -3.2], [2.4, -3.1], [5.4, 3.1],
    [3.6, 5.1], [-1.6, 5.9], [-4.8, 4.7], [-7.9, -3.9], [3.1, -2.0],
  ];
  for (const [lx, lz] of stoneLanternPts) {
    const h = groundHeight(lx, lz);
    if (h > WATER_Y + 0.08) group.add(makeStoneLantern(lx, lz, h));
  }

  // Festive lantern strings
  group.add(makeLanternString(-3.9, -2.4, -1.2, -3.4, groundHeight(-2.5, -2.9), 5, 1.45));
  group.add(makeLanternString(3.6, 4.7, 5.6, 3.5, groundHeight(4.6, 4.1), 4, 1.4));
  group.add(makeLanternString(-8.2, 4.4, -5.7, 4.3, groundHeight(-7.0, 4.3), 4, 1.3));

  // Dock near south bank of the pond
  group.add(makeDock(1.15, 2.55, 0.2));

  // Small shrine / ancestral altar on north ridge
  const shrineY = groundHeight(0.0, -7.4);
  const shrine = makePavilion({
    x: 0.0, z: -7.4, baseY: shrineY - 0.06,
    w: 1.5, d: 1.25, levels: 1, roof: jadeRoofMat, hall: false,
    lanternCount: 2, stepDir: 1,
  });
  group.add(shrine);

  return {
    group, lanternMaterials, lanternGlows, swayLanterns, landmarks,
    makeLantern, waterlineAnimated,
  };
}
