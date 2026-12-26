import { T, vec, between, pick, polygon, solid, curve, across, ribbon, textPanel, palette as p } from './kit.js';

const peninsula = [
  [-47,-12],[-42,-16],[-32,-17],[-20,-14],[-10,-13],[1,-11],[12,-10],[23,-7],[30,-3],
  [37,2],[38,5],[35,8],[30,10],[23,11],[17,12],[10,13],[4,14],[-6,15],[-17,16],[-27,18],[-38,19],[-47,17],
];
const terrace = [
  [-46,-12],[-38,-15],[-27,-13],[-19,-11],[-9,-11],[3,-8],[12,-7],[24,-4],[29,0],
  [25,5],[17,6],[10,6],[5,7],[-10,8],[-21,9],[-27,9],[-35,11],[-44,12],[-46,9],
];
const upper = [
  [-44,-11],[-37,-14],[-28,-12],[-22,-10],[-13,-9],[-7,-7],[2,-6],[8,-4],[11,-1],
  [8,3],[1,4],[-10,5],[-20,5],[-25,4],[-35,7],[-42,7],[-45,4],
];
const southBank = [
  [-46,-33],[46,-33],[45,-23],[39,-22],[29,-23],[20,-24],[9,-23],[2,-25],[-9,-24],
  [-17,-23],[-25,-24],[-34,-22],[-42,-23],[-46,-20],
];
const northBank = [
  [-47,27],[-43,28],[-37,31],[-27,33],[-17,34],[-7,32],[2,31],[9,29],[12,29],[19,31],
  [28,32],[38,31],[46,28],[47,34],[44,35],[-44,35],[-47,33],
];

export const promenade = curve([[-46,1.87,15.4],[-35,1.87,16],[-24,1.87,14.6],[-14,1.87,13.1],[-4,1.87,12.65],[6,1.87,11.55],[14,1.87,10.0],[24,1.87,8.75],[31,1.87,6.6],[34.6,1.87,4.5]]);
export const bridgePath = curve([[7.0,2.08,10.1],[8.2,3.3,13.2],[11.4,3.55,22.8],[14.9,3.25,30.8],[16.1,1.82,34.7]]);
export const railPath = curve([[-48,7.4,8.3],[-41,7.4,5.7],[-34,7.4,4.0],[-28,7.4,4.0],[-22,7.4,4.0],[-16,7.4,3.0],[-10,7.4,.3],[-5,7.4,-4],[-6,7.4,-9],[-13,7.4,-11.5]]);
export const ferryPaths = [
  curve([[-43,.17,23],[-31,.17,22],[-13,.17,23.8],[4,.17,25.3],[20,.17,20.8],[36,.17,14],[45,.17,7.6]]),
  curve([[45,.17,.2],[35,.17,-9],[21,.17,-13.8],[2,.17,-17.3],[-16,.17,-18.7],[-31,.17,-19.2],[-46,.17,-17.8]]),
];

function roundRect(x, z, radius) {
  const shape = new T.Shape();
  shape.moveTo(-x + radius, -z);
  shape.lineTo(x - radius, -z);
  shape.quadraticCurveTo(x, -z, x, -z + radius);
  shape.lineTo(x, z - radius);
  shape.quadraticCurveTo(x, z, x - radius, z);
  shape.lineTo(-x + radius, z);
  shape.quadraticCurveTo(-x, z, -x, z - radius);
  shape.lineTo(-x, -z + radius);
  shape.quadraticCurveTo(-x, -z, -x + radius, -z);
  return shape;
}

function water(kit) {
  const clock = { value: 0 };
  const color = new T.MeshStandardMaterial({ color: '#72b9a9', roughness: .58, metalness: .055 });
  color.onBeforeCompile = (shader) => {
    shader.uniforms.uFlowTime = clock;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vTable;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTable = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uFlowTime; varying vec2 vTable;')
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        vec2 p = vTable;
        float boundary = -2. + 7. * sin((p.x + 3.) * .055);
        float confluence = smoothstep(-9., 11., p.y - boundary);
        float flow = sin(p.y * 5.4 + sin(p.x * .73 - uFlowTime * .49) * 1.3 + uFlowTime * 1.02);
        float breaks = sin(p.x * 1.15 + p.y * 1.2 + sin(p.y * 4.1) - uFlowTime * .39);
        float cap = smoothstep(.963, .999, flow) * smoothstep(.29, .98, breaks);
        float ripple = sin(p.y * 2. + p.x * .13 - uFlowTime * .73) * sin(p.x * .58 - uFlowTime * .34);
        vec3 jade = vec3(.126, .36, .285);
        vec3 teal = vec3(.071, .32, .34);
        diffuseColor.rgb = mix(jade, teal, confluence) + ripple * .018 + cap * vec3(.083, .145, .134);
      `);
  };
  const surface = new T.ShapeGeometry(roundRect(48.65, 35.8, 3.2), 14);
  surface.rotateX(-Math.PI / 2);
  surface.translate(0, .115, 0);
  kit.mesh(surface, color).castShadow = false;
  return clock;
}

function terrainLayer(scene, points, bottom, top, side, cap, bevel) {
  return solid(scene, polygon(points), bottom, top, side, cap, bevel);
}

function handrail(kit, path, offset, y, count, tint = '#6b5140') {
  let previous;
  for (let i = 0; i <= count; i++) {
    const spot = across(path, i / count, offset, y);
    if (previous) kit.beam(previous, spot, .037, tint);
    kit.cylinder(spot.x, spot.y - .21, spot.z, .039, .44, tint);
    previous = spot;
  }
}

export function tree(scene, kit, x, y, z, size, movingTrees, moving = false, warm = false) {
  const parent = moving ? new T.Group() : null;
  if (parent) {
    parent.position.set(x, y, z);
    scene.add(parent);
    movingTrees.push({ parent, phase: between(0, 6.28) });
  }
  const [px, py, pz] = parent ? [0,0,0] : [x,y,z];
  const tint = warm ? pick(p.leaves.slice(4)) : pick(p.leaves.slice(0, 4));
  kit.cylinder(px, py + size * .52, pz, .10 * size, 1.04 * size, '#74563c', parent);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * .4 + .4;
    const radius = between(.27, .63) * size;
    const crown = vec(px + Math.cos(a) * radius, py + between(1.0, 1.65) * size, pz + Math.sin(a) * radius);
    kit.beam(vec(px, py + size * .59, pz), crown, .053 * size, '#79573d', parent);
    kit.leaf(crown.x, crown.y, crown.z, .52 * size, between(.47,.77) * size, .55 * size,
      i % 3 === 0 && !warm ? pick(p.leaves.slice(0,4)) : tint, parent, a);
  }
  kit.leaf(px + .12 * size, py + 1.72 * size, pz - .06 * size, size * .58, size * .65, size * .56, tint, parent);
}

export function lamp(kit, x, y, z, height = 1.5, warm = null) {
  kit.cylinder(x, y + height / 2, z, .039, height, p.darkTeal);
  kit.cylinder(x, y + .075, z, .081, .15, p.darkTeal);
  kit.beam(vec(x, y + height, z), vec(x, y + height, z + .25), .036, p.darkTeal);
  kit.box(x, y + height - .054, z + .22, .18, .095, .22, warm ?? p.brass);
  kit.box(x, y + height + .015, z + .22, .22, .075, .25, p.darkTeal);
}

export function bench(kit, x, y, z, color = p.wood) {
  for (const dx of [-.34,.34]) {
    kit.box(x + dx, y + .18, z, .068, .36, .32, p.ink);
    kit.box(x + dx, y + .42, z - .15, .052, .5, .058, p.ink);
  }
  for (const dz of [-.105,0,.105]) kit.box(x, y + .35, z + dz, .96, .075, .086, color);
  for (const dy of [.49,.59]) kit.box(x, y + dy, z - .16, .93, .072, .06, color);
}

export function road(kit, path, width, options = {}) {
  const { shoulder = .48, steps = 90, paint = p.asphalt } = options;
  ribbon(kit, path, width + shoulder, p.pavement, 0, -.025, steps);
  ribbon(kit, path, width, paint, 0, .012, steps);
  const length = path.getLength();
  for (let at = 1; at < length - 1; at += 2.35) {
    const point = path.getPointAt(at / length);
    const heading = path.getTangentAt(at / length);
    kit.box(point.x, point.y + .034, point.z, .83, .012, .065, p.stripe, null, -Math.atan2(heading.z, heading.x));
  }
}

function steps(kit, x, y, z, width, count, slope) {
  for (let i = 0; i < count; i++) {
    kit.box(x, y + (i + 1) * slope / 2, z - i * .32, width, (i + 1) * slope, .34, i % 3 === 0 ? p.concrete : p.pavement);
  }
}

export function buildTerrain(scene, kit) {
  solid(scene, roundRect(48.8, 35.9, 3.3), -3.1, -2.62, '#526963', '#526963', .17);
  solid(scene, roundRect(49.25, 36.35, 3.5), -2.65, -1.91, '#344b48', '#6c9284', .15);
  solid(scene, roundRect(49.03, 36.14, 3.42), -1.91, -.34, '#47766e', '#77a899', .12);
  solid(scene, roundRect(48.92, 36.06, 3.34), -.37, .025, '#86aa98', '#83b3a0', .12);
  const waterClock = water(kit);

  terrainLayer(scene, peninsula, .06, .41, '#7d8f73', '#aaa980', .10);
  terrainLayer(scene, peninsula.map(([x,z]) => [x * .996,z * .99 - .02]), .40, 1.62, p.cliff, '#a99f77', .15);
  terrainLayer(scene, terrace, 1.63, 3.48, '#a6815f', '#9ca274', .23);
  terrainLayer(scene, upper, 3.48, 5.08, '#a88d66', '#8f9d72', .17);
  terrainLayer(scene, southBank, .07, 1.24, '#9ca08a', '#9aab85', .17);
  terrainLayer(scene, [[-46,-32],[43,-32],[42,-27],[30,-27],[19,-28],[6,-27],[-8,-27],[-22,-27],[-32,-25],[-44,-26]], 1.22, 2.34, '#a29e83', '#a5ac8e', .16);
  terrainLayer(scene, northBank, .08, 1.31, '#8e8767', '#99a477', .18);
  terrainLayer(scene, [[-45,29],[-39,31],[-30,34],[-17,35],[-3,34],[6,32],[9,31],[10,34],[6,35],[-44,35],[-46,33]], 1.31, 2.1, '#9d956a', '#8b9b67', .13);
  terrainLayer(scene, [[18,33],[27,34],[36,33],[44,30],[46,30],[45,34],[40,35],[20,35]], 1.31, 1.80, '#a1916c', '#a7a77a', .11);

  for (let i = 0; i < peninsula.length; i++) {
    const [x,z] = peninsula[i];
    const [nx,nz] = peninsula[(i + 1) % peninsula.length];
    const length = Math.hypot(nx-x,nz-z);
    if (length < 1) continue;
    for (let j = .24; j < length; j += between(.61, 1.67)) {
      const t = j / length;
      const rx = T.MathUtils.lerp(x,nx,t), rz = T.MathUtils.lerp(z,nz,t);
      kit.leaf(rx, between(.44,1.23), rz, between(.26,.78), between(.32,.65), between(.30,.67),
        pick(['#bc976d','#ad8b68','#c2a47d','#9c8669','#ac9c6e']), null, between(0, 6.28));
    }
  }

  const retainingWalls = [
    [-43,11.65,-34.9,10.85],[-34.8,10.83,-27.1,9.06],[-27.0,9.05,-20.9,8.93],
    [8.95,6.47,16.8,6.07],[16.8,6.08,24.85,5.04],
  ];
  for (const [ax,az,bx,bz] of retainingWalls) {
    const length=Math.hypot(bx-ax,bz-az);
    const turn=-Math.atan2(bz-az,bx-ax);
    const bricks=Math.ceil(length/.64);
    for (let row=0;row<4;row++) {
      for (let column=0;column<bricks;column++) {
        const t=(column+.22+.48*(row%2))/bricks;
        const x=T.MathUtils.lerp(ax,bx,t), z=T.MathUtils.lerp(az,bz,t)+.15-row*.02;
        kit.box(x,1.94+row*.435,z,length/bricks-.031,.392,between(.15,.26),
          pick(['#b59271','#ac8d6c','#c7a481','#b99d7b','#a08669']),null,turn);
      }
    }
    kit.beam(vec(ax,3.56,az),vec(bx,3.56,bz),.11,'#d0b690');
  }

  road(kit, promenade, 1.76);
  handrail(kit, promenade, 1.8, .11, 92);
  for (let i = 0; i <= 21; i++) {
    const t = i / 21;
    const position = across(promenade, t, 1.49, -.16);
    if (position.x > 6 && position.x < 9.5) continue;
    lamp(kit, position.x, position.y, position.z, 1.27);
    if (i % 3 === 1) bench(kit, position.x + .62, position.y, position.z + .07);
  }
  for (let i = 0; i < 8; i++) {
    kit.box(-18.6 + .18 * i, 1.919, 13.6, .095, .016, 1.54, p.stripe, null, -.12);
  }
  steps(kit, -17.4, 1.68, 12.48, 2.15, 11, .161);
  steps(kit, 6.75, 1.68, 11.16, 1.6, 9, .18);
  steps(kit, -21.3, 3.55, 7.0, 1.43, 8, .198);

  const parkWalk = curve([[-44,2.19,31.0],[-36,2.19,33.2],[-24,2.19,34.4],[-13,2.19,34.15],[-5,2.19,33.75],[1.3,2.19,32.94],[7.4,2.19,32.35]]);
  ribbon(kit, parkWalk, .89, '#d3bea1', 0, 0, 54);
  for (const [x,z] of [[-35,33.6],[-25,34.6],[-12,34.5],[-3,34.2],[5.7,32.4],[24,34],[34,34]]) bench(kit,x,z > 33 && x > 16 ? 1.87 : 2.19,z);

  const pierX = -28.5;
  kit.box(pierX,1.06,19.45,5.0,.22,3.8,p.wood);
  kit.box(pierX,1.20,19.45,5.13,.13,3.92,'#c49d6f');
  for (let i = 0; i < 14; i++) kit.box(pierX - 2.36 + i * .36,1.277,19.45,.022,.016,3.82,'#98734f');
  for (const x of [pierX-2.3,pierX+2.3]) {
    for (const z of [18.3,20.0,21.3]) kit.cylinder(x,.77,z,.14,1.51,p.wood);
  }
  kit.box(pierX,1.1,17.5,1.85,.48,1.75,p.pavement);
  kit.box(pierX,2.0,18.43,1.72,.10,.80,p.darkTeal);
  for (const x of [pierX-.74,pierX+.74]) kit.cylinder(x,1.61,18.43,.049,.81,p.darkTeal);

  const movingTrees = [];
  const clusters = [
    [-42,1.74,13.4,7,3,1], [-34,1.74,13.7,7,3,1], [-24,1.74,12.2,5,2,1.1],
    [19,1.75,6.7,9,4,1.1], [28,1.75,5.4,9,4,1.5], [34,1.7,3.8,5,2,1.2],
    [-41,5.2,-10,9,4,1.25], [-22,5.2,-5.0,9,4,1.35], [2,5.19,-3.5,9,4,1.0],
    [8.5,3.6,3.8,6,2,1.2], [17,3.62,.7,6,2,1.2], [-39,1.37,-24,13,5,1.2],
    [-17,1.37,-25,13,5,1.4], [9,1.37,-25,14,5,1.2], [36,1.37,-24,12,5,1.26],
    [-42,2.2,31.75,7,3,1.25], [-31,2.2,34.5,8,4,1.46], [-19,2.2,34.65,8,4,1.4],
    [-6,2.2,34.15,8,4,1.2], [6,2.2,31.64,6,3,1.1], [25,1.92,33.87,12,6,1.13],
    [39,1.93,32.74,10,5,1.3],
  ];
  for (const [x,y,z,count,spread,size] of clusters) {
    for (let i = 0; i < count; i++) tree(scene, kit, x + between(-spread,spread),y,z + between(-.95,.95),size * between(.58,1.16),movingTrees,i === 0,i % 7 === 2);
  }

  textPanel(kit, 'J I A L I N G   R I V E R', 14, 1.20, { x: -12, y: .143, z: 24.9, color: '#daede0cf', rotation: [-Math.PI / 2,0,-.07] });
  textPanel(kit, 'Y A N G T Z E   R I V E R', 13, 1.16, { x: 31.2, y: .144, z: -16.5, color: '#e5ecd3e3', rotation: [-Math.PI / 2,0,-.15] });
  textPanel(kit, '朝天门', 2.7, .51, { x: 34.1, y: 2.14, z: 5.05, font: 'Noto Serif SC', background: '#344b46', color: '#fbdfa1', glowStrength: .52 });
  textPanel(kit, '山 城 · C H O N G Q I N G', 15.3, .68, { x: -24, y: -1.29, z: 36.28, font: 'Noto Serif SC', color: '#ecd4a6' });
  return { waterClock, movingTrees };
}

export function buildBridge(kit) {
  road(kit, bridgePath, 2.85, { shoulder: .56, steps: 65 });
  ribbon(kit, bridgePath, 3.46, p.red, 0, -.15, 65);
  const sidePoints = [-1.73,1.73];
  for (const side of sidePoints) {
    let lastDeck, lastRail;
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const deck = across(bridgePath,t,side,-.15);
      const rail = across(bridgePath,t,side,.36);
      if (lastDeck) {
        kit.beam(lastDeck, deck, .12, '#a84d3b');
        kit.beam(lastRail, rail, .035, '#f2cab2');
      }
      kit.beam(deck, rail, .027, '#e5caba');
      lastDeck = deck; lastRail = rail;
    }
  }
  const axis = bridgePath.getPointAt(.55);
  const center = vec(axis.x, 17.8, axis.z + .1);
  const towerTop = vec(axis.x + .08, 18.58, axis.z + .1);
  for (const side of [-1,1]) {
    const foot = across(bridgePath,.55,side * 2.08);
    const bend = vec(T.MathUtils.lerp(foot.x,center.x,.27),8.05,foot.z + .04);
    foot.y = .55;
    kit.cylinder(foot.x, .44, foot.z, .96, .89, '#b1ae97');
    kit.beam(foot,bend,.42,p.red);
    kit.beam(bend,center,.34,p.vermilion);
    kit.beam(vec(foot.x-.15,1.04,foot.z+.14),vec(bend.x-.13,bend.y,bend.z+.14),.047,'#ef9e70');
    for (const delta of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const anchor = across(bridgePath,.55 + delta * (.10 + i * .033), side * 1.56, .23);
        const mast = vec(center.x + side * .10, 11.3 + i * .65, center.z + delta * .15);
        kit.beam(anchor,mast,.023,'#f6d9a8');
      }
    }
  }
  kit.beam(vec(center.x,16.5,center.z), towerTop, .22, '#c65437');
  kit.cylinder(towerTop.x, 18.82, towerTop.z, .098, .47, '#f1d399');
  for (const t of [.15,.82,.94]) {
    const point = bridgePath.getPointAt(t);
    kit.cylinder(point.x, point.y/2, point.z, .36, point.y, '#a9977d');
  }
  for (const t of [.12,.26,.40,.69,.83,.96]) {
    const point = across(bridgePath,t,1.55);
    lamp(kit,point.x,point.y,point.z,1.05);
  }
}

export function buildRail(kit) {
  let last;
  for (let i = 0; i <= 110; i++) {
    const t = i / 110;
    const point = railPath.getPointAt(t);
    if (last) {
      kit.beam(vec(last.x, last.y-.23,last.z),vec(point.x,point.y-.23,point.z),.235,'#aeaba0');
      kit.beam(vec(last.x, last.y-.06,last.z),vec(point.x,point.y-.06,point.z),.13,'#e4d6b8');
    }
    if (i % 9 === 3 && !(point.x > -31 && point.x < -25 && point.z > 2)) {
      const ground = point.x < -45 ? .11 : point.z >= 9 ? 1.62 : point.z > 5 ? 3.48 : 5.18;
      kit.cylinder(point.x,(ground + point.y)/2-.28,point.z,.23,point.y-ground-.56,'#bdb6a7');
      kit.box(point.x,point.y-.68,point.z,.63,.25,.82,'#bab4a4');
    }
    last = point;
  }
}
