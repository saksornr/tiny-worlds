// The lake: a flat sheet that mirrors the garden, shows the porcelain floor in the
// shallows, and carries wakes from boats and rings from anything that touches it.
import * as THREE from 'three';
import { U, NOISE, LAMPLIGHT } from '../core/materials.js';
import { R, BED, height, shore } from './layout.js';
import { clamp } from '../core/util.js';

export const RINGS = 14, WAKES = 6;

export function buildWater(renderer) {
  // Depth and shore distance baked from the map
  const N = 256, px = new Uint8Array(N * N * 4);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = ((i + 0.5) / N - 0.5) * 2 * R, z = ((j + 0.5) / N - 0.5) * 2 * R, k = (j * N + i) * 4;
    px[k] = 255 * clamp(-height(x, z) / -BED); px[k + 1] = 255 * clamp(shore(x, z) / 3 + 0.1); px[k + 3] = 255;
  }
  const map = new THREE.DataTexture(px, N, N); map.magFilter = map.minFilter = THREE.LinearFilter; map.needsUpdate = true;
  const target = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, samples: 0 });
  const uniforms = {
    ...U, uMap: { value: map }, uMirror: { value: target.texture }, uMirrorM: { value: new THREE.Matrix4() }, uMirrorOn: { value: 1 },
    uDeep: { value: new THREE.Color() }, uShallow: { value: new THREE.Color() }, uSkyLow: { value: new THREE.Color() }, uSkyHigh: { value: new THREE.Color() },
    uRings: { value: Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, -99, 0)) },
    uWakes: { value: Array.from({ length: WAKES }, () => new THREE.Vector4(99, 99, 1, 0)) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true,
    vertexShader: `uniform mat4 uMirrorM; varying vec3 vP; varying vec4 vM; void main(){ vec4 w = modelMatrix*vec4(position,1.); vP=w.xyz; vM=uMirrorM*w; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */`
      varying vec3 vP; varying vec4 vM; uniform sampler2D uMap,uMirror; uniform float uTime,uMirrorOn,uSnow,uWind;
      uniform vec3 uDeep,uShallow,uSkyLow,uSkyHigh,uSunDir,uSunCol; uniform vec4 uRings[${RINGS}], uWakes[${WAKES}];
      ${NOISE}${LAMPLIGHT}
      float hgt(vec2 p){ return n3(vec3(p*1.15+vec2(uTime*.16,uTime*.09),uTime*.22))*.62 + n3(vec3(p*2.9-vec2(uTime*.12,-uTime*.2),uTime*.4))*.28 + n3(vec3(p*7.,uTime*.8))*.1; }
      void main(){
        vec2 p = vP.xz; vec4 m = texture2D(uMap, p/${(2 * R).toFixed(1)}+.5); float depth=m.r, edge=(m.g-.1)*3.;
        float e=.07, h0=hgt(p), calm = smoothstep(-.05,.7,edge);
        vec2 g = vec2(hgt(p+vec2(e,0.))-h0, hgt(p+vec2(0.,e))-h0)/e * .16;
        float foam = 0.;
        for(int i=0;i<${RINGS};i++){ vec4 r=uRings[i]; float a=uTime-r.z; if(a<0.||a>5.) continue; vec2 d=p-r.xy; float l=length(d)+1e-4, f=l-a*.85;
          float w = r.w*exp(-f*f*16.)*exp(-a*.85); g += d/l*cos(f*17.)*w*.55; foam += w*smoothstep(.5,1.,cos(f*17.))*.22; }
        for(int i=0;i<${WAKES};i++){ vec4 b=uWakes[i]; vec2 dir=normalize(b.zw+vec2(1e-5,0.)), d=p-b.xy; float sp=length(b.zw); float back=-dot(d,dir), side=dot(d,vec2(-dir.y,dir.x));
          if(back<-.9||back>7.) continue; float arm=abs(abs(side)-(.24+max(back,0.)*.3)); float w=exp(-arm*arm*42.)*exp(-max(back,0.)*.42)*smoothstep(-.9,-.1,back)*sp;
          g += vec2(-dir.y,dir.x)*sign(side)*w*.34*cos(back*7.-uTime*5.); foam += w*.2 + sp*.25*exp(-side*side*30.)*exp(-max(back-.55,0.)*1.5)*smoothstep(.5,.8,back)*n3(vec3(p*9.,uTime*2.)); }
        vec3 n = normalize(vec3(-g.x,1.,-g.y)), v = normalize(cameraPosition-vP);
        float nv = max(dot(n,v),0.), fres = .05+.95*pow(1.-nv,4.); 
        vec3 rd = reflect(-v,n); rd.y=abs(rd.y); vec3 sky = mix(uSkyLow,uSkyHigh,pow(clamp(rd.y,0.,1.),.7));
        vec2 uv = vM.xy/vM.w + n.xz*vec2(.055,.075); vec4 mir = texture2D(uMirror, clamp(uv,.002,.998));
        vec3 refl = mix(sky, mir.rgb, mir.a*uMirrorOn);
        float sunUp = smoothstep(-.02,.12,uSunDir.y);
        vec3 body = mix(uShallow,uDeep,smoothstep(.05,.95,depth)) * (.72+.5*h0);
        // fine drawn wave lines, as in old scroll paintings
        float ln = abs(fract(h0*7.+p.y*.35)-.5); body += uShallow*.16*smoothstep(.06,.0,ln)*calm*smoothstep(.2,.8,depth);
        body += lampLight(vec3(p.x,.6,p.y))*.42;
        float spec = pow(max(dot(reflect(-uSunDir,n),v),0.),260.)*7. + pow(max(dot(reflect(-uSunDir,n),v),0.),34.)*.16; spec*=mix(.45,1.,smoothstep(.6,1.6,uSunCol.r+uSunCol.g));
        float mixr = clamp(fres*1.15+.13,0.,.93);
        vec3 c = mix(body,refl,mixr) + uSunCol*spec*sunUp*(.4+.6*n3(vec3(p*5.,uTime)));
        float line = smoothstep(.2,.0,abs(edge-.10-.05*sin(uTime*.9+p.x*2.+p.y*1.4)))*smoothstep(-.02,.05,edge)*(.4+.6*n3(vec3(p*6.,uTime*.5)));
        foam = clamp(foam+line*.42,0.,.75); vec3 light = uSkyHigh*.55+uSunCol*.3+uSkyLow*.25; c = mix(c, vec3(.95)*light, foam);
        // a lip of ice along the banks in winter
        float ice = uSnow*smoothstep(.62,.05,edge+(n3(vec3(p*1.9,2.))-.5)*.8); c = mix(c, vec3(.78,.87,.95)*light*(.75+.35*n3(vec3(p*4.,7.))), ice*.62);
        float a = mix(.34,.95,smoothstep(.08,.86,depth)); a = clamp(max(a, mixr)+foam*.4+spec*.2+ice*.3,0.,1.);
        gl_FragColor = vec4(c,a);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(R + 0.05, 96).rotateX(-Math.PI / 2), material); mesh.layers.set(2); mesh.renderOrder = 2; mesh.name = 'water';

  // Planar mirror at y = 0
  const cam = new THREE.PerspectiveCamera(); cam.userData.mirror = true; const fwd = new THREE.Vector3(), tgt = new THREE.Vector3(), plane = new THREE.Plane(), clip = new THREE.Vector4(), qv = new THREE.Vector4(), nrm = new THREE.Vector3(0, 1, 0);
  let ring = 0;
  return {
    mesh, material, uniforms, target,
    resize(w, h) { target.setSize(Math.max(64, w | 0), Math.max(64, h | 0)); },
    ring(x, z, strength = 1) { uniforms.uRings.value[ring].set(x, z, U.uTime.value, strength); ring = (ring + 1) % RINGS; },
    wake(i, x, z, vx, vz) { uniforms.uWakes.value[i].set(x, z, vx, vz); },
    reflect(scene, camera) {
      camera.getWorldDirection(fwd); cam.position.copy(camera.position).setY(-camera.position.y);
      tgt.copy(camera.position).add(fwd); tgt.y = -tgt.y;
      cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.projectionMatrix.copy(camera.projectionMatrix); cam.projectionMatrix.elements[9] *= -1; // the mirror sees an off-centre frame upside down
       cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
      const m = uniforms.uMirrorM.value; m.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
      // Oblique near plane so nothing under the surface is mirrored
      plane.setFromNormalAndCoplanarPoint(nrm, tgt.set(0, 0.0, 0)).applyMatrix4(cam.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
      const pm = cam.projectionMatrix, el = pm.elements; qv.set((Math.sign(clip.x) + el[8]) / el[0], (Math.sign(clip.y) + el[9]) / el[5], -1, (1 + el[10]) / el[14]); clip.multiplyScalar(2 / clip.dot(qv));
      el[2] = clip.x; el[6] = clip.y; el[10] = clip.z + 1 - 0.003; el[14] = clip.w;
      cam.layers.set(0); const auto = renderer.shadowMap.autoUpdate, need = renderer.shadowMap.needsUpdate; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = false;
      renderer.setRenderTarget(target); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = auto; renderer.shadowMap.needsUpdate = need;
    },
  };
}
