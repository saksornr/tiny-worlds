// The sky around the tabletop, and the clock that drives sun, moon, fog and colour.
import * as THREE from 'three';
import { clamp, lerp } from '../util/rng.js';

const C = (h) => new THREE.Color(h);

// hour, zenith, horizon, sunColor, sunIntensity, hemiSky, hemiGround, hemiInt, fog, night, exposure, saturation
const KEYS = [
  [0, '#060b22', '#1c2752', '#8fa8ff', 0.62, '#6276b8', '#2a2430', 0.95, '#141b38', 1.0, 1.1, 1.08],
  [4.8, '#0b1230', '#2c3560', '#8fa8ff', 0.5, '#5668a4', '#2a2430', 0.85, '#1c2342', 0.96, 1.08, 1.05],
  [6.2, '#4b68ad', '#f6ab90', '#ffa878', 1.7, '#a9b4e0', '#5c4a48', 0.95, '#c8a8b4', 0.34, 1.05, 1.08],
  [8, '#6aa6e0', '#e6eef0', '#ffe6c6', 2.6, '#cfe2ff', '#8a7a5e', 1.05, '#d3e0e8', 0.0, 1.0, 1.06],
  [12.5, '#4f94dc', '#d2e8f6', '#fff6e8', 2.9, '#d6e8ff', '#8d7d60', 1.1, '#cfe0ec', 0.0, 0.95, 1.05],
  [16.2, '#5e93d2', '#f8e2bc', '#ffe0b0', 2.8, '#d4ddf6', '#94785c', 1.22, '#ead8bc', 0.0, 1.02, 1.04],
  [17.6, '#6f8ac8', '#ffd09a', '#ffc47e', 2.75, '#cbc8ee', '#8e6c56', 1.28, '#ecc4a0', 0.14, 1.07, 1.04],
  [18.6, '#45498e', '#ff8c5e', '#ff7440', 1.55, '#a590c8', '#5c3e42', 1.0, '#b47078', 0.55, 1.08, 1.14],
  [19.5, '#1b2660', '#77588c', '#9c8ad8', 0.55, '#7880bc', '#38304a', 1.05, '#4a3f66', 0.86, 1.1, 1.1],
  [21, '#070d28', '#202c5a', '#8fa8ff', 0.62, '#6276b8', '#2a2430', 0.95, '#161d3a', 1.0, 1.1, 1.08],
  [24, '#060b22', '#1c2752', '#8fa8ff', 0.62, '#6276b8', '#2a2430', 0.95, '#141b38', 1.0, 1.1, 1.08],
];

export function sampleTime(h) {
  h = ((h % 24) + 24) % 24;
  let i = 0;
  while (i < KEYS.length - 2 && h > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = clamp((h - a[0]) / (b[0] - a[0]), 0, 1);
  const col = (k) => C(a[k]).lerp(C(b[k]), t);
  const num = (k) => lerp(a[k], b[k], t);
  return {
    top: col(1), horizon: col(2), sunColor: col(3), sunInt: num(4), hemiSky: col(5), hemiGround: col(6), hemiInt: num(7),
    fog: col(8), night: num(9), exposure: num(10), saturation: num(11),
  };
}

/** direction toward the light that is currently casting shadows */
export function lightDirection(h, out = new THREE.Vector3()) {
  h = ((h % 24) + 24) % 24;
  if (h >= 5.6 && h < 19.1) {
    const a = ((h - 6) / 12.4) * Math.PI;
    out.set(Math.cos(a) * 0.95, Math.max(0.3, Math.sin(a) * 0.95), 0.55);
  } else {
    const a = (((h < 12 ? h + 24 : h) - 19) / 11) * Math.PI;
    out.set(Math.cos(a) * 0.6, 0.55 + Math.sin(clamp(a, 0, Math.PI)) * 0.4, 0.5);
  }
  return out.normalize();
}

export class Sky {
  constructor(scene) {
    this.u = {
      uTop: { value: C('#5e93d2') },
      uHor: { value: C('#f8dcae') },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunCol: { value: C('#ffd294') },
      uNight: { value: 0 },
      uTime: { value: 0 },
      uCloudy: { value: 0.35 },
      uFlash: { value: 0 },
    };
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop, uHor, uSunDir, uSunCol; uniform float uNight, uTime, uCloudy, uFlash; varying vec3 vD;
        float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float h31(vec3 p){ p=fract(p*0.3183099+vec3(0.1,0.2,0.3)); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*n2(p); p*=2.1; a*=0.5; } return s; }
        void main(){
          vec3 d = normalize(vD);
          float y = d.y;
          vec3 col = mix(uHor, uTop, pow(clamp(y*1.25+0.08, 0.0, 1.0), 0.62));
          // below the horizon: the dim warmth of the room around the table
          col = mix(col, uHor*vec3(0.55,0.42,0.38), smoothstep(0.02, -0.28, y));
          float s = max(dot(d, uSunDir), 0.0);
          col += uSunCol * (pow(s, 8.0)*0.22 + pow(s, 64.0)*0.3) * (1.0 - uNight*0.75);
          col += uSunCol * smoothstep(0.99955, 0.9998, s) * 6.0 * (1.0 - uNight);
          // moon
          vec3 md = normalize(vec3(-0.45, 0.42, -0.8));
          float m = dot(d, md);
          float disc = smoothstep(0.99935, 0.9996, m);
          float craters = 0.75 + 0.35*n2(d.xy*260.0);
          col = mix(col, vec3(1.55,1.5,1.3)*craters, disc*uNight);
          col += vec3(0.5,0.55,0.8) * pow(max(m,0.0), 300.0) * 0.35 * uNight;
          // stars
          vec3 q = d*190.0; vec3 id = floor(q);
          float r = h31(id);
          float star = step(0.9925, r) * smoothstep(0.42, 0.0, length(fract(q)-0.5));
          col += vec3(1.0,0.96,0.9) * star * uNight * (0.8 + 0.6*sin(uTime*2.0 + r*900.0)) * smoothstep(0.0, 0.2, y) * 2.0;
          // wispy clouds
          if (y > -0.02) {
            vec2 uv = d.xz / (y + 0.22) * 1.6 + vec2(uTime*0.006, 0.0);
            float c = smoothstep(0.52, 0.86, fbm(uv + fbm(uv*1.7)*0.6));
            vec3 cc = mix(uHor*1.12, vec3(1.0), 0.25) * mix(1.0, 0.32, uNight) + uSunCol*pow(s,4.0)*0.35;
            col = mix(col, cc, c * uCloudy * smoothstep(-0.02, 0.16, y));
          }
          col += uFlash;
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1400, 48, 24), m);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -10;
    scene.add(this.mesh);
  }
}
