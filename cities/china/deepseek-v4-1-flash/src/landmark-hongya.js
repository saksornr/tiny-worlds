/* ------------------------------------------------------------------ */
/*  洪崖洞 Hongya Cave — golden stilted houses stacked on the cliff    */
/* ------------------------------------------------------------------ */
import * as THREE from 'three';
import { SITES } from './layout.js';
import { makeLatticeTexture, addPick, std } from './landmark-kit.js';
import {
  mergeAll, box, cyl, sphere, cone, beamGeo, makeRoofGeometry, polyZExtentAtX, TAU, lerp, clamp,
} from './utils.js';

export function createHongya(ctx) {
  const { rng, terrain: T, signs } = ctx;
  const group = new THREE.Group();
  group.name = 'hongya';
  const site = SITES.hongya;

  /* ---------------- materials ---------------- */
  const woodDark = std('#3b2316', { roughness: 0.82 });
  const woodRed = std('#9b2f21', { roughness: 0.62 });
  const woodWarm = std('#b06b33', { roughness: 0.68 });
  const stone = std('#9a8d7c', { roughness: 0.9 });

  const roofHongya = ctx.buildings.roofMat.clone();
  roofHongya.color.set('#e3a35a');
  roofHongya.emissive = new THREE.Color('#ff7b22');
  roofHongya.emissiveIntensity = 0.1;
  ctx.mood.registerEmissive(roofHongya, { day: 0.07, night: 0.92, curve: 1.35 });

  const windowMat = new THREE.MeshBasicMaterial({
    map: makeLatticeTexture(), color: '#ffffff', toneMapped: false, fog: true,
  });
  ctx.mood.registerSign(windowMat, { day: 0.84, night: 1.62 });

  const lanternMat = std('#d23a25', { emissive: '#ff431c', emissiveIntensity: 0.5, roughness: 0.5 });
  ctx.mood.registerEmissive(lanternMat, { day: 0.4, night: 2.35, curve: 1.1 });
  const fireMat = new THREE.MeshBasicMaterial({ color: '#ffbe6a', toneMapped: false });
  ctx.mood.registerSign(fireMat, { day: 0.85, night: 1.7 });

  /* ---------------- geometry batches ---------------- */
  const darkGeoms = [];
  const redGeoms = [];
  const warmGeoms = [];
  const stoneGeoms = [];
  const roofGeoms = [];
  const windowGeoms = [];
  const lanternGeoms = [];
  const glowGeoms = []; // small fire / lantern cores

  const polys = T.polys.pen;
  const frontZ = (lvl, x) => {
    const e = polyZExtentAtX(polys[lvl], x);
    return e ? e[1] : 2.3;
  };

  const tiers = [
    { lvl: 0, xc: 1.62, w: 2.64, d: 0.56, h: 0.74 },
    { lvl: 1, xc: 1.60, w: 2.52, d: 0.50, h: 0.60 },
    { lvl: 2, xc: 1.58, w: 2.38, d: 0.48, h: 0.58 },
    { lvl: 3, xc: 1.60, w: 2.22, d: 0.46, h: 0.56 },
    { lvl: 4, xc: 1.60, w: 2.00, d: 0.44, h: 0.54 },
    { lvl: 5, xc: 1.62, w: 1.78, d: 0.42, h: 0.58 },
  ];

  function addLantern(x, y, z, s = 1) {
    lanternGeoms.push(sphere(0.052 * s, 8, 6, 0, 0, 0).scale(1, 1.18, 1).translate(x, y, z));
    // gold caps
    warmGeoms.push(cyl(0.018 * s, 0.024 * s, 0.02 * s, 6, x, y + 0.062 * s, z));
    warmGeoms.push(cyl(0.014 * s, 0.018 * s, 0.022 * s, 6, x, y - 0.064 * s, z));
    ctx.glows.push({
      x, y, z, color: [1.0, 0.42, 0.18], size: 0.5 * s, phase: rng() * 10, mode: 'lamp',
    });
  }

  tiers.forEach((t, ti) => {
    const baseY = T.tops.pen[t.lvl];
    const over = t.lvl === 0 ? 0.26 : 0.06;
    const zF = frontZ(t.lvl, t.xc);
    const zc = zF + over - t.d / 2;

    /* body: timber core */
    darkGeoms.push(box(t.w - 0.06, t.h, t.d - 0.04, t.xc, baseY + t.h / 2, zc));

    /* front columns + lattice windows */
    const nPost = 6;
    for (let i = 0; i < nPost; i++) {
      const x = t.xc - t.w / 2 + 0.07 + (i / (nPost - 1)) * (t.w - 0.14);
      redGeoms.push(box(0.062, t.h, 0.062, x, baseY + t.h / 2, zF + over + 0.012));
      warmGeoms.push(box(0.1, 0.035, 0.09, x, baseY + t.h - 0.045, zF + over + 0.012));
      warmGeoms.push(box(0.09, 0.03, 0.08, x, baseY + 0.12, zF + over + 0.012));
    }
    const panels = 5;
    const panelW = (t.w - 0.2) / panels - 0.055;
    const panelH = t.h * 0.54;
    for (let i = 0; i < panels; i++) {
      const x = t.xc - t.w / 2 + 0.1 + (i + 0.5) * ((t.w - 0.2) / panels);
      const g = new THREE.PlaneGeometry(panelW, panelH);
      g.translate(x, baseY + 0.14 + panelH / 2, zF + over + 0.04);
      windowGeoms.push(g);
    }

    /* balcony deck protruding out over the cliff / water */
    const deckW = t.w + 0.18;
    const deckD = 0.36;
    const deckZ = zc + t.d / 2 + 0.1;
    darkGeoms.push(box(deckW, 0.055, deckD, t.xc, baseY + 0.085, deckZ));
    // railing
    const railZ = deckZ + deckD / 2 - 0.02;
    const railY = baseY + 0.085 + 0.17;
    darkGeoms.push(box(deckW, 0.035, 0.035, t.xc, railY, railZ));
    darkGeoms.push(box(deckW, 0.028, 0.028, t.xc, railY - 0.09, railZ));
    const nRail = 12;
    for (let i = 0; i <= nRail; i++) {
      const x = t.xc - deckW / 2 + 0.04 + (i / nRail) * (deckW - 0.08);
      darkGeoms.push(box(0.03, 0.2, 0.03, x, baseY + 0.085 + 0.1, railZ));
    }
    // side rail returns
    for (const sx of [t.xc - deckW / 2 + 0.02, t.xc + deckW / 2 - 0.02]) {
      darkGeoms.push(box(0.035, 0.035, deckD, sx, railY, deckZ));
    }
    // support brackets under the overhang
    for (const bx of [t.xc - deckW * 0.36, t.xc, t.xc + deckW * 0.36]) {
      darkGeoms.push(beamGeo(
        [bx, baseY - 0.06, deckZ + deckD / 2 - 0.04],
        [bx, baseY + 0.08, zc + t.d / 2 - 0.08], 0.045, 0.045,
      ));
    }

    /* sweeping golden roof */
    const roofW = t.w + 0.44;
    const roofD = t.d + 0.36;
    const roofH = 0.26 + (ti === 0 ? 0.04 : 0);
    const roof = makeRoofGeometry(roofW, roofD, roofH, {
      lift: 0.17, curve: 1.95, ridgeInset: 0.92, segU: 10, segV: 4,
    });
    roof.translate(t.xc, baseY + t.h - 0.03, zc - 0.02);
    roofGeoms.push(roof);
    // ridge beam + finial knobs
    warmGeoms.push(box(roofW - roofD * 0.9, 0.05, 0.055, t.xc, baseY + t.h + roofH - 0.005, zc - 0.02));
    for (const sx of [-1, 1]) {
      const kx = t.xc + sx * (roofW / 2 - roofD * 0.47);
      warmGeoms.push(sphere(0.035, 6, 5, kx, baseY + t.h + roofH + 0.035, zc - 0.02));
    }

    /* lanterns hung along the eave + squashed spheres on the rail posts */
    const eaveZ = zc + roofD / 2 - 0.05;
    const eaveY = baseY + t.h - 0.12;
    for (const f of [-0.4, -0.14, 0.14, 0.4]) {
      addLantern(t.xc + f * t.w, eaveY, eaveZ + 0.05, f === -0.4 || f === 0.4 ? 0.92 : 1.0);
    }
    // eave underside glows
    for (const f of [-0.3, 0, 0.3]) {
      ctx.glows.push({
        x: t.xc + f * t.w, y: baseY + t.h + 0.02, z: eaveZ - 0.02,
        color: [1.0, 0.64, 0.3], size: 0.62, phase: rng() * 10, mode: 'lamp',
      });
    }

    /* tier 0: open stalls + king posts down to the river */
    if (t.lvl === 0) {
      for (let i = 0; i < 5; i++) {
        const bx = t.xc - 1.02 + i * 0.51;
        darkGeoms.push(box(0.075, 1.1, 0.075, bx, -0.35 + 0.55, deckZ + 0.15));
      }
      for (const bx of [t.xc - 1.08, t.xc - 0.35, t.xc + 0.35, t.xc + 1.08]) {
        darkGeoms.push(beamGeo([bx, 0.0, deckZ + 0.15], [bx, baseY + 0.04, zc + 0.1], 0.05, 0.05));
      }
      // low stone quay under the arcade
      stoneGeoms.push(box(t.w + 0.35, 0.2, 0.55, t.xc, 0.08, deckZ + 0.02));
      // food stalls
      const stallColors = ['#b3261e', '#d8a13a', '#2e4a3c'];
      for (let i = 0; i < 4; i++) {
        const sx = t.xc - 0.93 + i * 0.62;
        const sz = zc + t.d / 2 + 0.22;
        darkGeoms.push(box(0.4, 0.24, 0.16, sx, baseY + 0.28, sz));
        // awning
        const awn = box(0.46, 0.03, 0.24, 0, 0, 0);
        awn.rotateX(0.32);
        awn.translate(sx, baseY + 0.63, sz + 0.04);
        warmGeoms.push(awn);
        // glowing counter front
        glowGeoms.push(box(0.32, 0.08, 0.012, sx, baseY + 0.33, sz + 0.085));
        // wok / steamer basket
        stoneGeoms.push(cyl(0.055, 0.05, 0.035, 10, sx - 0.06, baseY + 0.42, sz + 0.02));
        glowGeoms.push(cyl(0.04, 0.04, 0.012, 8, sx + 0.09, baseY + 0.41, sz + 0.02));
        ctx.glows.push({
          x: sx, y: baseY + 0.38, z: sz + 0.12, color: [1.0, 0.55, 0.22], size: 0.55, phase: rng() * 10, mode: 'lamp',
        });
      }
    }
  });

  /* ---------------- landmark pavilions: pagoda-like towers ---------------- */
  function addPavilion(cx, cz, baseY, levels, scale = 1) {
    let y = baseY;
    for (let i = 0; i < levels; i++) {
      const s = scale * (1 - i * 0.11);
      const w = 0.5 * s, h = 0.4 * s;
      redGeoms.push(box(w * 0.2, h, w * 0.2, cx, y + h / 2, cz));
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        redGeoms.push(box(0.05 * s, h, 0.05 * s, cx + dx * w * 0.5, y + h / 2, cz + dz * w * 0.5));
      }
      // glowing screen box between columns
      const g = box(w * 0.92, h * 0.6, w * 0.92, cx, y + h * 0.5, cz);
      windowGeoms.push(g);
      // roof
      const roof = makeRoofGeometry(w * 1.5, w * 1.5, 0.2 * s, { lift: 0.14, curve: 1.75, ridgeInset: 0.98 });
      roof.rotateY(Math.PI / 4);
      roof.translate(cx, y + h - 0.02, cz);
      roofGeoms.push(roof);
      // lanterns at corners
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        addLantern(cx + dx * w * 0.76, y + h - 0.1, cz + dz * w * 0.76, 0.85 * s);
      }
      ctx.glows.push({ x: cx, y: y + h * 0.55, z: cz + w * 0.6, color: [1.0, 0.62, 0.3], size: 0.7 * s, phase: rng() * 10, mode: 'lamp' });
      y += h + 0.05;
    }
    // golden finial
    warmGeoms.push(cyl(0.006, 0.035 * scale, 0.34 * scale, 6, cx, y + 0.15 * scale, cz));
    warmGeoms.push(sphere(0.045 * scale, 8, 6, cx, y + 0.08 * scale, cz));
    ctx.glows.push({ x: cx, y: y + 0.3 * scale, z: cz, color: [1.0, 0.8, 0.4], size: 0.8 * scale, phase: rng() * 10, mode: 'lamp' });
    return y;
  }
  // right tower rising from tier 3
  const t3 = tiers[3], t4 = tiers[4];
  const zF3 = frontZ(3, 2.32);
  addPavilion(2.36, zF3 - 0.22, T.tops.pen[3] + 0.42, 4, 1.0);
  // left smaller tower from tier 4
  const zF4 = frontZ(4, 0.86);
  addPavilion(0.82, zF4 - 0.2, T.tops.pen[4] + 0.36, 3, 0.9);
  // tiny crown spire above the top tier, right of centre
  addPavilion(2.1, frontZ(5, 2.1) - 0.14, T.tops.pen[5] + 0.5, 2, 0.85);

  /* ---------------- signs ---------------- */
  const t2y = T.tops.pen[2];
  signs.addNeon('洪崖洞', 0.3, 1.06, 0.44, t2y + 0.99, frontZ(2, 1.58) + 0.46, 0);
  ctx.glows.push({ x: 0.44, y: t2y + 0.99, z: frontZ(2, 1.58) + 0.52, color: [1.0, 0.55, 0.25], size: 1.25, phase: 1.3, mode: 'lamp' });

  const shopOn = (ti, frac, text, yOff) => {
    const t = tiers[ti];
    const by = T.tops.pen[t.lvl];
    const zF = frontZ(t.lvl, t.xc);
    const sw = 0.46, sh = sw / 3;
    signs.addShop(text, sw, sh, t.xc + frac * t.w, by + yOff, zF + 0.39, 0);
  };
  shopOn(0, -0.27, '陈麻花', 0.48);
  shopOn(0, 0.27, '毛血旺', 0.48);
  shopOn(1, -0.27, '老火锅', 0.33);
  shopOn(1, 0.28, '重庆小面', 0.33);
  shopOn(2, 0.24, '酸辣粉', 0.31);
  shopOn(3, -0.28, '串串香', 0.31);
  shopOn(4, 0.26, '冰粉', 0.31);
  shopOn(5, 0.0, '重庆', 0.3);

  /* ---------------- merge ---------------- */
  const mats = [
    [darkGeoms, woodDark, true], [redGeoms, woodRed, true], [warmGeoms, woodWarm, true],
    [stoneGeoms, stone, true], [roofGeoms, roofHongya, true], [windowGeoms, windowMat, false],
    [lanternGeoms, lanternMat, false], [glowGeoms, fireMat, false],
  ];
  for (const [geoms, mat, cast] of mats) {
    if (!geoms.length) continue;
    const mesh = new THREE.Mesh(mergeAll(geoms), mat);
    mesh.castShadow = cast;
    mesh.receiveShadow = mat.isMeshStandardMaterial;
    group.add(mesh);
  }

  ctx.scene.add(group);

  addPick(ctx, new THREE.BoxGeometry(2.95, 4.5, 1.7), 1.7, 2.85, 2.5, 'hongya');

  return {
    group,
    update() {},
  };
}
