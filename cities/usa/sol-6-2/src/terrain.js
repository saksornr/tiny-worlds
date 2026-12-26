import * as THREE from 'three';
import { roundedRectangle, seededRandom, sign } from './model.js';

export const coast = [
  [-59, 33], [-58, 22], [-55, 14], [-58, 8], [-59, 1], [-54, -8], [-48, -11],
  [-42, -13], [-35, -16], [-29, -16], [-23, -13], [-16, -15], [-10, -17],
  [-3, -14], [4, -13], [11, -16], [18, -15], [23, -13], [29, -12], [35, -9],
  [41, -4], [45, 4], [47, 13], [46, 23], [48, 31], [45, 39], [33, 42],
  [21, 41], [9, 43], [-6, 42], [-20, 43], [-36, 41], [-50, 40], [-56, 38],
];

export const marin = [
  [-60, -46], [-59, -38], [-56, -35], [-51, -35], [-48, -37], [-42, -38],
  [-36, -42], [-34, -46],
];

export const alcatraz = [[4, -30], [5, -34], [9, -37], [15, -37], [19, -34], [18, -31], [14, -28], [7, -28]];

function coastDistance(x, z, outline) {
  let nearest = Infinity;
  for (let i = 0; i < outline.length; i++) {
    const [ax, az] = outline[i];
    const [bx, bz] = outline[(i + 1) % outline.length];
    const dx = bx - ax;
    const dz = bz - az;
    const t = THREE.MathUtils.clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1);
    nearest = Math.min(nearest, (x - ax - dx * t) ** 2 + (z - az - dz * t) ** 2);
  }
  return Math.sqrt(nearest);
}

export function landHeight(x, z) {
  const hill = (cx, cz, rx, rz, rise) => rise * Math.exp(-(((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2));
  const taper = THREE.MathUtils.smoothstep(coastDistance(x, z, coast), 0, 17);
  return 0.77 + taper * (
    0.32 + hill(-18, 1, 18, 17, 5.3) + hill(15, -4, 10, 10, 4.7)
    + hill(-7, 27, 15, 13, 2.65) + hill(-48, 10, 15, 25, 1.55)
    + 0.14 * Math.sin(x * 0.27 + z * 0.22)
  );
}

export function marinHeight(x, z) {
  return 0.65 + Math.min(1, coastDistance(x, z, marin) / 4) * (2.5 + 1.45 * Math.sin((x + 60) * 0.142));
}

export function islandHeight(x, z) {
  return 0.78 + 2.7 * Math.min(1, coastDistance(x, z, alcatraz) / 4);
}

function clip(points, axis, value, side) {
  const result = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const insideA = side * (a[axis] - value) >= 0;
    const insideB = side * (b[axis] - value) >= 0;
    if (insideA) result.push(a);
    if (insideA !== insideB) {
      const t = (value - a[axis]) / (b[axis] - a[axis]);
      result.push([THREE.MathUtils.lerp(a[0], b[0], t), THREE.MathUtils.lerp(a[1], b[1], t)]);
    }
  }
  return result;
}

function landSurface(model, outline, elevation, tint) {
  const positions = [];
  const colors = [];
  const random = seededRandom(167);
  const base = new THREE.Color(tint);
  function triangle(points, shade) {
    for (const [x, z] of points) {
      positions.push(x, elevation(x, z), z);
      const light = shade + 0.025 * Math.sin(x * 0.29) * Math.cos(z * 0.33);
      colors.push(base.r * light, base.g * light, base.b * light);
    }
  }

  const step = 1.35;
  const xs = outline.map(point => point[0]);
  const zs = outline.map(point => point[1]);
  for (let x = Math.floor(Math.min(...xs)); x < Math.max(...xs); x += step) {
    let column = clip(outline, 0, x, 1);
    column = clip(column, 0, x + step, -1);
    for (let z = Math.floor(Math.min(...zs)); z < Math.max(...zs); z += step) {
      let cell = clip(column, 1, z, 1);
      cell = clip(cell, 1, z + step, -1);
      if (cell.length < 3) continue;
      const shade = 0.962 + random() * 0.076;
      for (let i = 1; i < cell.length - 1; i++) triangle([cell[0], cell[i], cell[i + 1]], shade);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  model.mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }));

  const faces = [];
  const faceColors = [];
  const layers = [[0, '#9b875f'], [0.32, '#d5bb83'], [0.7, '#bfab77'], [1, '#a89666']];
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i];
    const b = outline[(i + 1) % outline.length];
    const count = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2);
    for (let j = 0; j < count; j++) {
      const point = t => [THREE.MathUtils.lerp(a[0], b[0], t), THREE.MathUtils.lerp(a[1], b[1], t)];
      const [p, q] = [point(j / count), point((j + 1) / count)];
      for (let k = 0; k < layers.length - 1; k++) {
        const height = ([x,z], t) => THREE.MathUtils.lerp(-0.28, elevation(x,z), t);
        const [s, color] = layers[k];
        const [t] = layers[k + 1];
        faces.push(p[0], height(p,s), p[1], q[0], height(q,s), q[1], q[0], height(q,t), q[1],
          p[0], height(p,s), p[1], q[0], height(q,t), q[1], p[0], height(p,t), p[1]);
        const c = new THREE.Color(color).multiplyScalar(0.88 + random() * 0.21);
        for (let f = 0; f < 6; f++) faceColors.push(c.r, c.g, c.b);
      }
    }
  }
  const cliff = new THREE.BufferGeometry();
  cliff.setAttribute('position', new THREE.Float32BufferAttribute(faces, 3));
  cliff.setAttribute('color', new THREE.Float32BufferAttribute(faceColors, 3));
  cliff.computeVertexNormals();
  model.mesh(cliff, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }));
}

export function strip(model, points, width, color, elevation, lift = 0.09) {
  const positions = [];
  const indices = [];
  const uv = [];
  const path = points.map(point => new THREE.Vector2(...point));
  path.forEach((point, index) => {
    const tangent = path[Math.min(index + 1, path.length - 1)].clone().sub(path[Math.max(0, index - 1)]).normalize();
    const normal = new THREE.Vector2(-tangent.y, tangent.x);
    for (const side of [-1, 1]) {
      const x = point.x + normal.x * width * side / 2;
      const z = point.y + normal.y * width * side / 2;
      positions.push(x, elevation(x, z) + lift, z);
      uv.push((side + 1) / 2, index);
    }
    const a = index * 2;
    if (index > 0) indices.push(a - 2, a - 1, a, a - 1, a + 1, a);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  model.surface(geometry, color);
}

export function between(x1, z1, x2, z2, spacing = 0.8) {
  const parts = Math.ceil(Math.hypot(x2 - x1, z2 - z1) / spacing);
  return Array.from({ length: parts + 1 }, (_, index) => [
    THREE.MathUtils.lerp(x1, x2, index / parts),
    THREE.MathUtils.lerp(z1, z2, index / parts),
  ]);
}

export function buildTerrain(root, model) {
  function tray(w, d, radius, bottom, depth, bevel, color) {
    const geometry = new THREE.ExtrudeGeometry(roundedRectangle(w, d, radius), {
      depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 12, steps: 1,
    }).rotateX(-Math.PI / 2);
    const object = model.mesh(geometry, color);
    object.position.y = bottom;
  }
  tray(126, 97, 6.5, -3.55, 2.75, 0.55, '#284b4d');
  tray(125.5, 96.5, 6.4, -3.56, 0.21, 0.24, '#bc8a53');
  tray(125, 96, 6.5, -0.77, 0.45, 0.25, '#467276');

  const plaque = sign('SAN FRANCISCO', 15.4, 1.9, { background: '#caa36a', foreground: '#2b3d39', size: 55, border: true });
  plaque.position.set(-24, -1.85, 49.08);
  root.add(plaque);

  landSurface(model, coast, landHeight, '#91a86a');
  landSurface(model, marin, marinHeight, '#9da463');
  landSurface(model, alcatraz, islandHeight, '#a9a271');

  const water = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      deep: { value: new THREE.Color('#287e8c') },
      shallow: { value: new THREE.Color('#6db9b0') },
      shine: { value: new THREE.Color('#b3d6b9') },
      lamps: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 positionXZ;
      void main() {
        positionXZ = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 positionXZ;
      uniform float time;
      uniform vec3 deep;
      uniform vec3 shallow;
      uniform vec3 shine;
      uniform float lamps;
      float rand(vec2 n) {
        return fract(sin(dot(n, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 v) {
        vec2 a = floor(v);
        vec2 f = fract(v);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(rand(a), rand(a + vec2(1,0)), f.x),
          mix(rand(a + vec2(0,1)), rand(a + vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = positionXZ;
        float drift = noise(p * 0.088 + vec2(time * 0.039,0.));
        float swell = 0.26 + 0.47 * drift + 0.094 * sin(p.x * .15 + p.y * .16 + time * .22);
        float crosswind = noise(p * vec2(.28,.21) + vec2(time * .062,.73));
        float line = p.y * 2.55 + p.x * .55 + crosswind * 3.3 + drift * 3.6 + time * .96;
        float wave = pow(0.5 + 0.5 * sin(line), 16.0);
        float breakup = noise(p * vec2(1.13,.52) + vec2(-time * .34,time * .13));
        float ripples = pow(0.5 + 0.5 * sin(line * 1.51 + crosswind), 7.0) * breakup;
        float grain = rand(floor(p * 48.0)) * 0.015;
        vec3 color = mix(deep, shallow, swell + grain);
        color = mix(color, shine, wave * smoothstep(.33,.80,breakup) * .54 + ripples * .07);
        float dock = exp(-length((p-vec2(46.,11.))*vec2(.23,.13)));
        float bridge = exp(-length((p-vec2(-46.,-24.))*vec2(.2,.1)));
        color += vec3(.26,.12,.029) * (dock + bridge * .58) * lamps * (.09 + wave * breakup);
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const surface = model.mesh(new THREE.ShapeGeometry(roundedRectangle(124.8, 95.8, 6.6), 20).rotateX(-Math.PI / 2), water, false);
  surface.position.y = 0.035;

  const random = seededRandom(23);
  const surf = new THREE.MeshBasicMaterial({ color: '#bce0cf', transparent: true, opacity: 0.46, depthWrite: false });
  for (const outline of [coast, marin, alcatraz]) {
    for (let i = 0; i < outline.length; i++) {
      const [ax, az] = outline[i];
      const [bx, bz] = outline[(i + 1) % outline.length];
      const length = Math.hypot(bx - ax, bz - az);
      const side = outline === marin ? 1 : -1;
      const nx = (az - bz) / length * side;
      const nz = (bx - ax) / length * side;
      for (let j = 0; j < length; j += 0.8 + random() * 0.85) {
        const offset = 0.13 + random() * 1.05;
        const x = ax + (bx - ax) * j / length + nx * offset;
        const z = az + (bz - az) * j / length + nz * offset;
        if (Math.abs(x) > 61 || Math.abs(z) > 47) continue;
        model.stamp('ball', surf, x, 0.10, z, 0.65 + random() * 1.2, 0.025, 0.028 + random() * 0.07, 0, -Math.atan2(bz - az, bx - ax), 0, false);
      }
    }
  }

  const contact = new THREE.Mesh(new THREE.PlaneGeometry(160, 122), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { tint: { value: new THREE.Color('#334b48') } },
    vertexShader: 'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 v; uniform vec3 tint; void main(){vec2 p=abs(v-.5);vec2 q=max(p-vec2(.345,.337),0.);float a=(1.-smoothstep(.005,.14,length(q*vec2(1.,.95))))*.31;gl_FragColor=vec4(tint,a); #include <colorspace_fragment>\n}'.replace('; #include', ';\n#include'),
  }));
  contact.rotation.x = -Math.PI / 2;
  contact.position.set(1.3, -4.2, 2.2);
  root.add(contact);
  return { water, surf };
}
