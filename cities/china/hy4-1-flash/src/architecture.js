import * as THREE from 'three';
import {
  rand, pick, addBox, addCyl, addSphere, makeChineseRoofGeometry,
  makeSweptBeam, makeSignTexture, shoreZ, groundAt, TIER_HEIGHTS, TIER_OFFSETS,
} from './utils.js';

const SHOP_NAMES = ['火锅', '小面', '山城', '茶', '麻辣烫', '江湖菜', '串串香', '冰粉', '豆花', '夜市', '小吃', '酒馆', '客栈', '老火锅'];
const SIGN_COLORS = ['#ff8b3d', '#ff4040', '#4ad8ff', '#ffd36e', '#ff5fb8', '#7ee87a'];

function addNeonSign(ctx, parent, text, x, y, z, {
  vertical = true, color = '#ff8b3d', w = 1.0, h = 3.2, rotY = 0, mount = true,
} = {}) {
  const { M } = ctx;
  const tex = makeSignTexture(text, { vertical, color });
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  if (mount) {
    addBox(g, w + 0.14, h + 0.14, 0.12, M.darkMetal, 0, 0, -0.07, { cast: false });
  }
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: false })
  );
  panel.userData.isSign = true;
  g.add(panel);
  parent.add(g);
  return g;
}

function addRoof(ctx, parent, w, d, x, y, z, rise = 1.2, lift = 0.55, mat = null) {
  const { M } = ctx;
  const geo = makeChineseRoofGeometry(w, d, rise, lift);
  const roof = new THREE.Mesh(geo, mat || M.roof);
  roof.position.set(x, y, z);
  roof.castShadow = true; roof.receiveShadow = true;
  parent.add(roof);
  // ridge beam + golden end caps
  addBox(parent, w * 0.92, 0.14, 0.18, M.roofGold, x, y + rise * 1.05, z, { cast: false });
  for (const sx of [-1, 1]) {
    addSphere(parent, 0.12, M.roofGold, x + sx * w * 0.46, y + lift + 0.08, z + d * 0.5, 6);
    addSphere(parent, 0.12, M.roofGold, x + sx * w * 0.46, y + lift + 0.08, z - d * 0.5, 6);
  }
  return roof;
}

function addLantern(ctx, parent, x, y, z, scale = 1, gold = false) {
  const { M } = ctx;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.userData.dynamic = true;
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24 * scale, 8, 6), gold ? M.lanternGold : M.lantern);
  body.scale.set(1, 1.18, 1);
  g.add(body);
  addCyl(g, 0.1 * scale, 0.1 * scale, 0.09 * scale, M.roofGold, 0, 0.29 * scale, 0, 8, { cast: false });
  addCyl(g, 0.09 * scale, 0.09 * scale, 0.07 * scale, M.roofGold, 0, -0.29 * scale, 0, 8, { cast: false });
  addCyl(g, 0.02 * scale, 0.02 * scale, 0.24 * scale, M.chineseRed, 0, -0.42 * scale, 0, 5, { cast: false });
  parent.add(g);
  if (!ctx.lanternSwings) ctx.lanternSwings = [];
  if (ctx.lanternSwings.length < 90) ctx.lanternSwings.push({ g, phase: rand(0, 6.28), amp: rand(0.03, 0.09) });
  return g;
}

// -----------------------------------------------------------------------------
// Hongyadong — 11-tier golden stilt-house cascade (the visual centerpiece)
// -----------------------------------------------------------------------------
function buildHongyadong(ctx) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  ctx.landmarks.push({
    id: 'hongyadong', zh: '洪崖洞', en: 'Hongyadong',
    pos: new THREE.Vector3(5, 21.5, 10),
    desc: '依崖而建的十一层吊脚楼群，层层飞檐挑出江面。入夜后千盏暖灯次第亮起，金黄灯火倒映嘉陵江，是山城最梦幻的一幅画。',
  });

  const cx = 5.0;
  const levels = 9;
  for (let l = 0; l < levels; l++) {
    const y = 3.0 + l * 1.55;
    const z = shoreZ(cx) - 0.3 - l * 0.82;
    const width = 20.5 - l * 0.62;
    const x0 = cx - width / 2;
    const bays = 7 - Math.floor(l / 4);
    const bayW = width / bays;

    // Deck + glowing eave strip
    addBox(g, width + 0.6, 0.34, 2.6, M.timberDark, cx, y, z - 0.6);
    addBox(g, width + 0.5, 0.07, 0.12, M.neonGold, cx, y + 0.14, z + 0.68, { cast: false });
    // Timber stilt columns down to the cliff
    for (let b = 0; b <= bays; b++) {
      const px = x0 + b * bayW;
      const stiltH = Math.min(3.6, y - 2.2);
      if (stiltH > 0.3) addBox(g, 0.24, stiltH, 0.24, M.timberDark, px, y - stiltH / 2 - 0.15, z + 0.45);
    }

    for (let b = 0; b < bays; b++) {
      const bx = x0 + (b + 0.5) * bayW;
      // bay wall & glowing lattice windows
      addBox(g, bayW - 0.25, 1.35, 1.55, l % 3 === 0 ? M.plasterWarm : M.timber, bx, y + 0.85, z - 0.5);
      addBox(g, bayW - 0.62, 0.86, 0.08, (b + l) % 3 === 0 ? M.windowWarm : M.windowAmber, bx, y + 0.93, z + 0.34, { cast: false });
      // lattice mullions
      for (let m = -1; m <= 1; m++) addBox(g, 0.05, 0.9, 0.1, M.timberDark, bx + m * (bayW - 0.7) / 3, y + 0.93, z + 0.38, { cast: false });
      addBox(g, bayW - 0.6, 0.05, 0.1, M.timberDark, bx, y + 0.93, z + 0.38, { cast: false });
      // balcony railing
      addBox(g, bayW - 0.2, 0.09, 0.1, M.timberRed, bx, y + 0.4, z + 0.72, { cast: false });
      for (let r = 0; r < 4; r++) addBox(g, 0.05, 0.34, 0.05, M.timberDark, bx - bayW * 0.4 + r * bayW * 0.27, y + 0.22, z + 0.72, { cast: false });
      // roof over every other bay group
      if (b % 2 === 0 && b + 1 < bays) {
        const rw = bayW * 2.05;
        addRoof(ctx, g, rw, 1.9, bx + bayW * 0.5, y + 1.55, z - 0.15, 0.62, 0.34, l % 2 ? M.roof : M.roofDark);
        addBox(g, rw * 0.94, 0.06, 0.08, M.neonGold, bx + bayW * 0.5, y + 1.62, z + 0.82, { cast: false });
      }
      // red lanterns under eaves
      if (b % 2 === 0) addLantern(ctx, g, bx, y + 1.38, z + 0.82, 0.95);
    }
  }

  // Grand crown pavilion at the top
  const topY = 3.0 + (levels - 1) * 1.55 + 0.2;
  const topZ = shoreZ(cx) - 0.3 - (levels - 1) * 0.82 - 1.2;
  addBox(g, 8.4, 3.0, 5.2, M.timberDark, cx, topY + 1.5, topZ);
  addBox(g, 7.2, 1.8, 0.1, M.windowAmber, cx, topY + 1.65, topZ + 2.62, { cast: false });
  addRoof(ctx, g, 10.2, 6.6, cx, topY + 3.0, topZ, 1.7, 1.0, M.roof);
  addRoof(ctx, g, 6.2, 4.2, cx, topY + 4.75, topZ, 1.25, 0.8, M.roofGold);
  addCyl(g, 0.08, 0.08, 1.1, M.roofGold, cx, topY + 7.0, topZ, 6);

  // Zig-zag exterior walkway & stairs linking the tiers
  for (let l = 0; l < levels - 1; l++) {
    const y0 = 3.0 + l * 1.55, y1 = y0 + 1.55;
    const z0 = shoreZ(cx) - 0.3 - l * 0.82 + 0.85;
    const z1 = z0 - 0.82;
    const x0 = cx + (l % 2 ? 7.0 : -7.0);
    const steps = 6;
    for (let s = 0; s < steps; s++) {
      const t = (s + 0.5) / steps;
      addBox(g, 1.2, 0.16, 0.42, M.steps, x0, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t, { cast: false });
    }
  }

  // Illuminated skybridges linking the cascade tiers
  for (const l of [2, 5, 7]) {
    const y = 3.0 + l * 1.55 + 0.1;
    const z = shoreZ(cx) - 0.3 - l * 0.82 + 1.05;
    addBox(g, 17 - l * 0.4, 0.22, 0.75, M.timberDark, cx, y, z);
    addBox(g, 16.6 - l * 0.4, 0.06, 0.08, M.neonGold, cx, y + 0.26, z + 0.4, { cast: false });
    for (let i = -3; i <= 3; i++) addLantern(ctx, g, cx + i * 2.3, y - 0.35, z + 0.45, 0.75);
  }
  addNeonSign(ctx, g, '洪崖洞', cx, topY + 5.4, topZ + 2.6, { vertical: false, color: '#ffb347', w: 6.4, h: 1.5 });

  // Big signature vertical neon signs facing the river
  addNeonSign(ctx, g, '洪崖洞', cx + 10.6, 11.6, shoreZ(cx) - 2.4, { vertical: true, color: '#ff9b3d', w: 1.5, h: 6.0, rotY: -0.1 });
  addNeonSign(ctx, g, '火锅', cx - 9.6, 7.2, shoreZ(cx) - 1.6, { vertical: true, color: '#ff4438', w: 1.0, h: 3.4, rotY: -0.1 });
  addNeonSign(ctx, g, '巴渝', cx - 9.4, 13.4, shoreZ(cx) - 4.2, { vertical: true, color: '#4ad8ff', w: 1.0, h: 3.2, rotY: -0.1 });
  addNeonSign(ctx, g, '小吃', cx + 8.8, 5.8, shoreZ(cx) - 0.9, { vertical: true, color: '#ffd36e', w: 0.9, h: 2.8, rotY: -0.1 });
}

// -----------------------------------------------------------------------------
// Liziba — monorail passing straight through a residential tower
// -----------------------------------------------------------------------------
function buildLiziba(ctx, paths) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  const tx = -21, tz = 1.0, baseY = TIER_HEIGHTS[2] + 0.06;
  const yaw = 0.176;

  ctx.landmarks.push({
    id: 'liziba', zh: '李子坝', en: 'Liziba Monorail',
    pos: new THREE.Vector3(tx, 26, tz),
    desc: '轻轨二号线从居民楼的六至八层穿楼而过，列车轰鸣穿过客厅窗前，楼内却安静如常。站台上总有人举着手机，等这一幕经过。',
  });

  const tower = new THREE.Group();
  tower.position.set(tx, baseY, tz);
  tower.rotation.y = yaw;
  g.add(tower);

  const W = 9.6, D = 6.6, H = 21.0;
  const tunnelBottom = 14.2 - baseY, tunnelTop = 17.6 - baseY;
  const facadeLow = M.facade(1, W / 3.4, tunnelBottom / 3.2);
  const facadeHigh = M.facade(3, W / 3.4, (H - tunnelTop) / 3.2);
  // Lower & upper tower blocks
  addBox(tower, W, tunnelBottom, D, facadeLow, 0, tunnelBottom / 2, 0);
  addBox(tower, W, H - tunnelTop, D, facadeHigh, 0, (tunnelTop + H) / 2, 0);
  // Two flanking slabs at the tunnel level leave a real passage along local X
  const wingH = tunnelTop - tunnelBottom;
  const slabD = (D - 2.5) / 2;
  for (const s of [-1, 1]) {
    const sz = s * (1.25 + slabD / 2);
    addBox(tower, W, wingH, slabD, M.facade(2, W / 3.4, 1), 0, tunnelBottom + wingH / 2, sz);
    addBox(tower, W - 0.8, 0.85, 0.08, M.windowWarm, 0, tunnelBottom + wingH * 0.55, sz + s * (slabD / 2 + 0.04), { cast: false });
    // dark concrete inner wall of the passage
    addBox(tower, W, wingH, 0.12, M.darkMetal, 0, tunnelBottom + wingH / 2, s * 1.22, { cast: false });
  }
  // Passage ceiling & floor + warm strip lights
  addBox(tower, W, 0.25, 2.5, M.concreteDark, 0, tunnelTop - 0.12, 0, { cast: false });
  addBox(tower, W, 0.2, 2.5, M.concreteDark, 0, tunnelBottom + 0.1, 0, { cast: false });
  addBox(tower, W - 0.6, 0.07, 0.18, M.lampGlow, 0, tunnelTop - 0.28, 0, { cast: false });
  // Balconies, AC units, laundry on front facade
  for (let f = 0; f < 6; f++) {
    const fy = 2.4 + f * 3.0;
    if (fy > tunnelBottom - 0.5 && fy < tunnelTop + 0.5) continue;
    for (let b = -1; b <= 1; b++) {
      addBox(tower, 2.0, 0.12, 0.65, M.concreteLight, b * 2.8, fy, D / 2 + 0.3);
      addBox(tower, 2.0, 0.35, 0.05, M.iron, b * 2.8, fy + 0.22, D / 2 + 0.6, { cast: false });
      if (rand() < 0.55) addBox(tower, 0.5, 0.4, 0.35, M.steelLight, b * 2.8 + 0.9, fy - 0.7, D / 2 + 0.18);
      if (rand() < 0.4) {
        const clothMat = pick([M.chineseRed, M.plaster, M.awningBlue, M.taxiYellow]);
        addBox(tower, 0.45, 0.55, 0.04, clothMat, b * 2.8 - 0.4, fy - 0.35, D / 2 + 0.62, { cast: false });
      }
    }
  }
  // Rooftop clutter
  addBox(tower, 3.4, 1.3, 2.6, M.concrete, -2.2, H + 0.65, -0.5);
  addCyl(tower, 0.55, 0.55, 1.2, M.steelLight, 2.8, H + 0.6, 1.4, 10);
  addCyl(tower, 0.04, 0.04, 3.0, M.iron, 3.5, H + 1.5, -2.0, 5);
  addNeonSign(ctx, tower, '李子坝', -W / 2 - 0.2, H - 4, D / 2 - 0.4, { vertical: true, color: '#ff9b3d', w: 1.2, h: 4.4, rotY: -Math.PI / 2 });
  addNeonSign(ctx, tower, '重庆', 0, H - 1.2, D / 2 + 0.1, { vertical: false, color: '#ffd36e', w: 4.2, h: 1.15 });

  // Monorail station platform beside the track (behind it, toward -Z)
  const st = new THREE.Group();
  st.position.set(-17.5, 14.3, -2.1);
  st.rotation.y = yaw;
  g.add(st);
  addBox(st, 12, 0.5, 2.8, M.concrete, 0, 0, 0);
  addBox(st, 12, 0.16, 2.6, M.terraceWarm, 0, 0.32, 0);
  for (let i = -2; i <= 2; i++) addCyl(st, 0.08, 0.08, 2.5, M.steel, i * 2.6, 1.6, -0.9, 6);
  addBox(st, 12.2, 0.18, 3.1, M.steelLight, 0, 2.9, -0.2, { rot: [0.08, 0, 0] });
  addBox(st, 11.6, 0.9, 0.08, M.glassLight, 0, 1.25, -1.2, { cast: false });
  addNeonSign(ctx, st, '李子坝站', 0, 2.15, 1.4, { vertical: false, color: '#4ad8ff', w: 4.0, h: 0.95 });
  addCyl(g, 0.35, 0.45, 6.0, M.concreteDark, -17.5, 11.1, -2.1, 8);

  // Elevated straddle-beam guideway along the full closed monorail loop
  const trackGeo = makeSweptBeam(paths.monorail, 1.45, 0.85, 180, true);
  const track = new THREE.Mesh(trackGeo, M.concreteLight);
  track.castShadow = true; track.receiveShadow = true;
  g.add(track);
  // steel guide rails on both sides of beam
  for (const off of [-0.74, 0.74]) {
    const railPts = [];
    for (let i = 0; i <= 180; i++) {
      const t = i / 180;
      const p = paths.monorail.getPointAt(t);
      const tan = paths.monorail.getTangentAt(t);
      const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
      railPts.push(new THREE.Vector3(p.x + side.x * off, p.y + 0.36, p.z + side.z * off));
    }
    const rc = new THREE.CatmullRomCurve3(railPts, true);
    const rail = new THREE.Mesh(makeSweptBeam(rc, 0.11, 0.12, 180, true), M.steel);
    g.add(rail);
  }
  // Concrete support piers (skip where the beam enters Liziba or crosses buildings)
  for (let i = 0; i < 34; i++) {
    const t = i / 34;
    const p = paths.monorail.getPointAt(t);
    if (Math.abs(p.x - tx) < 5.2 && Math.abs(p.z - tz) < 4) continue;
    const gy = groundAt(p.x, p.z);
    const h = p.y - gy - 0.4;
    if (h < 1.0) continue;
    addCyl(g, 0.42, 0.58, h, M.concreteDark, p.x, gy + h / 2, p.z, 8);
    addBox(g, 1.9, 0.36, 1.1, M.concrete, p.x, p.y - 0.55, p.z);
  }
}

// -----------------------------------------------------------------------------
// Qiansimen Bridge — cable-stayed bridge parallel to the riverfront
// -----------------------------------------------------------------------------
function buildBridge(ctx, paths) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  const y = 6.25, z = 23.0;

  ctx.landmarks.push({
    id: 'bridge', zh: '千厮门大桥', en: 'Qiansimen Bridge',
    pos: new THREE.Vector3(0, 29, 23),
    desc: '越过嘉陵江的斜拉桥，入夜后桥身与斜拉索亮起暖金灯带。站在桥上看洪崖洞的层层灯火，是重庆最经典的画框。',
  });

  // Deck, sidewalks, LED rails
  addBox(g, 90, 0.52, 3.8, M.concrete, 0, y - 0.26, z);
  addBox(g, 89.6, 0.06, 2.1, M.asphalt, 0, y + 0.03, z);
  for (let x = -43; x <= 43; x += 3.6) {
    addBox(g, 1.5, 0.02, 0.09, M.roadLine, x, y + 0.07, z, { cast: false });
  }
  for (const s of [-1, 1]) {
    addBox(g, 90, 0.14, 0.85, M.terraceWarm, 0, y + 0.07, z + s * 1.48);
    addBox(g, 90, 0.07, 0.08, M.neonGold, 0, y + 0.48, z + s * 1.9, { cast: false });
    for (let x = -44; x <= 44; x += 4.4) {
      addBox(g, 0.08, 0.4, 0.08, M.iron, x, y + 0.26, z + s * 1.9, { cast: false });
      if (Math.abs(x) % 3 < 1.5) {
        addCyl(g, 0.045, 0.055, 2.2, M.iron, x, y + 1.2, z + s * 1.65, 6, { cast: false });
        addSphere(g, 0.14, M.lampGlow, x, y + 2.35, z + s * 1.65, 7);
      }
    }
  }
  // Piers
  for (const px of [-36, -27, 24, 36]) {
    addBox(g, 2.6, y + 0.2, 4.4, M.concreteDark, px, (y + 0.2) / 2, z);
    addBox(g, 3.4, 0.5, 5.0, M.retaining, px, 0.4, z);
  }
  // Two H/A-shaped pylons with fanned stay cables (framing Hongyadong between them)
  for (const px of [-27, 24]) {
    const H = 17.0;
    for (const s of [-1, 1]) {
      addBox(g, 1.2, H, 0.95, M.concreteLight, px, y + H / 2, z + s * 1.85, { rot: [s * -0.045, 0, 0] });
      addBox(g, 0.1, H - 1.5, 0.1, M.neonGold, px + 0.64, y + H / 2, z + s * 1.85, { cast: false });
    }
    addBox(g, 1.2, 0.8, 4.6, M.concreteLight, px, y + H * 0.62, z);
    addBox(g, 1.2, 0.8, 4.2, M.concreteLight, px, y + H * 0.96, z);
    addBox(g, 1.4, 0.14, 4.4, M.neonGold, px, y + H * 0.97, z, { cast: false });
    addCyl(g, 0.12, 0.12, 1.4, M.neonRed, px, y + H + 0.5, z, 8, { cast: false });
    // stay cables fanning to the deck
    for (const side of [-1, 1]) {
      for (let k = 1; k <= 9; k++) {
        const dx = side * k * 2.4;
        const top = new THREE.Vector3(px, y + H - 1.2 + k * 0.12, z);
        const bot = new THREE.Vector3(px + dx, y + 0.35, z);
        const dir = bot.clone().sub(top);
        const len = dir.length();
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len, 4), M.steelLight);
        cable.position.copy(top).add(bot).multiplyScalar(0.5);
        cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        g.add(cable);
      }
    }
  }
  addNeonSign(ctx, g, '千厮门大桥', -27, y + 14.5, z + 2.05, { vertical: false, color: '#ffd36e', w: 4.6, h: 1.1 });
}

// -----------------------------------------------------------------------------
// Yangtze River Cableway
// -----------------------------------------------------------------------------
function buildCableway(ctx, paths) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  const A = paths.cablewayA, B = paths.cablewayB;
  ctx.landmarks.push({
    id: 'cableway', zh: '长江索道', en: 'Yangtze Cableway',
    pos: new THREE.Vector3(34, 24, 8),
    desc: '横跨两江的“空中走廊”，红色轿厢悬在钢索上缓缓滑过江面与楼宇之间。车厢里贴着窗的旅人，正把整座山城收进眼底。',
  });

  const makeTower = (p, baseY) => {
    const t = new THREE.Group();
    t.position.set(p.x, 0, p.z);
    g.add(t);
    const H = p.y - baseY + 2.4;
    // pier / foundation
    addBox(t, 3.4, baseY + 0.4, 3.4, M.concreteDark, 0, (baseY + 0.4) / 2, 0);
    // lattice A-frame legs
    for (const s of [-1, 1]) {
      addBox(t, 0.28, H, 0.28, M.steel, s * 1.2, baseY + H / 2, 0, { rot: [0, 0, -s * 0.065] });
    }
    for (let k = 1; k < 7; k++) {
      const yy = baseY + H * k / 7;
      const w = 2.4 * (1 - 0.55 * k / 7);
      addBox(t, w, 0.11, 0.11, M.steel, 0, yy, 0, { cast: false });
    }
    addBox(t, 3.0, 0.35, 1.0, M.chineseRed, 0, p.y + 1.5, 0);
    addCyl(t, 0.42, 0.42, 1.3, M.darkMetal, 0, p.y + 1.8, 0, 10, { rot: [Math.PI / 2, 0, 0] });
    addSphere(t, 0.16, M.lampGlow, 0, p.y + 2.4, 0, 7);
    // terminal station house at base
    addBox(t, 4.4, 2.7, 4.0, M.plasterWarm, 0, baseY + 1.35, -2.8);
    addBox(t, 3.2, 1.3, 0.08, M.windowWarm, 0, baseY + 1.5, -0.78, { cast: false });
    addRoof(ctx, t, 5.0, 4.6, 0, baseY + 2.7, -2.8, 0.85, 0.45, M.roofDark);
    addNeonSign(ctx, t, '索道', 0, baseY + 3.2, -0.5, { vertical: false, color: '#ff5b48', w: 2.0, h: 0.8 });
    return t;
  };
  makeTower(A, groundAt(A.x, A.z));
  makeTower(B, 1.1);

  // Two parallel steel cables
  const dir = B.clone().sub(A).normalize();
  const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
  for (const s of [-1, 1]) {
    const a = A.clone().addScaledVector(side, s * 0.7);
    const b = B.clone().addScaledVector(side, s * 0.7);
    const dv = b.clone().sub(a);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, dv.length(), 5), M.darkMetal);
    cable.position.copy(a).add(b).multiplyScalar(0.5);
    cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.normalize());
    g.add(cable);
  }
}

// -----------------------------------------------------------------------------
// Multi-level overpass interchange
// -----------------------------------------------------------------------------
function buildOverpass(ctx, paths) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  const geo = makeSweptBeam(paths.overpass, 2.3, 0.5, 110, true);
  const deck = new THREE.Mesh(geo, M.concreteLight);
  deck.castShadow = true; deck.receiveShadow = true;
  g.add(deck);
  for (let i = 0; i < 28; i++) {
    const t = i / 28;
    const p = paths.overpass.getPointAt(t);
    const gy = groundAt(p.x, p.z);
    const h = p.y - gy - 0.3;
    if (h > 1) addCyl(g, 0.4, 0.5, h, M.concreteDark, p.x, gy + h / 2, p.z, 7);
    if (i % 2 === 0) {
      addBox(g, 0.07, 0.4, 0.07, M.iron, p.x, p.y + 0.45, p.z, { cast: false });
      addSphere(g, 0.12, M.lampGlow, p.x, p.y + 0.72, p.z, 6);
    }
  }
}

// -----------------------------------------------------------------------------
// Chongqing apartment / commercial building generator
// -----------------------------------------------------------------------------
export function makeCityBuilding(ctx, { x, z, w, d, h, variant = 0, sign = null, neonColor = null, shop = true, podium = true }) {
  const { M } = ctx;
  const g = new THREE.Group();
  const base = groundAt(x, z);
  g.position.set(x, base, z);
  ctx.scene.add(g);

  const fm = M.facade(variant, Math.max(1, Math.round(w / 3.2)), Math.max(1, Math.round(h / 3.2)));
  addBox(g, w, h, d, fm, 0, h / 2, 0);
  // roof parapet & clutter
  addBox(g, w + 0.16, 0.3, d + 0.16, M.concreteDark, 0, h + 0.15, 0);
  addBox(g, w * 0.34, 1.1, d * 0.34, M.concrete, -w * 0.22, h + 0.55, -d * 0.14);
  addCyl(g, 0.36, 0.36, 0.9, M.steelLight, w * 0.26, h + 0.45, d * 0.18, 8);
  if (h > 13) addCyl(g, 0.03, 0.03, 2.6, M.iron, w * 0.35, h + 1.3, -d * 0.3, 5);
  // rooftop crown light strip
  if (h > 15 && neonColor) {
    addBox(g, w + 0.2, 0.1, 0.1, M[neonColor], 0, h + 0.32, d / 2 + 0.06, { cast: false });
  }
  // balconies & AC units on front
  const floors = Math.floor(h / 3.1);
  for (let f = 1; f < floors; f++) {
    const fy = f * 3.1;
    if (rand() < 0.72) {
      const bx = (rand() - 0.5) * (w - 1.6);
      addBox(g, 1.6, 0.1, 0.55, M.concreteLight, bx, fy, d / 2 + 0.28);
      addBox(g, 1.6, 0.3, 0.05, M.iron, bx, fy + 0.2, d / 2 + 0.54, { cast: false });
      if (rand() < 0.4) addBox(g, 0.42, 0.34, 0.3, M.steelLight, bx + 0.9, fy - 0.65, d / 2 + 0.16);
    }
  }
  // ground-floor shopfront with striped awning
  if (shop) {
    addBox(g, w * 0.92, 1.8, 0.08, M.windowWarm, 0, 1.1, d / 2 + 0.05, { cast: false });
    addBox(g, w * 0.96, 0.28, 1.1, pick([M.awningRed, M.awningBlue, M.awningGreen]), 0, 2.15, d / 2 + 0.55, { rot: [0.26, 0, 0], cast: false });
  }
  if (podium) addBox(g, w + 0.3, 0.45, d + 0.3, M.retaining, 0, -0.05, 0);
  if (sign) {
    const col = neonColor ? pick(SIGN_COLORS) : pick(SIGN_COLORS);
    addNeonSign(ctx, g, sign, w / 2 + 0.55, Math.min(h - 2, 5 + rand() * 5), d / 2 - 0.5,
      { vertical: true, color: col, w: 0.95, h: Math.min(4.2, 1.0 + sign.length * 0.75), rotY: 0.25 });
  }
  return g;
}

// -----------------------------------------------------------------------------
// Jiefangbei Liberation Monument & commercial square
// -----------------------------------------------------------------------------
function buildJiefangbei(ctx) {
  const { M } = ctx;
  const cx = 6, cz = -19;
  const y = groundAt(cx, cz);
  const g = new THREE.Group();
  g.position.set(cx, y, cz);
  ctx.scene.add(g);

  ctx.landmarks.push({
    id: 'jiefangbei', zh: '解放碑', en: 'Jiefangbei',
    pos: new THREE.Vector3(cx, y + 13, cz),
    desc: '山城最热闹的十字街头，抗战胜利纪功碑矗立在环形广场中央。四面钟表在霓虹中亮起，四周是百货、火锅店与川流不息的人潮。',
  });

  // Circular stone plaza with concentric rings
  addCyl(g, 7.2, 7.2, 0.22, M.pavement, 0, 0.11, 0, 32, { cast: false });
  addCyl(g, 4.8, 4.8, 0.08, M.terraceWarm, 0, 0.25, 0, 32, { cast: false });
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    addCyl(g, 0.12, 0.14, 1.9, M.iron, Math.cos(a) * 6.3, 1.1, Math.sin(a) * 6.3, 6);
    addSphere(g, 0.24, M.lampGlow, Math.cos(a) * 6.3, 2.15, Math.sin(a) * 6.3, 8);
  }

  // Monument: octagonal stepped base + tapered obelisk + 4 clocks
  addCyl(g, 2.4, 2.7, 0.7, M.retaining, 0, 0.6, 0, 8);
  addCyl(g, 1.95, 2.15, 0.55, M.terraceWarm, 0, 1.2, 0, 8);
  addBox(g, 1.9, 6.8, 1.9, M.concreteLight, 0, 5.0, 0);
  addBox(g, 2.15, 0.35, 2.15, M.concrete, 0, 8.5, 0);
  addBox(g, 1.6, 1.2, 1.6, M.concreteLight, 0, 9.25, 0);
  addCyl(g, 0.08, 0.08, 1.2, M.brass, 0, 10.3, 0, 8);
  addSphere(g, 0.22, M.roofGold, 0, 10.95, 0, 8);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    const clock = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20), M.clock);
    clock.position.set(Math.sin(a) * 0.98, 7.15, Math.cos(a) * 0.98);
    clock.rotation.y = a;
    g.add(clock);
  }
  // warm uplights around base
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    addSphere(g, 0.15, M.lampGlow, Math.cos(a) * 2.2, 0.5, Math.sin(a) * 2.2, 6);
  }
  addNeonSign(ctx, g, '重庆', 3.8, 4.2, 5.4, { vertical: true, color: '#ff9b3d', w: 1.2, h: 3.6, rotY: 0.3 });
}

// -----------------------------------------------------------------------------
// Shibati old mountain alley (十八梯)
// -----------------------------------------------------------------------------
function buildShibati(ctx) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  ctx.landmarks.push({
    id: 'shibati', zh: '十八梯', en: 'Shibati Steps',
    pos: new THREE.Vector3(-12, 13, -5),
    desc: '从山顶一路跌落到江边的老石阶，两侧是青瓦木楼、老茶馆与小吃铺。爬一级台阶，就换一重天际线。',
  });

  for (let k = 0; k < 5; k++) {
    const x = -11 + Math.sin(k * 1.3) * 1.2;
    const zEdge = shoreZ(x) - TIER_OFFSETS[k + 1];
    const y = TIER_HEIGHTS[k] + 0.1;
    for (const s of [-1, 1]) {
      const hx = x + s * 2.1;
      const hz = zEdge + (s > 0 ? 2.4 : -2.4);
      const gy = groundAt(hx, hz);
      const h = rand(2.8, 4.2);
      addBox(g, 3.2, h, 3.0, k % 2 ? M.plasterWarm : M.timberDark, hx, gy + h / 2, hz);
      addRoof(ctx, g, 3.9, 3.6, hx, gy + h, hz, 0.9, 0.5, M.roofDark);
      addBox(g, 1.8, 1.0, 0.08, M.windowAmber, hx, gy + 1.8, hz + (s > 0 ? -1.55 : 1.55), { cast: false });
      addBox(g, 3.0, 0.18, 0.8, pick([M.awningRed, M.awningGreen]), hx, gy + 2.6, hz + (s > 0 ? -1.8 : 1.8), { rot: [0.25, 0, 0], cast: false });
      addLantern(ctx, g, hx + s * 1.1, gy + 2.5, hz + (s > 0 ? -1.8 : 1.8), 0.9);
    }
    // lantern string across the staircase
    const lx0 = x - 2.0, lx1 = x + 2.0, lz = zEdge - 0.1, ly = TIER_HEIGHTS[k] + 2.4;
    addBox(g, 4.2, 0.03, 0.03, M.iron, (lx0 + lx1) / 2, ly + 0.35, lz, { cast: false });
    for (let i = 0; i < 4; i++) addLantern(ctx, g, lx0 + (i + 0.5) * 1.05, ly, lz, 0.72);
  }
  addNeonSign(ctx, g, '十八梯', -14.0, 11.6, shoreZ(-14) - 11.0, { vertical: true, color: '#ffd36e', w: 1.1, h: 4.0 });
  addNeonSign(ctx, g, '茶', -8.2, 9.2, shoreZ(-8) - 8.0, { vertical: true, color: '#7ee87a', w: 0.85, h: 1.6 });
}

// -----------------------------------------------------------------------------
// Hotpot street — red lanterns, outdoor tables, steaming pots
// -----------------------------------------------------------------------------
function buildHotpotStreet(ctx) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  const cx = 20.5, cz = shoreZ(20.5) - 3.6;
  const y = groundAt(cx, cz);
  ctx.steamSources = ctx.steamSources || [];
  ctx.seatedSpots = ctx.seatedSpots || [];

  ctx.landmarks.push({
    id: 'hotpot', zh: '老火锅街', en: 'Hotpot Lane',
    pos: new THREE.Vector3(cx, y + 7, cz),
    desc: '牛油翻滚、红汤沸腾，竹椅围着矮桌摆满巷口。汉中花椒与朝天椒的香气混着江风，是重庆人最热气腾腾的日常。',
  });

  for (let i = 0; i < 3; i++) {
    const bx = cx - 4.5 + i * 4.5;
    const bz = cz - 1.0;
    addBox(g, 4.0, 3.6, 3.2, i === 1 ? M.timber : M.plasterWarm, bx, y + 1.8, bz);
    addRoof(ctx, g, 4.8, 3.9, bx, y + 3.6, bz, 1.0, 0.55, M.roofDark);
    addBox(g, 3.0, 1.5, 0.08, M.windowAmber, bx, y + 1.7, bz + 1.65, { cast: false });
    addBox(g, 3.8, 0.22, 0.9, M.awningRed, bx, y + 2.55, bz + 1.8, { rot: [0.28, 0, 0], cast: false });
    for (let l = 0; l < 3; l++) addLantern(ctx, g, bx - 1.3 + l * 1.3, y + 2.35, bz + 2.2, 0.95);
    addNeonSign(ctx, g, pick(['老火锅', '火锅', '江湖菜']), bx + 2.2, y + 4.6, bz + 1.6,
      { vertical: true, color: pick(['#ff4438', '#ff8b3d', '#ff5fb8']), w: 0.95, h: 3.2 });
  }
  // outdoor hotpot tables & stools
  for (let i = 0; i < 5; i++) {
    const tx = cx - 5 + i * 2.5, tz = cz + 2.1 + (i % 2) * 0.4;
    addCyl(g, 0.52, 0.52, 0.08, M.timberDark, tx, y + 0.68, tz, 10);
    addCyl(g, 0.1, 0.14, 0.65, M.iron, tx, y + 0.34, tz, 6);
    // divided copper hotpot with glowing red broth
    addCyl(g, 0.25, 0.22, 0.16, M.brass, tx, y + 0.8, tz, 10);
    addCyl(g, 0.21, 0.21, 0.03, M.neonRed, tx, y + 0.89, tz, 10, { cast: false });
    ctx.steamSources.push(new THREE.Vector3(tx, y + 0.95, tz));
    for (let s = 0; s < 4; s++) {
      const a = s / 4 * Math.PI * 2 + 0.4;
      addCyl(g, 0.18, 0.16, 0.38, M.chineseRed, tx + Math.cos(a) * 0.85, y + 0.2, tz + Math.sin(a) * 0.85, 7);
    }
    ctx.seatedSpots.push({ x: tx, y: y + 0.42, z: tz, angle: i * 1.3 });
  }
}

// -----------------------------------------------------------------------------
// Old market, teahouse & neighborhood clusters
// -----------------------------------------------------------------------------
function buildNeighborhoods(ctx) {
  const { M } = ctx;
  const g = new THREE.Group();
  ctx.scene.add(g);
  ctx.steamSources = ctx.steamSources || [];

  // Covered street market on the western middle terrace
  const mx = -30, mz = shoreZ(-30) - 7.8, my = groundAt(mx, mz);
  for (let i = 0; i < 6; i++) {
    const sx = mx - 5.5 + i * 2.2, sz = mz + (i % 2 ? 0.9 : -0.9);
    addBox(g, 2.0, 0.12, 1.3, M.timber, sx, my + 0.9, sz);
    for (const ox of [-0.85, 0.85]) for (const oz of [-0.5, 0.5]) addBox(g, 0.08, 0.9, 0.08, M.timberDark, sx + ox, my + 0.45, sz + oz, { cast: false });
    addBox(g, 2.2, 0.08, 1.6, pick([M.awningRed, M.awningBlue, M.awningGreen]), sx, my + 2.1, sz + 0.2, { rot: [0.24, 0, 0], cast: false });
    // crates / produce
    for (let c = 0; c < 3; c++) {
      addBox(g, 0.32, 0.24, 0.32, pick([M.taxiYellow, M.chineseRed, M.leaf4, M.leaf2]), sx - 0.6 + c * 0.55, my + 1.08, sz, { cast: false });
    }
    addLantern(ctx, g, sx, my + 1.85, sz + 0.85, 0.7);
  }
  addNeonSign(ctx, g, '夜市', mx, my + 4.5, mz - 2.8, { vertical: false, color: '#ffd36e', w: 2.6, h: 1.0 });

  // Bamboo teahouse on upper terrace
  const tx = -24, tz = shoreZ(-24) - 19.2, ty = groundAt(tx, tz);
  addBox(g, 5.4, 3.2, 4.2, M.timber, tx, ty + 1.6, tz);
  addRoof(ctx, g, 6.5, 5.2, tx, ty + 3.2, tz, 1.3, 0.7, M.roof);
  addBox(g, 4.0, 1.5, 0.08, M.windowWarm, tx, ty + 1.6, tz + 2.14, { cast: false });
  addNeonSign(ctx, g, '茶', tx + 3.0, ty + 3.8, tz + 2.2, { vertical: true, color: '#7ee87a', w: 0.9, h: 1.7 });
  for (let i = 0; i < 3; i++) {
    addLantern(ctx, g, tx - 1.8 + i * 1.8, ty + 2.7, tz + 2.5, 0.9);
    addCyl(g, 0.28, 0.28, 0.06, M.timberDark, tx - 1.8 + i * 1.8, ty + 0.42, tz + 3.5, 8);
    addCyl(g, 0.18, 0.16, 0.35, M.bamboo, tx - 1.8 + i * 1.8, ty + 0.2, tz + 3.5, 7);
  }
  ctx.steamSources.push(new THREE.Vector3(tx, ty + 0.55, tz + 3.5));

  // Small noodle stall by the lower promenade
  const nx = -19, nz = shoreZ(-19) - 1.0, ny = groundAt(nx, nz);
  addBox(g, 2.6, 2.0, 1.8, M.plasterWarm, nx, ny + 1.0, nz);
  addBox(g, 3.0, 0.14, 2.2, M.roofDark, nx, ny + 2.1, nz);
  addBox(g, 2.0, 0.9, 0.06, M.windowWarm, nx, ny + 1.2, nz + 0.93, { cast: false });
  addNeonSign(ctx, g, '小面', nx + 1.6, ny + 2.6, nz + 0.9, { vertical: true, color: '#4ad8ff', w: 0.8, h: 2.2 });
  ctx.steamSources.push(new THREE.Vector3(nx, ny + 1.15, nz + 1.1));
}

// -----------------------------------------------------------------------------
// Reserved zones & skyline placement
// -----------------------------------------------------------------------------
function reservedZones() {
  return [
    { x: 5, z: shoreZ(5) - 5, rx: 13, rz: 8 },       // Hongyadong
    { x: -21, z: 1, rx: 7, rz: 5 },                   // Liziba tower
    { x: -17.5, z: -2.1, rx: 8, rz: 4 },              // Liziba station
    { x: 6, z: -19, rx: 10, rz: 9 },                  // Jiefangbei plaza
    { x: -11, z: -3, rx: 4, rz: 20 },                 // Shibati alley
    { x: 20.5, z: shoreZ(20.5) - 3, rx: 8, rz: 5 },   // Hotpot street
    { x: -30, z: shoreZ(-30) - 7.8, rx: 8, rz: 4 },   // Market
    { x: -24, z: shoreZ(-24) - 19.2, rx: 5, rz: 5 },  // Teahouse
    { x: 28, z: -7, rx: 6, rz: 6 },                   // Cableway tower A
  ];
}

function buildSkyline(ctx, paths) {
  const zones = reservedZones();
  const occupied = [];
  const monoPts = [];
  for (let i = 0; i < 80; i++) monoPts.push(paths.monorail.getPointAt(i / 80));
  const overPts = [];
  for (let i = 0; i < 40; i++) overPts.push(paths.overpass.getPointAt(i / 40));
  const canPlace = (x, z, w, d, h) => {
    for (const r of zones) if (Math.abs(x - r.x) < r.rx + w / 2 && Math.abs(z - r.z) < r.rz + d / 2) return false;
    for (const o of occupied) if (Math.abs(x - o.x) < (w + o.w) / 2 + 1.2 && Math.abs(z - o.z) < (d + o.d) / 2 + 1.2) return false;
    const base = groundAt(x, z);
    for (const p of monoPts) {
      if (Math.abs(x - p.x) < w / 2 + 1.4 && Math.abs(z - p.z) < d / 2 + 1.4 &&
          p.y > base - 1 && p.y < base + h + 1.2) return false;
    }
    for (const p of overPts) {
      if (Math.abs(x - p.x) < w / 2 + 1.2 && Math.abs(z - p.z) < d / 2 + 1.2 &&
          p.y > base - 1 && p.y < base + h + 1.0) return false;
    }
    return true;
  };

  // Hand-placed iconic skyline towers framing the back ridge
  const heroTowers = [
    { x: -38, z: -27, w: 5.5, d: 5.2, h: 24, variant: 0, sign: '重庆', neonColor: 'neonCyan' },
    { x: -29, z: -30, w: 4.8, d: 4.6, h: 24, variant: 4, neonColor: 'neonGold' },
    { x: -14, z: -29, w: 5.0, d: 4.8, h: 23, variant: 3, sign: '山城', neonColor: 'neonGold' },
    { x: -2, z: -31, w: 4.8, d: 4.4, h: 22, variant: 2, neonColor: 'neonCyan' },
    { x: 12, z: -31, w: 4.6, d: 4.5, h: 25, variant: 5, neonColor: 'neonMagenta' },
    { x: 22, z: -27, w: 5.2, d: 4.8, h: 23, variant: 1, sign: '火锅', neonColor: 'neonMagenta' },
    { x: 34, z: -24, w: 4.8, d: 4.6, h: 21, variant: 5, sign: '两江', neonColor: 'neonCyan' },
    { x: -41, z: -16, w: 4.2, d: 4.0, h: 18, variant: 1, neonColor: 'neonOrange' },
  ];
  for (const t of heroTowers) {
    makeCityBuilding(ctx, t);
    occupied.push(t);
  }

  // Procedural dense apartment clusters on terraces 1..5
  const bandSpecs = [
    { k: 1, off: 3.7, x0: -42, x1: 2, hMin: 4.5, hMax: 10, wMin: 2.4, wMax: 3.8, dMin: 1.9, dMax: 2.5, tries: 110 },
    { k: 2, off: 9.1, x0: -42, x1: 24, hMin: 6, hMax: 14, wMin: 2.6, wMax: 4.2, dMin: 1.5, dMax: 1.9, tries: 140 },
    { k: 3, off: 13.2, x0: -42, x1: 20, hMin: 8, hMax: 18, wMin: 3.0, wMax: 4.6, dMin: 2.8, dMax: 3.6, tries: 155 },
    { k: 4, off: 22.0, x0: -42, x1: 20, hMin: 8, hMax: 17, wMin: 2.8, wMax: 4.2, dMin: 2.0, dMax: 2.6, tries: 130 },
    { k: 5, off: 26.5, x0: -42, x1: 40, hMin: 11, hMax: 22, wMin: 3.2, wMax: 5.4, dMin: 3.0, dMax: 4.4, tries: 200 },
    { k: 5, off: 31.0, x0: -40, x1: 38, hMin: 13, hMax: 23, wMin: 3.0, wMax: 4.6, dMin: 2.8, dMax: 4.0, tries: 150 },
  ];
  for (const b of bandSpecs) {
    for (let i = 0; i < b.tries; i++) {
      const w = rand(b.wMin, b.wMax), d = rand(b.dMin, b.dMax);
      const x = rand(b.x0 + w / 2, b.x1 - w / 2);
      const z = shoreZ(x) - b.off + rand(-0.4, 0.4);
      if (z < -33 || z > 20) continue;
      const h = rand(b.hMin, b.hMax);
      if (!canPlace(x, z, w, d, h)) continue;
      const spec = { x, z, w, d, h, variant: Math.floor(rand(0, 6)), shop: rand() < 0.55 };
      if (rand() < 0.24) spec.sign = pick(SHOP_NAMES);
      if (h > 14 && rand() < 0.5) spec.neonColor = pick(['neonCyan', 'neonGold', 'neonMagenta', 'neonOrange']);
      makeCityBuilding(ctx, spec);
      occupied.push(spec);
    }
  }
}

export function createArchitecture(ctx, paths) {
  ctx.landmarks = ctx.landmarks || [];
  buildHongyadong(ctx);
  buildLiziba(ctx, paths);
  buildBridge(ctx, paths);
  buildCableway(ctx, paths);
  buildOverpass(ctx, paths);
  buildJiefangbei(ctx);
  buildShibati(ctx);
  buildHotpotStreet(ctx);
  buildNeighborhoods(ctx);
  buildSkyline(ctx, paths);
}
