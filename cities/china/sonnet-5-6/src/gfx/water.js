// The Jinjiang river: planar reflection, ripples, sunlight glitter and foam along the banks.
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { HW, HD, WATER_Y } from '../world/layout.js';
import { U } from './materials.js';

export function makeWater(scene, shore, { size = 1024 } = {}) {
  const shader = {
    name: 'JinjiangWater',
    uniforms: {
      color: { value: null },
      tDiffuse: { value: null },
      textureMatrix: { value: null },
    },
    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
      void main(){ vUv = textureMatrix * vec4(position,1.0); vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse, uShore; uniform float uTime, uNight, uRain, uReflect;
      uniform vec3 uSunDir, uSunColor, uDeep, uShallow, uSky;
      varying vec4 vUv; varying vec3 vW;
      float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
      float wave(vec2 p, float t){
        return n2(p*0.42 + vec2(t*0.35, t*0.12))*0.62 + n2(p*1.05 - vec2(t*0.22, -t*0.5))*0.28 + n2(p*2.7 + vec2(-t*0.7, t*0.4))*0.1;
      }
      void main(){
        vec2 p = vW.xz; float t = uTime; float e = 0.22;
        float h0 = wave(p,t);
        vec2 g = vec2(wave(p+vec2(e,0.0),t)-h0, wave(p+vec2(0.0,e),t)-h0)/e;
        vec3 V = normalize(cameraPosition - vW);
        vec3 n = normalize(vec3(-g.x*(0.55+uRain*0.5), 1.0, -g.y*(0.55+uRain*0.5)));
        vec4 uvp = vUv; uvp.xy += n.xz * uvp.w * 0.035;
        vec3 refl = uReflect > 0.5 ? texture2DProj(tDiffuse, uvp).rgb : uSky;
        vec2 suv = vec2((vW.x + ${HW.toFixed(1)}) / ${(HW * 2).toFixed(1)}, (vW.z + ${HD.toFixed(1)}) / ${(HD * 2).toFixed(1)});
        vec4 sh = texture2D(uShore, suv);
        float depth = sh.r;           // distance from shore / 8
        float fres = 0.12 + 0.88*pow(1.0 - clamp(dot(V, n), 0.0, 1.0), 3.0);
        vec3 body = mix(uShallow, uDeep, smoothstep(0.0, 0.5, depth));
        vec3 col = mix(body, refl, clamp(fres*0.85 + 0.12, 0.0, 0.8));
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(n,H),0.0), 260.0);
        col += uSunColor * spec * 3.2 * (1.0 - uRain*0.8);
        col += uSunColor * step(0.985, n2(p*3.3 + t*0.9)) * pow(max(dot(n,H),0.0), 30.0) * 1.4;
        // lapping foam
        float d = depth*8.0;
        float band = sin(d*5.6 - t*1.9 + n2(p*0.8)*4.0);
        float foam = smoothstep(0.7, 1.0, band) * smoothstep(1.6, 0.35, d) * smoothstep(0.45, 0.65, n2(p*1.6 + t*0.2));
        foam += smoothstep(0.32, 0.02, d) * (0.5 + 0.35*n2(p*4.0 + t));
        col = mix(col, vec3(0.93,0.96,0.95) * mix(1.0, 0.24, uNight) * mix(vec3(1.0), uSunColor, 0.25), clamp(foam,0.0,1.0)*0.62);
        gl_FragColor = vec4(col, 1.0);
      }`,
  };
  const geo = new THREE.PlaneGeometry(HW * 2 - 0.06, HD * 2 - 0.06);
  const water = new Reflector(geo, { textureWidth: size, textureHeight: size, shader, multisample: 2, clipBias: 0.02 });
  water.rotation.x = -Math.PI / 2;
  water.position.y = WATER_Y;
  const u = water.material.uniforms;
  u.uShore = { value: shore };
  u.uTime = U.uTime;
  u.uNight = U.uNight;
  u.uRain = { value: 0 };
  u.uSunDir = { value: new THREE.Vector3(0, 1, 0) };
  u.uSunColor = { value: new THREE.Color('#ffd294') };
  u.uDeep = { value: new THREE.Color('#14505c') };
  u.uShallow = { value: new THREE.Color('#4f9c92') };
  u.uSky = { value: new THREE.Color('#aaccee') };
  u.uReflect = { value: 1 };
  water.name = 'water';
  // for slow machines: stop redrawing the city into the river and reflect the sky colour instead
  water.userData.setCheap = () => {
    water.userData.cheap = true;
    water.onBeforeRender = () => {};
    u.uReflect.value = 0;
  };
  scene.add(water);
  return water;
}
