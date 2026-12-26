import { T, TAU, vec, mix, rand, pick, batch, beam, mesh, material, palette as p } from './craft.js';

const tileTones = [0x345f58, 0x3d7167, 0x426e61, 0x527b66, 0x568678, 0x629181];
const stoneTones = [0xc3a474, 0xd4b986, 0xbca374, 0xd7bd8c, 0xc9ad7f];
const tiles = new T.MeshStandardMaterial({ color: 0xb5c5af, side: T.DoubleSide, roughness: 0.85, vertexColors: true });

function hipRoof(scene, x, y, z, w, d, ridge, rise, trim = 1) {
  const corner = rise * 0.41;
  const color = new T.Color();
  const position = [], colors = [], index = [];
  const subdivisions = 14, rows = 14;

  function surface(side, u, t) {
    const h = rise * (t * 0.36 + t * t * 0.64);
    const swept = corner * Math.pow(Math.abs(u), 5) * Math.pow(1 - t, 2);
    if (side < 2) {
      return vec(x + u * mix(w / 2, ridge / 2, t), y + h + swept, z + (side === 0 ? 1 : -1) * d / 2 * (1 - t));
    }
    const flank = side === 2 ? 1 : -1;
    return vec(x + flank * mix(w / 2, ridge / 2, t), y + h + swept, z + u * d / 2 * (1 - t));
  }

  for (let side = 0; side < 4; side++) {
    const first = position.length / 3;
    for (let j = 0; j <= rows; j++) {
      const t = Math.min(j / rows, 0.9999);
      for (let i = 0; i <= subdivisions; i++) {
        const u = i / subdivisions * 2 - 1;
        position.push(...surface(side, u, t).toArray());
        color.setHex(pick(tileTones)).multiplyScalar(mix(0.53, 1.25, t));
        colors.push(color.r, color.g, color.b);
        if (i && j) {
          const id = first + j * (subdivisions + 1) + i;
          const previous = id - subdivisions - 1;
          if (side === 1 || side === 2) index.push(id, id - 1, previous, id - 1, previous - 1, previous);
          else index.push(id, previous, id - 1, id - 1, previous, previous - 1);
        }
      }
    }

    const width = side < 2 ? w : d;
    const seams = Math.max(12, Math.round(width / (0.19 * trim)));
    for (let i = 0; i <= seams; i++) {
      const u = i / seams * 2 - 1;
      const hip = i === 0 || i === seams;
      if (hip && side > 1) continue;
      const shade = hip ? p.jadeDark : pick(tileTones);
      let a = surface(side, u, 0).add(vec(0, 0.024 * trim, 0));
      batch('bead', hip ? p.goldDark : shade, a.x, a.y, a.z, 0.064 * trim, 0.057 * trim, 0.064 * trim, 0, 0, 0, 'detail');
      for (let j = 1; j <= 7; j++) {
        const b = surface(side, u, 1 - Math.pow(1 - j / 7, 1.16)).add(vec(0, 0.04 * trim, 0));
        beam(a, b, (hip ? 0.13 : 0.08) * trim, shade);
        a = b;
      }
    }

    let lip = surface(side, -1, 0);
    for (let i = 1; i <= 18; i++) {
      const point = surface(side, i / 9 - 1, 0);
      beam(lip.clone().add(vec(0, -0.08 * trim, 0)), point.clone().add(vec(0, -0.08 * trim, 0)), 0.13 * trim, p.redDark);
      beam(lip, point, 0.08 * trim, p.goldDark);
      lip = point;
    }
    if (side < 2) {
      for (const u of [-1, 1]) {
        const tip = surface(side, u, 0);
        const edge = vec(u * trim, 0.31 * trim, (side === 0 ? 1 : -1) * 0.3 * trim);
        const middle = tip.clone().addScaledVector(edge, 0.21);
        const end = tip.clone().addScaledVector(edge, 0.56);
        beam(tip, middle, 0.17 * trim, p.jadeDark);
        beam(middle, end, 0.12 * trim, p.jadeDark);
        batch('round', p.gold, end.x, end.y + 0.02, end.z, 0.065 * trim, 0.10 * trim, 0.065 * trim);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute('position', new T.Float32BufferAttribute(position, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  mesh(scene, geometry, tiles);
  beam(vec(x - ridge / 2, y + rise + 0.06, z), vec(x + ridge / 2, y + rise + 0.06, z), 0.24 * trim, p.jadeDark, 'fineRod');
  for (const sign of [-1, 1]) {
    const a = vec(x + sign * ridge / 2, y + rise + 0.06, z);
    const b = vec(a.x + sign * 0.30 * trim, a.y + 0.12 * trim, z);
    const c = vec(a.x + sign * 0.49 * trim, a.y + 0.39 * trim, z);
    beam(a, b, 0.20 * trim, p.jadeDark);
    beam(b, c, 0.15 * trim, p.jadeDark);
    batch('round', p.gold, c.x, c.y, c.z, 0.095 * trim, 0.13 * trim, 0.083 * trim);
  }
  batch('round', p.goldDark, x, y + rise + 0.18 * trim, z, 0.15 * trim, 0.18 * trim, 0.13 * trim);
  batch('round', p.gold, x, y + rise + 0.36 * trim, z, 0.072 * trim, 0.10 * trim, 0.077 * trim);
}

export function lantern(x, y, z, size = 1, long = 0.28) {
  const radius = 0.22 * size;
  const height = radius * 1.13;
  beam(vec(x, y + height, z), vec(x, y + height + long, z), 0.026 * size, 0x5d4b32);
  batch('round', 0xeb873a, x, y, z, radius, height, radius, 0, 0, 0, 'glow');
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    const cx = Math.cos(a), cz = Math.sin(a);
    const waist = vec(x + cx * radius * 1.02, y, z + cz * radius * 1.02);
    const shoulder = radius * 0.67;
    beam(vec(x + cx * shoulder, y + height * 0.76, z + cz * shoulder), waist, 0.012 * size, 0xaa4228);
    beam(waist, vec(x + cx * shoulder, y - height * 0.76, z + cz * shoulder), 0.012 * size, 0xaa4228);
  }
  for (const s of [-1, 1]) batch('fineRod', p.goldDark, x, y + s * height * 0.84, z, radius * 1.27, 0.052 * size, radius * 1.27);
  batch('taper', p.redLight, x, y - height - 0.10 * size, z, 0.069 * size, 0.22 * size, 0.069 * size);
}

function column(x, y, z, h, size) {
  batch('fineRod', p.stone, x, y + 0.07 * size, z, 0.52 * size, 0.14 * size, 0.52 * size);
  batch('fineRod', p.red, x, y + h / 2, z, 0.31 * size, h, 0.31 * size);
  batch('fineRod', p.redDark, x, y + 0.23 * size, z, 0.35 * size, 0.27 * size, 0.35 * size);
  batch('fineRod', p.gold, x, y + 0.36 * size, z, 0.35 * size, 0.045 * size, 0.35 * size);
  for (let step = 0; step < 3; step++) {
    batch('box', step === 1 ? p.goldDark : p.jadeDark, x, y + h - (2 - step) * 0.12 * size, z, (0.4 + step * 0.24) * size, 0.13 * size, 0.38 * size);
    batch('box', p.redLight, x, y + h - (2 - step) * 0.12 * size, z, 0.32 * size, 0.136 * size, (0.4 + step * 0.24) * size);
  }
}

function lattice(x, y, z, width, height, rotation, shade = p.redDark) {
  const dx = Math.cos(rotation), dz = -Math.sin(rotation);
  const transform = (u, v) => vec(x + u * dx, y + v, z + u * dz);
  for (const side of [-1, 1]) {
    beam(transform(-width / 2, height * side / 2), transform(width / 2, height * side / 2), 0.085, shade, 'box');
    beam(transform(width * side / 2, -height / 2), transform(width * side / 2, height / 2), 0.085, shade, 'box');
  }
  const count = Math.ceil(width / 0.24);
  for (let i = 1; i < count; i++) {
    const u = width * (i / count - 0.5);
    beam(transform(u, -height / 2), transform(u, height / 2), 0.038, p.goldDark, 'box');
    if (i < count - 1) {
      const v = width * ((i + 1) / count - 0.5);
      beam(transform(u, -height / 2), transform(v, height / 2), 0.031, shade, 'box');
    }
  }
  beam(transform(-width / 2, 0), transform(width / 2, 0), 0.057, shade, 'box');
}

function terrace(x, ground, z, w, d, rise) {
  batch('box', 0xa48963, x, ground + rise / 2, z, w, rise, d);
  batch('box', p.stone, x, ground + rise - 0.045, z, w + 0.20, 0.15, d + 0.20);
  for (let ix = 0; ix < w; ix += 0.48) {
    const xx = x - w / 2 + ix + 0.17;
    for (const side of [-1, 1]) {
      batch('box', pick(stoneTones), xx, ground + rise * 0.39, z + side * d / 2, 0.44, rise * 0.58, 0.12);
    }
  }
  for (let j = 0; j < 4; j++) {
    const step = rise * (4 - j) / 5;
    batch('box', stoneTones[j], x, ground + step / 2, z + d / 2 + 0.14 + j * 0.29, 1.77 + j * 0.10, step, 0.55);
  }
  return ground + rise + 0.052;
}

function courtRail(x, y, z, w, d) {
  const stone = 0xd2b88e;
  for (const side of [-1, 1]) {
    for (const [a, b] of [[-w / 2, -1.06], [1.06, w / 2]]) {
      beam(vec(x + a, y + 0.48, z + side * d / 2), vec(x + b, y + 0.48, z + side * d / 2), 0.105, stone, 'box');
      beam(vec(x + a, y + 0.13, z + side * d / 2), vec(x + b, y + 0.13, z + side * d / 2), 0.10, stone, 'box');
      for (let i = 0; i < 5; i++) {
        const px = x + mix(a, b, i / 4);
        batch('box', stone, px, y + 0.26, z + side * d / 2, 0.13, 0.53, 0.13);
        if (i % 2 === 0) batch('round', stone, px, y + 0.54, z + side * d / 2, 0.084, 0.087, 0.084);
      }
    }
    for (let i = 0; i <= 6; i++) {
      const zz = z + d * (i / 6 - 0.5);
      batch('box', stone, x + side * w / 2, y + 0.26, zz, 0.13, 0.53, 0.13);
      if (i % 2 === 0) batch('round', stone, x + side * w / 2, y + 0.54, zz, 0.084, 0.087, 0.084);
    }
    for (const h of [0.13, 0.48]) {
      beam(vec(x + side * w / 2, y + h, z - d / 2), vec(x + side * w / 2, y + h, z + d / 2), 0.105, stone, 'box');
    }
  }
}

export function pavilion(scene, x, ground, z, size = 1, grand = false) {
  const w = 4.9 * size, d = 3.8 * size;
  const floor = terrace(x, ground, z, w + 0.42, d + 0.57, 0.65 * size);
  const h = 2.3 * size;
  const ends = grand ? [-1, 0, 1] : [-1, 1];
  const pitch = 0.45;
  for (const front of [-1, 1]) {
    const zz = z + front * d * 0.43;
    for (const i of ends) column(x + i * w * pitch, floor, zz, h, size);
    batch('box', p.redDark, x, floor + h - 0.11 * size, zz, w + 0.14, 0.29 * size, 0.33 * size);
    batch('box', p.jade, x, floor + h + 0.07 * size, zz, w + 0.19, 0.12 * size, 0.39 * size);
    batch('box', p.goldDark, x, floor + h - 0.19 * size, zz + front * 0.184 * size, w + 0.12, 0.028 * size, 0.025 * size);
    for (let i = -8; i <= 8; i++) {
      batch('box', i % 2 ? p.goldDark : p.jadeLight, x + i * w / 17, floor + h - 0.07 * size, zz + front * 0.17 * size, 0.16 * size, 0.14 * size, 0.04 * size);
    }
    for (const s of [-1, 1]) {
      lantern(x + s * w * 0.28, floor + h - 0.46 * size, zz + front * 0.17 * size, size, 0.26 * size);
    }
  }
  for (const s of [-1, 1]) {
    const xx = x + s * w * pitch;
    batch('box', p.redDark, xx, floor + h - 0.11 * size, z, 0.33 * size, 0.29 * size, d);
    lattice(xx, floor + 0.69 * size, z, d * 0.85, 0.54 * size, Math.PI / 2);
  }
  batch('box', p.jadeDark, x, floor + h + 0.12 * size, z, w + 0.45 * size, 0.16 * size, d + 0.34 * size);
  const eave = floor + h + 0.21 * size;
  hipRoof(scene, x, eave, z, w + 1.18 * size, d + 1.26 * size, w * 0.48, 1.29 * size, size);
  if (grand) {
    courtRail(x, floor, z, w + 0.51, d + 0.62);
    const upper = eave + 0.82 * size;
    batch('box', p.redDark, x, upper + 0.38 * size, z, w * 0.57, 0.84 * size, d * 0.51);
    for (const f of [-1, 1]) lattice(x, upper + 0.47 * size, z + f * d * 0.26, w * 0.55, 0.54 * size, 0);
    hipRoof(scene, x, upper + 0.85 * size, z, w * 0.87, d * 0.80, w * 0.34, 1.20 * size, size * 0.78);
  } else {
    for (const f of [-1, 1]) {
      batch('box', p.wood, x, floor + 0.32 * size, z + f * d * 0.29, 2.12 * size, 0.11 * size, 0.32 * size);
      batch('box', p.redDark, x + f * 0.79 * size, floor + 0.16 * size, z + d * 0.29, 0.13 * size, 0.28 * size, 0.31 * size);
    }
    batch('fineRod', p.wood, x, floor + 0.48 * size, z, 1.23 * size, 0.09 * size, 0.94 * size);
    batch('fineRod', p.redDark, x, floor + 0.24 * size, z, 0.19 * size, 0.47 * size, 0.19 * size);
    batch('round', 0x80a895, x, floor + 0.62 * size, z, 0.15 * size, 0.10 * size, 0.13 * size);
  }
  return floor;
}

export function pagoda(scene, x, ground, z) {
  const floor = terrace(x, ground, z, 3.9, 3.48, 0.68);
  courtRail(x, floor, z, 3.98, 3.38);
  let y = floor;
  for (let level = 0; level < 3; level++) {
    const factor = 1 - level * 0.21;
    const w = 2.91 * factor, d = 2.52 * factor, h = 1.72 * factor;
    batch('box', p.redDark, x, y + h / 2, z, w * 0.96, h, d * 0.96);
    batch('box', p.cream, x, y + h * 0.53, z, w * 0.77, h * 0.63, d * 0.985);
    batch('box', p.cream, x, y + h * 0.53, z, w * 0.984, h * 0.63, d * 0.77);
    for (const f of [-1, 1]) {
      for (const s of [-1, 1]) column(x + s * w * 0.48, y, z + f * d * 0.48, h, factor);
      lattice(x, y + h * 0.51, z + f * d * 0.507, w * 0.75, h * 0.53, 0);
      lattice(x + f * w * 0.506, y + h * 0.51, z, d * 0.75, h * 0.53, Math.PI / 2);
    }
    if (level === 0) {
      batch('box', p.jadeDark, x, y + 0.48, z + d * 0.528, 0.69, 0.96, 0.065);
      batch('box', p.goldDark, x, y + 0.54, z + d * 0.57, 0.07, 0.23, 0.04);
      for (const s of [-1, 1]) lantern(x + s * 1.02, y + 1.17, z + d * 0.6, 0.73);
    }
    batch('box', p.jadeDark, x, y + h, z, w + 0.26, 0.16, d + 0.28);
    hipRoof(scene, x, y + h + 0.1, z, w + 1.11 * factor, d + 1.12 * factor, w * 0.26, 1.15 * factor, factor);
    y += h + 0.90 * factor;
  }
  for (let i = 0; i < 4; i++) batch('fineRod', i % 2 === 0 ? p.gold : p.goldDark, x, y + 0.33 + i * 0.115, z, 0.20 - i * 0.034, 0.12, 0.20 - i * 0.034);
}

export function bridge(a, b, { rise = 1.22, width = 1.48, red = true, ends = 0.42 } = {}) {
  const [ax, az] = a, [bx, bz] = b;
  const length = Math.hypot(bx - ax, bz - az);
  const dx = (bx - ax) / length, dz = (bz - az) / length;
  const angle = -Math.atan2(dz, dx);
  const root = (t, side = 0, y = 0) => vec(
    mix(ax, bx, t) - dz * side, ends + Math.sin(t * Math.PI) ** 1.35 * rise + y, mix(az, bz, t) + dx * side
  );
  const rail = red ? p.red : 0x715342;
  const decking = red ? [0xa77852, 0xb7885b, 0xb08056] : [0xa38965, 0x967752, 0xa28058];
  const steps = Math.ceil(length / 0.205);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const q = root(t);
    const slope = Math.atan2(root(Math.min(1, t + 0.01)).y - root(Math.max(0, t - 0.01)).y, (t < 0.01 || t > 0.99 ? 0.01 : 0.02) * length);
    const rotation = new T.Quaternion().setFromEuler(new T.Euler(0, angle, slope, 'YXZ'));
    batch('box', pick(decking), q.x, q.y, q.z, length / steps * 0.96, 0.12, width, rotation);
    if (i) {
      for (const side of [-1, 1]) {
        for (const h of [-0.10, 0.20, 0.55]) {
          beam(root((i - 1) / steps, width / 2 * side, h), root(t, width / 2 * side, h), h < 0 ? 0.13 : 0.074, rail, 'box');
        }
      }
    }
  }
  for (let i = 0; i <= 10; i++) {
    for (const side of [-1, 1]) {
      const q = root(i / 10, width / 2 * side);
      batch('box', rail, q.x, q.y + 0.28, q.z, 0.11, 0.62, 0.11, 0, angle);
      batch('round', p.gold, q.x, q.y + 0.61, q.z, 0.063, 0.069, 0.063);
      if (i < 10) beam(root(i / 10, width / 2 * side, 0.22), root((i + 1) / 10, width / 2 * side, 0.54), 0.035, rail);
    }
  }
  return (t) => root(t, 0, 0.073);
}

export function lampPost(x, y, z, height = 1.17) {
  const stone = 0xac966f;
  batch('box', stone, x, y + 0.07, z, 0.34, 0.14, 0.34);
  batch('box', p.redDark, x, y + height / 2, z, 0.094, height, 0.094);
  batch('box', p.red, x, y + height, z, 0.71, 0.085, 0.105);
  batch('fineRod', p.gold, x, y + height + 0.07, z, 0.16, 0.079, 0.16);
  lantern(x + 0.28, y + height - 0.28, z, 0.64, 0.15);
}

export function dock(x, y, z, angle = 0) {
  const dx = Math.cos(angle), dz = -Math.sin(angle);
  const at = (u, v) => [x + dx * u + dz * v, z + dz * u - dx * v];
  for (let i = -6; i <= 6; i++) {
    const [xx, zz] = at(i * 0.20, 0);
    batch('box', pick([0xa17b51, 0xae8459, 0xbf9764]), xx, y + 0.07, zz, 0.192, 0.13, 1.02, 0, angle);
  }
  for (const u of [-1.15, 0, 1.15]) for (const v of [-0.48, 0.48]) {
    const [xx, zz] = at(u, v);
    batch('rod', p.wood, xx, y - 0.08, zz, 0.16, 0.66, 0.16);
    batch('rod', p.goldDark, xx, y + 0.19, zz, 0.17, 0.06, 0.17);
  }
}

export function smallShrine(scene, x, y, z) {
  batch('box', 0xbaaa82, x, y + 0.075, z, 1.04, 0.15, 0.79);
  batch('box', p.red, x, y + 0.45, z, 0.71, 0.66, 0.54);
  batch('box', p.jadeDark, x, y + 0.48, z + 0.29, 0.39, 0.5, 0.075);
  batch('box', p.goldDark, x, y + 0.49, z + 0.336, 0.09, 0.31, 0.036);
  hipRoof(scene, x, y + 0.76, z, 1.11, 0.86, 0.41, 0.34, 0.41);
}
