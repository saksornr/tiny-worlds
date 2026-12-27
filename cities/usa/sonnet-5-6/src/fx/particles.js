import * as THREE from 'three';
import { softDot } from '../core/textures.js';

/** A small CPU particle pool drawn as round soft points. */
export class Particles {
  constructor(max, { additive = false, soft = additive ? 0 : 0.25 } = {}) {
    this.max = max;
    this.next = 0;
    this.data = Array.from({ length: max }, () => ({ life: 0 }));
    const geo = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.color = new THREE.BufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.meta = new THREE.BufferAttribute(new Float32Array(max * 2), 2).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this.pos);
    geo.setAttribute('aColor', this.color);
    geo.setAttribute('aMeta', this.meta);
    this.uniforms = { uScale: { value: 600 }, uLight: { value: 1 } };
    this.points = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aColor; attribute vec2 aMeta;
        uniform float uScale;
        varying vec3 vColor; varying float vAlpha;
        void main(){
          vColor = aColor; vAlpha = aMeta.y;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aMeta.x * uScale / -mv.z;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uLight;
        varying vec3 vColor; varying float vAlpha;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, ${soft.toFixed(2)}, d) * vAlpha;
          if (a < 0.003) discard;
          gl_FragColor = vec4(vColor * uLight, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
    this.c = new THREE.Color();
  }
  emit(x, y, z, vx, vy, vz, { life = 1, size = 0.4, color = '#ffffff', gravity = 9, grow = 0, drag = 0, alpha = 1 } = {}) {
    const p = this.data[this.next];
    this.next = (this.next + 1) % this.max;
    this.c.set(color);
    Object.assign(p, { x, y, z, vx, vy, vz, life, max: life, size, gravity, grow, drag, alpha, r: this.c.r, g: this.c.g, b: this.c.b });
  }
  update(dt, wind = 0) {
    const P = this.pos.array, C = this.color.array, M = this.meta.array;
    for (let i = 0; i < this.max; i++) {
      const p = this.data[i];
      if (p.life <= 0) {
        M[i * 2] = 0;
        M[i * 2 + 1] = 0;
        continue;
      }
      p.life -= dt;
      p.vy -= p.gravity * dt;
      if (p.drag) {
        const k = Math.exp(-p.drag * dt);
        p.vx *= k; p.vy *= k; p.vz *= k;
      }
      p.x += (p.vx + (p.grow ? wind : 0)) * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.size += p.grow * dt;
      const k = Math.max(0, p.life / p.max);
      P[i * 3] = p.x; P[i * 3 + 1] = p.y; P[i * 3 + 2] = p.z;
      C[i * 3] = p.r; C[i * 3 + 1] = p.g; C[i * 3 + 2] = p.b;
      M[i * 2] = p.size;
      M[i * 2 + 1] = p.alpha * Math.min(1, k * 2.2) * Math.min(1, (1 - k) * 8 + 0.15);
    }
    this.pos.needsUpdate = this.color.needsUpdate = this.meta.needsUpdate = true;
  }
}

/** Foam left flat on the water behind anything that moves through it. */
export class Wakes {
  constructor(max = 900) {
    this.max = max;
    this.next = 0;
    this.items = Array.from({ length: max }, () => ({ life: 0 }));
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2);
    this.alpha = new THREE.InstancedBufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aAlpha', this.alpha);
    this.uniforms = { uLight: { value: 1 }, uMap: { value: softDot() } };
    this.mesh = new THREE.InstancedMesh(geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        attribute float aAlpha;
        varying float vAlpha; varying vec2 vUv;
        void main(){
          vAlpha = aAlpha; vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform float uLight; uniform sampler2D uMap;
        varying float vAlpha; varying vec2 vUv;
        void main(){
          float a = texture2D(uMap, vUv).a * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vec3(0.86, 0.93, 0.95) * uLight, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }), max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    this.acc = 0;
    this.m = new THREE.Matrix4();
  }
  add(x, z, size) {
    const p = this.items[this.next];
    this.next = (this.next + 1) % this.max;
    Object.assign(p, {
      x: x + (Math.random() - 0.5) * size, z: z + (Math.random() - 0.5) * size,
      life: 2.6, size: size * (0.8 + Math.random() * 0.6),
    });
  }
  update(dt) {
    let n = 0;
    for (const p of this.items) {
      if (p.life <= 0) continue;
      p.life -= dt;
      p.size += dt * 0.7;
      this.m.makeScale(p.size, 1, p.size).setPosition(p.x, 0.22, p.z);
      this.mesh.setMatrixAt(n, this.m);
      this.alpha.array[n] = Math.max(0, p.life / 2.6) * 0.42;
      n++;
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.alpha.needsUpdate = true;
  }
}
