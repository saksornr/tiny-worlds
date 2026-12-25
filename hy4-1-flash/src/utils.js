import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2(x, y) {
  let h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return h - Math.floor(h);
}

export function noise2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy;
}

export function fbm(x, y, octaves = 4) {
  let v = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < octaves; i++) {
    v += amp * noise2(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return v;
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

export function gauss(x, z, cx, cz, rx, rz) {
  const dx = (x - cx) / rx, dz = (z - cz) / rz;
  return Math.exp(-(dx * dx + dz * dz));
}

export function setShadow(obj, cast = true, receive = true) {
  obj.traverse((c) => {
    if (c.isMesh) {
      c.castShadow = cast;
      c.receiveShadow = receive;
    }
  });
  return obj;
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function canvasTexture(canvas, { repeat = [1, 1], srgb = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Tapered organic tube along a list of Vector3 points. */
export function organicTube(points, rStart, rEnd, radialSegments = 6, color = 0x5c4634) {
  const curve = new THREE.CatmullRomCurve3(points);
  const steps = Math.max(8, points.length * 5);
  const frames = curve.computeFrenetFrames(steps, false);
  const positions = [], normals = [], uvs = [], indices = [];
  const P = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    curve.getPointAt(t, P);
    const r = lerp(rStart, rEnd, t) * (1 + 0.06 * Math.sin(t * 21));
    const N = frames.normals[i], B = frames.binormals[i];
    for (let j = 0; j <= radialSegments; j++) {
      const a = (j / radialSegments) * Math.PI * 2;
      const nx = Math.cos(a) * N.x + Math.sin(a) * B.x;
      const ny = Math.cos(a) * N.y + Math.sin(a) * B.y;
      const nz = Math.cos(a) * N.z + Math.sin(a) * B.z;
      positions.push(P.x + nx * r, P.y + ny * r, P.z + nz * r);
      normals.push(nx, ny, nz);
      uvs.push(j / radialSegments, t);
    }
  }
  const stride = radialSegments + 1;
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j, b = a + stride;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true }));
}

/**
 * Chinese sweeping roof surface: concave slope with upturned corners (飞檐).
 * w, d are half-extents of the eaves; h is roof height from eaves to ridge.
 */
export function createRoofGeometry(w, d, h, { cornerLift = 0.38, ridgeRatio = 0.42, seg = 18 } = {}) {
  const positions = [], uvs = [], indices = [];
  const ridgeW = w * ridgeRatio;
  const ridgeD = d * ridgeRatio;
  for (let iz = 0; iz <= seg; iz++) {
    const vz = iz / seg; // 0..1 from -d to +d
    for (let ix = 0; ix <= seg; ix++) {
      const vx = ix / seg;
      const x = (vx * 2 - 1) * w;
      const z = (vz * 2 - 1) * d;
      const ax = Math.abs(x) / w, az = Math.abs(z) / d;
      // Hip roof: height based on Chebyshev-ish distance from edge toward central ridge
      const rx = 1 - Math.max(0, (ax - ridgeRatio) / (1 - ridgeRatio));
      const rz = 1 - Math.max(0, (az - ridgeRatio) / (1 - ridgeRatio));
      const rise = Math.min(rx, rz);
      // Concave curve: gentle near eaves, steeper near ridge
      let y = h * Math.pow(rise, 1.35);
      // Corner upturn: strongest where both |x| and |z| approach the corner
      const corner = Math.pow(ax * az, 2.4);
      y += cornerLift * corner;
      // Slight upward curl along all eave edges
      const edgeCurl = 0.07 * (Math.pow(ax, 5) + Math.pow(az, 5));
      y += edgeCurl;
      positions.push(x, y, z);
      uvs.push(vx * 2.4, vz * 2.4);
    }
  }
  const stride = seg + 1;
  for (let iz = 0; iz < seg; iz++) {
    for (let ix = 0; ix < seg; ix++) {
      const a = iz * stride + ix, b = a + stride;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  // Roof is an upper shell; render both sides so undersides of upturned eaves look solid
  return geo;
}

/** Curved ridge or hip beam with upturned tips. */
export function roofHipBeam(x0, z0, x1, z1, h, lift = 0.4, radius = 0.032, material) {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = lerp(x0, x1, t), z = lerp(z0, z1, t);
    const y = h * Math.pow(1 - t, 1.35) + lift * Math.pow(t, 3);
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 16, radius, 5, false), material);
}

export function instanced(geo, mat, transforms, { castShadow = false, receiveShadow = false } = {}) {
  const mesh = new THREE.InstancedMesh(geo, mat, transforms.length);
  const dummy = new THREE.Object3D();
  transforms.forEach((tr, i) => {
    dummy.position.set(tr.x || 0, tr.y || 0, tr.z || 0);
    dummy.rotation.set(tr.rx || 0, tr.ry || 0, tr.rz || 0);
    dummy.scale.set(tr.sx ?? 1, tr.sy ?? 1, tr.sz ?? 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (tr.color) mesh.setColorAt(i, new THREE.Color(tr.color));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

/** Skip shadow-casting for tiny details to keep the shadow pass light. */
export function trimShadows(root, minRadius = 0.14) {
  let trimmed = 0;
  root.traverse((o) => {
    if (!o.isMesh || !o.castShadow || o.isInstancedMesh) return;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    const r = o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.y, o.scale.z);
    if (r < minRadius) { o.castShadow = false; trimmed++; }
  });
  return trimmed;
}

/** Guard against degenerate zero-area triangles producing NaN normals (which poison bloom). */
export function sanitizeNormals(root) {
  let fixed = 0;
  root.traverse((o) => {
    if (!o.geometry) return;
    const n = o.geometry.attributes.normal;
    if (!n) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < n.count; i++) {
      const nx = n.getX(i), ny = n.getY(i), nz = n.getZ(i);
      if (!Number.isFinite(nx + ny + nz) || (nx * nx + ny * ny + nz * nz) < 1e-8) {
        const px = p ? p.getX(i) : 0, py = p ? p.getY(i) : 0, pz = p ? p.getZ(i) : 0;
        const l = Math.hypot(px, py, pz) || 1;
        n.setXYZ(i, px / l, Math.abs(py) / l + 0.5, pz / l);
        fixed++;
      }
    }
    if (fixed) n.needsUpdate = true;
  });
  return fixed;
}

/** Radial soft glow texture shared by lantern halos and fireflies. */
let _glowTex = null;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,250,230,1)');
  g.addColorStop(0.18, 'rgba(255,216,140,0.85)');
  g.addColorStop(0.45, 'rgba(255,160,70,0.32)');
  g.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  _glowTex = canvasTexture(c, { srgb: true });
  return _glowTex;
}

export function glowSprite(scale = 0.8, color = 0xffbb66, opacity = 0.65) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(),
    color,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const s = new THREE.Sprite(mat);
  s.scale.set(scale, scale, 1);
  s.userData.baseOpacity = opacity;
  return s;
}

/** Hand-drawn seal stamp "南北阁" on a vermilion square, for HUD & loading. */
export function drawSeal(canvas) {
  const ctx = canvas.getContext('2d');
  const S = canvas.width;
  ctx.clearRect(0, 0, S, S);
  // Vermilion base with subtle paper grain
  ctx.fillStyle = '#b4382a';
  ctx.fillRect(0, 0, S, S);
  const rnd = mulberry32(91);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,235,210,0.055)' : 'rgba(40,10,8,0.075)';
    ctx.fillRect(rnd() * S, rnd() * S, 1.5, 1.5);
  }
  ctx.strokeStyle = 'rgba(255,240,216,0.86)';
  ctx.lineWidth = S * 0.034;
  ctx.strokeRect(S * 0.09, S * 0.09, S * 0.82, S * 0.82);
  // Stylized seal-script strokes suggesting 南 / 北 / 阁 in a 2-column arrangement
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#fff2dd';
  ctx.lineWidth = S * 0.052;
  const line = (x1, y1, x2, y2) => {
    ctx.beginPath(); ctx.moveTo(x1 * S, y1 * S); ctx.lineTo(x2 * S, y2 * S); ctx.stroke();
  };
  // Left column: 南
  line(0.22, 0.20, 0.47, 0.20);
  line(0.34, 0.20, 0.34, 0.30);
  line(0.21, 0.32, 0.48, 0.32);
  line(0.23, 0.32, 0.23, 0.52);
  line(0.46, 0.32, 0.46, 0.52);
  line(0.24, 0.43, 0.45, 0.43);
  line(0.34, 0.32, 0.34, 0.53);
  line(0.28, 0.53, 0.40, 0.53);
  line(0.34, 0.53, 0.34, 0.80);
  line(0.23, 0.63, 0.45, 0.63);
  line(0.23, 0.63, 0.23, 0.78);
  line(0.45, 0.63, 0.45, 0.78);
  // Right column: 北 + 阁 stylized
  line(0.58, 0.20, 0.58, 0.47);
  line(0.58, 0.33, 0.72, 0.33);
  line(0.58, 0.47, 0.70, 0.43);
  line(0.80, 0.20, 0.80, 0.47);
  line(0.72, 0.31, 0.80, 0.31);
  line(0.72, 0.47, 0.80, 0.47);
  // 阁 simplified below
  line(0.56, 0.58, 0.82, 0.58);
  line(0.58, 0.65, 0.80, 0.65);
  line(0.59, 0.65, 0.59, 0.80);
  line(0.79, 0.65, 0.79, 0.80);
  line(0.59, 0.80, 0.79, 0.80);
  line(0.69, 0.65, 0.69, 0.80);
  line(0.62, 0.72, 0.66, 0.72);
  line(0.72, 0.72, 0.76, 0.72);
}
