import * as THREE from 'three';
import { G, NOISE, MIST } from './materials.js';
import { SKY_GLSL } from './sky.js';
import { W, D, HX, HZ, H } from './layout.js';

// Lake Superior, cast in tinted resin: a rippling top with planar reflections and
// translucent sides, so the deep end can be inspected from the edge of the table.
const WAVE = /* glsl */`
float swell(vec2 p, float t){
  float lake = smoothstep(4., 30., p.x);
  return (sin(p.x * .55 + p.y * .23 + t * 1.1) * .035 + sin(p.x * .21 - p.y * .48 + t * .8) * .045 + sin(p.x * 1.3 + p.y * .9 + t * 1.9) * .012) * mix(.35, 1., lake);
}`;
export const WAKES = 8;

export class Water {
  constructor(scene, sky) {
    this.wakes = Array.from({ length: WAKES }, () => new THREE.Vector4(0, 0, 1, 0));
    this.wakeInfo = Array.from({ length: WAKES }, () => new THREE.Vector4(0, 0, 0, 0)); // halfLength, halfBeam, speed, trail
    this.rt = new THREE.WebGLRenderTarget(1024, 576, { type: THREE.HalfFloatType, samples: 0 });
    this.texMat = new THREE.Matrix4();
    this.u = { uRefl: { value: this.rt.texture }, uTexMat: { value: this.texMat }, uWake: { value: this.wakes }, uWakeI: { value: this.wakeInfo }, uReflOn: { value: 1 }, ...sky.u };

    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.16, metalness: 0, transparent: true, envMapIntensity: 0 });
    mat.onBeforeCompile = (sh) => {
      for (const k of ['uTime', 'uField', 'uMist', 'uMistColor', 'uCam', 'uNight', 'uSnow', 'uLamps']) sh.uniforms[k] = G[k];
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vW; varying vec4 vRef; uniform mat4 uTexMat; uniform float uTime; ${WAVE}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed.y += swell(position.xz, uTime);`)
        .replace('#include <project_vertex>', `#include <project_vertex>\n vW = (modelMatrix * vec4(transformed, 1.)).xyz; vRef = uTexMat * vec4(vW.x, 0., vW.z, 1.);`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', /* glsl */`#include <common>
          varying vec3 vW; varying vec4 vRef; uniform float uTime, uNight, uSnow, uReflOn; uniform sampler2D uField, uRefl, uLamps; uniform vec3 uCam;
          uniform vec4 uWake[${WAKES}]; uniform vec4 uWakeI[${WAKES}];
          ${NOISE}${MIST}${SKY_GLSL}
          vec2 rip(vec2 p, float t){
            vec2 e = vec2(.06, 0.);
            #define HH(q) (.56 * vnoise((q) * 1.1 + vec2(t * .22, t * .13)) + .30 * vnoise((q) * 2.3 + vec2(7.1 + t * .3, 7.1)) + .6 * vnoise((q) * 3.1 - vec2(t * .5, t * .21)) * .5 + .35 * vnoise((q) * 7. + vec2(-t * .7, t * .6)) * .3)
            float a = HH(p); return vec2(HH(p + e.xy) - a, HH(p + e.yx) - a) / .06;
          }`)
        .replace('#include <emissivemap_fragment>', /* glsl */`#include <emissivemap_fragment>
          vec2 mUv = vW.xz / vec2(${W}., ${D}.) + .5;
          float ground = texture2D(uField, mUv).b;
          float depth = max(0., -ground);
          float lake = smoothstep(2., 26., vW.x);
          vec2 rp = rip(vW.xz, uTime) * mix(.09, .15, lake);
          vec3 V = normalize(uCam - vW);
          float dist = length(uCam - vW);
          rp *= mix(1., .45, smoothstep(60., 190., dist));
          // wakes
          float foam = 0.; vec2 wk = vec2(0.);
          for (int i = 0; i < ${WAKES}; i++) {
            vec4 w = uWake[i], q = uWakeI[i]; if (q.x < .01) continue;
            vec2 r = vW.xz - w.xy; float along = dot(r, w.zw), side = dot(r, vec2(-w.w, w.z));
            float back = -along - q.x * .86;                     // distance astern
            float as = abs(side), sp = q.z;
            float fade = exp(-max(back, 0.) / max(q.w, .1)) * step(0., back) * sp;
            float churn = smoothstep(q.y * 1.1 + back * .05, 0., as) * fade;
            foam += churn * (.35 + .9 * vnoise(vec2(along * 1.6, side * 3.) + uTime * .4));
            float fromBow = q.x - along, arm = q.y * .7 + fromBow * .24;
            float vee = exp(-pow((as - arm) / (.16 + fromBow * .02), 2.)) * step(0., fromBow) * exp(-fromBow / (q.w * 1.1 + q.x)) * sp;
            foam += vee * .55 * (.4 + vnoise(vW.xz * 3.));
            wk += vec2(-w.w, w.z) * sign(side) * vee * .5 * sin(fromBow * 3. - uTime * 5.);
            float beam = q.y * pow(clamp((q.x + .12 - along) / (q.y * 1.4), 0., 1.), .55);
            float hull = smoothstep(beam + .34, beam + .05, as) * smoothstep(q.x + .25, q.x - .3, abs(along));
            foam += hull * (.12 + .4 * sp) * vnoise(vW.xz * 5. + uTime);
          }
          rp += wk * .5;
          // shoreline: lazy foam lines running in with the swell
          float n = vnoise(vW.xz * 1.7 + uTime * .15);
          float band = sin(depth * 6.5 + uTime * 1.25 + n * 2.6);
          float shore = smoothstep(.95, .0, depth) * smoothstep(.45, .98, band) * mix(.35, 1., lake) + smoothstep(.14, .02, depth) * .7;
          foam += shore * (.55 + .6 * vnoise(vW.xz * 7.));
          vec2 cq = vec2(vW.x * .8 + vW.z * .35, vW.z * .8 - vW.x * .35); float gust = smoothstep(.42, .68, vnoise(vW.xz * .05 + uTime * .03));
          float caps = smoothstep(.62, .82, vnoise(cq * vec2(.9, 3.4) + vec2(-uTime * .5, 0.))) * smoothstep(.55, .8, vnoise(cq * vec2(3.1, 9.) + vec2(-uTime * .5, 0.))) * lake * gust * .75;
          foam = clamp(foam + caps, 0., 1.);
          vec3 wNor = normalize(vec3(-rp.x, 1., -rp.y));
          normal = normalize((viewMatrix * vec4(wNor, 0.)).xyz);
          vec3 shallow = mix(vec3(.16, .30, .28), vec3(.10, .34, .36), lake), deep = mix(vec3(.018, .062, .082), vec3(.008, .052, .085), lake);
          vec3 body = mix(shallow, deep, 1. - exp(-depth * .85));
          // winter: pancake ice packs in along the shore and the slips
          float ice = 0.;
          if (uSnow > .01) { vec2 ip = vW.xz * 1.15 + vec2(sin(uTime * .1), cos(uTime * .08)) * .1; vec2 ic = floor(ip), fp = fract(ip); float d1 = 9., id = 0.; for (int a = -1; a < 2; a++) for (int b = -1; b < 2; b++) { vec2 o = vec2(float(a), float(b)); float hh = h21(ic + o); vec2 c = o + .5 + (vec2(hh, h21(ic + o + 7.7)) - .5) * .7 - fp; float l = length(c) + hh * .1; if (l < d1) { d1 = l; id = hh; } }
            float pack = smoothstep(2.9, .2, depth + (fbm2(vW.xz * .16) - .45) * 3.4); ice = smoothstep(.50, .44, d1) * step(id, pack * 1.15) * uSnow * smoothstep(.02, .2, pack); body = mix(body, vec3(.70, .80, .88) * (.86 + .2 * id) * mix(.72, 1., smoothstep(.28, .5, d1) + .55), ice); }
          foam *= 1. - ice; diffuseColor.rgb = mix(body, vec3(.86, .91, .93), foam * .92);
          diffuseColor.a = mix(mix(.30, .955, 1. - exp(-depth * 1.1)), 1., max(foam * .8, ice));
          roughnessFactor = mix(.17, .8, max(foam, ice)); float matte = max(foam * .8, ice * .92);`)
        .replace('#include <opaque_fragment>', /* glsl */`
          {
            float fr = .025 + .975 * pow(1. - max(dot(wNor, V), 0.), 5.);
            fr = mix(fr, min(1., fr * 1.5 + .09), .8);
            vec2 uv = vRef.xy / vRef.w + rp * vec2(.10, .22) * clamp(40. / dist, .25, 1.6);
            vec3 R = reflect(-V, wNor); R.y = abs(R.y);
            vec3 sk = skyColor(R);
            vec3 rf = mix(sk, texture2D(uRefl, clamp(uv, .002, .998)).rgb, uReflOn);
            outgoingLight = mix(outgoingLight, rf, clamp(fr * (1. - matte), 0., 1.));
            vec3 lamp = texture2D(uLamps, mUv).rgb; outgoingLight += lamp * lamp * uNight * vec3(.10, .13, .13);
            diffuseColor.a = max(diffuseColor.a, fr);
            outgoingLight = applyMist(outgoingLight, vW, uCam, uTime);
          }
          #include <opaque_fragment>`);
    };
    this.mat = mat;

    // Only tile the parts of the board that are actually wet.
    const nx = 250, nz = 184, pos = [], idx = [], id = new Int32Array((nx + 1) * (nz + 1)).fill(-1), wet = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) wet.push(H(-HX + (i / nx) * W, -HZ + (j / nz) * D) < 0.14);
    const V = (i, j) => { const k = j * (nx + 1) + i; if (id[k] < 0) { id[k] = pos.length / 3; pos.push(-HX + (i / nx) * W, 0, -HZ + (j / nz) * D); } return id[k]; };
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * (nx + 1) + i;
      if (wet[k] || wet[k + 1] || wet[k + nx + 1] || wet[k + nx + 2]) { const a = V(i, j), b = V(i + 1, j), c = V(i + 1, j + 1), d = V(i, j + 1); idx.push(a, d, c, a, c, b); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.receiveShadow = true; this.mesh.renderOrder = 2; this.mesh.frustumCulled = false;
    scene.add(this.mesh);

    this.sides(scene, sky);
    this.vcam = new THREE.PerspectiveCamera();
  }

  sides(scene, sky) {
    const pos = [], bot = [], nor = [], N = 300;
    const strip = (f, n) => {
      for (let i = 0; i < N; i++) {
        const [x0, z0] = f(i / N), [x1, z1] = f((i + 1) / N);
        const h0 = H(x0 * 0.9999, z0 * 0.9999), h1 = H(x1 * 0.9999, z1 * 0.9999);
        if (h0 >= 0 && h1 >= 0) continue;
        const b0 = Math.min(h0, 0), b1 = Math.min(h1, 0);
        for (const [x, y, z, t] of [[x0, b0, z0, 0], [x1, b1, z1, 0], [x1, 0, z1, 1], [x0, b0, z0, 0], [x1, 0, z1, 1], [x0, 0, z0, 1]]) { pos.push(x, y, z); bot.push(t); nor.push(...n); }
      }
    };
    const e = 0.02;
    strip((t) => [-HX + t * W, HZ + e], [0, 0, 1]);
    strip((t) => [HX + e, HZ - t * D], [1, 0, 0]);
    strip((t) => [HX - t * W, -HZ - e], [0, 0, -1]);
    strip((t) => [-HX - e, -HZ + t * D], [-1, 0, 0]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('aTop', new THREE.Float32BufferAttribute(bot, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.FrontSide,
      uniforms: { uTime: G.uTime, uNight: G.uNight, uCam: G.uCam, ...sky.u },
      vertexShader: `attribute float aTop; varying vec3 vW, vN; uniform float uTime; ${WAVE}
        void main(){ vec3 p = position; p.y += aTop * swell(p.xz, uTime); vW = p; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
      fragmentShader: /* glsl */`varying vec3 vW, vN; uniform float uTime, uNight; uniform vec3 uCam; ${NOISE}${SKY_GLSL}
        void main(){
          vec3 V = normalize(uCam - vW);
          float d = clamp(-vW.y / 6., 0., 1.);
          float s = vW.x * abs(vN.z) + vW.z * abs(vN.x);
          vec3 c = mix(vec3(.055, .27, .31), vec3(.006, .042, .075), pow(d, .62));
          float ray = fbm2(vec2(s * .35 + vW.y * .22 + uTime * .05, uTime * .07)) * smoothstep(1., .1, d);
          c += vec3(.10, .30, .28) * smoothstep(.38, .75, ray) * .55;
          vec3 light = uHor * .55 + uTop * .35 + uSunCol * uSunVis * (.35 + .5 * max(dot(vN, uSunDir), 0.));
          c *= light;
          float line = smoothstep(.10, .0, -vW.y); c += line * uHor * .42;
          float f = pow(1. - max(dot(vN, V), 0.), 4.);
          c = mix(c, skyColor(reflect(-V, vN)), .05 + f * .5);
          gl_FragColor = vec4(c, mix(.38, .74, smoothstep(0., .8, d)) + f * .1);
        }`,
    });
    this.sideMesh = new THREE.Mesh(g, m); this.sideMesh.renderOrder = 3; this.sideMesh.layers.set(1);
    scene.add(this.sideMesh);
  }

  /** Mirror the camera in the lake and render what it sees. */
  reflect(renderer, scene, camera) {
    if (camera.position.y < 0.3) { this.u.uReflOn.value = 0; return; }
    this.u.uReflOn.value = 1;
    const v = this.vcam;
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    v.position.set(e[12], -e[13], e[14]);
    const target = new THREE.Vector3(e[12] - e[8], -(e[13] - e[9]), e[14] - e[10]);
    v.up.set(e[4], -e[5], e[6]);
    v.lookAt(target);
    v.layers.set(0); v.layers.enable(2);
    v.projectionMatrix.copy(camera.projectionMatrix);
    v.updateMatrixWorld(); v.matrixWorldInverse.copy(v.matrixWorld).invert();
    this.texMat.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    // oblique near plane at the waterline
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.02).applyMatrix4(v.matrixWorldInverse);
    const cp = new THREE.Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant), p = v.projectionMatrix.elements;
    const q = new THREE.Vector4((Math.sign(cp.x) + p[8]) / p[0], (Math.sign(cp.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]);
    cp.multiplyScalar(2 / cp.dot(q));
    p[2] = cp.x; p[6] = cp.y; p[10] = cp.z + 1; p[14] = cp.w;
    v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
    const m = this.mesh.visible; this.mesh.visible = false;
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, v);
    renderer.setRenderTarget(null);
    this.mesh.visible = m;
  }
  resize(w, h, k) { this.rt.setSize(Math.max(2, Math.round(w * k)), Math.max(2, Math.round(h * k))); }
}
