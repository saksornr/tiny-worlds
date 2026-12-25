"use strict";
const canvas = document.querySelector("canvas"),
  hint = document.getElementById("hint"),
  pause = document.getElementById("pause");
let lighting = 0,
  stopped = matchMedia("(prefers-reduced-motion: reduce)").matches,
  night = 0,
  dusk = 0,
  viewIndex = 0,
  noticeTimer;
const views = [
  {
    name: "Garden overlook",
    x: 0,
    y: 1.55,
    z: 0,
    zoom: 1,
    angle: 0.58,
    pitch: 0.61,
  },
  {
    name: "Swallow Pavilion",
    x: -5.15,
    y: 2.45,
    z: -3.25,
    zoom: 1.95,
    angle: 0.45,
    pitch: 0.38,
  },
  {
    name: "The vermilion bridge",
    x: 0.73,
    y: 1.1,
    z: 1.1,
    zoom: 2.18,
    angle: -0.77,
    pitch: 0.38,
  },
  {
    name: "Lotus and koi court",
    x: 6.35,
    y: 0.96,
    z: -3.85,
    zoom: 2.23,
    angle: 0.29,
    pitch: 0.8,
  },
  {
    name: "Waterside teahouse",
    x: 6.8,
    y: 1.44,
    z: 4.15,
    zoom: 2.07,
    angle: -0.65,
    pitch: 0.39,
  },
];
let cam = { ...views[0] },
  target = { ...cam };
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
function notice(msg, ms = 2600) {
  clearTimeout(noticeTimer);
  hint.textContent = msg;
  hint.hidden = false;
  if (ms)
    noticeTimer = setTimeout(() => {
      hint.hidden = true;
      document.getElementById("help").setAttribute("aria-expanded", "false");
    }, ms);
}
function selectView(index) {
  viewIndex = index;
  target = { ...views[index] };
  notice(views[index].name);
}
document.getElementById("view").onclick = () =>
  selectView((viewIndex + 1) % views.length);
document.getElementById("light").onclick = (e) => {
  lighting = (lighting + 1) % 3;
  e.currentTarget.querySelector("span").textContent = [
    "Sunlit",
    "Golden hour",
    "Lantern night",
  ][lighting];
  e.currentTarget.querySelector("b").textContent = ["☀", "◐", "☾"][lighting];
  document.body.classList.toggle("night", lighting === 2);
};
function pauseLabel() {
  pause.textContent = stopped ? "▶" : "Ⅱ";
  pause.setAttribute(
    "aria-label",
    stopped ? "Resume animation" : "Pause animation",
  );
  pause.title = pause.getAttribute("aria-label");
}
pause.onclick = () => {
  stopped = !stopped;
  pauseLabel();
};
pauseLabel();
document.getElementById("help").onclick = (e) => {
  const show = e.currentTarget.getAttribute("aria-expanded") === "false";
  e.currentTarget.setAttribute("aria-expanded", String(show));
  if (show)
    notice(
      "Drag to orbit · Shift-drag to pan · Scroll to zoom. On touch, use two fingers to pan and pinch. Press Home to reset.",
      0,
    );
  else hint.hidden = true;
};
const fingers = new Map();
let gesture = null;
function snapshot() {
  const p = [...fingers.values()];
  return {
    x: p.reduce((s, v) => s + v.x, 0) / p.length,
    y: p.reduce((s, v) => s + v.y, 0) / p.length,
    d: p.length === 2 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0,
  };
}
function pan(dx, dy) {
  const scale =
    24 / (Math.min(canvas.clientWidth, canvas.clientHeight) * target.zoom);
  target.x = clamp(
    target.x - scale * (dx * cos(target.angle) + dy * sin(target.angle)),
    -15,
    15,
  );
  target.z = clamp(
    target.z + scale * (dx * sin(target.angle) - dy * cos(target.angle)),
    -12,
    12,
  );
}
canvas.onpointerdown = (e) => {
  canvas.focus({ preventScroll: true });
  canvas.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  gesture = snapshot();
};
canvas.onpointermove = (e) => {
  if (!fingers.has(e.pointerId)) return;
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const p = snapshot(),
    dx = p.x - gesture.x,
    dy = p.y - gesture.y;
  if (fingers.size > 1) {
    pan(dx, dy);
    if (gesture.d > 1)
      target.zoom = clamp((target.zoom * p.d) / gesture.d, 0.55, 4.8);
  } else if (e.shiftKey || e.buttons === 2 || e.buttons === 4) pan(dx, dy);
  else {
    target.angle -= dx * 0.008;
    target.pitch = clamp(target.pitch + dy * 0.006, 0.17, 1.42);
  }
  gesture = p;
};
canvas.onpointerup = canvas.onpointercancel = (e) => {
  fingers.delete(e.pointerId);
  gesture = fingers.size ? snapshot() : null;
};
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    target.zoom = clamp(target.zoom * Math.exp(-e.deltaY * 0.0015), 0.55, 4.8);
  },
  { passive: false },
);
canvas.onkeydown = (e) => {
  switch (e.key) {
    case "Home":
      selectView(0);
      break;
    case "ArrowLeft":
      target.angle -= 0.12;
      break;
    case "ArrowRight":
      target.angle += 0.12;
      break;
    case "ArrowUp":
      target.pitch = clamp(target.pitch + 0.08, 0.17, 1.42);
      break;
    case "ArrowDown":
      target.pitch = clamp(target.pitch - 0.08, 0.17, 1.42);
      break;
    case "+":
    case "=":
      target.zoom = clamp(target.zoom * 1.15, 0.55, 4.8);
      break;
    case "-":
      target.zoom = clamp(target.zoom / 1.15, 0.55, 4.8);
      break;
    case " ":
      pause.click();
      break;
    default:
      return;
  }
  e.preventDefault();
};
const robes = ["a34b3e", "526e81", "af8961", "758967", "c18a7c", "596f65"];
function person(x, y, z, angle, t, id, parasol = false) {
  at(x, y, z, angle, () => {
    const step = sin(t),
      arm = cos(t * 0.5),
      cloth = robes[id % robes.length];
    for (const s of [-1, 1]) {
      const foot = [s * 0.075, 0.052, s * step * 0.13],
        hip = [s * 0.07, 0.3, 0];
      beam(hip, foot, 0.049, 0.037, "45524b", 5);
      ball(
        foot[0],
        foot[1],
        foot[2] + 0.045,
        0.057,
        0.049,
        0.096,
        "383d36",
        6,
        3,
      );
    }
    beam([0, 0.2, 0], [0, 0.46, 0], 0.156, 0.11, cloth, 8);
    beam([0, 0.45, 0], [0, 0.63, 0], 0.108, 0.137, cloth, 8);
    beam([0, 0.422, 0], [0, 0.466, 0], 0.122, 0.113, trim, 8);
    ball(0, 0.733, 0, 0.11, 0.129, 0.103, "d8a97e", 8, 4);
    ball(0, 0.811, -0.019, 0.11, 0.072, 0.101, "393e36", 8, 3);
    ball(0, 0.876, -0.055, 0.055, 0.054, 0.053, "393e36", 6, 3);
    for (const s of [-1, 1]) {
      const a = [s * 0.113, 0.591, 0],
        end = [s * 0.16, 0.4 + 0.045 * arm, s * 0.13 * step + 0.053];
      if (parasol && s === 1) {
        end[1] = 0.61;
        end[2] = 0.13;
      }
      beam(a, end, 0.076, 0.052, cloth, 6);
      ball(...end, 0.044, 0.051, 0.045, "d8a97e", 6, 3);
    }
    if (parasol) {
      beam([0.16, 0.51, 0.13], [0.16, 1.15, 0.13], 0.018, 0.018, wood, 5);
      for (let j = 0; j < 12; j++) {
        const a = (j * TAU) / 12,
          b = ((j + 1) * TAU) / 12;
        tri(
          [0.16, 1.21, 0.13],
          [0.16 + cos(a) * 0.39, 1.06, 0.13 + sin(a) * 0.39],
          [0.16 + cos(b) * 0.39, 1.06, 0.13 + sin(b) * 0.39],
          j % 2 ? "d49769" : "e4b17f",
        );
      }
    }
  });
}
function boat(t, index) {
  const u = t * 0.068 + index * 1.5,
    z = 6.32 * sin(u),
    lane = index === 0 ? -0.6 : 0.65,
    x = bank(z) + lane;
  const sign = cos(u) >= 0 ? 1 : -1,
    ang = Math.atan2(1.18 * 0.37 * cos(z * 0.37) * sign, sign);
  at(x, 0.32 + 0.023 * sin(t * 1.7 + index), z, ang, () => {
    function hull(Z) {
      const t = Math.abs(Z);
      return [0.36 * (1 - Math.pow(t, 2.3)) + 0.025, 0.1 + 0.24 * t * t * t];
    }
    for (let i = 0; i < 12; i++) {
      const z = -1 + i / 6,
        Z = z + 1 / 6,
        [r, h] = hull(z),
        [R, H] = hull(Z);
      quad(
        [-r, h, z],
        [r, h, z],
        [R, H, Z],
        [-R, H, Z],
        i % 2 ? "ad8659" : "95704d",
      );
      for (const s of [-1, 1]) {
        quad(
          [s * r, h, z],
          [s * R, H, Z],
          [s * R * 0.57, -0.077, Z],
          [s * r * 0.57, -0.077, z],
          wood,
        );
        beam([s * r, h + 0.04, z], [s * R, H + 0.04, Z], 0.029, 0.029, trim, 5);
      }
    }
    if (index === 0) {
      for (const z of [-0.45, 0.37])
        for (const x of [-0.27, 0.27])
          beam([x, 0.12, z], [x, 0.74, z], 0.034, 0.034, wood, 5);
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * i) / 8,
          b = (Math.PI * (i + 1)) / 8;
        quad(
          [0.33 * cos(a), 0.69 + 0.21 * sin(a), -0.47],
          [0.33 * cos(b), 0.69 + 0.21 * sin(b), -0.47],
          [0.33 * cos(b), 0.69 + 0.21 * sin(b), 0.39],
          [0.33 * cos(a), 0.69 + 0.21 * sin(a), 0.39],
          i % 2 ? "ad8e59" : "c7a76a",
        );
      }
    }
    person(0, 0.13, index === 0 ? 0.66 : -0.33, 0, 0, 1);
    const angle = t * 1.8;
    beam(
      [0.14, 0.65, 0.4],
      [0.55, -0.05, 0.7 + 0.32 * sin(angle)],
      0.026,
      0.035,
      wood,
      5,
    );
    if (index === 1) {
      for (const z of [0.21, 0.57]) {
        ball(0, 0.28, z, 0.19, 0.13, 0.16, "c19b59", 8, 4);
        ring(0, 0.37, z, 0.13, 0.022, trim, 10);
      }
    }
  });
  for (let j = 0; j < 3; j++) {
    const a = (t * 0.54 + j / 3) % 1;
    ring(
      x,
      0.272,
      z - sign * (1.01 + a * 0.73),
      0.15 + a * 0.22,
      0.014,
      "afd3bf",
      14,
      0.46,
    );
  }
}
function koi(t, i) {
  const a = t * (0.21 + i * 0.013) + i * 1.57,
    r = 0.63 + i * 0.15,
    x = 6.35 + cos(a) * r * 1.19,
    z = -3.85 + sin(a) * r * 0.66;
  at(x, g + 0.097, z, Math.atan2(-sin(a) * 1.19, cos(a) * 0.66), () => {
    ball(0, 0, 0, 0.077, 0.043, 0.2, i % 3 ? "d88654" : "e7dcc1", 8, 3);
    ball(
      0,
      0.029,
      -0.019,
      0.063,
      0.027,
      0.072,
      i % 3 ? "ecdbb5" : "bb664a",
      7,
      3,
    );
    const q = sin(t * 6 + i) * 0.05;
    tri(
      [0, 0, -0.15],
      [q - 0.09, 0.008, -0.3],
      [q + 0.09, 0.008, -0.3],
      "d18d65",
    );
  });
}
function life(t, night) {
  boat(t, 0);
  boat(t, 1);
  for (let i = 0; i < 6; i++) koi(t, i);
  for (let i = 0; i < 3; i++) {
    const a = 0.17 * t + i * 2.3,
      u = sin(a) * 0.93,
      z = 1.1 + (i - 1) * 0.33,
      x = bank(1.1) + u * (width(1.1) + 0.94);
    person(
      x,
      g + 0.09 + 1.05 * (1 - u * u),
      z,
      cos(a) > 0 ? Math.PI / 2 : -Math.PI / 2,
      t * 5 + i,
      i,
      i === 0,
    );
  }
  for (const [i, x, z, dx, dz] of [
    [3, -6.2, 3.9, 1.45, -0.75],
    [4, 5.75, 2.25, 0.91, 0.61],
    [5, 7.65, -1.81, 0.77, -0.25],
  ]) {
    const a = t * 0.18 + i;
    person(
      x + dx * sin(a),
      g + 0.1,
      z + dz * sin(a),
      Math.atan2(dx * cos(a), dz * cos(a)),
      t * 4 + i,
      i,
      i === 4,
    );
  }
  person(-4.6, g + 0.3, -2.7, 0.7, t * 0.5, 2);
  person(6.65, g + 0.3, 4.36, -2, t * 0.62, 0);
  for (let i = 0; i < 4; i++) {
    const a = t * 0.17 + i * 0.38,
      x = sin(a) * 5 + i * 0.18,
      z = cos(a) * 4 - 2.1,
      y = 5.35 + 0.52 * sin(a * 2 + i);
    at(x, y, z, a + Math.PI / 2, () => {
      const flap = sin(t * 6 + i) * 0.16;
      for (const s of [-1, 1]) {
        tri(
          [0, 0, 0.11],
          [s * 0.19, 0.07 + flap, 0],
          [s * 0.39, 0.04 + flap * 1.1, -0.16],
          ink,
        );
        tri([0, 0, 0.11], [s * 0.19, 0.07 + flap, 0], [0, -0.01, -0.14], ink);
      }
    });
  }
  if (night > 0.25) {
    for (let i = 0; i < 18; i++) {
      const x = sin(i * 125.2) * 8,
        z = cos(i * 322.1) * 5 + sin(t * 0.39 + i) * 0.36,
        y = g + 0.3 + 0.6 * (1 + sin(i * 5 + t * 0.6));
      material = 2;
      ball(x, y, z, 0.032, 0.042, 0.032, "fff1a6", 5, 2);
      material = 0;
    }
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.043 + i * 0.25) % 1,
        x = -2.8 + i * 0.65 + sin(t * 0.2 + i) * 0.22,
        y = 1.5 + 5 * p,
        z = 4.8 - 0.36 * i;
      lantern(x, y, z, 0.56);
    }
  }
}
function main() {
  const r = renderer(canvas);
  buildGarden();
  quietCourt();
  const scenery = r.upload(mesh);
  r.bake(scenery);
  mesh = [];
  material = 3;
  quad(
    [-240, -1.15, -240],
    [-240, -1.15, 240],
    [240, -1.15, 240],
    [240, -1.15, -240],
    "d8d6c5",
  );
  material = 0;
  const floor = r.upload(mesh);
  mesh = [];
  let dynamic,
    last = 0,
    t = 0,
    lastDraw = -1,
    lastNight = false;
  function frame(now) {
    const dt = Math.min((now - (last || now)) / 1000, 0.08);
    last = now;
    if (!stopped) t += dt;
    const a = 1 - Math.exp(-11 * dt);
    for (const k of ["x", "y", "z", "angle", "pitch", "zoom"])
      cam[k] = mix(cam[k], target[k], a);
    night = mix(night, lighting === 2 ? 1 : 0, a * 0.55);
    dusk = mix(dusk, lighting === 1 ? 1 : 0, a * 0.55);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75),
      w = Math.max(1, Math.round(canvas.clientWidth * dpr)),
      h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const aspect = w / h,
      half = Math.max(9.55, 15.3 / aspect) / cam.zoom,
      center = [cam.x, cam.y, cam.z],
      eye = add(center, [
        36 * sin(cam.angle) * cos(cam.pitch),
        36 * sin(cam.pitch),
        36 * cos(cam.angle) * cos(cam.pitch),
      ]),
      vp = matmul(ortho(half * aspect, half, 1, 120), look(eye, center));
    if (!dynamic || t - lastDraw >= 1 / 35 || lastNight !== night > 0.25) {
      mesh = [];
      life(t, night);
      dynamic = r.upload(mesh, dynamic?.buffer, true);
      mesh = [];
      lastDraw = t;
      lastNight = night > 0.25;
    }
    r.render(vp, [floor, scenery, dynamic], t, night, dusk);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
try {
  main();
} catch (e) {
  document.getElementById("error").textContent = e.message;
  console.error(e);
}
