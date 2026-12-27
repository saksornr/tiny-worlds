// Places every building, tree and stool on the board, and records where life should happen.
import * as THREE from 'three';
import { rng, fbm } from '../util/rng.js';
import { Builder } from '../util/geo.js';
import { clockFaceTexture } from '../util/textures.js';
import { heightAt, waterSDF, mountainHeight, ROADS, RIVER, CANAL, CANAL_W, POND, LAOZI, PEAK_PAVILION, TEA, BRIDGE, PADDIES, WATER_Y, HW, HD } from './layout.js';
import { lantern, lanternString, railing, hipRoof } from './arch.js';
import { hokkienHouse, compound, shopHouse, oysterHouse } from './hokkien.js';
import { qilou, pottedPlant } from './qilou.js';
import { pagoda, mainHall, mountainGate, templeWall, mosque, minnanTemple, clockTower, laozi, pavilion, censer, stoneLion, drum } from './landmarks.js';
import * as V from './vegetation.js';
import * as P from './props.js';

export function buildCity(materials, signs) {
  const b = new Builder();
  const info = {
    folk: [], // inhabitants
    smoke: [], // {x,y,z,rate,size}
    petals: [], // coral tree crowns
    cats: [],
    landmarks: [],
    puppets: null,
    lanternsLaunch: [],
  };
  const person = (behavior, x, z, o = {}) => info.folk.push({ behavior, x, z, y: o.y ?? Math.max(0, heightAt(x, z)), heading: 0, ...o });
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
  const coral = (x, z, s = 1) => info.petals.push(V.coralTree(b, x, heightAt(x, z), z, s));

  /* ============================================================ 开元寺 temple */
  templeWall(b, -56, -8, -35, -8);
  templeWall(b, -25, -8, -4, -8);
  templeWall(b, -56, -37, -56, -8);
  templeWall(b, -4, -8, -4, -37);
  templeWall(b, -4, -37, -26, -37);
  templeWall(b, -34, -37, -56, -37);
  b.at([-30, 0, -8.6, 0], () => mountainGate(b, signs));
  b.at([-30, 0, -28, 0], () => mainHall(b, signs));
  let eastTop, westTop;
  b.at([-11.4, 0, -18.5, 0], () => (eastTop = pagoda(b, { east: true })));
  b.at([-48.6, 0, -18.5, 0], () => (westTop = pagoda(b, { east: false })));
  info.pagodas = [eastTop, westTop];
  info.smoke.push({ ...censer(b, -30, 0.05, -16.2, 1.15), rate: 1.3, size: 1.1 });
  info.censer = new THREE.Vector3(-30, 1.6, -16.2);
  for (const x of [-35.6, -24.4]) {
    // little stone stupas
    b.block(1.3, 0.35, 1.3, x, 0, -17.5, '#bdb6a6', { b: 'stone' });
    b.cyl(0.36, 0.46, 0.9, 8, x, 0.8, -17.5, '#b0a999', { b: 'flood' });
    b.sphere(0.5, x, 1.55, -17.5, '#b9b2a2', { b: 'flood', sy: 0.8 });
    b.cyl(0.62, 0.3, 0.25, 8, x, 2.05, -17.5, '#a59e8f', { b: 'flood' });
    b.cone(0.18, 0.8, x, 2.55, -17.5, '#a59e8f', { b: 'flood' });
    b.light(x, 1, -17.5, 2.4, '#ffd39a', 0.6);
  }
  for (const z of [-19.5, -12]) for (const x of [-33.4, -26.6]) P.streetLamp(b, x, 0, z, x < -30 ? 0 : Math.PI);
  V.banyan(b, -38.5, 0, -13.6, 0.95);
  V.banyan(b, -21, 0, -14.2, 0.9);
  V.banyan(b, -52, 0, -32.5, 0.9);
  V.banyan(b, -8.4, 0, -33, 0.85);
  for (let x = -54; x < -5; x += 3.6) {
    if (Math.abs(x + 30) < 6.5) continue;
    V.bush(b, x, 0, -9.6, rng.range(0.8, 1.2), rng() < 0.4 ? '#e2408e' : null);
  }
  for (const [x, z] of [[-42, -9.8], [-18, -9.8], [-6.5, -10.2], [-54, -10]]) coral(x, z, 0.85);
  P.bench(b, -38.5, 0, -10.6);
  P.bench(b, -21, 0, -11);
  stoneLion(b, -34.2, 0, -12.5, 0, 0.9);
  stoneLion(b, -25.8, 0, -12.5, 0, 0.9);

  // 桑莲: the thousand-year-old mulberry that legend says once bloomed lotus
  const mb = { x: -46, z: -31 };
  b.cyl(2.4, 2.5, 0.3, 12, mb.x, 0.15, mb.z, '#bcb5a5', { b: 'stone' });
  const ring = [];
  for (let i = 0; i <= 8; i++) ring.push([mb.x + Math.cos((i / 8) * 6.283) * 2.4, 0.3, mb.z + Math.sin((i / 8) * 6.283) * 2.4]);
  railing(b, ring, 0.55, '#d2ccbd', { step: 1 });
  const bark = '#5c4634';
  b.rod([mb.x, 0, mb.z], [mb.x - 0.5, 1.5, mb.z], 0.55, bark, { rt: 0.4, seg: 8 });
  b.rod([mb.x - 0.5, 1.5, mb.z], [mb.x + 0.5, 3.0, mb.z + 0.2], 0.4, bark, { rt: 0.24, seg: 7 });
  b.rod([mb.x - 0.5, 1.5, mb.z], [mb.x - 1.6, 3.2, mb.z - 0.3], 0.3, bark, { rt: 0.15, seg: 6 });
  b.rod([mb.x + 0.25, 0, mb.z + 0.8], [mb.x + 0.35, 1.9, mb.z + 0.35], 0.09, '#7a5a3a'); // prop
  const bloomAt = [];
  for (const [dx, dy, dz, r] of [[0.7, 3.7, 0.2, 1.4], [-1.7, 3.8, -0.3, 1.25], [-0.4, 4.5, 0.1, 1.2], [1.6, 3.0, 0.7, 0.8], [-1.0, 3.0, 0.9, 0.8]]) {
    V.clump(b, mb.x + dx, dy, mb.z + dz, r, ['#6b8f3a', '#7ea346', '#557a2f'], { leaves: 40, sway: 0.05 });
    for (let k = 0; k < 7; k++) {
      const a = rng.range(-0.4, 3.6), e = rng.range(0.1, 1.2);
      bloomAt.push([mb.x + dx + Math.cos(a) * Math.cos(e) * r * 1.05, dy + Math.sin(e) * r * 0.8, mb.z + dz + Math.sin(a) * Math.cos(e) * r * 1.05]);
    }
  }
  P.signPost(b, signs, mb.x + 3, 0, mb.z + 2.3, '桑莲古迹', 'The Lotus Mulberry', 0.3);
  info.mulberry = new THREE.Vector3(mb.x, 4, mb.z);

  /* ========================================================= 西街 West Street */
  const shops = [
    ['面线糊', 'red'], ['肉粽', 'black'], ['润饼菜', 'green'], ['土笋冻', 'white'], ['安溪铁观音', 'black'], ['簪花围', 'red'],
    ['南音社', 'blue'], ['提线木偶', 'black'], ['花生汤', 'white'], ['四果汤', 'green'], ['金苍绣', 'red'], ['刻纸花灯', 'black'],
    ['古早味', 'green'], ['海蛎煎', 'red'], ['姜母鸭', 'black'], ['麻糍', 'white'], ['西街书屋', 'blue'], ['老药铺', 'black'],
    ['德化白瓷', 'white'], ['漆线雕', 'red'], ['牛肉羹', 'green'], ['香饼', 'red'], ['竹编', 'black'], ['百年糕点', 'red'],
  ];
  let si = 0;
  const awnings = [null, null, '#b8402c', null, '#2f7b6e', null, '#c98a2c'];
  const street = (from, to, z, ry, gaps) => {
    let x = from;
    while (x < to - 2.6) {
      const w = Math.min(rng.range(3.5, 4.7), to - x);
      const cx = x + w / 2;
      const gap = gaps.find((g) => cx + w / 2 > g[0] && cx - w / 2 < g[1]);
      if (gap) {
        x = gap[1];
        continue;
      }
      const [name, style] = shops[si % shops.length];
      b.at([cx, 0, z, ry], () => shopHouse(b, signs, { w: w - 0.12, d: 3.5, h: rng.range(2.75, 3.15), name, style, awning: awnings[si % awnings.length] }));
      si++;
      x += w;
    }
  };
  street(-63.5, 10.4, -5.6, 0, [[-34.9, -25.1]]);
  street(-63.5, 10.4, 5.6, Math.PI, [[-56.2, -53.8], [-43.3, -40.7], [-17.3, -14.7]]);
  for (let x = -61; x < 10; x += 6.2) {
    if (Math.abs(x + 30) < 5) continue;
    lanternString(b, [x, 3.55, -3.7], [x + rng.range(-0.6, 0.6), 3.55, 3.7], 5, 0.62, 0.35);
  }
  P.signPost(b, signs, -62, 0, 3.1, '西街', 'West Street', Math.PI / 2);
  for (const [x, z, n] of [[-50, 2.9, '石花膏'], [-23, -2.9, '糖葫芦'], [-4, 2.9, '麦芽糖'], [4, -2.9, '烧仙草']]) {
    const s = P.foodStall(b, signs, x, 0, z, z > 0 ? Math.PI : 0, n, rng.pick(['#c9412c', '#2f7b6e', '#c98a2c']));
    info.smoke.push({ x: s.x, y: s.y, z: s.z, rate: 0.5, size: 0.55 });
    person('sell', x, z + (z > 0 ? 0.85 : -0.85), { heading: z > 0 ? Math.PI : 0 });
    person('stand', x + 0.5, z - (z > 0 ? 0.95 : -0.95), { heading: z > 0 ? 0 : Math.PI });
  }
  for (const x of [-58, -46.5, -12, 1]) P.bicycle(b, x, 0, -3.55, rng.range(-0.1, 0.1), rng.pick(['#2f6f8f', '#a8402c', '#3d6b3a']));
  for (const x of [-37, -20, 7]) {
    P.teaTable(b, x, 0, 3.05);
    for (const s of [-1, 1]) {
      P.stool(b, x + s * 0.75, 0, 3.05);
      person('sit', x + s * 0.75, 3.05, { heading: s > 0 ? -Math.PI / 2 : Math.PI / 2, seat: 0.38 });
    }
  }

  /* ================================================================= 钟楼 */
  b.at([20, 0, 0, 0], () => clockTower(b, signs));
  for (const [x, z] of [[14.6, -6.6], [25.4, -6.6], [14.6, 6.6], [25.4, 6.6]]) P.streetLamp(b, x, 0, z, x < 20 ? 0 : Math.PI);
  P.signPost(b, signs, 14.3, 0, -7.6, '中山路', 'Zhongshan Road', -Math.PI / 4);

  /* ====================================================== 中山路 arcade street */
  const names = ['南北干货', '新华钟表', '源和堂蜜饯', '泉苑茶庄', '光明照相馆', '锦记布庄', '远芳书局', '同春药行', '侨批局', '冰果室', '华侨旅社', '老街理发'];
  let qi = 0;
  const arcade = (z0, z1, x, ry) => {
    let z = z0;
    while (z < z1 - 3.6) {
      let w = rng.range(5.2, 6.6);
      if (z1 - z - w < 4) w = z1 - z;
      w = Math.min(w, 7.2);
      const name = names[qi % names.length];
      b.at([x, 0, z + w / 2, ry], () => qilou(b, signs, { w: w - 0.06, floors: rng() < 0.35 ? 1 : 2, name, style: rng.pick(['black', 'red', 'white', 'green']), idx: qi }));
      qi++;
      z += w;
    }
  };
  arcade(-32, -8, 13.3, Math.PI / 2);
  arcade(8, 14.5, 13.3, Math.PI / 2);
  arcade(-32, -8, 26.7, -Math.PI / 2);
  arcade(7.8, 19.3, 26.6, -Math.PI / 2);
  arcade(24.8, 30.8, 26.6, -Math.PI / 2);
  arcade(24.8, 30.8, 13.3, Math.PI / 2);
  for (let z = -29; z < 30; z += 8.5) {
    if (Math.abs(z) < 9 || Math.abs(z - 22) < 4) continue;
    lanternString(b, [15.7, 3.7, z], [24.3, 3.7, z], 6, 0.6, 0.45);
  }

  // gardens between the temple and Zhongshan Road
  b.at([3.2, 0, -30, 0], () => compound(b, signs, { w: 11.5, d: 9, variant: 1 }));
  b.at([3.2, 0, -14, 0], () => compound(b, signs, { w: 11.5, d: 8.6, variant: 2 }));
  V.banyan(b, 3.4, 0, -22.3, 0.8);
  for (const [x, z] of [[-2, -22.5], [9, -22], [-1.5, -36]]) coral(x, z, 0.8);
  P.laundry(b, 6.2, -22.8, 9.6, -20.6);

  /* ========================================================= 红砖古厝 homes */
  const cols = [[-60.2, 8.4], [-48.5, 10.6], [-35.4, 10.4], [-23.4, 11], [-9.4, 10.8]];
  let v = 0;
  cols.forEach(([x, w], i) => {
    [16.2, 26].forEach((z, j) => {
      if (i === 2 && j === 0) return; // village square
      if (i === 0 && j === 1) return; // vegetable garden
      if (i === 4 && j === 1) return; // dancing ground
      b.at([x, 0, z, 0], () => compound(b, signs, { w, d: 8.4, variant: v++ }));
      pottedPlant(b, x - 1.7, 0, z + 4.4, 1.2);
      pottedPlant(b, x + 1.7, 0, z + 4.4, 1.2);
      V.bougainvillea(b, x + rng.pick([-1, 1]) * w * 0.33, 1.6, z + 4.05, 2.4, 1);
      if ((i + j) % 3 === 0) info.cats.push({ x: x + rng.range(-2, 2), y: 4.55, z: z - 4.2 + 0.2 + 1.7, sleep: true });
      person(j ? 'sweep' : 'stand', x + rng.range(-0.8, 0.8), z + 1.2, { heading: rng.range(-1, 1) });
    });
  });
  // 拍胸舞 chest-slapping dance ground beside the Mazu temple
  b.block(10.6, 0.07, 8.4, -9.4, 0, 26, '#b9ae9a', { b: 'stone' });
  b.cyl(3.4, 3.4, 0.05, 28, -9.4, 0.08, 26, '#b56a4a', { b: 'brick' });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283;
    person('dance', -9.4 + Math.cos(a) * 2.5, 26 + Math.sin(a) * 2.5, { y: 0.1, center: [-9.4, 26], angle: a, radius: 2.5 });
  }
  person('dance', -9.4, 26, { y: 0.1, center: [-9.4, 26], angle: 0, radius: 0.01, lead: true });
  drum(b, -13.4, 0.07, 23.3, 1);
  person('drum', -13.4, 22.5, { heading: face(-13.4, 22.5, -9.4, 26) });
  b.block(0.12, 3.2, 0.12, -14.2, 0, 29.4, '#6a3a22');
  b.box(0.95, 2.0, 0.04, -13.65, 2.1, 29.4, '#c9361f', { b: 'cloth', sway: 0.1 });
  b.sign(signs.text('拍胸舞', { vertical: true, style: 'gold', size: 56 }), 0.62, 1.7, -13.65, 2.1, 29.45, { sway: 0.1 });
  for (const [dx, dz] of [[4.2, -1.5], [4.4, 0.1], [4.1, 1.8], [-4.3, 1.2]]) person('watch', -9.4 + dx, 26 + dz, { heading: face(-9.4 + dx, 26 + dz, -9.4, 26), stand: true });

  // village square: banyan, tea and xiangqi
  V.banyan(b, -36.5, 0, 15.6, 0.85);
  P.teaTable(b, -32.6, 0, 17.8);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + 0.4;
    const x = -32.6 + Math.cos(a) * 0.85, z = 17.8 + Math.sin(a) * 0.85;
    P.stool(b, x, 0, z);
    person('sit', x, z, { heading: face(x, z, -32.6, 17.8), seat: 0.38, elder: true });
  }
  person('stand', -31.2, 16.9, { heading: face(-31.2, 16.9, -32.6, 17.8), elder: true });
  P.well(b, -39.4, 0, 19);
  P.bench(b, -33, 0, 13.2);
  info.cats.push({ x: -39.4, y: 0.62, z: 19, sleep: true });
  // vegetable garden
  for (let z = 22.4; z < 30; z += 1.1) {
    b.block(7.4, 0.12, 0.62, -60.2, 0, z, '#7a5638');
    for (let x = -63.6; x < -56.6; x += 0.55) b.ico(rng.range(0.14, 0.24), x, 0.24, z + rng.range(-0.08, 0.08), rng.pick(['#5e9a3c', '#80b44c', '#4c8434', '#9ab85a']), { b: 'foliage', sy: 0.8, sway: 0.01 });
  }
  person('pick', -61, 23, { farmer: true, heading: 0.4 });
  P.laundry(b, -64, 30.4, -58.5, 30.4);

  // lanes: little details
  for (const x of [-54.9, -42, -16]) {
    for (let z = 11; z < 31; z += 6.5) pottedPlant(b, x + 0.75, 0, z + rng.range(-1, 1), 1.1);
    P.streetLamp(b, x - 0.9, 0, 9.6);
  }
  P.bicycle(b, -40.9, 0, 27, Math.PI / 2, '#a8402c');

  /* ================================================================ 天后宫 */
  b.at([4, 0, 19.5, 0], () => minnanTemple(b, signs, { name: '天后宫', triple: false, w: 11 }));
  info.smoke.push({ ...censer(b, 4, 0.02, 26.4, 0.95), rate: 1, size: 0.9 });
  for (let i = -1; i <= 1; i++) person('pray', 4 + i * 1.5, 28.2, { heading: Math.PI });
  drum(b, -2.6, 0, 25, 1);
  b.cyl(0.08, 0.11, 6, 6, 10.6, 3, 26, '#8a3a20');
  b.box(1.5, 2.3, 0.05, 11.4, 4.5, 26, '#c9361f', { b: 'cloth', sway: 0.12 });
  b.sign(signs.text('妈祖', { vertical: true, style: 'red', size: 72 }), 0.85, 1.75, 11.4, 4.5, 26.06, { sway: 0.12 });

  /* ============================================================ 涂门街 */
  b.at([36.8, 0, 12, 0], () => mosque(b, signs));
  b.at([53, 0, 11.6, 0], () => minnanTemple(b, signs, { name: '通淮关岳庙', triple: true, w: 12 }));
  info.smoke.push({ ...censer(b, 53, 0.02, 18.1, 0.8), rate: 1.6, size: 1 });
  info.smoke.push({ x: 49.5, y: 1.6, z: 18.2, rate: 0.7, size: 0.7 });
  for (let i = -2; i <= 2; i++) if (i) person('pray', 53 + i * 1.35, 18.9 + (i & 1) * 0.3, { heading: Math.PI });
  P.signPost(b, signs, 45.2, 0, 19.3, '涂门街', 'Tumen Street', 0);
  person('photo', 33.5, 18.5, { heading: Math.PI });
  person('stand', 34.6, 18.8, { heading: Math.PI });
  V.palm(b, 30.4, 0, 17.6, 1);
  V.palm(b, 44.8, 0, 8, 1.1);
  V.palm(b, 45.8, 0, 17.8, 0.9);
  // night market south of Tumen Street
  const market = [['肉燕', '#c9412c'], ['蚵仔煎', '#2f7b6e'], ['绿豆饼', '#c98a2c'], ['甜汤', '#c9412c'], ['烤鱿鱼', '#2b5a9a']];
  market.forEach(([n, c], i) => {
    const x = 31.5 + i * 5.1;
    const s = P.foodStall(b, signs, x, 0, 27.6, Math.PI, n, c);
    info.smoke.push({ x: s.x, y: s.y, z: s.z, rate: 0.55, size: 0.6 });
    person('sell', x, 28.5, { heading: Math.PI });
    person('stand', x + rng.range(-0.6, 0.6), 26.4, { heading: 0 });
    if (i < 4) {
      P.teaTable(b, x + 2.5, 0, 29.6);
      for (const sd of [-1, 1]) {
        P.stool(b, x + 2.5 + sd * 0.7, 0, 29.6, '#b8402c');
        person('sit', x + 2.5 + sd * 0.7, 29.6, { heading: -sd * 1.57, seat: 0.38 });
      }
    }
  });
  lanternString(b, [29, 3.4, 25.6], [42, 3.4, 25.6], 9, 0.55, 0.45);
  lanternString(b, [42, 3.4, 25.6], [55.5, 3.4, 25.6], 9, 0.55, 0.45);
  for (const x of [29, 42, 55.5]) b.block(0.14, 3.5, 0.14, x, 0, 25.6, '#6a3a22');

  /* ============================================= East Street shops & north-east park */
  street(27.6, 59.5, -5.6, 0, []);
  P.signPost(b, signs, 61.2, 0, -3.6, '东街', 'East Street', -Math.PI / 2);
  // lotus pond
  for (let i = 0; i < 90; i++) {
    const a = rng() * 6.283, r = Math.sqrt(rng()) * 0.82;
    const x = POND.x + Math.cos(a) * r * POND.rx, z = POND.z + Math.sin(a) * r * POND.rz;
    if (x > 48 && x < 54 && z > -22) continue;
    V.lotusPad(b, x, WATER_Y + 0.05, z, rng.range(0.32, 0.72), i % 6 === 0);
  }
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * 6.283;
    const x = POND.x + Math.cos(a) * (POND.rx + 0.55), z = POND.z + Math.sin(a) * (POND.rz + 0.55);
    b.ico(rng.range(0.3, 0.6), x, 0, z, rng.pick(['#b4ad9e', '#968f82', '#c2bba9']), { sy: 0.7, b: 'stone' });
  }
  // zigzag bridge to the pavilion
  const zz = [[50, -11], [50, -14.2], [52.6, -15.2], [52.6, -17.6], [51, -18.8]];
  for (let i = 1; i < zz.length; i++) {
    const [ax, az] = zz[i - 1], [cx, cz] = zz[i];
    const len = Math.hypot(cx - ax, cz - az) + 0.9;
    b.box(len, 0.18, 1.15, (ax + cx) / 2, 0.02, (az + cz) / 2, '#c9c2b2', { ry: -Math.atan2(cz - az, cx - ax), b: 'stone' });
    const nx = -(cz - az) / (len - 0.9), nz = (cx - ax) / (len - 0.9);
    for (const s of [-0.55, 0.55]) railing(b, [[ax + nx * s, 0.1, az + nz * s], [cx + nx * s, 0.1, cz + nz * s]], 0.45, '#8e2a18', { step: 0.9, bkt: 'matte', post: 0.09 });
  }
  b.cyl(2.9, 2.9, 1.2, 6, 50, -0.55, -20.4, '#a8a193', { b: 'stone' });
  b.at([50, 0, -20.4, 0], () => pavilion(b, signs, { r: 2.2, name: '听荷亭' }));
  person('stand', 49.3, -20, { y: 0.45, heading: -1.2, elder: true });
  person('stand', 50.8, -20.9, { y: 0.45, heading: 0.9 });

  b.at([43, 0, -30.4, 0], () => P.nanyinStage(b, signs));
  const nan = [['pipa', -1.5, 0.1], ['xiao', -0.55, -0.35], ['paiban', 0.35, -0.55], ['erxian', 1.25, -0.3], ['sanxian', 1.9, 0.3]];
  for (const [ins, dx, dz] of nan) {
    P.stool(b, 43 + dx, 0.5, -30.4 + dz);
    person('play', 43 + dx, -30.4 + dz, { y: 0.5, seat: 0.38, heading: face(43 + dx, -30.4 + dz, 43, -22), instrument: ins, musician: true });
  }
  for (let i = 0; i < 7; i++) {
    const x = 39.8 + i * 1.1 + rng.range(-0.2, 0.2);
    P.stool(b, x, 0, -28.1);
    person('watch', x, -28.1, { heading: face(x, -28.1, 43, -31), seat: 0.38 });
  }

  let pa;
  b.at([31.6, 0, -23.5, 0.5], () => (pa = P.puppetStage(b, signs)));
  info.puppets = { pos: pa, ry: 0.5 };
  for (let i = 0; i < 10; i++) {
    const row = Math.floor(i / 5);
    const lx = -2 + (i % 5) * 1.0, lz = 3 + row * 1.05;
    const c = Math.cos(0.5), s = Math.sin(0.5);
    const x = 31.6 + lx * c + lz * s, z = -23.5 - lx * s + lz * c;
    P.stool(b, x, 0, z);
    person('watch', x, z, { heading: face(x, z, 31.6, -23.5), seat: 0.38, child: i < 7 });
  }

  // chess under the banyan
  V.banyan(b, 59, 0, -29.6, 0.7);
  P.teaTable(b, 58.6, 0, -26.6);
  for (const sd of [-1, 1]) {
    P.stool(b, 58.6 + sd * 0.8, 0, -26.6);
    person('sit', 58.6 + sd * 0.8, -26.6, { heading: -sd * 1.57, seat: 0.38, elder: true });
  }
  person('stand', 58.6, -25.4, { heading: Math.PI, elder: true });
  for (const [x, z] of [[36.3, -14], [40, -11], [57, -17.5], [56.6, -10.5]]) willow(b, x, z);
  for (const [x, z] of [[29, -12], [37.5, -30], [55, -31], [29.5, -31]]) coral(x, z, 0.9);
  for (let i = 0; i < 26; i++) {
    const x = rng.range(28, 60), z = rng.range(-32, -9);
    if (waterSDF(x, z) < 1.5 || (x < 36 && z > -27) || (x > 38 && x < 48 && z < -26)) continue;
    V.bush(b, x, 0, z, rng.range(0.7, 1.2), rng() < 0.45 ? rng.pick(['#e2408e', '#f4a13a', '#f6e27a']) : null);
  }

  // 簪花 quarter in the east
  b.at([70, 0, -25, 0], () => compound(b, signs, { w: 10.5, d: 8.4, variant: 3 }));
  b.at([81.6, 0, -25, 0], () => compound(b, signs, { w: 10, d: 8.4, variant: 4 }));
  b.at([81.6, 0, -11, 0], () => compound(b, signs, { w: 10, d: 8.4, variant: 5 }));
  b.at([69.6, 0, -13, 0], () => shopHouse(b, signs, { w: 7, d: 4, h: 3, name: '蟳埔簪花', style: 'red' }));
  for (let i = 0; i < 4; i++) {
    const x = 66.5 + i * 1.7;
    person(i === 0 ? 'photo' : 'pose', x, i === 0 ? -5.6 : -9.2, { heading: i === 0 ? face(x, -5.6, 70, -9) : 0.2 - i * 0.15, flower: i > 0 });
  }
  for (const [x, z] of [[65, -18], [75.5, -18], [87, -18], [76, -6]]) coral(x, z, 0.9);
  V.bougainvillea(b, 72.8, 2.4, -10.8, 2.6, 1.4);
  b.at([74, 0, 8, 0], () => hokkienHouse(b, signs, { w: 7, d: 4.4 }));
  P.signPost(b, signs, 64.8, 0, 3.4, '海丝古港', 'Old Harbour of the Silk Route', -Math.PI / 2);
  for (const [x, z] of [[66, 7], [82, 6], [68, -1.4 + 6]]) coral(x, z, 0.95);

  /* ======================================================= 江滨 waterfront */
  for (let x = -72; x < 28; x += 6.4) {
    if (x > -31 && x < -19) continue;
    if (Math.abs(x + 67) < 4) continue;
    if (Math.floor((x + 72) / 6.4) % 2) coral(x + rng.range(-0.6, 0.6), 36.9, rng.range(0.75, 0.95));
    else P.streetLamp(b, x, 0, 36.1, Math.PI / 2);
    if (rng() < 0.55) P.bench(b, x + 3, 0, 36, 0);
  }
  for (let i = 0; i < 6; i++) person('taichi', -48 + (i % 3) * 1.9 + (i > 2 ? 0.9 : 0), 35.8 + (i > 2 ? 1.6 : 0), { heading: 0.0, elder: true });
  person('fish', -10, 38.4, { heading: 0, seat: 0.32 });
  P.stool(b, -10, 0, 38.4);
  person('fish', 9, 38.6, { heading: 0, seat: 0.32 });
  P.stool(b, 9, 0, 38.6);
  info.cats.push({ x: -8.9, y: 0.05, z: 38, sleep: false });

  // wooden jetty
  for (let z = 38.5; z < 50; z += 0.6) b.box(3.2, 0.14, 0.54, -26, 0.02, z, rng.pick(['#9a7048', '#8a6240', '#a87c52']));
  for (let x = -33; x < -19; x += 0.6) b.box(0.54, 0.14, 2.4, x, 0.02, 49.4, rng.pick(['#9a7048', '#8a6240']));
  for (const x of [-32.6, -29, -27.4, -24.6, -23, -19.6]) for (const z of [39.5, 44, 48.4, 50.5]) {
    if ((x < -28 || x > -24) && z < 48) continue;
    b.cyl(0.17, 0.17, 2.6, 6, x, -0.7, z, '#5f4028');
  }
  for (const [x, z] of [[-27, 41], [-25.2, 45.5], [-31, 49.4]]) P.basket(b, x, 0.1, z, '#c7d0d4', 1.1);
  lantern(b, -26, 1.9, 50.2, 0.7);
  b.block(0.12, 2.2, 0.12, -26, 0, 50.5, '#5a3a22');
  person('stand', -26.5, 47.8, { y: 0.1, heading: 0.2, farmer: true });
  person('sell', -24.8, 40, { y: 0.1, heading: -1.2 });

  P.embankment(b, RIVER.slice(0, 9), 0.04);
  // the canal
  for (let i = 1; i < CANAL.length; i++) {
    const [ax, az] = CANAL[i - 1], [cx, cz] = CANAL[i];
    const len = Math.hypot(cx - ax, cz - az), nx = (-(cz - az) / len) * (CANAL_W / 2 + 0.15), nz = ((cx - ax) / len) * (CANAL_W / 2 + 0.15);
    if (az < -38) continue;
    for (const s of [-1, 1]) P.embankment(b, [[ax + nx * s, az + nz * s], [cx + nx * s, cz + nz * s]], 0.04, 1.3);
  }
  humpBridge(b, -69, 0, 7.6, 5.8);
  humpBridge(b, -66.4, 33, 7.2, 4.8);
  humpBridge(b, -69.8, 10, 6.6, 2.2);
  for (let z = -30; z < 30; z += 7) {
    if (Math.abs(z) < 6 || Math.abs(z - 10) < 3) continue;
    willow(b, -71.8, z, 0.85);
    if (z < 0) V.bamboo(b, -63.8, 0, z + 2, 7, 0.9);
  }

  /* ========================================================== 洛阳桥 bridge */
  luoyangBridge(b, signs, person);
  for (const [x, z, s] of [[28, 39.5, 1.1], [31, 41, 0.9], [34, 39.8, 1], [58, 46, 1], [56, 49.5, 0.8], [57, 40, 0.9], [61, 34, 1.1], [63, 31, 0.9], [66, 24, 1], [72, 19, 0.9]]) {
    for (let i = 0; i < 4; i++) {
      const mx = x + rng.range(-2.6, 2.6), mz = z + rng.range(-1.8, 2.2);
      if (waterSDF(mx, mz) < 0.3) V.mangrove(b, mx, WATER_Y, mz, s * rng.range(0.6, 1));
    }
  }

  /* ======================================================== 蟳埔 Xunpu village */
  b.at([70, 0, 50, -0.45], () => oysterHouse(b, signs, { name: '蟳埔村', w: 5.2 }));
  b.at([80.5, 0, 50.5, -0.2], () => oysterHouse(b, signs, { w: 4.6, name: '蚵壳厝' }));
  b.at([79.5, 0, 59.5, -0.7], () => oysterHouse(b, signs, { w: 5, d: 3.6 }));
  b.at([67, 0, 59.5, 0.1], () => oysterHouse(b, signs, { w: 4.2 }));
  P.signPost(b, signs, 64.2, 0, 48.2, '蟳埔', 'Xunpu — flower-hairpin village', -0.9);
  P.teaTable(b, 73.2, 0, 55.6);
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + 0.8;
    const x = 73.2 + Math.cos(a) * 1.05, z = 55.6 + Math.sin(a) * 1.05;
    P.stool(b, x, 0, z);
    person('shuck', x, z, { heading: face(x, z, 73.2, 55.6), seat: 0.38, flower: true, xunpu: true });
  }
  for (const [x, z] of [[71.6, 56.8], [74.8, 54.2], [74.6, 57.2]]) P.basket(b, x, 0, z, '#cfc8b8', 1.2);
  // oyster shell heap and drying racks
  for (let i = 0; i < 130; i++) {
    const a = rng() * 6.3, r = Math.sqrt(rng()) * 1.6;
    b.sphere(rng.range(0.12, 0.24), 66 + Math.cos(a) * r, 0.1 + (1.6 - r) * 0.45 * rng(), 53.6 + Math.sin(a) * r, rng.pick(['#e4ddcf', '#c9c2b6', '#f1ebdf', '#a9a398']), { sy: 0.35, sz: 0.7, ws: 5, hs: 4, rx: rng() - 0.5, rz: rng() - 0.5 });
  }
  for (let k = 0; k < 2; k++) {
    const z = 63 + k * 1.1;
    for (const x of [71, 76]) b.block(0.12, 1.2, 0.12, x, 0, z, '#6a4a2a');
    b.rod([71, 1.2, z], [76, 1.2, z], 0.035, '#6a4a2a');
    for (let x = 71.3; x < 76; x += 0.3) b.box(0.1, rng.range(0.4, 0.8), 0.1, x, 0.85, z, rng.pick(['#8a8f7a', '#a59a7a']), { b: 'cloth', sway: 0.04 });
  }
  person('stand', 68.5, 54.6, { heading: -1.2, flower: true, xunpu: true, carry: 'basket' });
  lanternString(b, [72.8, 2.9, 51.5], [77.8, 2.9, 53], 4, 0.5, 0.3);
  for (const [x, z] of [[62.5, 53], [85, 56], [74, 64.6], [63.5, 63]]) coral(x, z, 0.85);
  V.palm(b, 75.2, 0, 46.2, 1.15);
  V.palm(b, 85, 0, 49, 0.9);

  /* ============================================================ rice paddies */
  for (let z = PADDIES.z0; z <= PADDIES.z1; z += 7.2) b.box(PADDIES.x1 - PADDIES.x0, 0.22, 0.4, (PADDIES.x0 + PADDIES.x1) / 2, 0.08, z, '#8c7a55');
  for (const [x, z] of [[-86, -20], [-82.4, -4], [-85, 12], [-83, 22]]) person('pick', x, z, { farmer: true, heading: rng() * 6, y: -0.12 });
  b.at([-84.6, 0, -35, 0.6], () => hokkienHouse(b, signs, { w: 5, d: 3.6, front: true, lanterns: false }));
  info.buffalo = { x: -84, z: 4 };
  V.bamboo(b, -87, 0, -30, 10, 1.1);
  V.bamboo(b, -87, 0, 32, 10, 1.1);

  /* ============================================================== 清源山 hills */
  b.at([LAOZI.x, LAOZI.h - 0.05, LAOZI.z - 1.4, 0], () => laozi(b));
  P.signPost(b, signs, LAOZI.x + 6, heightAt(LAOZI.x + 6, -43), -43, '老君岩', 'Laozi Rock · Mount Qingyuan', 0.1);
  person('pray', LAOZI.x - 2, LAOZI.z + 4.6, { heading: Math.PI });
  person('photo', LAOZI.x + 2.4, LAOZI.z + 5.3, { heading: face(LAOZI.x + 2.4, LAOZI.z + 5.3, LAOZI.x, LAOZI.z) });
  b.at([PEAK_PAVILION.x, heightAt(PEAK_PAVILION.x, PEAK_PAVILION.z) - 0.05, PEAK_PAVILION.z, 0], () => pavilion(b, signs, { r: 2, color: '#57806d', name: '清源阁' }));
  // boulders
  for (let i = 0; i < 190; i++) {
    const x = rng.range(-HW + 2, HW - 2), z = rng.range(-HD + 2, -38);
    const h = heightAt(x, z);
    if (h < 0.6 || (x > TEA.x0 && x < TEA.x1 && z < TEA.z1)) continue;
    if (Math.hypot(x - LAOZI.x, z - LAOZI.z) < 9) continue;
    b.ico(rng.range(0.4, 1.5), x, h - 0.15, z, rng.pick(['#a9a08c', '#8f8776', '#bab19b']), { sy: 0.7, b: 'stone', d: 0 });
  }
  // cliff behind the falls
  for (let i = 0; i < 46; i++) {
    const x = -64 + rng.range(-6, 6), z = -47.3 + rng.range(-0.8, 0.5);
    if (Math.abs(x + 64) < 1.6) continue;
    b.ico(rng.range(0.9, 2), x, rng.range(0, 7), z, rng.pick(['#8f8776', '#7e776a', '#9d947f']), { sy: 1.3, b: 'stone' });
  }
  for (let z = -46; z > -48.6; z -= 1) b.box(3.4, 0.6, 1.2, -64, 8.8, z, '#7e776a', { b: 'stone' });
  // forest
  const stairPts = ROADS.filter((r) => r.style === 'stair' || (r.style === 'path' && r.pts[0][1] < -30));
  const nearPath = (x, z) =>
    stairPts.some((r) =>
      r.pts.some((p, i) => {
        if (!i) return false;
        const [ax, az] = r.pts[i - 1], dx = p[0] - ax, dz = p[1] - az;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
        return Math.hypot(x - ax - dx * t, z - az - dz * t) < 1.6;
      }),
    );
  for (let gz = -HD + 1.8; gz < -37; gz += 2.5) {
    for (let gx = -HW + 1.8; gx < HW - 1; gx += 2.5) {
      const x = gx + rng.range(-1, 1), z = gz + rng.range(-1, 1);
      const h = heightAt(x, z);
      if (waterSDF(x, z) < 1.2 || nearPath(x, z)) continue;
      if (x > TEA.x0 && x < TEA.x1 && z < TEA.z1 + 1) continue;
      if (Math.hypot(x - LAOZI.x, (z - LAOZI.z - 1) * 0.9) < 9.5) continue;
      if (Math.hypot(x - PEAK_PAVILION.x, z - PEAK_PAVILION.z) < 4.2) continue;
      if (Math.abs(x + 64) < 4 && z > -52) continue;
      if (fbm(x * 0.09 + 11, z * 0.09) < 0.33) continue;
      const k = rng();
      const s = rng.range(0.7, 1.25);
      if (k < 0.55 || h > 9) V.pine(b, x, h, z, s);
      else if (k < 0.93) V.roundTree(b, x, h - 0.1, z, s * 1.05);
      else if (k < 0.97) V.coralTree(b, x, h, z, 0.75);
      else V.bamboo(b, x, h, z, 5, 0.8);
    }
  }
  // Anxi-style tea terraces
  for (let z = TEA.z0 + 1; z < TEA.z1 - 0.4; z += 1.15) {
    for (let x = TEA.x0 + 2.5; x < TEA.x1 - 1.5; x += 0.72) {
      const zz2 = z + Math.sin(x * 0.16) * 0.55;
      const h = heightAt(x, zz2);
      if (h < 0.35) continue;
      const slope = Math.abs(heightAt(x, zz2 + 0.45) - heightAt(x, zz2 - 0.45));
      if (slope > 0.5) continue;
      b.ico(rng.range(0.36, 0.44), x, h + 0.2, zz2, rng.pick(['#4e8a3a', '#5f9a3e', '#457c34']), { b: 'foliage', sy: 0.72, j: 0.1, sway: 0.006 });
    }
  }
  for (const [x, z] of [[44, -46], [52, -50], [60, -44.5], [66, -55], [49, -58], [72, -48], [57, -53]]) person('pick', x, z, { heading: rng() * 6.3, tea: true, farmer: true, carry: 'back' });
  b.at([74, heightAt(74, -40.6), -40.8, -0.15], () => hokkienHouse(b, signs, { w: 6, d: 3.8, lanterns: true }));
  P.signPost(b, signs, 40, heightAt(40, -39), -39, '安溪茶园', 'Anxi tea terraces', 0);
  for (const [x, z] of [[18, -39], [28, -40], [-18, -39], [0, -40], [31, -38.6], [-70, -38], [-48, -39]]) coral(x, z, 0.9);

  /* ================================================= grass, flowers, edges */
  for (let i = 0; i < 2600; i++) {
    const x = rng.range(-HW + 0.5, HW - 0.5), z = rng.range(-HD + 0.5, HD - 0.5);
    if (waterSDF(x, z) < 0.6 || mountainHeight(x, z) > 3) continue;
    if (x > -73 && x < 61 && z > -38 && z < 39) continue;
    V.grassTuft(b, x, heightAt(x, z), z, 1);
  }
  for (let i = 0; i < 150; i++) {
    const side = rng.int(0, 2);
    const x = side === 0 ? rng.range(-78, -72) : side === 1 ? rng.range(64, 89) : rng.range(-89, -74);
    const z = side === 2 ? rng.range(34, 39) : rng.range(-36, 9);
    if (waterSDF(x, z) < 1 || (x > 64 && z > -32 && z < -3)) continue;
    if (Math.abs(z) < 4) continue;
    if (rng() < 0.22) V.roundTree(b, x, heightAt(x, z), z, rng.range(0.7, 1.1));
    else V.bush(b, x, heightAt(x, z), z, rng.range(0.7, 1.3), rng() < 0.3 ? '#f2a53a' : null);
  }

  const group = b.build(materials);

  // lotus flowers that open on the mulberry after dark
  const lb = new Builder();
  for (const [x, y, z] of bloomAt) V.lotusBloom(lb, x, y, z, rng.range(1.1, 1.7), '#fff3f7', 'glow', false);
  info.mulberryBloom = lb.build(materials, { cast: false, receive: false });

  info.lights = b.lights;
  info.vertexCount = b.stats();
  info.clock = buildClock(group);
  info.landmarks = [
    { id: 'pagodas', zh: '东西塔 · 开元寺', en: 'Twin Pagodas of Kaiyuan', at: [-11.4, 27, -18.5], view: [[-2, 30, 32], [-28, 9, -22]], text: 'Zhenguo (east) and Renshou (west): two stone pagodas raised in the 13th century, carved to imitate timber. Click one to ring its wind bells.' },
    { id: 'hall', zh: '桑莲法界', en: 'Great Hall & Lotus Mulberry', at: [-30, 14, -28], view: [[-42, 17, 4], [-35, 4, -27]], text: 'Legend says an old mulberry here burst into white lotus blossoms. Come back after dark and look at the tree west of the hall.' },
    { id: 'west', zh: '西街', en: 'West Street', at: [-52, 7, 0], view: [[-66, 9, 13], [-34, 2, -2]], text: 'The oldest street in town: snack carts, tea tables, red-brick shopfronts and lanterns, with the East Pagoda rising behind.' },
    { id: 'clock', zh: '钟楼', en: 'Clock Tower', at: [20, 13.5, 0], view: [[36, 17, 24], [19, 4, -3]], text: 'Built in 1934 where East, West and Zhongshan streets meet. Its clocks keep the diorama’s time.' },
    { id: 'qilou', zh: '中山路骑楼', en: 'Zhongshan Road Arcades', at: [13.3, 10, -22], view: [[36, 20, 4], [18, 3, -20]], text: 'Nanyang-style arcade houses, brought home by merchants who had sailed to Southeast Asia. Shade in summer, shelter in the rains.' },
    { id: 'mosque', zh: '清净寺', en: 'Qingjing Mosque, 1009', at: [33, 11, 14], view: [[24, 14, 38], [37, 4, 11]], text: 'Built by Arab traders when this was Zayton, one of the busiest ports on Earth. Its pointed granite gate still stands.' },
    { id: 'guandi', zh: '关岳庙', en: 'Guandi Temple', at: [53, 11, 11], view: [[64, 13, 34], [51, 4, 12]], text: 'Porcelain-shard dragons chase a flaming pearl across the roofs while incense drifts into Tumen Street.' },
    { id: 'tianhou', zh: '天后宫', en: 'Tianhou (Mazu) Temple', at: [4, 10, 19], view: [[13, 14, 45], [3, 3, 20]], text: 'For Mazu, guardian of sailors. Every voyage from this port began with a stick of incense.' },
    { id: 'bridge', zh: '洛阳桥', en: 'Luoyang Bridge, 1059', at: [46.5, 8, 42.8], view: [[29, 16, 66], [49, 1, 43]], text: 'A Song-dynasty stone bridge on boat-shaped piers. Builders farmed oysters on the foundations to cement them together.' },
    { id: 'xunpu', zh: '蟳埔 · 簪花围', en: 'Xunpu Village', at: [73, 7.5, 55], view: [[62, 13, 80], [73, 2, 54]], text: 'Women here wear whole gardens in their hair, and houses wear oyster shells.' },
    { id: 'laozi', zh: '老君岩', en: 'Laozi Rock', at: [LAOZI.x, LAOZI.h + 10, LAOZI.z], view: [[-27, 18, -26], [-38, 9, -48]], text: 'A Song-dynasty Laozi carved from a single boulder on Mount Qingyuan, smiling over the city since the Song dynasty.' },
    { id: 'tea', zh: '安溪茶园', en: 'Tieguanyin Terraces', at: [58, 16, -52], view: [[47, 27, -13], [60, 5, -52]], text: 'Quanzhou’s own Anxi county grows Tieguanyin oolong. The giant cup on the table is waiting for it.' },
    { id: 'show', zh: '南音 · 掌中戏', en: 'Nanyin & Puppet Theatre', at: [38, 8, -28], view: [[47, 12, -5], [37, 2, -27]], text: 'Nanyin, a thousand-year-old chamber music, plays by the lotus pond next to a glove-puppet stage.' },
  ];
  group.userData.info = info;
  return { group, info, builder: b };
}

function willow(b, x, z, s = 1) {
  b.push(x, 0, z, rng() * 6.3, s);
  b.rod([0, 0, 0], [0.3, 2.4, 0], 0.24, '#6e5a42', { rt: 0.16, seg: 7 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.283;
    const end = [Math.cos(a) * 1.1 + 0.3, 3.6, Math.sin(a) * 1.1];
    b.rod([0.3, 2.3, 0], end, 0.1, '#6e5a42', { rt: 0.04 });
    V.clump(b, end[0], end[1] + 0.1, end[2], 0.8, ['#8db350', '#9cc05a', '#7ea346'], { leaves: 10, flat: 0.55, sway: 0.08 });
  }
  for (let i = 0; i < 46; i++) {
    const a = rng() * 6.283, r = rng.range(0.7, 1.95);
    const x0 = Math.cos(a) * r + 0.3, z0 = Math.sin(a) * r;
    const y0 = 3.8 - (r - 0.7) * 0.35;
    const len = rng.range(1, 2.3);
    for (let k = 0; k < 7; k++) {
      const t = k / 7;
      b.tet(0.11, x0 + rng.range(-0.05, 0.05), y0 - t * len, z0 + rng.range(-0.05, 0.05), rng.pick(['#93b852', '#a9c862', '#84a844']), { b: 'foliage', sway: 0.05 + t * 0.2, sy: 1.5, sx: 0.55, sz: 0.55 });
    }
  }
  b.pop();
}

/** a little arched stone bridge over the canal, running along X */
function humpBridge(b, x, z, len, width) {
  const n = 12;
  const yAt = (t) => 0.04 + Math.sin(t * Math.PI) * 0.55;
  const side = [[], []];
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const x0 = x - len / 2 + len * t0, x1 = x - len / 2 + len * t1;
    const y0 = yAt(t0), y1 = yAt(t1);
    const ang = Math.atan2(y1 - y0, x1 - x0);
    b.box(Math.hypot(x1 - x0, y1 - y0) + 0.03, 0.22, width, (x0 + x1) / 2, (y0 + y1) / 2 - 0.08, z, i % 2 ? '#b9b2a2' : '#aca595', { rz: ang, b: 'stone' });
  }
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    [-1, 1].forEach((s, k) => side[k].push([x - len / 2 + len * t, yAt(t), z + s * (width / 2 - 0.1)]));
  }
  side.forEach((pts) => railing(b, pts, 0.55, '#cfc8ba', { step: 0.95 }));
}

function luoyangBridge(b, signs, person) {
  const [ax, az] = BRIDGE.a, [bx, bz] = BRIDGE.b;
  const len = Math.hypot(bx - ax, bz - az);
  const ang = -Math.atan2(bz - az, bx - ax);
  const Y = BRIDGE.deck;
  b.push(ax, 0, az, ang);
  // boat-shaped piers
  for (let s = 2.6; s < len - 1.5; s += 3.1) {
    b.box(1.15, 2.7, 3.0, s, -1.0, 0, '#8f897c', { b: 'stone' });
    for (const k of [-1, 1]) {
      const zt = k * 1.5, tip = k * 2.55;
      const A = [s - 0.575, -2.3, zt], C = [s + 0.575, -2.3, zt], T0 = [s, -2.3, tip];
      const A1 = [s - 0.575, 0.35, zt], C1 = [s + 0.575, 0.35, zt], T1 = [s, 0.35, tip];
      const faces = k > 0 ? [[A, T0, T1], [A, T1, A1], [T0, C, C1], [T0, C1, T1], [A1, T1, C1]] : [[T0, A, A1], [T0, A1, T1], [C, T0, T1], [C, T1, C1], [C1, T1, A1]];
      for (const f of faces) b.tris(f, '#99938a', { b: 'stone' });
    }
  }
  // deck slabs
  const seg = Math.ceil(len / 2.4);
  for (let i = 0; i < seg; i++) {
    const s0 = (i / seg) * len;
    for (let k = -1; k <= 1; k++) b.box(len / seg - 0.05, 0.24, 0.74, s0 + len / seg / 2, Y - 0.12 + rng.range(-0.012, 0.012), k * 0.76, rng.pick(['#bcb5a5', '#aea797', '#c5bead']), { b: 'stone', j: 0.04 });
  }
  b.box(len, 0.16, 2.4, len / 2, Y - 0.3, 0, '#8f897c', { b: 'stone' });
  for (const k of [-1, 1]) {
    railing(b, [[0.2, Y, k * 1.18], [len / 2 - 2.6, Y, k * 1.18]], 0.48, '#cbc4b4', { step: 1.02 });
    railing(b, [[len / 2 + 2.6, Y, k * 1.18], [len - 0.2, Y, k * 1.18]], 0.48, '#cbc4b4', { step: 1.02 });
  }
  // little stone pagodas and guardians standing on the piers
  [2.6, 11.9, 27.4, 36.7].forEach((s, i) => {
    if (s > len - 1) return;
    const k = i % 2 ? 1 : -1;
    const z = k * 2.05;
    b.block(0.8, 0.4, 0.8, s, 0.3, z, '#b3ac9c', { b: 'stone' });
    b.cyl(0.22, 0.28, 0.6, 8, s, 1.0, z, '#bdb6a6', { b: 'flood' });
    b.sphere(0.34, s, 1.55, z, '#c5beae', { b: 'flood', sy: 0.9 });
    b.cyl(0.46, 0.2, 0.18, 8, s, 1.95, z, '#aaa393', { b: 'flood' });
    b.cyl(0.18, 0.22, 0.34, 8, s, 2.2, z, '#bdb6a6', { b: 'flood' });
    b.cyl(0.34, 0.12, 0.14, 8, s, 2.44, z, '#aaa393', { b: 'flood' });
    b.cone(0.1, 0.5, s, 2.75, z, '#aaa393', { b: 'flood' });
    b.light(s, 1.2, z, 2.4, '#ffd29a', 0.7);
  });
  for (let s = 5.7; s < len - 2; s += 9.3) {
    lantern(b, s, Y + 1.5, 1.18, 0.4);
    b.block(0.07, 1.45, 0.07, s, Y, 1.32, '#4a3522');
  }
  // 中亭 mid-bridge shrine
  const m = len / 2;
  b.box(5.4, 2.6, 5.2, m, -0.95, 0, '#938d80', { b: 'stone' });
  b.box(5.6, 0.22, 5.4, m, Y - 0.11, 0, '#bfb8a8', { b: 'stone' });
  railing(b, [[m - 2.7, Y, -2.6], [m + 2.7, Y, -2.6]], 0.5, '#cbc4b4');
  for (const x of [-1.6, 1.6]) for (const z of [-2.1, -0.95]) b.cyl(0.11, 0.13, 2, 8, m + x, Y + 1, z, '#a6301f', { b: 'gloss' });
  b.box(3.2, 1.3, 0.14, m, Y + 0.95, -2.2, '#cfc8ba', { b: 'stone' });
  b.sign(signs.text('万安桥', { style: 'stone', size: 56 }), 1.6, 0.7, m, Y + 1.05, -2.1);
  b.at([m, 0, -1.55, 0], () => hipRoof(b, { w: 3.5, d: 1.5, y: Y + 2.05, rise: 0.95, over: 0.55, lift: 0.5, ridgeLen: 2.2, color: '#c05a34', row: 0.36 }));
  b.light(m, Y + 1.2, 0, 5, '#ffc07a', 1);
  b.pop();
  // people strolling and resting on the bridge
  const at = (s, off) => [ax + Math.cos(-ang) * s - Math.sin(-ang) * off, az + Math.sin(-ang) * s + Math.cos(-ang) * off];
  const h = Math.atan2(bx - ax, bz - az);
  for (let i = 0; i < 5; i++) {
    const s0 = 3 + i * 7.4;
    const off = i % 2 ? 0.45 : -0.45;
    const [x0, z0] = at(3, off), [x1, z1] = at(len - 3, off);
    person('walk', x0, z0, { y: Y, path: [[x0, z0], [x1, z1]], offset: s0, speed: rng.range(0.7, 1.05), umbrella: i === 2, flower: i === 4 });
  }
  const [px, pz] = at(len / 2 + 1.2, 1.7);
  person('photo', px, pz, { y: Y, heading: h - Math.PI / 2 + Math.PI });
}

function buildClock(group) {
  const face = clockFaceTexture();
  const fm = new THREE.MeshStandardMaterial({ map: face, emissive: '#ffffff', emissiveMap: face, emissiveIntensity: 0, roughness: 0.6 });
  const hm = new THREE.MeshStandardMaterial({ color: '#20160c', roughness: 0.5 });
  const hands = [];
  for (let k = 0; k < 4; k++) {
    const g = new THREE.Group();
    g.position.set(20, 0, 0);
    g.rotation.y = (k * Math.PI) / 2;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.86, 32), fm);
    disc.position.set(0, 5.75, 1.42);
    g.add(disc);
    const mk = (w, len, z) => {
      const geo = new THREE.BoxGeometry(w, len, 0.03);
      geo.translate(0, len / 2 - 0.08, 0);
      const m = new THREE.Mesh(geo, hm);
      m.position.set(0, 5.75, z);
      g.add(m);
      return m;
    };
    hands.push({ h: mk(0.09, 0.48, 1.46), m: mk(0.055, 0.72, 1.49) });
    group.add(g);
  }
  return { hands, material: fm };
}
