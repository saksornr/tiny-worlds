import * as THREE from 'three';
import { BOARD, CREEK, FALLS, heightAt } from './layout.js';
import { shared } from '../core/materials.js';
import { softDot } from '../core/textures.js';
import { makeRand, clamp } from '../core/util.js';

/** Seabed heights baked into a texture so the water knows its own depth. */
function depthTexture() {
  const w = 440, h = 360;
  const data = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = BOARD.x0 + ((i + 0.5) / w) * (BOARD.x1 - BOARD.x0);
      const z = BOARD.z0 + ((j + 0.5) / h) * (BOARD.z1 - BOARD.z0);
      const v = Math.round(clamp((heightAt(x, z) + 16) / 20) * 255);
      data.set([v, v, v, 255], (j * w + i) * 4);
    }
  }
  const t = new THREE.DataTexture(data, w, h);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

const NOISE = /* glsl */ `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}`;

export class Water {
  constructor(renderer, scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.enabled = true;
    this.target = new THREE.WebGLRenderTarget(1024, 640, { type: THREE.HalfFloatType });
    this.virtual = new THREE.PerspectiveCamera();
    this.textureMatrix = new THREE.Matrix4();
    this.hidden = [];

    this.uniforms = {
      uTime: shared.uTime,
      uRain: shared.uRain,
      uReflection: { value: this.target.texture },
      uTextureMatrix: { value: this.textureMatrix },
      uDepthMap: { value: depthTexture() },
      uDeep: { value: new THREE.Color('#123f4d') },
      uShallow: { value: new THREE.Color('#3f8a86') },
      uSky: { value: new THREE.Color('#a9c3cf') },
      uSunDir: { value: new THREE.Vector3(0.3, 0.6, 0.6).normalize() },
      uSunColor: { value: new THREE.Color('#fff2d0') },
      uFogColor: { value: new THREE.Color('#a9c3cf') },
      uFogDensity: { value: 0.001 },
      uReflect: { value: 1 },
    };

    const geo = new THREE.PlaneGeometry(BOARD.x1 - BOARD.x0, 140, 260, 170);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, BOARD.z1 - 70);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform mat4 uTextureMatrix;
        uniform sampler2D uDepthMap;
        varying vec4 vRefl;
        varying vec3 vWorld;
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vec2 duv = vec2((wp.x + 110.0) / 220.0, (wp.z + 90.0) / 180.0);
          float depth = -(texture2D(uDepthMap, duv).r * 20.0 - 16.0);
          float amp = clamp(depth / 4.0, 0.0, 1.0);
          // keep the rim flush with the cut faces of the block
          amp *= smoothstep(0.0, 2.0, 110.0 - abs(wp.x)) * smoothstep(0.0, 2.0, 90.0 - wp.z);
          vRefl = uTextureMatrix * vec4(wp.x, 0.0, wp.z, 1.0);
          wp.y += amp * (sin(wp.x*0.23 + uTime*1.1)*0.11 + sin(wp.z*0.37 + uTime*1.45)*0.09 + sin((wp.x+wp.z)*0.12 - uTime*0.8)*0.08);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uRain, uFogDensity, uReflect;
        uniform sampler2D uReflection, uDepthMap;
        uniform vec3 uDeep, uShallow, uSky, uSunDir, uSunColor, uFogColor;
        varying vec4 vRefl;
        varying vec3 vWorld;
        ${NOISE}
        float waves(vec2 p){
          float t = uTime;
          return vnoise(p*0.33 + vec2(t*0.35, t*0.21))*0.55
               + vnoise(p*0.85 - vec2(t*0.5, -t*0.3))*0.3
               + vnoise(p*2.1 + vec2(-t*0.6, t*0.8))*0.15;
        }
        float rings(vec2 p){
          float acc = 0.0;
          for (int k = 0; k < 2; k++) {
            vec2 q = p * 0.9 + float(k) * 7.31;
            vec2 id = floor(q), f = fract(q) - 0.5;
            vec2 off = vec2(hash(id), hash(id + 3.7)) - 0.5;
            float age = fract(uTime * 1.3 + hash(id + 9.1));
            float d = length(f - off * 0.4);
            acc += smoothstep(0.045, 0.0, abs(d - age * 0.42)) * (1.0 - age);
          }
          return acc;
        }
        void main(){
          vec2 p = vWorld.xz;
          float e = 0.22;
          float h0 = waves(p);
          vec3 n = normalize(vec3((h0 - waves(p + vec2(e,0.0))) * 1.1, 1.0, (h0 - waves(p + vec2(0.0,e))) * 1.1));
          vec2 duv = vec2((p.x + 110.0) / 220.0, (p.y + 90.0) / 180.0);
          float depth = -(texture2D(uDepthMap, duv).r * 20.0 - 16.0);
          vec3 V = normalize(cameraPosition - vWorld);
          float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 3.0);
          vec4 rc = vRefl;
          rc.xy += n.xz * 0.6 * rc.w * 0.14;
          vec3 refl = mix(uSky, texture2DProj(uReflection, rc).rgb, uReflect);
          vec3 body = mix(uShallow, uDeep, smoothstep(0.0, 8.0, depth));
          vec3 col = mix(body, refl, clamp(0.18 + fres * 0.82, 0.0, 0.9));
          vec3 H = normalize(uSunDir + V);
          col += uSunColor * pow(max(dot(n, H), 0.0), 220.0) * 1.6;
          // foam where the tide laps the shore
          float lap = vnoise(p*1.6 + vec2(uTime*0.4, -uTime*0.3));
          float foam = smoothstep(1.25, 0.1, depth + (lap - 0.5) * 0.9) * smoothstep(0.35, 0.6, lap + 0.15*sin(uTime*1.7 + depth*6.0));
          col = mix(col, vec3(0.82, 0.9, 0.9) * (0.35 + dot(uSky, vec3(0.33))), foam * 0.8);
          if (uRain > 0.01) col += rings(p) * uRain * 0.22 * (uSky + 0.2);
          float alpha = mix(0.62, 0.93, smoothstep(0.0, 6.0, depth));
          alpha = max(alpha, foam);
          float dist = length(cameraPosition - vWorld);
          float fog = 1.0 - exp(-uFogDensity*uFogDensity*dist*dist);
          col = mix(col, uFogColor, fog);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.renderOrder = 2;
    this.walls = this.buildWalls();
    scene.add(this.mesh, this.walls);
    this.hidden.push(this.mesh, this.walls);
  }

  /** The "aquarium glass" where the diorama block cuts through the channel. */
  buildWalls() {
    const pos = [], depth = [], along = [];
    const edge = (ax, az, bx, bz, n) => {
      for (let i = 0; i < n; i++) {
        const x0 = ax + ((bx - ax) * i) / n, z0 = az + ((bz - az) * i) / n;
        const x1 = ax + ((bx - ax) * (i + 1)) / n, z1 = az + ((bz - az) * (i + 1)) / n;
        const h0 = Math.min(0, heightAt(x0, z0)), h1 = Math.min(0, heightAt(x1, z1));
        if (h0 >= 0 && h1 >= 0) continue;
        const s0 = x0 + z0, s1 = x1 + z1;
        const v = [[x0, h0, z0, -h0, s0], [x1, h1, z1, -h1, s1], [x1, 0, z1, 0, s1],
          [x0, h0, z0, -h0, s0], [x1, 0, z1, 0, s1], [x0, 0, z0, 0, s0]];
        for (const p of v) {
          pos.push(p[0], p[1], p[2]);
          depth.push(p[3]);
          along.push(p[4]);
        }
      }
    };
    edge(BOARD.x0, BOARD.z1, BOARD.x1, BOARD.z1, 220);
    edge(BOARD.x1, BOARD.z1, BOARD.x1, BOARD.z0, 180);
    edge(BOARD.x0, BOARD.z0, BOARD.x0, BOARD.z1, 180);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aDepth', new THREE.Float32BufferAttribute(depth, 1));
    geo.setAttribute('aAlong', new THREE.Float32BufferAttribute(along, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        attribute float aDepth, aAlong;
        varying float vDepth, vAlong;
        varying vec3 vWorld;
        void main(){
          vDepth = aDepth; vAlong = aAlong;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uDeep, uShallow, uSky;
        varying float vDepth, vAlong;
        varying vec3 vWorld;
        ${NOISE}
        void main(){
          float d = -vWorld.y;
          float light = clamp(dot(uSky, vec3(0.4)) + 0.12, 0.0, 1.0);
          vec3 col = mix(uShallow*1.15, uDeep*0.55, smoothstep(0.0, 11.0, d));
          // shafts of light and drifting caustic ribbons
          float shaft = smoothstep(0.55, 0.95, vnoise(vec2(vAlong*0.22 + vWorld.y*0.11 + uTime*0.12, uTime*0.07)));
          col += shaft * (1.0 - smoothstep(0.0, 10.0, d)) * 0.16 * light;
          float alpha = mix(0.22, 0.66, smoothstep(0.0, 11.0, d));
          float rim = smoothstep(0.32, 0.0, d);
          col = mix(col, vec3(0.75, 0.9, 0.92) * light, rim);
          alpha = mix(alpha, 0.9, rim);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 3;
    return mesh;
  }

  /** Render the mirrored world (planar reflection, oblique near plane). */
  renderReflection(camera) {
    if (!this.enabled) return;
    const normal = new THREE.Vector3(0, 1, 0);
    const camPos = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld);
    if (camPos.y <= 0.2) return;
    const view = camPos.clone().negate().reflect(normal).negate();
    const rot = new THREE.Matrix4().extractRotation(camera.matrixWorld);
    const look = new THREE.Vector3(0, 0, -1).applyMatrix4(rot).add(camPos);
    const target = look.clone().negate().reflect(normal).negate();
    const v = this.virtual;
    v.position.copy(view);
    v.up.set(0, 1, 0).applyMatrix4(rot).reflect(normal);
    v.lookAt(target);
    v.far = camera.far;
    v.updateMatrixWorld();
    v.projectionMatrix.copy(camera.projectionMatrix);

    this.textureMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    this.textureMatrix.multiply(v.projectionMatrix);
    this.textureMatrix.multiply(v.matrixWorldInverse);

    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, new THREE.Vector3()).applyMatrix4(v.matrixWorldInverse);
    const clip = new THREE.Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    const p = v.projectionMatrix.elements;
    const q = new THREE.Vector4(
      (Math.sign(clip.x) + p[8]) / p[0], (Math.sign(clip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]
    );
    clip.multiplyScalar(2 / clip.dot(q));
    p[2] = clip.x;
    p[6] = clip.y;
    p[10] = clip.z + 1 - 0.003;
    p[14] = clip.w;

    const r = this.renderer;
    const vis = this.hidden.map((o) => o.visible);
    this.hidden.forEach((o) => (o.visible = false));
    const prevTarget = r.getRenderTarget();
    const auto = r.shadowMap.autoUpdate;
    r.shadowMap.autoUpdate = false;
    r.setRenderTarget(this.target);
    r.clear();
    r.render(this.scene, v);
    r.setRenderTarget(prevTarget);
    r.shadowMap.autoUpdate = auto;
    this.hidden.forEach((o, i) => (o.visible = vis[i]));
  }

  setSize(w, h, scale = 0.6) {
    this.target.setSize(Math.max(256, Math.floor(w * scale)), Math.max(192, Math.floor(h * scale)));
  }
}

/** Ketchikan Creek above the tide line, plus the falls where the bear fishes. */
export function buildCreek() {
  const group = new THREE.Group();
  const pos = [], uv = [], steep = [];
  let dist = 0;
  for (let i = 0; i < CREEK.length - 1; i++) {
    const [ax, az, al] = CREEK[i], [bx, bz, bl] = CREEK[i + 1];
    if (al <= 0 && bl <= 0) continue;
    const dx = bx - ax, dz = bz - az;
    const len = Math.hypot(dx, dz);
    const nx = -dz / len, nz = dx / len;
    const falls = Math.abs(al - bl) > 6;
    const w = falls ? 1.7 : 2.6;
    const steps = Math.max(2, Math.ceil(len / 0.8));
    for (let s = 0; s < steps; s++) {
      const t0 = s / steps, t1 = (s + 1) / steps;
      const curve = (t) => (falls ? al + (bl - al) * Math.pow(t, 2.2) : al + (bl - al) * t);
      const p = (t, side) => [ax + dx * t + nx * w * side, curve(t) + 0.06, az + dz * t + nz * w * side];
      const d0 = dist + len * t0, d1 = dist + len * t1;
      const st = falls ? 1 : clamp(Math.abs(al - bl) / len * 2.2);
      const quad = [[p(t0, -1), 0, d0], [p(t0, 1), 1, d0], [p(t1, 1), 1, d1], [p(t0, -1), 0, d0], [p(t1, 1), 1, d1], [p(t1, -1), 0, d1]];
      for (const [v, u, d] of quad) {
        pos.push(...v);
        uv.push(u, d);
        steep.push(st);
      }
    }
    dist += len;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('aSteep', new THREE.Float32BufferAttribute(steep, 1));
  const tint = { value: new THREE.Color('#ffffff') };
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: shared.uTime, uTint: tint },
    transparent: true,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute float aSteep;
      varying vec2 vUv; varying float vSteep;
      void main(){ vUv = uv; vSteep = aSteep; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uTint;
      varying vec2 vUv; varying float vSteep;
      ${NOISE}
      void main(){
        float speed = 2.0 + vSteep * 7.0;
        float n = vnoise(vec2(vUv.x*9.0, vUv.y*(1.4 - vSteep*0.9) - uTime*speed));
        float n2 = vnoise(vec2(vUv.x*17.0 + 3.0, vUv.y*2.4 - uTime*speed*1.4));
        float foam = smoothstep(0.62 - vSteep*0.3, 0.92, n*0.65 + n2*0.45);
        vec3 col = mix(vec3(0.10,0.27,0.27), vec3(0.85,0.93,0.95), clamp(foam + vSteep*0.25, 0.0, 1.0));
        float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        gl_FragColor = vec4(col * uTint, (0.72 + foam*0.25) * edge);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const ribbon = new THREE.Mesh(geo, mat);
  ribbon.renderOrder = 2;
  group.add(ribbon);
  group.userData.tint = tint.value;

  // spray at the foot of the falls
  const rand = makeRand(8);
  const tex = softDot('rgba(255,255,255,0.8)');
  const spray = [];
  for (let i = 0; i < 22; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.4 }));
    s.userData = { t: rand(), x: rand.range(-1.8, 1.8), z: rand.range(-0.6, 1.6), sp: rand.range(0.5, 1.1) };
    spray.push(s);
    group.add(s);
  }
  group.userData.update = (dt, light) => {
    for (const s of spray) {
      const u = s.userData;
      u.t = (u.t + dt * u.sp) % 1;
      s.position.set(FALLS.x - 0.4 + u.x * (0.5 + u.t), FALLS.bottom + 0.2 + Math.sin(u.t * Math.PI) * 1.6, FALLS.z + 1.2 + u.z * u.t);
      s.scale.setScalar(0.6 + u.t * 1.8);
      s.material.opacity = (1 - u.t) * 0.45;
      s.material.color.setScalar(light);
    }
  };
  return group;
}
