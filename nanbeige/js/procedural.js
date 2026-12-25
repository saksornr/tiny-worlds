import * as THREE from 'three';

/* -------------------------------------------------------------------------
   Procedural helpers & materials
------------------------------------------------------------------------- */

export function makeCanvasTexture(width, height, draw, { repeat = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  return texture;
}

export function makeStoneTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#a9a08d';
    ctx.fillRect(0, 0, w, h);

    // Broad stone slabs
    for (let i = 0; i < 32; i++) {
      const x = (i * 17.3) % w;
      const y = ((i * 29.7) % h);
      const size = 34 + ((i * 13) % 46);
      const shade = 120 + ((i * 7) % 48);
      ctx.fillStyle = `rgb(${shade}, ${shade - 6}, ${shade - 20})`;
      ctx.beginPath();
      ctx.roundRect(x, y, size, size * 0.78, [6, 6, 12, 12]);
      ctx.fill();
      ctx.strokeStyle = 'rgba(72, 66, 55, 0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // subtle mineral veins
      ctx.strokeStyle = 'rgba(86, 79, 63, 0.08)';
      ctx.beginPath();
      ctx.moveTo(x + size * 0.2, y + size * 0.2);
      ctx.lineTo(x + size * 0.8, y + size * 0.6);
      ctx.stroke();
    }

    // fine grain
    for (let i = 0; i < 1800; i++) {
      const px = Math.random() * w;
      const py = Math.random() * h;
      ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '230,220,195' : '60,58,48'}, ${Math.random() * 0.08})`;
      ctx.fillRect(px, py, 1 + Math.random() * 2, 1 + Math.random() * 1.5);
    }
  });
}

export function makeGroundTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#3f6b4d';
    ctx.fillRect(0, 0, w, h);

    // mossy earth patches
    for (let i = 0; i < 240; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 6 + Math.random() * 30;
      const shade = 45 + Math.random() * 40;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, `rgba(${shade}, ${shade + 18}, ${shade * 0.65}, 0.38)`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // tiny earth speckles
    for (let i = 0; i < 6000; i++) {
      ctx.fillStyle = `rgba(${Math.random() > 0.4 ? '255,240,190' : '40,70,45'}, ${Math.random() * 0.18})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
  });
}

export function makeWaterGlowTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.12, 'rgba(255,224,151,0.95)');
    g.addColorStop(0.35, 'rgba(255,184,75,0.35)');
    g.addColorStop(1, 'rgba(255,160,50,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

function stoneMaterial(color = 0xb9b09a, roughness = 0.9, map = null) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.03,
    map,
    flatShading: false
  });
}

function createCurvedRoof(width, depth, rise, eaveDrop = 0.7, options = {}) {
  const segX = options.segments || 26;
  const segZ = options.segments || 18;
  const positions = [];
  const indices = [];
  const uvs = [];

  for (let iz = 0; iz <= segZ; iz++) {
    const z = (iz / segZ - 0.5) * depth;
    for (let ix = 0; ix <= segX; ix++) {
      const x = (ix / segX - 0.5) * width;
      const nx = x / (width * 0.5);
      const nz = z / (depth * 0.5);
      const curve = Math.cos(nx * Math.PI * 0.5) * Math.cos(nz * Math.PI * 0.5);
      const y = rise * curve - eaveDrop + 0.08;
      positions.push(x, y, z);
      uvs.push(ix / segX, iz / segZ);
    }
  }

  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + 1;
      const c = a + segX + 1;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const roofMaterial = new THREE.MeshStandardMaterial({
    color: options.color ?? 0x9c3f38,
    roughness: 0.62,
    metalness: 0.05,
    side: THREE.DoubleSide,
    emissive: options.emissive ?? 0x1a0b08,
    emissiveIntensity: 0.08
  });

  const roof = new THREE.Mesh(geometry, roofMaterial);
  roof.name = 'curved-roof';
  roof.castShadow = true;
  roof.receiveShadow = true;
  return roof;
}

export function createPavilion(scale = 1, name = 'pavilion') {
  const group = new THREE.Group();
  group.name = name;
  group.userData = { type: 'pavilion', name };

  const s = scale;
  const red = new THREE.MeshStandardMaterial({ color: 0xa83e36, roughness: 0.62, metalness: 0.02 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd6a94a, roughness: 0.32, metalness: 0.72 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x3b2b22, roughness: 0.8 });

  // Pavilion deck / veranda
  const deck = new THREE.Mesh(new THREE.BoxGeometry(9.2 * s, 0.45 * s, 5.4 * s), stoneMaterial(0x8d8a78, 0.92));
  deck.position.y = 0.22 * s;
  deck.receiveShadow = true;
  group.add(deck);

  // red columns
  const columnPositions = [
    [-3.7 * s, 0.9 * s, -1.8 * s],
    [3.7 * s, 0.9 * s, -1.8 * s],
    [-3.7 * s, 0.9 * s, 1.8 * s],
    [3.7 * s, 0.9 * s, 1.8 * s]
  ];
  columnPositions.forEach(([x, z]) => {
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.19 * s, 0.23 * s, 3.1 * s, 8), red);
    column.position.set(x, 1.85 * s, z);
    column.castShadow = true;
    group.add(column);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.2 * s, 0.18 * s, 8), gold);
    cap.position.set(x, 3.34 * s, z);
    group.add(cap);
  });

  // beams
  const beamGeo = new THREE.BoxGeometry(8.2 * s, 0.16 * s, 0.18 * s);
  [-0.7 * s, 1.6 * s].forEach((y) => {
    const beam = new THREE.Mesh(beamGeo, gold);
    beam.position.set(0, y, -1.5 * s);
    group.add(beam);
  });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.18 * s, 0.16 * s, 5.0 * s), gold);
  beam.position.set(0, 1.6 * s, 0);
  group.add(beam);

  // Outer curved roof
  const roof1 = createCurvedRoof(9.8 * s, 6.2 * s, 2.5 * s, 0.9 * s, { color: 0x9d3d36 });
  roof1.position.set(0, 3.3 * s, 0);
  group.add(roof1);

  // Upper tier
  const roof2 = createCurvedRoof(6.2 * s, 4.4 * s, 1.55 * s, 0.65 * s, { color: 0xa94239 });
  roof2.position.set(0, 5.1 * s, 0);
  group.add(roof2);

  // roof ridge ornaments
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * s, 0.08 * s, 2.8 * s, 6), gold);
  ridge.rotation.x = Math.PI / 2;
  ridge.position.set(0, 3.86 * s, 0);
  group.add(ridge);

  // Lattice decorative screens
  const screenMat = new THREE.MeshStandardMaterial({ color: 0xd8c79b, roughness: 0.7 });
  [-1.2 * s, 1.2 * s].forEach((x) => {
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.12 * s, 1.8 * s, 3.2 * s), screenMat);
    screen.position.set(x, 2.7 * s, 0);
    group.add(screen);
  });

  // Hanging lanterns from eaves
  const lanternCount = 4;
  for (let i = 0; i < lanternCount; i++) {
    const lx = (i - (lanternCount - 1) / 2) * 2.5 * s;
    const lz = 2.5 * s;
    const lantern = createLantern(lx, 3.1 * s, lz, s, 0.9);
    group.add(lantern.group);
  }

  // Stone foundation ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.0 * s, 0.12 * s, 6, 36), stoneMaterial(0x777266, 0.95));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.04 * s;
  group.add(ring);

  group.userData.lanternCount = lanternCount;
  return group;
}

/* -------------------------------------------------------------------------
   Pond, water, koi & decorative water features
------------------------------------------------------------------------- */

export const waterUniforms = {
  uTime: { value: 0 },
  uDeep: { value: new THREE.Color(0x123d3d) },
  uShallow: { value: new THREE.Color(0x3f8a82) },
  uSunColor: { value: new THREE.Color(0xffd9a0) }
};

function createWaterMaterial(customDeep = true) {
  return new THREE.ShaderMaterial({
    uniforms: { ...waterUniforms },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPosition;
      varying vec2 vUv;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSunColor;
      varying vec3 vWorldPosition;
      varying vec2 vUv;

      float rippleField(vec2 p, float t) {
        return sin(dot(p, vec2(1.7, 2.3)) + t * 1.45) * 0.55
             + sin(dot(p, vec2(-2.1, 1.2)) + t * 1.1) * 0.32
             + sin(dot(p, vec2(0.8, -3.4)) + t * 1.9) * 0.18;
      }

      void main() {
        float ripple = rippleField(vWorldPosition.xz, uTime);
        float shimmer = ripple * 0.5 + 0.5;
        vec3 color = mix(uDeep, uShallow, smoothstep(-0.55, 0.9, shimmer));
        color += uSunColor * pow(abs(ripple), 4.0) * 0.18;

        // gentle glints across the water
        float sparkle = smoothstep(0.72, 1.0, sin(vWorldPosition.x * 7.0 + uTime * 3.0) * sin(vWorldPosition.z * 5.5 - uTime * 2.1));
        color += uSunColor * sparkle * 0.38;

        // inner depth fade toward the shoreline
        float depthFade = smoothstep(1.6, 3.4, length(vWorldPosition.xz));
        color *= depthFade;

        gl_FragColor = vec4(color, 0.9);
      }
    `
  });
}

export function createPond(radius = 9.2, x = 0, z = -4.2, koiCount = 7) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.name = 'koi-pond';

  const waterGeo = new THREE.CircleGeometry(radius * 0.98, 72);
  const water = new THREE.Mesh(waterGeo, createWaterMaterial());
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.10;
  group.add(water);

  // irregular stone rim
  const rimCount = 34;
  const rimMat = stoneMaterial(0x9b9685, 0.95);
  for (let i = 0; i < rimCount; i++) {
    const angle = (i / rimCount) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.28, 0.75), rimMat);
    stone.position.set(
      Math.cos(angle) * (radius + 0.55),
      0.08,
      Math.sin(angle) * (radius + 0.55)
    );
    stone.rotation.y = -angle + Math.PI / 4;
    stone.castShadow = true;
    stone.receiveShadow = true;
    group.add(stone);
  }

  // lotus pads and flowers
  const lotusMat = new THREE.MeshStandardMaterial({ color: 0x4e9c5a, roughness: 0.65 });
  const flowerMats = [
    new THREE.MeshStandardMaterial({ color: 0xf5a7c2, emissive: 0x8a1f3a, emissiveIntensity: 0.2 }),
    new THREE.MeshStandardMaterial({ color: 0xffd7a1, emissive: 0xff8a2a, emissiveIntensity: 0.18 }),
    new THREE.MeshStandardMaterial({ color: 0xd9f0d8, emissive: 0x2d7a68, emissiveIntensity: 0.22 })
  ];
  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2 + 0.3;
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.5 + (i % 3) * 0.18, 12), lotusMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(
      Math.cos(angle) * (radius * 0.56),
      0.16,
      Math.sin(angle) * (radius * 0.56)
    );
    group.add(pad);

    const flower = new THREE.Group();
    const petalShape = new THREE.SphereGeometry(0.22, 8, 6);
    for (let p = 0; p < 5; p++) {
      const petal = new THREE.Mesh(petalShape, flowerMats[i % flowerMats.length]);
      const a = (p / 5) * Math.PI * 2;
      petal.position.set(Math.cos(a) * 0.13, 0.25, Math.sin(a) * 0.13);
      petal.scale.set(0.5, 0.9, 0.5);
      flower.add(petal);
    }
    flower.position.copy(pad.position);
    flower.position.y = 0.36;
    group.add(flower);
  }

  // Koi fish
  const school = [];
  for (let i = 0; i < koiCount; i++) {
    const swimmer = createKoi(i, radius * 0.62);
    const koi = swimmer.group;
    koi.scale.setScalar(0.7 + (i % 3) * 0.12);
    group.add(koi);
    koi.userData.koiIndex = i;
    koi.userData.speed = 0.18 + (i % 4) * 0.04;
    koi.userData.phase = Math.random() * Math.PI * 2;
    koi.userData.pathOffset = Math.random() * Math.PI * 2;
    koi.userData.depth = 0.15 + Math.random() * 0.45;
    koi.userData.dir = Math.random() > 0.5 ? 1 : -1;
    koi.userData.baseY = 0.22;
    koi.userData.swayPhase = Math.random() * Math.PI * 2;
    koi.userData.targetColor = i % 2 === 0 ? 0xff7b6d : 0x7fc8b2;
    koi.userData.color = new THREE.Color(koi.userData.targetColor);
    koi.userData.wobble = new THREE.Vector3();
    school.push(swimmer);
  }

  group.userData.koi = school;
  return group;
}

function createKoi(index, radius) {
  const group = new THREE.Group();
  const color = new THREE.Color(index % 2 === 0 ? 0xff7b6d : 0x7fc8b2);
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.08 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xf6e5c8, roughness: 0.4 });
  const tailMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.08 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), bodyMat);
  body.scale.set(1.55, 0.55, 0.9);
  body.castShadow = true;
  group.add(body);

  const tailShape = new THREE.Shape();
  tailShape.moveTo(0.0, 0.12);
  tailShape.quadraticCurveTo(-0.58, 0.42, -0.58, 0.28);
  tailShape.lineTo(-0.34, 0.04);
  tailShape.lineTo(-0.46, -0.08);
  tailShape.closePath();
  const tail = new THREE.Mesh(new THREE.ShapeGeometry(tailShape), tailMat);
  tail.position.set(-0.55, 0.1, 0);
  tail.rotation.z = -Math.PI / 2;
  tail.scale.set(1, 1, 0.7);
  group.add(tail);

  const fin = new THREE.Mesh(new THREE.CircleGeometry(0.17, 8), tailMat);
  fin.position.set(-0.38, -0.28, 0.05);
  fin.rotation.x = -0.9;

  // eyes on the koi
  const eyeGeo = new THREE.SphereGeometry(0.045, 6, 6);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1412, roughness: 0.3 });
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.13, 0.1, 0.18);
  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeR.position.set(0.13, 0.1, 0.18);
  group.add(eyeL, eyeR);

  // Gentle swimming path and tail animation, driven by world.update.
  const koi = group;
  koi.userData.baseRadius = radius;
  koi.userData.angleOffset = index;
  koi.userData.body = body;
  koi.userData.tailMat = tail;

  return { group, update(dt, breeze, time) {
    const angle = koi.userData.angleOffset + time * koi.userData.speed * koi.userData.dir;
    const radius = koi.userData.baseRadius * (0.82 + Math.sin(time * 0.7 + koi.userData.phase) * 0.06);
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius * 0.62;
    group.position.set(x, koi.userData.baseY + Math.sin(time * 2.3 + koi.userData.phase) * 0.025, z);
    group.rotation.y = -angle + (koi.userData.dir > 0 ? 0 : Math.PI);
    group.rotation.z = Math.sin(time * 1.7 + koi.userData.phase) * 0.08 * breeze;
    group.userData.tailMat.rotation.z = Math.sin(time * 5.2 + koi.userData.phase) * 0.25;
    group.userData.body.rotation.y = Math.sin(time * 3.1 + koi.userData.phase) * 0.22;
    group.userData.wobble.set(Math.sin(time * 1.3) * 0.035, Math.cos(time * 0.9) * 0.02, 0);
    group.position.x += group.userData.wobble.x;
    group.position.z += group.userData.wobble.z;
  }};
}

/* -------------------------------------------------------------------------
   Bridges, stone paths & decorative garden elements
------------------------------------------------------------------------- */

export function createStonePath(points, width = 1.4, textureRepeat = 4) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);
  const segments = Math.max(24, points.length * 3);
  const positions = [];
  const uvs = [];
  const indices = [];
  const left = [];
  const right = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize().multiplyScalar(width * 0.5);
    left.push(p.clone().add(side));
    right.push(p.clone().sub(side));

    positions.push(p.x - side.x, p.y + 0.06, p.z - side.z);
    positions.push(p.x + side.x, p.y + 0.06, p.z + side.z);
    uvs.push(t, 0);
    uvs.push(t, 1);
  }

  for (let i = 0; i < left.length - 1; i++) {
    const a = i * 2;
    indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const pathMat = new THREE.MeshStandardMaterial({
    map: makeStoneTexture(),
    color: 0xc8c0a8,
    roughness: 0.94,
    metalness: 0.02,
    transparent: false
  });

  const path = new THREE.Mesh(geometry, pathMat);
  path.receiveShadow = true;
  return path;
}

export function createCurvedBridge(start, end, arcHeight = 2.6, width = 2.4) {
  const group = new THREE.Group();
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(...start),
    new THREE.Vector3((start[0] + end[0]) / 2, arcHeight * 0.45, (start[2] + end[2]) / 2),
    new THREE.Vector3(...end)
  );

  const segments = 48;
  const positions = [];
  const indices = [];
  const uvs = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    positions.push(
      p.x + side.x * width,
      p.y + 0.15,
      p.z + side.z * width
    );
    positions.push(
      p.x - side.x * width,
      p.y + 0.15,
      p.z - side.z * width
    );
    uvs.push(t, 0, t, 1);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const deckMat = new THREE.MeshStandardMaterial({ color: 0x8d4b36, roughness: 0.66, metalness: 0.02 });
  const deck = new THREE.Mesh(geo, deckMat);
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);

  // Railings with posts and curved top rail
  const railMat = new THREE.MeshStandardMaterial({ color: 0xc7a25a, roughness: 0.5 });
  const railHeight = 1.15;
  for (const side of [-1, 1]) {
    const railPoints = [];
    for (let i = 0; i <= 10; i++) {
      const p = curve.getPointAt(i / 10);
      railPoints.push(new THREE.Vector3(p.x + side * width * 0.48, p.y + railHeight, p.z + side * width * 0.48));
    }
    const railCurve = new THREE.CatmullRomCurve3(railPoints);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 24, 0.055, 5, false), railMat);
    group.add(rail);

    for (let i = 0; i <= 7; i++) {
      const p = curve.getPointAt(i / 7);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, railHeight, 0.08), railMat);
      post.position.set(p.x + side * width * 0.48, p.y + 0.55, p.z + side * width * 0.48);
      group.add(post);
    }
  }

  group.userData.type = 'bridge';
  group.userData.name = 'curved-bridge';
  return group;
}

export function createRockCluster(radius = 3, count = 6) {
  const group = new THREE.Group();
  group.name = 'rock-garden';
  const rockMats = [
    new THREE.MeshStandardMaterial({ color: 0x7d7d75, roughness: 0.9, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x918b7d, roughness: 0.88, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x5d6864, roughness: 0.9, flatShading: true })
  ];

  for (let i = 0; i < count; i++) {
    const geo = new THREE.IcosahedronGeometry(radius * (0.45 + Math.random() * 0.5), 1);
    const pos = geo.attributes.position;
    for (let j = 0; j < pos.count; j++) {
      const n = Math.sin(pos.getX(j) * 2.4 + i) * 0.25 + Math.cos(pos.getY(j) * 3.1 + i) * 0.18;
      pos.setXYZ(j, pos.getX(j) + n * 0.6, pos.getY(j) + n * 0.35, pos.getZ(j) + n * 0.5);
    }
    geo.computeVertexNormals();
    const rock = new THREE.Mesh(geo, rockMats[i % rockMats.length]);
    rock.scale.set(1.2, 0.65 + Math.random() * 0.4, 1.1);
    rock.position.set(
      (Math.random() - 0.5) * radius * 1.7,
      -0.2,
      (Math.random() - 0.5) * radius * 1.7
    );
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }

  // mossy patches
  const mossMat = new THREE.MeshStandardMaterial({ color: 0x5f8b52, roughness: 0.95 });
  for (let i = 0; i < 5; i++) {
    const moss = new THREE.Mesh(new THREE.CircleGeometry(0.3 + Math.random() * 0.5, 8), mossMat);
    moss.rotation.x = -Math.PI / 2;
    moss.position.set((Math.random() - 0.5) * radius * 1.4, 0.1, (Math.random() - 0.5) * radius * 1.4);
    group.add(moss);
  }
  return group;
}

export function createBambooClump(scale = 1) {
  const group = new THREE.Group();
  group.name = 'bamboo';

  const stalkMat = new THREE.MeshStandardMaterial({ color: 0x8fa65b, roughness: 0.68, metalness: 0.02 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4f8b4f, roughness: 0.62, side: THREE.DoubleSide, flatShading: true });
  const leafLightMat = new THREE.MeshStandardMaterial({ color: 0x8ec66d, roughness: 0.62, side: THREE.DoubleSide, flatShading: true });

  const stalkCount = 7;
  for (let i = 0; i < stalkCount; i++) {
    const h = (1.4 + Math.random() * 1.4) * scale;
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, h, 5), stalkMat);
    stalk.position.set((Math.random() - 0.5) * 1.5 * scale, h / 2, (Math.random() - 0.5) * 0.8 * scale);
    stalk.rotation.z = (Math.random() - 0.5) * 0.18;
    stalk.castShadow = true;
    group.add(stalk);

    const leaves = new THREE.Group();
    for (let l = 0; l < 3; l++) {
      const leafGeo = createLeafGeometry(0.45 + Math.random() * 0.35, 0.12 + Math.random() * 0.08);
      const leaf = new THREE.Mesh(leafGeo, leafLightMat);
      leaf.position.set((Math.random() - 0.5) * 0.4 * scale, h * (0.55 + l * 0.16), (Math.random() - 0.5) * 0.4 * scale);
      leaf.rotation.y = Math.random() * Math.PI * 2;
      leaf.rotation.z = (Math.random() - 0.5) * 0.5;
      leaves.add(leaf);
    }
    group.add(leaves);
  }

  return { group, update(dt, breeze, time) {
    group.rotation.z =
      Math.sin(time * 0.12 + 0.4) * 0.035 * breeze +
      (breeze ? Math.sin(dt * 0.8) * 0.025 : 0);
  }};
}

function createLeafGeometry(length = 0.45, width = 0.12) {
  const positions = [
    new THREE.Vector3(-width, 0, 0),
    new THREE.Vector3(length * 0.6, -width * 0.4, 0.05),
    new THREE.Vector3(length, 0, 0),
    new THREE.Vector3(length * 0.6, width * 0.4, -0.05)
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions.flatMap(point => point.toArray()), 3));
  geometry.computeVertexNormals();
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute([
    0, 0, 0.4, 0.2, 1, 0, 0.4, -0.2
  ], 2));
  return geometry;
}

export function createBonsai(scale = 1, type = 'pine') {
  const group = new THREE.Group();
  group.name = 'bonsai';
  const platformMat = stoneMaterial(0x8a8576, 0.95);
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(0.9 * scale, 0.7 * scale, 0.18 * scale, 12), platformMat);
  platform.position.y = 0.09 * scale;
  platform.receiveShadow = true;
  group.add(platform);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4b36, roughness: 0.9 });
  const branches = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.5 * scale, 0),
    new THREE.Vector3(-0.2 * scale, 1.2 * scale, 0),
    new THREE.Vector3(-0.4 * scale, 0.9 * scale, 0.2 * scale),
    new THREE.Vector3(-0.1 * scale, 1.6 * scale, 0.1 * scale)
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(branches, 12, 0.045 * scale, 5, false), trunkMat);
  trunk.castShadow = true;
  group.add(trunk);

  const foliageMats = [
    new THREE.MeshStandardMaterial({ color: 0x315c3b, roughness: 0.9, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x4c7a4a, roughness: 0.88, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x2f5338, roughness: 0.9, flatShading: true })
  ];
  const foliageCount = 7;
  for (let i = 0; i < foliageCount; i++) {
    const radius = (0.2 + Math.random() * 0.24) * scale;
    const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 1), foliageMats[i % foliageMats.length]);
    blob.position.set((Math.random() - 0.5) * 0.9 * scale, 0.9 * scale + Math.random() * 0.8 * scale, (Math.random() - 0.5) * 0.6 * scale);
    blob.scale.set(1.2, 0.7, 1.1);
    blob.castShadow = true;
    group.add(blob);
  }

  group.userData.type = 'bonsai';
  group.userData.name = 'bonsai-tree';
  group.userData.phase = Math.random() * Math.PI * 2;
  return { group, update(dt, breeze, time) {
    group.rotation.z = Math.sin(time * 0.24 + group.userData.phase) * 0.04 * breeze;
    group.position.y = Math.sin(time * 0.5 + group.userData.phase) * 0.006 * breeze;
  }};
}

export function createTree(scale = 1, blossom = true) {
  const group = new THREE.Group();
  group.name = 'garden-tree';
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6f4f37, roughness: 0.92 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * scale, 0.3 * scale, 3 * scale, 7), trunkMat);
  trunk.position.y = 1.5 * scale;
  trunk.castShadow = true;
  group.add(trunk);

  const canopyMats = [
    new THREE.MeshStandardMaterial({ color: 0x356b3e, roughness: 0.88, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x4b8048, roughness: 0.86, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x2c5736, roughness: 0.9, flatShading: true })
  ];
  for (let i = 0; i < 5; i++) {
    const r = (0.55 + Math.random() * 0.4) * scale;
    const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), canopyMats[i % canopyMats.length]);
    canopy.position.set((Math.random() - 0.5) * 1.8 * scale, 3.1 * scale + Math.random() * 1.1 * scale, (Math.random() - 0.5) * 1.5 * scale);
    canopy.scale.set(1.3, 0.8, 1.1);
    canopy.castShadow = true;
    group.add(canopy);
  }

  // blossom accents
  if (blossom) {
    const blossomMat = new THREE.MeshStandardMaterial({ color: 0xf3a8bd, roughness: 0.7, emissive: 0x5b1a2d, emissiveIntensity: 0.12 });
    for (let i = 0; i < 7; i++) {
      const blossom = new THREE.Mesh(new THREE.SphereGeometry(0.08 + Math.random() * 0.07, 6, 5), blossomMat);
      blossom.position.set((Math.random() - 0.5) * 2.4 * scale, 3.4 * scale + Math.random() * 1.4 * scale, (Math.random() - 0.5) * 2 * scale);
      group.add(blossom);
    }
  }

  group.userData.type = 'tree';
  group.userData.name = 'garden-tree';
  return { group, update(dt, breeze, time) {
    group.rotation.z = Math.sin(time * 0.08 + 0.4) * 0.04 * breeze;
  }};
}

export function createLantern(x, y, z, scale = 1, glow = 0.8) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.name = 'lantern';

  const glowTexture = makeWaterGlowTexture();
  const glowMaterial = new THREE.SpriteMaterial({
    map: glowTexture,
    color: 0xffc96b,
    transparent: true,
    opacity: 0.55 * glow,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const glowSprite = new THREE.Sprite(glowMaterial);
  glowSprite.scale.setScalar(2.3 * scale);
  group.add(glowSprite);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xffd98a,
    emissive: 0xffa63b,
    emissiveIntensity: 0.55,
    roughness: 0.4,
    transparent: true,
    opacity: 0.92
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 12, 10), bodyMat);
  body.scale.set(1, 1.35, 1);
  body.castShadow = true;
  group.add(body);

  const capMat = new THREE.MeshStandardMaterial({ color: 0xc99b45, roughness: 0.4, metalness: 0.7 });
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * scale, 0.07 * scale, 0.12 * scale, 6), capMat);
  topCap.position.y = 0.28 * scale;
  group.add(topCap);
  const bottomCap = topCap.clone();
  bottomCap.position.y = -0.32 * scale;
  group.add(bottomCap);

  const tassel = new THREE.Mesh(new THREE.BoxGeometry(0.03 * scale, 0.2 * scale, 0.03 * scale), new THREE.MeshStandardMaterial({ color: 0xe6b263, roughness: 0.8 }));
  tassel.position.y = -0.45 * scale;
  group.add(tassel);

  const light = new THREE.PointLight(0xffb25c, 0, 4.5, 2);
  light.position.y = 0.1 * scale;
  group.add(light);
  group.userData.light = light;
  group.userData.glow = glow;

  return { group, update(dt, breeze, time) {
    const pulse = 0.72 + Math.sin(time * 2.2) * 0.18 + Math.sin(time * 5.1) * 0.06;
    glowSprite.material.opacity = glow * pulse;
    light.intensity = 0.6 + Math.sin(time * 2.2) * 0.25;
    group.position.y = y + Math.sin(time * 0.9) * 0.015 * scale;
  }};
}

/* -------------------------------------------------------------------------
   Ground / diorama base, paths, decorative extras
------------------------------------------------------------------------- */

export function createDioramaBase() {
  const group = new THREE.Group();
  group.name = 'diorama';

  const baseMat = new THREE.MeshStandardMaterial({ color: 0x35574d, roughness: 0.96 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(28, 29, 1.4, 64), baseMat);
  base.position.y = -0.7;
  base.receiveShadow = true;
  group.add(base);

  const rimMat = new THREE.MeshStandardMaterial({ color: 0xa39a7e, roughness: 0.8, metalness: 0.08 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(28.1, 0.18, 8, 72), rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.42;
  group.add(rim);

  const groundMat = new THREE.MeshStandardMaterial({
    map: makeGroundTexture(),
    color: 0x6f9561,
    roughness: 0.98,
    metalness: 0
  });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(27.7, 72), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0.01;
  ground.receiveShadow = true;
  group.add(ground);

  // inner moss ring
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x749b63, roughness: 1 });
  const innerRing = new THREE.Mesh(new THREE.RingGeometry(26.2, 27.4, 72), ringMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.02;
  group.add(innerRing);

  return group;
}

export function createSteppingStones(points, count = 6) {
  const group = new THREE.Group();
  const stoneMat = stoneMaterial(0xb8b09a, 0.95);
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), true, 'catmullrom', 0.5);
  const segments = Math.max(20, points.length * 2);
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const p = curve.getPointAt(t);
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.55 + (i % 3) * 0.05, 0.62, 0.16, 10), stoneMat);
    stone.position.set(p.x, 0.12, p.z);
    stone.rotation.y = Math.random() * Math.PI;
    stone.castShadow = true;
    stone.receiveShadow = true;
    group.add(stone);
  }
  group.name = 'stepping-stones';
  return group;
}

/* -------------------------------------------------------------------------
   Moving boats — gentle wooden vessels gliding along the koi pond
------------------------------------------------------------------------- */

export function createBoat(scale = 1, color = 0xc78a5b) {
  const group = new THREE.Group();
  group.name = 'boat';
  group.scale.setScalar(scale);

  // hull: curved, tapered wooden boat body
  const hullGeo = new THREE.CylinderGeometry(0.55, 0.42, 0.5, 12, 1, true, -Math.PI / 2, Math.PI);
  const hullMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.6,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.rotation.x = Math.PI / 2;
  hull.scale.set(1, 1.35, 0.55);
  hull.position.y = 0.16;
  hull.castShadow = true;
  group.add(hull);

  // canopy / prow ornament
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.28, 10), new THREE.MeshStandardMaterial({
    color: 0x3f6b4f,
    roughness: 0.7,
    side: THREE.DoubleSide
  }));
  canopy.position.set(0, 0.52, 0.28);
  canopy.rotation.x = -0.5;
  group.add(canopy);

  // lantern hanging from the canopy
  const lanternBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xffc869, emissive: 0xff9d2e, emissiveIntensity: 0.8 })
  );
  lanternBody.position.set(0, 0.42, 0.34);
  group.add(lanternBody);

  // bamboo oars resting on the deck
  const oarMat = new THREE.MeshStandardMaterial({ color: 0x8fa65b, roughness: 0.6 });
  [-1, 1].forEach((side) => {
    const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 2.0, 5), oarMat);
    oar.position.set(side * 0.3, 0.3, 0);
    oar.rotation.x = 0.35;
    group.add(oar);
  });

  const update = (dt, breeze, time) => {
    const {side, phase, radius, speed, dir} = group.userData;
    const angle = phase + time * speed * dir;
    group.position.x = Math.cos(angle) * radius;
    group.position.z = Math.sin(angle) * radius * 0.8;
    group.rotation.y = -angle;
    // drift + gentle bobbing
    group.position.y = 0.29 + Math.sin(time * 1.1 + 0.4) * 0.035 * scale + Math.sin(time * 0.6 + side * 2) * 0.012;
    group.rotation.z = Math.sin(time * 1.2 + side) * 0.12 * breeze;
    group.rotation.x = Math.sin(time * 0.7 + side * 1.6) * 0.08 * breeze;
    const pulse = 0.7 + Math.sin(time * 3.0 + side) * 0.25;
    lanternBody.material.emissiveIntensity = 0.5 + pulse * 0.7;
    lanternBody.scale.setScalar(1 + Math.sin(time * 2.4 + side) * 0.08);
  };

  return { group, update, type: 'boat' };
}

export function createBoats(scene, count = 4, pondRadius = 8) {
  const boats = [];
  const colors = [0xc78a5b, 0x7fb8a4, 0xd9a06a, 0x9c5b62];

  for (let i = 0; i < count; i++) {
    const spec = {
      scale: 0.75 + ((i * 37) % 40) / 100 * 0.7,
      color: colors[i % colors.length],
      radius: (pondRadius * 0.55 + Math.random() * pondRadius * 0.18) * (0.8 + Math.random() * 0.3),
      speed: 0.045 + Math.random() * 0.025,
      dir: Math.random() > 0.5 ? 1 : -1,
      phase: Math.random() * Math.PI * 2,
      side: Math.random() > 0.5 ? 1 : -1,
      bobPhase: Math.random() * Math.PI * 2
    };

    const boat = createBoat(spec.scale, spec.color);
    boat.group.userData = spec;
    sceneOrLocalAdd(scene, boat.group);
    boats.push(boat);
  }

  return { boats, update(dt, breeze, time) {
    boats.forEach((boat) => boat.update(dt, breeze, time));
  }, get count() { return boats.length; } };
}

function sceneOrLocalAdd(scene, object) {
  // Works whether called from inside createWorld's scope or elsewhere.
  scene.add(object);
  return object;
}

export function createWaterfall(x, z, height = 1.8) {  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const waterMat = new THREE.MeshBasicMaterial({
    color: 0x8ed6d2,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const geometry = new THREE.PlaneGeometry(0.8, height, 1, 12);
  const water = new THREE.Mesh(geometry, waterMat);
  water.position.set(0, height * 0.5, 0);
  water.rotation.z = Math.PI / 2;
  group.add(water);

  // animated droplets
  const particleCount = 22;
  const positions = new Float32Array(particleCount * 3);
  const phases = [];
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 1.1;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    phases.push({
      x: positions[i*3], z: positions[i*3+2], y: Math.random() * height,
      speed: 0.4 + Math.random() * 0.6,
      offset: Math.random() * Math.PI * 2
    });
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xbdeeea,
    size: 0.08,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(pGeo, pMat);
  group.add(particles);

  group.userData = { particles, phases };

  function update(dt, time) {
    const pGeo = group.userData.particles.geometry;
    const arr = pGeo.attributes.position.array;
    for (let i = 0; i < phases.length; i++) {
      const p = phases[i];
      p.y -= p.speed * dt;
      if (p.y <= 0) {
        p.y = height;
        p.x = (Math.random() - 0.5) * 1.1;
        p.z = (Math.random() - 0.5) * 0.5;
      }
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    }
    pGeo.attributes.position.needsUpdate = true;
    waterMat.opacity = 0.42 + Math.sin(time * 1.8) * 0.08;
  }

  return { group, update };
}

export function createCloud() {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xdce9df, roughness: 1, transparent: true, opacity: 0.5 });
  for (let i = 0; i < 5; i++) {
    const cloud = new THREE.Mesh(new THREE.SphereGeometry(1.2 + Math.random() * 1.5, 12, 10), mat);
    cloud.position.set((Math.random() - 0.5) * 5, 1.2 + Math.random() * 1.4, (Math.random() - 0.5) * 5);
    cloud.scale.set(3.2, 0.75, 1.5);
    group.add(cloud);
  }
  group.userData.phase = Math.random() * Math.PI * 2;
  return { group, update(dt, breeze, time) {
    group.position.x += dt * (0.035 + breeze * 0.03);
    group.position.y += Math.sin(time * 0.06 + group.userData.phase) * dt * 0.025;
    group.rotation.y += dt * (0.006 + breeze * 0.004);
  }};
}

export function createMountainRange() {
  const group = new THREE.Group();
  group.name = 'mountains';
  const mat = new THREE.MeshStandardMaterial({ color: 0x476b63, roughness: 1, flatShading: true });
  for (let i = 0; i < 7; i++) {
    const h = 20 + Math.random() * 25;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(16 + Math.random() * 22, h, 7), mat);
    cone.position.set((i - 3) * 25 - 30, h / 2 - 4, -(25 + Math.random() * 18));
    cone.rotation.y = Math.random() * Math.PI;
    cone.receiveShadow = false;
    group.add(cone);
  }
  return group;
}

export function createStonePathWithPoints(points, width = 1.4) {
  const path = createStonePath(points, width);
  path.receiveShadow = true;
  return path;
}

export { createLeafGeometry };

