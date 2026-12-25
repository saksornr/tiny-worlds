"use strict";
const ink = "293e40",
  roof = "365352",
  trim = "bd9b61",
  red = "a44835",
  cinnabar = "bf5740",
  cream = "e6d7ad",
  stone = "b1b6a2",
  wood = "654636",
  mint = "91a67a";
const g = 0.83,
  bank = (z) => 0.42 + 1.18 * sin(z * 0.37),
  width = (z) => 1.65 + 0.46 * cos((z + 3) * 0.43),
  edge = (z, s) => bank(z) + s * width(z);
function trayWidth(z) {
  const d = Math.max(Math.abs(z) - 6.4, 0);
  return 9.6 + Math.sqrt(Math.max(0, 2.56 - d * d));
}
function tray() {
  const profile = [];
  for (let i = 0; i <= 64; i++) {
    const z = -8 + i * 0.25;
    profile.push([trayWidth(z), z]);
  }
  for (let i = 64; i >= 0; i--) {
    const z = -8 + i * 0.25;
    profile.push([-trayWidth(z), z]);
  }
  for (let i = 0; i < profile.length; i++) {
    const a = profile[i],
      b = profile[(i + 1) % profile.length];
    for (const [h, up, sc, sc2, col] of [
      [-1.12, -0.96, 0.978, 0.99, "314943"],
      [-0.96, -0.83, 0.99, 1, "a88754"],
      [-0.83, -0.18, 1, 1, "775842"],
      [-0.18, -0.1, 1, 1.011, "cfb47b"],
      [-0.1, 0.21, 1.011, 1, "b5aa8b"],
    ])
      quad(
        [a[0] * sc, h, a[1] * sc],
        [b[0] * sc, h, b[1] * sc],
        [b[0] * sc2, up, b[1] * sc2],
        [a[0] * sc2, up, a[1] * sc2],
        col,
      );
  }
  for (let i = 0; i < 64; i++) {
    const z = -8 + i * 0.25,
      Z = z + 0.25;
    for (const s of [-1, 1]) {
      const e = edge(z, s),
        E = edge(Z, s),
        w = s * trayWidth(z),
        W = s * trayWidth(Z);
      quad([w, g, z], [w === W ? w : W, g, Z], [E, g, Z], [e, g, z], "a6b78b");
      quad(
        [e, g, z],
        [E, g, Z],
        [E, 0.18, Z],
        [e, 0.18, z],
        i % 4 ? "b6b39a" : "aaa993",
      );
      quad([w, 0.2, z], [W, 0.2, Z], [W, g, Z], [w, g, z], "bcbb9e");
      if (i === 0 || i === 63) {
        const t = i === 0 ? z : Z;
        quad(
          [s * trayWidth(t), 0.2, t],
          [edge(t, s), 0.2, t],
          [edge(t, s), g, t],
          [s * trayWidth(t), g, t],
          "bcbb9e",
        );
      }
    }
    const r = edge(z, 1),
      l = edge(z, -1),
      R = edge(Z, 1),
      L = edge(Z, -1);
    material = 1;
    quad([l, 0.25, z], [L, 0.25, Z], [R, 0.25, Z], [r, 0.25, z], "73b8ac");
    material = 0;
    if (i === 0 || i === 63) {
      const t = i === 0 ? z : Z;
      quad(
        [edge(t, -1), -0.08, t],
        [edge(t, 1), -0.08, t],
        [edge(t, 1), 0.25, t],
        [edge(t, -1), 0.25, t],
        "689f98",
      );
    }
  }
}
function lantern(x, y, z, sz = 1) {
  const r = 0.18 * sz;
  beam([x, y + 0.22 * sz, z], [x, y + 0.48 * sz, z], 0.012, 0.012, ink, 4);
  material = 2;
  ball(x, y, z, r, 0.23 * sz, r, "e78443", 10, 5);
  material = 0;
  for (let i = 0; i < 3; i++) {
    const h = (i - 1) * 0.17 * sz;
    beam(
      [x, y + h, z],
      [x, y + h + 0.022 * sz, z],
      r * (i === 1 ? 1 : 0.73),
      r * (i === 1 ? 1 : 0.73),
      i === 1 ? "db723c" : trim,
      10,
    );
  }
  beam(
    [x, y - 0.2 * sz, z],
    [x, y - 0.36 * sz, z],
    0.035 * sz,
    0.018 * sz,
    "c99b46",
    6,
  );
}
function roofLayer(y, w, d, h) {
  const corners = [
    [-w, -d],
    [w, -d],
    [w, d],
    [-w, d],
  ];
  const inner = Math.min(0.34, w * 0.15);
  for (let side = 0; side < 4; side++) {
    const a = corners[side],
      b = corners[(side + 1) % 4];
    function point(t, s) {
      const x = mix(a[0], b[0], t),
        z = mix(a[1], b[1], t),
        scale = inner + (1 - inner) * s;
      return [
        x * scale,
        y +
          h * Math.pow(1 - s, 1.5) +
          0.29 * Math.pow(Math.abs(2 * t - 1), 3) * s * s,
        z * scale,
      ];
    }
    for (let i = 0; i < 16; i++) {
      const t = i / 16,
        T = (i + 1) / 16;
      for (let j = 0; j < 5; j++) {
        const u = j / 5,
          U = (j + 1) / 5;
        quad(
          point(t, u),
          point(T, u),
          point(T, U),
          point(t, U),
          shade(roof, 0.94 + 0.09 * ((i % 3) / 2) + 0.06 * (1 - u)),
        );
      }
      const a = point(t, 1),
        b = point(T, 1);
      beam(a, b, 0.061, 0.061, ink, 5);
      beam(
        add(a, [0, -0.064, 0]),
        add(b, [0, -0.064, 0]),
        0.021,
        0.021,
        trim,
        5,
      );
      for (let j = 0; j < 3; j++)
        beam(point(t, j / 3), point(t, (j + 1) / 3), 0.024, 0.031, "58726b", 4);
    }
    for (let j = 0; j < 5; j++)
      beam(point(0, j / 5), point(0, (j + 1) / 5), 0.068, 0.076, "677e72", 6);
    let e = point(0, 1),
      f = [e[0] * 1.055, e[1] + 0.13, e[2] * 1.055],
      tip = [e[0] * 1.07, e[1] + 0.28, e[2] * 1.07];
    beam(e, f, 0.1, 0.072, ink, 6);
    beam(f, tip, 0.072, 0.012, trim, 6);
  }
  block(0, y + h - 0.05, 0, w * inner * 2, 0.12, d * inner * 2, ink);
}
function railing(x1, z1, x2, z2, y, h = 0.52, col = red) {
  let a = [x1, y, z1],
    b = [x2, y, z2];
  const n = Math.ceil(Math.hypot(x2 - x1, z2 - z1) / 0.65);
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      x = mix(x1, x2, t),
      z = mix(z1, z2, t);
    beam([x, y, z], [x, y + h, z], 0.044, 0.047, col, 6);
  }
  for (const dy of [0.2, h])
    beam(add(a, [0, dy, 0]), add(b, [0, dy, 0]), 0.043, 0.043, col, 6);
}
function pavilion(x, z, levels, sz, rot = 0) {
  at(x, g, z, rot, () => {
    let w = sz,
      d = sz * 0.84,
      y = 0.12;
    block(0, 0, 0, w * 2.08, 0.17, d * 2.12, stone);
    block(0, 0.17, 0, w * 1.98, 0.13, d * 2, cream);
    y = 0.3;
    for (let layer = 0; layer < levels; layer++) {
      const h = layer === 0 ? 1.65 : 1.08;
      block(0, y - 0.08, 0, w * 1.91, 0.12, d * 1.94, "8a6147");
      for (const i of [-1, 1])
        for (const j of [-1, 1]) {
          let px = i * w * 0.77,
            pz = j * d * 0.77;
          beam([px, y, pz], [px, y + h, pz], 0.085, 0.082, red, 10);
          beam([px, y, pz], [px, y + 0.14, pz], 0.135, 0.11, stone, 8);
          block(px, y + h - 0.2, pz, 0.29, 0.09, 0.29, trim);
          block(px, y + h - 0.11, pz, 0.42, 0.1, 0.39, red);
          if (layer === 0 && j > 0) lantern(px, y + h - 0.6, pz + 0.12, 1.07);
        }
      for (const sign of [-1, 1]) {
        block(0, y + h - 0.05, sign * d * 0.77, w * 1.69, 0.18, 0.14, red);
        block(sign * w * 0.77, y + h - 0.05, 0, 0.14, 0.18, d * 1.69, red);
        railing(sign * w * 0.78, -d * 0.78, sign * w * 0.78, d * 0.78, y, 0.39);
        railing(-w * 0.78, sign * d * 0.78, -0.45, sign * d * 0.78, y, 0.39);
        railing(0.45, sign * d * 0.78, w * 0.78, sign * d * 0.78, y, 0.39);
      }
      if (layer > 0) {
        material = 4;
        block(0, y, 0, w * 1.23, h, d * 1.23, cream);
        material = 0;
        for (const sign of [-1, 1])
          for (let i = -2; i <= 2; i++) {
            block(
              i * w * 0.21,
              y + 0.18,
              sign * d * 0.622,
              0.05,
              h - 0.3,
              0.025,
              red,
            );
            block(
              sign * w * 0.622,
              y + 0.18,
              i * d * 0.21,
              0.025,
              h - 0.3,
              0.05,
              red,
            );
          }
      }
      const ry = y + h + 0.06,
        rh = layer === levels - 1 ? 0.94 : 0.65;
      roofLayer(ry, w * 1.24, d * 1.28, rh);
      y = ry + rh + 0.03;
      w *= 0.72;
      d *= 0.72;
    }
    beam([0, y - 0.04, 0], [0, y + 0.47, 0], 0.14, 0.04, trim);
    ball(0, y + 0.32, 0, 0.13, 0.14, 0.13, "caa05c");
    for (let i = 0; i < 3; i++)
      block(
        0,
        0,
        sz * 0.84 + 0.12 + i * 0.17,
        0.98,
        0.26 - i * 0.075,
        0.32,
        stone,
      );
  });
}
function bridge() {
  const z = 1.1,
    c = bank(z),
    span = width(z) + 0.94;
  function p(t, side, h = 0) {
    return [c + t * span, g + 0.09 + 1.05 * (1 - t * t) + h, z + side * 0.66];
  }
  for (let i = 0; i < 24; i++) {
    const t = -1 + i / 12,
      T = t + 1 / 12;
    quad(p(t, -1), p(t, 1), p(T, 1), p(T, -1), i % 3 ? "d8c8a6" : "c7b89a");
    for (const s of [-1, 1]) {
      quad(
        p(t, s),
        p(T, s),
        p(T, s, -0.32),
        p(t, s, -0.32),
        i % 3 ? "b7ad94" : "a8a38f",
      );
      if (i % 3 === 0) {
        beam(p(t, s), p(t, s, 0.62), 0.064, 0.06, cinnabar);
        ball(...p(t, s, 0.64), 0.087, 0.08, 0.087, trim);
      }
      beam(p(t, s, 0.52), p(T, s, 0.52), 0.055, 0.055, red, 6);
      beam(p(t, s, 0.24), p(T, s, 0.24), 0.033, 0.033, red, 5);
    }
  }
}
function rock(x, z, r, h, base = g) {
  const n = 7,
    angles = Array.from(
      { length: n },
      (_, i) => (TAU * (i + rand() * 0.35)) / n,
    ),
    weights = angles.map(() => 0.74 + rand() * 0.38),
    tints = angles.map(() => 0.78 + rand() * 0.22);
  let rings = [];
  for (const [y, scale, shear] of [
    [0, 0.88, 0],
    [0.28, 1, 0.04],
    [0.66, 0.76, -0.09],
    [0.94, 0.49, 0.14],
    [1, 0.2, 0.21],
  ])
    rings.push(
      angles.map((a, i) => [
        x + (cos(a) * weights[i] * scale + shear) * r,
        base + y * h,
        z + sin(a) * r * scale * 0.78,
      ]),
    );
  for (let j = 0; j < rings.length - 1; j++)
    for (let i = 0; i < n; i++) {
      const k = (i + 1) % n;
      quad(
        rings[j][i],
        rings[j][k],
        rings[j + 1][k],
        rings[j + 1][i],
        shade(j === 3 ? "acb79f" : "849690", tints[i] + 0.04 * j),
      );
    }
  for (let i = 1; i < n - 1; i++)
    tri(rings[4][0], rings[4][i], rings[4][i + 1], "99aa91");
}
function tree(x, z, s, blossom = false) {
  const trunk = blossom ? "755448" : "634f3b";
  const lean = (rand() - 0.5) * 0.6;
  at(x, g, z, rand() * TAU, () => {
    const a = [0, 0, 0],
      b = [-0.12 * s, 0.89 * s, 0.04 * s],
      c = [0.17 * s, 1.56 * s, 0],
      top = [lean * s, 2.26 * s, 0];
    beam(a, b, 0.17 * s, 0.128 * s, trunk);
    beam(b, c, 0.128 * s, 0.088 * s, trunk);
    beam(c, top, 0.088 * s, 0.04 * s, trunk);
    for (let i = 0; i < 6; i++) {
      const angle = i * 2.4,
        rr = (1 - i / 8) * s * 0.91;
      const p = [cos(angle) * rr, (1.14 + i * 0.19) * s, sin(angle) * rr],
        q = [p[0] * 1.14, p[1] + s * 0.29, p[2] * 1.14];
      beam(i < 3 ? b : c, p, 0.078 * s, 0.043 * s, trunk, 6);
      beam(p, q, 0.043 * s, 0.018 * s, trunk, 6);
      for (let j = 0; j < (blossom ? 5 : 3); j++) {
        const k = (TAU * j) / (blossom ? 5 : 3),
          r = (0.4 + rand() * 0.16) * s,
          px = q[0] + cos(k) * r * 0.6,
          pz = q[2] + sin(k) * r * 0.56,
          py = q[1] + rand() * 0.14 * s;
        ball(
          px,
          py,
          pz,
          r,
          blossom ? r * 0.7 : r * 0.44,
          r * 0.9,
          blossom
            ? ["db9f97", "e9b5a5", "d89893", "ecbead", "dba49a"][j]
            : ["52795c", "71916a", "648663"][j],
          7,
          3,
        );
      }
    }
    ball(
      top[0],
      top[1] + 0.1 * s,
      0,
      0.61 * s,
      0.29 * s,
      0.64 * s,
      blossom ? "ebbbac" : "71956f",
      8,
      4,
    );
  });
}
function bamboo(x, z, s) {
  at(x, g, z, rand() * TAU, () => {
    for (let i = 0; i < 6; i++) {
      const px = (rand() - 0.5) * 0.62,
        pz = (rand() - 0.5) * 0.6,
        h = s * (1.4 + rand() * 0.7),
        lean = (rand() - 0.5) * 0.43;
      beam([px, 0, pz], [px + lean, h, pz + 0.12], 0.039, 0.026, "748646", 6);
      for (let k = 2; k < 8; k++) {
        const t = k / 8,
          base = [px + lean * t, h * t, pz + 0.12 * t],
          a = i + k * 2.4,
          tip = add(base, [cos(a) * 0.42 * s, 0.28 * s, sin(a) * 0.42 * s]);
        beam(base, tip, 0.019, 0.01, "77894d", 4);
        for (let j = 0; j < 3; j++) {
          const tt = a + j * 0.53 - 0.53,
            q = add(tip, [0.24 * s * cos(tt), 0.12 * s, 0.24 * s * sin(tt)]),
            end = add(tip, [0.54 * s * cos(tt), 0.09 * s, 0.54 * s * sin(tt)]),
            side = [-0.085 * s * sin(tt), 0.035 * s, 0.085 * s * cos(tt)];
          quad(
            tip,
            add(q, side),
            end,
            sub(q, side),
            j % 2 ? "668549" : "859c61",
          );
        }
      }
    }
  });
}
function path(points) {
  for (let k = 0; k < points.length - 1; k++) {
    const [x, z] = points[k],
      [X, Z] = points[k + 1],
      d = Math.hypot(X - x, Z - z),
      n = Math.ceil(d / 0.44);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      at(
        mix(x, X, t),
        g + 0.024,
        mix(z, Z, t),
        Math.atan2(X - x, Z - z) + 0.07 * sin(i),
        () => {
          block(
            0,
            0,
            0,
            0.83 + rand() * 0.17,
            0.055,
            (d / n) * 0.84,
            ["c6c7ac", "d3cfb2", "c0c1a8"][i % 3],
          );
        },
      );
    }
  }
}
function streetLamp(x, z) {
  at(x, g, z, 0, () => {
    block(0, 0, 0, 0.27, 0.17, 0.27, stone);
    beam([0, 0.1, 0], [0, 1.65, 0], 0.066, 0.048, wood);
    beam([-0.29, 1.63, 0], [0.29, 1.63, 0], 0.052, 0.052, wood);
    lantern(0.25, 1.25, 0, 0.82);
  });
}
function pond() {
  const x = 6.35,
    z = -3.85;
  for (let i = 0; i < 48; i++) {
    const a = (TAU * i) / 48,
      b = (TAU * (i + 1)) / 48,
      p = (u) => [x + 2.25 * cos(u), g + 0.05, z + 1.45 * sin(u)];
    material = 1;
    tri([x, g + 0.05, z], p(a), p(b), "69a69c");
    material = 0;
    const o = p(a);
    ball(
      o[0],
      g + 0.065,
      o[2],
      0.19,
      0.1,
      0.16,
      i % 3 ? "a8b09a" : "bac0a8",
      6,
      3,
    );
  }
  for (let i = 0; i < 13; i++) {
    const a = rand() * TAU,
      r = 0.52 + rand() * 0.34,
      px = x + cos(a) * r * 2.25,
      pz = z + sin(a) * r * 1.45;
    ball(px, g + 0.086, pz, 0.17, 0.014, 0.14, "789763", 8, 2);
    if (i % 3 === 0)
      for (let j = 0; j < 5; j++) {
        const q = (j * TAU) / 5;
        ball(
          px + 0.055 * cos(q),
          g + 0.14,
          pz + 0.055 * sin(q),
          0.06,
          0.08,
          0.06,
          "dfa69e",
          5,
          3,
        );
      }
  }
}
function wall(x, z, length, rot) {
  at(x, g, z, rot, () => {
    block(0, 0, 0, length, 1.07, 0.24, "e5dabc");
    block(0, 1.06, 0, length + 0.1, 0.13, 0.38, roof);
    block(0, 0.05, 0, length, 0.14, 0.26, "9f9e89");
    for (let i = 0; i <= Math.floor(length / 1.4); i++) {
      const px = i * 1.4 - length / 2;
      block(px, 0, 0, 0.21, 1.18, 0.31, "d4cab0");
      block(px, 1.18, 0, 0.31, 0.1, 0.43, ink);
    }
  });
}
function bench(x, z, rot) {
  at(x, g, z, rot, () => {
    for (const a of [-0.5, 0.5]) block(a, 0, 0, 0.13, 0.38, 0.29, stone);
    block(0, 0.34, 0, 1.3, 0.1, 0.38, wood);
  });
}
function buildGarden() {
  tray();
  path([
    [-8, 6],
    [-6, 3.7],
    [-4, 2.5],
    [edge(1.1, -1) - 0.6, 1.1],
  ]);
  path([
    [-4, 2.5],
    [-4.8, 0.4],
    [-5.15, -1],
  ]);
  path([
    [edge(1.1, 1) + 0.6, 1.1],
    [4.8, 1.7],
    [6.4, 2.7],
    [7, 3.8],
  ]);
  path([
    [4.8, 1.7],
    [5.1, 0.1],
    [6.5, -1.6],
    [8.4, -2],
    [9.1, -4.2],
  ]);
  pavilion(-5.15, -3.25, 3, 1.9, -0.06);
  pavilion(6.8, 4.6, 1, 1.45, 0.14);
  bridge();
  pond();
  wall(-6.7, -6.48, 6.3, 0);
  wall(-9.72, -4.78, 3.4, Math.PI / 2);
  wall(8.0, 6.7, 3.6, 0);
  for (const p of [
    [-7.8, -4.7, 0.89],
    [-8.8, -1.9, 1.13],
    [-3.0, -6.5, 0.7],
    [-5.9, 5.6, 0.78],
    [-8.9, 3.7, 0.95],
    [8.7, -5.8, 1.03],
    [8.9, 0.0, 0.91],
    [3.55, 5.9, 0.72],
    [3.5, -5.9, 0.78],
  ])
    tree(...p);
  for (const p of [
    [-7.1, 0.25, 1.13],
    [-3.7, 4.75, 0.79],
    [8.8, 2.5, 1.03],
  ])
    tree(...p, true);
  for (const p of [
    [-9.6, 5.7, 1.0],
    [-9.2, 6.6, 0.8],
    [-2.7, -6.8, 1.17],
    [9.7, -1.8, 0.92],
    [9.4, -0.95, 1.15],
  ])
    bamboo(...p);
  for (const p of [
    [-8.7, -4.1, 0.78, 1.55],
    [-8.25, -3.6, 0.52, 0.78],
    [-8.9, -5, 0.88, 2.0],
    [-7.95, -5.32, 0.46, 1.18],
    [3.9, -5.66, 0.61, 1.25],
    [4.44, -6.15, 0.83, 1.7],
    [5.2, -6.05, 0.56, 0.9],
    [-4.95, 5.8, 0.55, 0.7],
  ])
    rock(...p);
  for (const p of [
    [-2.68, 1.87],
    [-5.85, 2.69],
    [4.7, 0.96],
    [7.91, -2.59],
    [-4.1, -0.69],
    [6.67, 2.07],
  ])
    streetLamp(...p);
  bench(-6.84, 3.64, -0.3);
  bench(7.22, -1.61, 0.18);
  bench(4.17, 3.2, 1.3);
  for (let i = 0; i < 56; i++) {
    const z = -7.5 + rand() * 15,
      s = i % 2 ? 1 : -1,
      x = edge(z, s) + s * (0.05 + rand() * 0.35);
    if (Math.abs(z - 1.1) < 0.9) continue;
    if (i % 3 === 0)
      rock(x, z, 0.15 + rand() * 0.26, 0.14 + rand() * 0.32, 0.39);
    else
      for (let j = 0; j < 3; j++) {
        const a = rand() * TAU;
        tri(
          [x - 0.04, g, z],
          [x + 0.04, g, z],
          [x + 0.15 * cos(a), g + 0.21 + rand() * 0.22, z + 0.15 * sin(a)],
          "809767",
        );
      }
  }
}

function quietCourt() {
  at(-7.79, g, 5.62, -0.53, () => {
    const outside = 1.08,
      inside = 0.8,
      cy = 1.0;
    for (let i = 0; i < 40; i++) {
      const a = (TAU * i) / 40,
        b = (TAU * (i + 1)) / 40;
      function p(t, r, z) {
        return [cos(t) * r, Math.max(0.01, cy + sin(t) * r), z];
      }
      for (const s of [-1, 1])
        quad(
          p(a, outside, s * 0.14),
          p(b, outside, s * 0.14),
          p(b, inside, s * 0.14),
          p(a, inside, s * 0.14),
          i % 4 ? "ddd3b8" : "c4bba5",
        );
      quad(
        p(a, inside, -0.14),
        p(a, inside, 0.14),
        p(b, inside, 0.14),
        p(b, inside, -0.14),
        "b6b39e",
      );
      quad(
        p(a, outside, -0.14),
        p(a, outside, 0.14),
        p(b, outside, 0.14),
        p(b, outside, -0.14),
        "aeb3a3",
      );
    }
    for (const s of [-1, 1]) {
      block(s * 1.17, 0, 0, 0.56, 1.02, 0.23, cream);
      block(s * 1.18, 1.02, 0, 0.58, 0.1, 0.31, roof);
    }
  });
  const x = -7.68,
    z = -2.44;
  ball(x, g + 0.018, z, 1.74, 0.055, 1.46, "dfcfab", 22, 3);
  for (let k = 0; k < 7; k++)
    ring(x + 0.12, g + 0.08, z, 0.3 + k * 0.17, 0.025, "b2ac92", 36, 0.75);
  rock(x - 0.23, z + 0.06, 0.55, 0.93, g + 0.04);
  rock(x + 0.34, z - 0.18, 0.29, 0.39, g + 0.05);
  rock(x - 0.56, z + 0.3, 0.26, 0.27, g + 0.05);
  at(5.05, g, 5.22, 0, () => {
    beam([0, 0, 0], [0, 0.41, 0], 0.19, 0.17, stone, 8);
    beam([0, 0.4, 0], [0, 0.5, 0], 0.38, 0.38, cream, 12);
    for (const s of [-1, 1])
      beam([s * 0.6, 0.01, 0], [s * 0.6, 0.23, 0], 0.16, 0.19, stone, 8);
    ball(0, 0.58, 0, 0.085, 0.075, 0.068, "8c5946");
    for (const s of [-1, 1])
      beam([s * 0.17, 0.5, 0], [s * 0.17, 0.57, 0], 0.034, 0.044, "f6e9c9", 7);
  });
  const beds = [
    [-9.0, 0.9],
    [-3.23, -4.81],
    [-6.74, 4.69],
    [3.75, -3.28],
    [9.38, 4.52],
    [-3.05, 5.99],
    [8.75, -6.52],
    [4.71, 5.91],
  ];
  for (const [x, z] of beds)
    for (let j = 0; j < 8; j++) {
      const px = x + (rand() - 0.5) * 1.12,
        pz = z + (rand() - 0.5) * 0.63;
      ball(
        px,
        g + 0.13,
        pz,
        0.2 + rand() * 0.12,
        0.14 + rand() * 0.14,
        0.2,
        "859b72",
        7,
        3,
      );
      if (j % 2 === 0) {
        const stem = [px, g + 0.35, pz];
        beam([px, g, pz], stem, 0.017, 0.015, "708759", 4);
        for (let m = 0; m < 4; m++) {
          const a = (m * TAU) / 4;
          ball(
            px + 0.033 * cos(a),
            g + 0.36,
            pz + 0.033 * sin(a),
            0.045,
            0.035,
            0.046,
            "e3b49e",
            5,
            2,
          );
        }
      }
    }
}
