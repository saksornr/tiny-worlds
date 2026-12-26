import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const mount = document.querySelector('#scene');
const app = document.querySelector('#app');
const loading = document.querySelector('#loading');
const toast = document.querySelector('#toast');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#dddccf');
scene.fog = new THREE.Fog('#dddccf', 21, 42);
const camera = new THREE.PerspectiveCamera(33, innerWidth / innerHeight, .1, 100);
camera.position.set(13.8, 14.7, 19.8);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
mount.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(1.2, .35, .1);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.minDistance = 12;
controls.maxDistance = 32;
controls.minPolarAngle = .22;
controls.maxPolarAngle = Math.PI * .47;
controls.autoRotate = false;
controls.update();

const hemi = new THREE.HemisphereLight(0xf5ead2, 0x566a5d, 2.05);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd5a0, 3.2);
sun.position.set(-8, 15, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -13; sun.shadow.camera.right = 13; sun.shadow.camera.top = 13; sun.shadow.camera.bottom = -13;
sun.shadow.bias = -.00022;
scene.add(sun);
const fill = new THREE.DirectionalLight(0xc7ded3, 1.05);
fill.position.set(8, 8, -9); scene.add(fill);
const ambient = new THREE.AmbientLight(0xfff4de, .22); scene.add(ambient);

const mat = (color, roughness = .82, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const mats = {
  soil: mat('#614a39'), soilLight: mat('#836447'), grass: mat('#9a9d72'), grassLight: mat('#b8ae7c'),
  stone: mat('#a69b83'), stoneDark: mat('#6f7468'), paleStone: mat('#c0b69c'),
  wood: mat('#72513b'), woodLight: mat('#a27c54'), red: mat('#a44235'), redLight: mat('#bd6048'),
  roof: mat('#315b51', .43), roofAlt: mat('#526d5b', .45), gold: mat('#c69a4e', .38, { metalness: .24 }),
  leaf: mat('#657c55'), leafLight: mat('#8b9866'), leafDark: mat('#3f6651'), bamboo: mat('#9bad6e'),
  ceramic: mat('#d5c8a7'), dark: mat('#313b35'), waterEdge: mat('#3f6d65'), clothRed: mat('#a3483b'), clothBlue: mat('#476e6c'),
  clothCream: mat('#c9b58b'), clothOchre: mat('#bd8b4c'), skin: mat('#d7ae82'), black: mat('#35352f'),
};

let seed = 84;
function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function mesh(geometry, material, parent = scene, pos = [0, 0, 0]) {
  const o = new THREE.Mesh(geometry, material); o.position.set(...pos); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o;
}
function box(parent, size, material, pos, rotY = 0) {
  const o = mesh(new THREE.BoxGeometry(...size), material, parent, pos); o.rotation.y = rotY; return o;
}
function cylinder(parent, r1, r2, h, material, pos, radial = 10) { return mesh(new THREE.CylinderGeometry(r1, r2, h, radial), material, parent, pos); }
function sphere(parent, scale, material, pos) {
  const o = mesh(new THREE.SphereGeometry(1, 12, 9), material, parent, pos); o.scale.set(...scale); return o;
}
function curveTube(parent, points, radius, material, segments = 48) {
  const c = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(c, segments, radius, 5, false), material, parent);
}
function groundPoint(x, z, y = .025) { return new THREE.Vector3(x, y, z); }

// A tiny island in a handmade ceramic tray.
const tray = cylinder(scene, 8.68, 8.9, .92, mats.soil, [0, -.69, 0], 96);
tray.receiveShadow = true;
const trayBand = cylinder(scene, 8.88, 8.88, .16, mats.gold, [0, -.57, 0], 96);
trayBand.castShadow = false;
const land = cylinder(scene, 8.27, 8.68, .48, mats.grass, [0, -.26, 0], 96);
land.receiveShadow = true;
// Soft grassy swells give the circular edge a less machined silhouette.
for (let i = 0; i < 15; i++) {
  const a = i / 15 * Math.PI * 2, r = 6.6 + rand() * .45;
  const hill = sphere(scene, [1.2 + rand() * .65, .33 + rand() * .28, 1.15 + rand() * .45], i % 3 ? mats.grass : mats.grassLight, [Math.cos(a) * r, -.08, Math.sin(a) * r]);
  hill.castShadow = false; hill.receiveShadow = true;
}

// One shared procedural water shader animates the ponds and meandering canal.
const waterMaterial = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uNight: { value: 0 } },
  vertexShader: `varying vec3 vPos; varying vec2 vUv2; uniform float uTime;
    void main(){ vec3 p=position; vec4 world=modelMatrix*vec4(p,1.0); vPos=world.xyz; vUv2=uv;
    p.y += sin(world.x*1.2+uTime*.8)*.012 + cos(world.z*1.55-uTime*.6)*.009;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,
  fragmentShader: `varying vec3 vPos; varying vec2 vUv2; uniform float uTime; uniform float uNight;
    void main(){ float a=sin(vPos.x*2.2+vPos.z*1.1+uTime*.85); float b=sin(vPos.z*3.0-vPos.x*.65-uTime*.62);
    float c=sin((vPos.x+vPos.z)*5.1-uTime*1.25); float glint=smoothstep(.82,1.0,a*.27+b*.27+c*.16);
    vec3 day=mix(vec3(.13,.34,.31),vec3(.27,.49,.43),.5+.5*a); vec3 night=mix(vec3(.035,.13,.17),vec3(.12,.28,.3),.5+.5*b);
    vec3 col=mix(day,night,uNight); col=mix(col,vec3(.68,.72,.57),glint*(.18+.2*(1.0-uNight)));
    gl_FragColor=vec4(col,.95); }`,
  transparent: true, depthWrite: true,
});

function ribbon(points, width, material, y = .025) {
  const c = new THREE.CatmullRomCurve3(points.map(p => groundPoint(p[0], p[1], y)), false, 'catmullrom', .25);
  const verts = [], uvs = [], indices = [];
  const count = Math.max(60, points.length * 20);
  for (let i = 0; i <= count; i++) {
    const t = i / count, p = c.getPoint(t), tangent = c.getTangent(t).normalize();
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const taper = Math.min(1, .42 + Math.min(t, 1 - t) * 8);
    const hw = width * taper * .5;
    const l = p.clone().addScaledVector(side, hw), r = p.clone().addScaledVector(side, -hw);
    verts.push(l.x, y, l.z, r.x, y, r.z); uvs.push(t * 5, 0, t * 5, 1);
    if (i < count) { const k = i * 2; indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geo.setIndex(indices); geo.computeVertexNormals();
  const w = new THREE.Mesh(geo, material); w.receiveShadow = true; scene.add(w); return w;
}

const canalPts = [[-8, 2.5], [-6.2, 3.7], [-4.5, 3.15], [-3.05, 1.75], [-1.3, 1.05], [.8, 1.15], [2.9, .65], [4.65, 1.0], [6.7, 2.55], [8, 2.45]];
ribbon(canalPts, 1.12, waterMaterial, .055);
const pond = mesh(new THREE.CircleGeometry(1, 64), waterMaterial, scene, [2.5, .05, .53]); pond.rotation.x = -Math.PI / 2; pond.scale.set(1.8, 1.25, 1);
const pond2 = mesh(new THREE.CircleGeometry(1, 48), waterMaterial, scene, [-4.8, .05, -2.2]); pond2.rotation.x = -Math.PI / 2; pond2.scale.set(1.22, .88, 1);
// Mossy stone rims, made of individual blocks, wrap both quiet pools.
function pondRim(cx, cz, rx, rz, count = 25) {
  for (let i = 0; i < count; i++) {
    const a = i / count * Math.PI * 2, jitter = (rand() - .5) * .1;
    const rX = rx + jitter, rZ = rz + jitter;
    const b = mesh(new THREE.DodecahedronGeometry(.22 + rand() * .12, 0), i % 4 ? mats.stone : mats.grassLight, scene,
      [cx + Math.cos(a) * rX, .09, cz + Math.sin(a) * rZ]);
    b.scale.set(1.3, .45 + rand() * .35, .72); b.rotation.y = a; b.rotation.z = (rand() - .5) * .15;
  }
}
pondRim(2.5, .53, 1.82, 1.27, 30); pondRim(-4.8, -2.2, 1.24, .9, 20);

// Winding footpaths and small stepping-stone trails.
const pathMat = mat('#c6b99c', .96), pathEdge = mat('#857b68');
ribbon([[-7.1,-3.3],[-5.8,-2.4],[-4,-1.2],[-2.5,-.8],[-1.1,-1.7],[.5,-2.8],[2.4,-3.1],[4.2,-2.3],[6.5,-1.4]], .58, pathMat, .166);
ribbon([[-3.8,2.6],[-2.7,3.45],[-1.1,4.2],[.6,4.15],[2.2,3.45],[3.0,2.2]], .38, pathMat, .168);
ribbon([[-5.7,-.9],[-5.2,.2],[-4.3,1.2],[-3.7,2.3]], .38, pathMat, .17);
for (let i = 0; i < 20; i++) {
  const t = i / 19; const x = -7.0 + t * 4.9, z = -3.2 + Math.sin(t * 3) * .42;
  const s = mesh(new THREE.CylinderGeometry(.18, .21, .1, 8), i % 3 ? mats.paleStone : mats.stone, scene, [x, .22, z]);
  s.rotation.y = rand() * Math.PI; s.scale.set(1 + rand() * .35, 1, .8 + rand() * .4);
}

// Architectural details: upturned eaves, layered tile roofs and tiny gold ridge caps.
function roofSurface(parent, size, baseY, rise, material) {
  const n = 18, vertices = [], indices = [];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const u = i / n * 2 - 1, v = j / n * 2 - 1;
    const edge = Math.max(Math.abs(u), Math.abs(v));
    const centerRise = Math.pow(1 - edge, 1.55) * rise * .68;
    const curl = Math.pow(Math.abs(u * v), 2.3) * rise * .68;
    vertices.push(u * size / 2, baseY + centerRise + curl, v * size / 2);
    if (i < n && j < n) { const a = j * (n + 1) + i, b = a + n + 1; indices.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)); g.setIndex(indices); g.computeVertexNormals();
  const roof = mesh(g, material, parent); roof.material.side = THREE.DoubleSide;
  // Fine gold edge follows the lifted corners.
  for (let edge = 0; edge < 4; edge++) {
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const q = i / 14 * 2 - 1; let u, v;
      if (edge === 0) [u, v] = [q, -1]; if (edge === 1) [u, v] = [1, q]; if (edge === 2) [u, v] = [-q, 1]; if (edge === 3) [u, v] = [-1, -q];
      const h = Math.pow(Math.abs(u * v), 2.3) * rise * .68;
      pts.push([u * size / 2, baseY + h + .025, v * size / 2]);
    }
    curveTube(parent, pts, .027, mats.gold, 30);
  }
  return roof;
}
function pavilion(x, z, scale = 1, twoTier = true) {
  const g = new THREE.Group(); g.position.set(x, .18, z); g.scale.setScalar(scale); scene.add(g);
  const s = 3.5;
  box(g, [s + .48, .22, s + .48], mats.stoneDark, [0, .13, 0]);
  box(g, [s + .2, .15, s + .2], mats.paleStone, [0, .3, 0]);
  box(g, [s, .12, s], mats.wood, [0, .42, 0]);
  // Short front stair and engraved step edges.
  for (let i = 0; i < 3; i++) box(g, [1.15 - i * .13, .13, .32], i === 0 ? mats.stoneDark : mats.paleStone, [0, .10 + i * .11, s / 2 + .3 + i * .28]);
  const p = s / 2 - .18, postH = 1.6;
  for (const [px, pz] of [[-p,-p],[p,-p],[-p,p],[p,p]]) {
    box(g, [.14, postH, .14], mats.red, [px, 1.18, pz]);
    sphere(g, [.105,.1,.105], mats.gold, [px, 1.99, pz]);
  }
  // Dark open railings with lacquered waist rail.
  for (const side of [-1, 1]) {
    box(g, [s - .22, .09, .09], mats.red, [0, .74, side * p]);
    box(g, [.09, .09, s - .22], mats.red, [side * p, .74, 0]);
    for (let i = -2; i <= 2; i++) {
      box(g, [.055, .39, .055], mats.woodLight, [i * .61, .55, side * p]);
      box(g, [.055, .39, .055], mats.woodLight, [side * p, .55, i * .61]);
    }
  }
  box(g, [s - .1, .11, .11], mats.woodLight, [0, 1.91, -p]);
  box(g, [.11, .11, s - .1], mats.woodLight, [-p, 1.91, 0]);
  // Interior tea table and stools.
  cylinder(g, .36, .4, .13, mats.woodLight, [0, .65, -.05], 12);
  cylinder(g, .055, .08, .35, mats.wood, [0, .42, -.05], 8);
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3;
    cylinder(g, .2, .23, .14, mats.wood, [Math.cos(a) * .75, .57, -.05 + Math.sin(a) * .75], 8);
  }
  roofSurface(g, s + .72, 2.04, .54, mats.roof);
  // Corner tips are small porcelain beads, a signature silhouette against the sky.
  for (const [px,pz] of [[-1, -1],[-1,1],[1,-1],[1,1]]) {
    const fin = sphere(g, [.075,.11,.075], mats.gold, [px * (s + .72) / 2, 2.1 + .54 * .68, pz * (s + .72) / 2]);
  }
  if (twoTier) {
    box(g, [1.16, .3, 1.16], mats.wood, [0, 2.3, 0]);
    roofSurface(g, 2.65, 2.43, .42, mats.roofAlt);
    cylinder(g, .09, .05, .36, mats.gold, [0, 3.03, 0], 8);
    sphere(g, [.14,.14,.14], mats.gold, [0,3.26,0]);
  } else {
    cylinder(g, .08, .035, .28, mats.gold, [0, 2.52, 0], 8);
    sphere(g, [.13,.13,.13], mats.gold, [0, 2.7, 0]);
  }
  // Two hanging silk lanterns, warm even in daylight.
  for (const [lx,lz] of [[-1.08,-1.08],[1.08,1.08]]) {
    cylinder(g, .025, .025, .34, mats.gold, [lx, 1.63, lz], 6);
    const lantern = sphere(g, [.17,.22,.17], new THREE.MeshStandardMaterial({ color: '#d98b4b', emissive: '#b04f20', emissiveIntensity: .55, roughness: .42 }), [lx, 1.39, lz]);
    cylinder(g, .18, .18, .045, mats.gold, [lx, 1.62, lz], 8); cylinder(g, .03, .02, .12, mats.gold, [lx, 1.13, lz], 6);
  }
  return g;
}
const mainPavilion = pavilion(-2.15, -.15, 1, true);
const watersidePavilion = pavilion(4.65, -2.75, .72, false);
const smallPavilion = pavilion(-5.3, 2.1, .58, false);

// A high arched bridge crossing the canal, with carved balusters.
function bridge(x, z, yaw = 0) {
  const g = new THREE.Group(); g.position.set(x, .05, z); g.rotation.y = yaw; scene.add(g);
  const w = 1.66, len = 1.8, steps = 18;
  const deckVerts = [], deckInd = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, zz = -len / 2 + t * len;
    const arch = .22 * Math.sin(Math.PI * t);
    deckVerts.push(-w / 2, .08 + arch, zz, w / 2, .08 + arch, zz);
    if (i < steps) { const k = i * 2; deckInd.push(k,k+1,k+2,k+1,k+3,k+2); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(deckVerts,3)); geo.setIndex(deckInd); geo.computeVertexNormals();
  const deck = mesh(geo, mats.red, g); deck.material.side = THREE.DoubleSide;
  for (const sx of [-1, 1]) {
    const railPts = [];
    for (let i=0;i<=16;i++){const t=i/16;railPts.push([sx*(w/2), .35+.22*Math.sin(Math.PI*t), -len/2+t*len]);}
    curveTube(g, railPts, .055, mats.woodLight, 28);
    for(let i=0;i<=6;i++) {const t=i/6;const h=.24+.22*Math.sin(Math.PI*t);cylinder(g,.035,.035,h,mats.red,[sx*w/2,.08+.22*Math.sin(Math.PI*t)+h/2,-len/2+t*len],6);}
  }
  return g;
}
bridge(.45, 1.09, Math.PI / 2); bridge(3.35, .77, Math.PI / 2);

// Bonsai and pine trees, each built from a curved trunk and hand placed foliage.
const swayers = [];
function tree(x, z, scale = 1, type = 'pine') {
  const root = new THREE.Group(); root.position.set(x,.12,z); root.scale.setScalar(scale); scene.add(root); swayers.push({ root, phase: rand()*6.28, amount: .012 + rand()*.012 });
  const trunkH = type === 'pine' ? 1.45 : 1.2;
  cylinder(root, .11, .2, trunkH, mats.wood, [0, trunkH/2, 0], 8);
  for (let b=0;b<3;b++) {
    const side = b % 2 ? -1 : 1, y = .55 + b*.28;
    curveTube(root, [[0,y,0],[side*.25,y+.02,.02],[side*.49,y+.12,0]], .045, mats.wood, 8);
  }
  const canopy = type === 'pine' ? [[0,1.62,0, .5],[.43,1.4,.04,.39],[-.38,1.21,0,.36],[.28,.96,-.08,.3],[-.12,1.87,.06,.35]] : [[0,1.36,0,.52],[.39,1.53,.04,.4],[-.42,1.5,0,.42],[.15,1.9,-.05,.42],[-.1,1.08,.06,.38]];
  for (let i=0;i<canopy.length;i++) {
    const [cx,cy,cz,r] = canopy[i];
    const leafMat = type==='blossom' && i%3===0 ? mat('#d8a18e') : (i%3===0 ? mats.leafLight : i%3===1 ? mats.leaf : mats.leafDark);
    const c = sphere(root,[r*1.1,r*.8,r],leafMat,[cx,cy,cz]); c.castShadow=true;
  }
  if(type==='blossom') for(let i=0;i<11;i++){const a=i*2.4,r=.22+rand()*.38;sphere(root,[.065,.055,.065],i%2?mat('#e9c9ad'):mat('#cb7f72'),[Math.cos(a)*r,1.45+rand()*.5,Math.sin(a)*r]);}
  return root;
}
tree(-6.75,-1.4,1.03,'pine'); tree(-6.15,3.3,.8,'blossom'); tree(-4.6,4.65,.9,'pine');
tree(-.45,5.65,.92,'pine'); tree(2.4,5.35,.88,'blossom'); tree(5.95,4.65,.95,'pine');
tree(7,-.25,.86,'pine'); tree(6.25,-4.55,.92,'blossom'); tree(1.2,-5.75,.9,'pine');
tree(-3.9,-5.65,.73,'pine'); tree(-7.2,-4.75,.8,'pine'); tree(4.6,3.2,.67,'blossom');
tree(-4.5,.15,.62,'pine'); tree(6.65,1.55,.62,'pine');

function bamboo(x,z,scale=1) {
  const g=new THREE.Group();g.position.set(x,.13,z);g.scale.setScalar(scale);scene.add(g);swayers.push({root:g,phase:rand()*6.28,amount:.018});
  for(let stalk=0;stalk<5;stalk++) {
    const bx=(rand()-.5)*.8,bz=(rand()-.5)*.65,h=1.85+rand()*.75;
    cylinder(g,.045,.065,h,mats.bamboo,[bx,h/2,bz],7);
    for(let n=1;n<6;n++) cylinder(g,.07,.07,.045,mats.leafDark,[bx,h*n/6,bz],7);
    for(let n of [3,5]) for(let side of [-1,1]) {
      const yy=h*n/6, tipX=bx+side*(.36+rand()*.22), tipY=yy+.1+rand()*.28, tipZ=bz+(rand()-.5)*.25;
      const leaf=mesh(new THREE.ConeGeometry(.09,.55,4),n%2?mats.leaf:mats.leafDark,g,[ (bx+tipX)/2, (yy+tipY)/2, (bz+tipZ)/2]);
      leaf.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(tipX-bx,tipY-yy,tipZ-bz).normalize()); leaf.scale.set(.55,1,.55);
    }
  }
  return g;
}
bamboo(-7.15,.6,1.05); bamboo(-5.7,-4.55,.8); bamboo(5.7,2.8,.82); bamboo(3.65,-5.7,.72);

// Rock garden: swept sand, hand shaped stones and little bronze grass tufts.
const rockGarden = new THREE.Group(); rockGarden.position.set(.7,-.01,-4.8); rockGarden.rotation.y=-.18; scene.add(rockGarden);
const sand = mesh(new THREE.CircleGeometry(1,48),mat('#c7bd9e'),rockGarden,[0,.02,0]); sand.rotation.x=-Math.PI/2;sand.scale.set(2.05,.84,1);sand.castShadow=false;
for(let i=0;i<6;i++){
  const a=i*2.1,r=.45+(i%3)*.3;
  const stone=mesh(new THREE.DodecahedronGeometry(.38+rand()*.24,1),i%2?mats.stoneDark:mats.stone,rockGarden,[Math.cos(a)*r,.2,Math.sin(a)*r*.55]);
  stone.scale.set(.9,.72+rand()*.4,1.18);stone.rotation.set(rand()*.2,rand()*Math.PI,rand()*.2);
}
for(let ring=0;ring<5;ring++){
  const points=[];for(let i=0;i<=45;i++){const a=i/45*Math.PI*2;const rx=1.1+ring*.17,rz=.42+ring*.075;points.push([Math.cos(a)*rx,.035,Math.sin(a)*rz]);}
  curveTube(rockGarden,points,.012,ring%2?mats.paleStone:mats.stoneDark,50);
}

// Lantern posts and garden details.
const glowLights=[];
function gardenLantern(x,z,scale=1) {
  const g=new THREE.Group();g.position.set(x,.13,z);g.scale.setScalar(scale);scene.add(g);
  const base=cylinder(g,.2,.25,.18,mats.stoneDark,[0,.09,0],6);base.rotation.y=.12;
  cylinder(g,.09,.12,.46,mats.stone,[0,.38,0],8);
  box(g,[.38,.08,.38],mats.stone,[0,.65,0]);
  const lightMat=new THREE.MeshStandardMaterial({color:'#eab66d',emissive:'#dc8340',emissiveIntensity:1.35,roughness:.3});
  box(g,[.24,.25,.24],lightMat,[0,.82,0]);
  box(g,[.42,.07,.42],mats.stoneDark,[0,.98,0]);
  const cap=mesh(new THREE.ConeGeometry(.31,.2,4),mats.stoneDark,g,[0,1.11,0]);cap.rotation.y=Math.PI/4;
  const light=new THREE.PointLight('#efaa63',1.05,4.1,2);light.position.set(0,.9,0);g.add(light);glowLights.push({light,phase:rand()*6});
  return g;
}
gardenLantern(-4.45,-.55,.8);gardenLantern(.2,-2.8,.82);gardenLantern(5.25,.35,.72);gardenLantern(-5.4,3.8,.7);gardenLantern(2.5,-5.05,.65);

// Tiny people with articulated limbs follow garden paths and pause to look around.
const walkers=[];
const robeMats=[mats.clothRed,mats.clothBlue,mats.clothCream,mats.clothOchre];
function person(parent, color, sit=false) {
  const root=new THREE.Group();parent.add(root);
  const robe=mesh(new THREE.CapsuleGeometry(.13,.29,3,6),color,root,[0,.61,0]);robe.scale.set(.85,1,.82);
  sphere(root,[.105,.115,.1],mats.skin,[0,.9,0]);
  const hat=mesh(new THREE.CylinderGeometry(.17,.2,.075,8),mats.black,root,[0,1.02,0]);
  sphere(root,[.075,.05,.075],mats.black,[0,1.07,0]);
  const arms=[],legs=[];
  for(const side of [-1,1]) {
    const arm=new THREE.Group();arm.position.set(side*.12,.75,0);root.add(arm);
    const am=mesh(new THREE.CapsuleGeometry(.045,.21,2,5),color,arm,[side*.02,-.12,0]);am.rotation.z=side*.15;arms.push(arm);
    const leg=new THREE.Group();leg.position.set(side*.067,.43,0);root.add(leg);
    mesh(new THREE.CapsuleGeometry(.045,.2,2,5),mats.dark,leg,[0,-.13,0]);legs.push(leg);
  }
  if(sit){root.rotation.x=.12;legs.forEach((l,i)=>l.rotation.z=(i?1:-1)*.9);arms.forEach(a=>a.rotation.x=.3);}
  return {root,legs,arms,sit};
}
const footpath=new THREE.CatmullRomCurve3([
  new THREE.Vector3(-6.7,-.01,-3.4),new THREE.Vector3(-4.1,-.01,-1.8),new THREE.Vector3(-2.8,-.01,-1.3),new THREE.Vector3(-.4,-.01,-2.55),new THREE.Vector3(2.4,-.01,-3.0),new THREE.Vector3(4.75,-.01,-2.2),new THREE.Vector3(6.2,-.01,-1.2),new THREE.Vector3(4.0,-.01,.0),new THREE.Vector3(1.0,-.01,.1),new THREE.Vector3(-1.0,-.01,-.2)
],true,'catmullrom',.22);
for(let i=0;i<8;i++){
  const outfit=person(scene,robeMats[i%robeMats.length]);
  walkers.push({ ...outfit, t:i/8, speed:.022+rand()*.01, phase:rand()*6.28 });
}
// Quiet guests sit in the pavilions, sharing tea.
const seatedA=person(mainPavilion,mats.clothBlue,true);seatedA.root.position.set(.55,.62,-.35);seatedA.root.scale.setScalar(.62);
const seatedB=person(mainPavilion,mats.clothRed,true);seatedB.root.position.set(-.45,.62,-.4);seatedB.root.scale.setScalar(.62);seatedB.root.rotation.y=2.4;
const pathVisitor=person(scene,mats.clothCream);pathVisitor.root.position.set(-4.6,.18,2.3);pathVisitor.root.scale.setScalar(.7);

// Two little boats trace slow loops through the canal. Hulls are lathed from custom outlines.
function boat(color='#a54b39',size=1) {
  const g=new THREE.Group();g.scale.setScalar(size);scene.add(g);
  const shape=new THREE.Shape();shape.moveTo(-.29,-.58);shape.quadraticCurveTo(-.34,-.25,-.25,.33);shape.quadraticCurveTo(-.2,.6,0,.69);shape.quadraticCurveTo(.2,.6,.25,.33);shape.quadraticCurveTo(.34,-.25,.29,-.58);shape.quadraticCurveTo(0,-.72,-.29,-.58);
  const h=mesh(new THREE.ExtrudeGeometry(shape,{depth:.08,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.03}),mat(color,.48),g,[0,.03,0]);h.rotation.x=-Math.PI/2;
  box(g,[.42,.08,.62],mats.woodLight,[0,.18,0]);
  for(const sx of [-1,1]) box(g,[.035,.15,1.18],mats.gold,[sx*.25,.16,0]);
  const canopy=mesh(new THREE.ConeGeometry(.36,.22,4),mats.roof,g,[0,.67,-.03]);canopy.scale.z=1.2;canopy.rotation.y=Math.PI/4;
  box(g,[.05,.42,.05],mats.wood,[0,.39,0]);
  const sailor=person(g,mats.clothOchre);sailor.root.scale.setScalar(.5);sailor.root.position.set(0,.15,.18);
  return g;
}
const boats=[{group:boat('#914b3b',.86),t:.17,speed:.019},{group:boat('#b37b43',.68),t:.66,speed:.015}];
const boatCurve=new THREE.CatmullRomCurve3(canalPts.map(p=>new THREE.Vector3(p[0],.19,p[1])),false,'catmullrom',.3);

// Orange koi with little fan tails glide beneath the water.
const fish=[];
function koi(color, t, size=1) {
  const g=new THREE.Group();scene.add(g);g.scale.setScalar(size);
  const body=sphere(g,[.13,.075,.32],mat(color,.42),[0,0,0]);
  sphere(g,[.105,.065,.14],mats.ceramic,[0,.018,.12]);
  const tail=mesh(new THREE.ConeGeometry(.12,.23,3),mat(color,.48),g,[0,.015,-.32]);tail.rotation.x=Math.PI/2;tail.rotation.z=Math.PI;
  for(const side of [-1,1]){const fin=mesh(new THREE.ConeGeometry(.055,.16,3),mat(color),g,[side*.12,-.025,-.03]);fin.rotation.z=side*-.8;}
  const eyeMat=new THREE.MeshBasicMaterial({color:'#171c19'});sphere(g,[.018,.018,.018],eyeMat,[.064,.03,.19]);sphere(g,[.018,.018,.018],eyeMat,[-.064,.03,.19]);
  fish.push({group:g,t,phase:rand()*6.28,speed:.042,curve:new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.45,.13,.5),new THREE.Vector3(2.2,.13,-.05),new THREE.Vector3(3.3,.13,.25),new THREE.Vector3(3.6,.13,1.2),new THREE.Vector3(2.55,.13,1.65),new THREE.Vector3(1.6,.13,1.0)
  ],true)});
}
koi('#c96542',.1,1);koi('#e2d4b1',.28,.76);koi('#c95639',.53,.9);koi('#d9a94e',.78,.66);

// Ripple rings expand and fade by the shore, while blossom petals pass in the breeze.
const ripples=[];
for(let i=0;i<8;i++){
  const ring=mesh(new THREE.TorusGeometry(.14,.012,4,28),new THREE.MeshBasicMaterial({color:'#d4cba5',transparent:true,opacity:.42}),scene,[2.5+(rand()-.5)*2.7,.09,.53+(rand()-.5)*1.8]);
  ring.rotation.x=Math.PI/2;ripples.push({ring,phase:rand()*4});
}
const petals=[];
for(let i=0;i<24;i++){
  const p=mesh(new THREE.SphereGeometry(.055,7,5),i%3?mat('#dca697',.7):mat('#e4cbaa',.7),scene,[rand()*12-6,.65+rand()*2,rand()*12-6]);
  p.scale.set(1.5,.3,1);petals.push({mesh:p,phase:rand()*6.28,speed:.12+rand()*.12});
}

// Fireflies and floating dust, entirely procedural points.
const motes=[];const moteGeo=new THREE.BufferGeometry();const motePositions=new Float32Array(170*3);
for(let i=0;i<170;i++){motes.push({x:(rand()-.5)*14,z:(rand()-.5)*14,y:.45+rand()*2.8,phase:rand()*6.28,amp:.1+rand()*.4});motePositions[i*3]=motes[i].x;motePositions[i*3+1]=motes[i].y;motePositions[i*3+2]=motes[i].z;}
moteGeo.setAttribute('position',new THREE.BufferAttribute(motePositions,3));
const moteMat=new THREE.PointsMaterial({color:'#f2d694',size:.065,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending});
const motePoints=new THREE.Points(moteGeo,moteMat);scene.add(motePoints);

// Location pins are HTML for clarity and are positioned over the world each frame.
const locations=[
  {name:'Moon Gate Pavilion',note:'A quiet place above the water',point:new THREE.Vector3(-2.15,2.7,-.15),distance:13},
  {name:'The Koi Pool',note:'Four small shadows beneath the ripples',point:new THREE.Vector3(2.5,.15,.53),distance:11},
  {name:'Bamboo Court',note:'Listen for the leaves in the breeze',point:new THREE.Vector3(5.7,1.8,2.8),distance:12},
  {name:'Stone & Sand Garden',note:'A mountain range in miniature',point:new THREE.Vector3(.7,.3,-4.8),distance:11},
];
const hotspotEls=[];
for(const loc of locations){const e=document.createElement('button');e.className='hotspot-label';e.textContent=loc.name;e.setAttribute('aria-label',`Focus ${loc.name}`);e.addEventListener('click',()=>focus(loc));app.appendChild(e);hotspotEls.push(e);}
function focus(loc){
  document.querySelector('#location-name').textContent=loc.name;document.querySelector('#location-note').textContent=loc.note;
  const startTarget=controls.target.clone(), endTarget=loc.point.clone();endTarget.y=Math.max(.1,Math.min(1.1,loc.point.y*.28));
  const startCamera=camera.position.clone(),offset=camera.position.clone().sub(controls.target);
  if(loc.distance)offset.setLength(loc.distance);const endCamera=loc.viewPosition?.clone()??endTarget.clone().add(offset);const start=performance.now();
  function move(now){const t=Math.min(1,(now-start)/1100),e=1-Math.pow(1-t,3);controls.target.lerpVectors(startTarget,endTarget,e);camera.position.lerpVectors(startCamera,endCamera,e);controls.update();if(t<1)requestAnimationFrame(move);}
  requestAnimationFrame(move);showToast(`Wandering to ${loc.name}`);
}
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove('show'),2100);}
function updateHotspots(){
  locations.forEach((loc,i)=>{const p=loc.point.clone().project(camera);const x=(p.x*.5+.5)*innerWidth,y=(-p.y*.5+.5)*innerHeight;const visible=p.z<1&&x>innerWidth*.38&&x<innerWidth-35&&y>90&&y<innerHeight-85&&camera.position.distanceTo(loc.point)<loc.distance+1.5;
    hotspotEls[i].style.display=visible?'block':'none';hotspotEls[i].style.left=`${x+13}px`;hotspotEls[i].style.top=`${y-12}px`;});
}

let nightMode=false;
function setMood(night){
  nightMode=night;const target=night?1:0;waterMaterial.uniforms.uNight.value=target;
  hemi.color.set(night?'#7188aa':'#f5ead2');hemi.groundColor.set(night?'#24364a':'#566a5d');hemi.intensity=night?1.15:2.05;
  sun.color.set(night?'#a6c6ed':'#ffd5a0');sun.intensity=night ? .55 : 3.2;sun.position.set(night?6:-8,night?13:15,night?-8:8);
  fill.color.set(night?'#7ba2c4':'#c7ded3');fill.intensity=night?1.35:1.05;
  ambient.intensity=night?.42:.22;
  scene.background.set(night?'#182633':'#dddccf');scene.fog.color.set(night?'#182633':'#dddccf');
  renderer.toneMappingExposure=night?1.02:1.18;
  document.querySelector('#weather-label').textContent=night?'BLUE HOUR':'GOLDEN HOUR';document.querySelector('#clock-label').textContent=night?'20:16':'17:42';
  document.querySelectorAll('.mood-option').forEach(b=>b.classList.toggle('active',b.dataset.mood===(night?'moon':'golden')));
  showToast(night?'The garden settles into moonlight':'The last light returns to the garden');
}
document.querySelectorAll('.mood-option').forEach(b=>b.addEventListener('click',()=>setMood(b.dataset.mood==='moon')));
document.querySelector('#reset-view').addEventListener('click',()=>{focus({name:'Moon Gate Pavilion',note:'A quiet place above the water',point:new THREE.Vector3(1.2,.35,.1),viewPosition:new THREE.Vector3(13.8,14.7,19.8)});showToast('The whole garden, in one glance');});
document.querySelector('#zoom-in').addEventListener('click',()=>{camera.position.addScaledVector(camera.position.clone().sub(controls.target).normalize(),-1.5);controls.update();});
document.querySelector('#zoom-out').addEventListener('click',()=>{camera.position.addScaledVector(camera.position.clone().sub(controls.target).normalize(),1.5);controls.update();});
document.querySelector('#explore-button').addEventListener('click',()=>focus(locations[0]));
let audioContext=null,ambientGain=null,ambientOn=false;
document.querySelector('#sound-button').addEventListener('click',async e=>{
  const button=e.currentTarget;
  if(!audioContext){
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;
    if(!AudioContextClass){showToast('Ambient sound is not supported in this browser');return;}
    audioContext=new AudioContextClass();
    const buffer=audioContext.createBuffer(1,audioContext.sampleRate*3,audioContext.sampleRate),data=buffer.getChannelData(0);
    let last=0;for(let i=0;i<data.length;i++){const white=Math.random()*2-1;last=last*.94+white*.06;data[i]=last*2.8;}
    const source=audioContext.createBufferSource();source.buffer=buffer;source.loop=true;
    const low=audioContext.createBiquadFilter();low.type='lowpass';low.frequency.value=780;low.Q.value=.35;
    const high=audioContext.createBiquadFilter();high.type='highpass';high.frequency.value=115;high.Q.value=.35;
    ambientGain=audioContext.createGain();ambientGain.gain.value=0;
    source.connect(low).connect(high).connect(ambientGain).connect(audioContext.destination);source.start();
  }
  await audioContext.resume();ambientOn=!ambientOn;
  ambientGain.gain.setTargetAtTime(ambientOn ? .035 : 0,audioContext.currentTime,.35);
  button.classList.toggle('muted',!ambientOn);button.setAttribute('aria-label',ambientOn?'Turn ambient sound off':'Turn ambient sound on');
  showToast(ambientOn?'Soft garden ambience is on':'Ambient sound is off');
});

// A faint distant cloud bank is represented by translucent procedural cloud puffs.
const cloudGroups=[];
for(let c=0;c<3;c++){
  const g=new THREE.Group();g.position.set(-7+c*6,7.4,-7.5-c*.5);scene.add(g);
  for(let i=0;i<5;i++){const cloud=sphere(g,[.55+rand()*.45,.16+rand()*.1,.32+rand()*.18],new THREE.MeshBasicMaterial({color:'#f4eee1',transparent:true,opacity:.2,depthWrite:false}),[(i-2)*.65,rand()*.16,rand()*.22]);cloud.castShadow=false;}
  cloudGroups.push(g);
}

const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;controls.update();waterMaterial.uniforms.uTime.value=t;
  swayers.forEach(s=>{s.root.rotation.z=Math.sin(t*.75+s.phase)*s.amount;s.root.rotation.x=Math.cos(t*.6+s.phase)*s.amount*.65;});
  walkers.forEach(w=>{w.t=(w.t+w.speed*dt)%1;const p=footpath.getPointAt(w.t),tangent=footpath.getTangentAt(w.t);w.root.position.set(p.x,.18+Math.sin(t*2+w.phase)*.025,p.z);w.root.rotation.y=Math.atan2(tangent.x,tangent.z);w.legs.forEach((leg,i)=>leg.rotation.x=Math.sin(t*5+w.phase+i*Math.PI)*.48);w.arms.forEach((arm,i)=>arm.rotation.x=Math.sin(t*5+w.phase+i*Math.PI+Math.PI)*.28);});
  boats.forEach((b,i)=>{b.t=(b.t+b.speed*dt)%1;const p=boatCurve.getPointAt(b.t),tan=boatCurve.getTangentAt(b.t);b.group.position.set(p.x,p.y+Math.sin(t*1.8+i)*.025,p.z);b.group.rotation.y=Math.atan2(tan.x,tan.z);b.group.rotation.z=Math.sin(t*1.1+i)*.025;});
  fish.forEach(f=>{f.t=(f.t+f.speed*dt)%1;const p=f.curve.getPointAt(f.t),tan=f.curve.getTangentAt(f.t);f.group.position.set(p.x,p.y+Math.sin(t*2+f.phase)*.025,p.z);f.group.rotation.y=Math.atan2(tan.x,tan.z);f.group.children[2].rotation.y=Math.sin(t*5+f.phase)*.35;});
  ripples.forEach(r=>{const q=(t*.24+r.phase)%1;r.ring.scale.setScalar(.4+q*2.2);r.ring.material.opacity=(1-q)*.45;});
  petals.forEach(p=>{p.mesh.position.x+=Math.sin(t*.35+p.phase)*.0018;p.mesh.position.z+=p.speed*.002;p.mesh.position.y=.8+Math.sin(t*.6+p.phase)*.22;if(p.mesh.position.z>7)p.mesh.position.z=-7;});
  motes.forEach((m,i)=>{motePositions[i*3]=m.x+Math.sin(t*.35+m.phase)*m.amp;motePositions[i*3+1]=m.y+Math.sin(t*.65+m.phase)*.2;motePositions[i*3+2]=m.z+Math.cos(t*.3+m.phase)*m.amp;});moteGeo.attributes.position.needsUpdate=true;
  cloudGroups.forEach((g,i)=>{g.position.x+=.0007*(i+1);if(g.position.x>10)g.position.x=-10;});
  glowLights.forEach((v,i)=>v.light.intensity=(nightMode?1.45:.78)+Math.sin(t*1.6+v.phase)*.16);
  updateHotspots();renderer.render(scene,camera);
}
animate();
setTimeout(()=>loading.classList.add('done'),850);

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));});
