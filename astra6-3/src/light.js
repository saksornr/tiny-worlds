import * as T from 'three'
import { v } from './geometry.js'

// Bake a local sky-occlusion term into the vertices of the static sculpture.
// A three-level occupancy grid picks up both small crevices and large overhangs.
export function bakeAO(meshes) {
  const grids = [0, 1, 2].map((i) => ({
    w: 160 >> i,
    h: 80 >> i,
    s: 5 / (1 << i),
    data: new Uint8Array((160 * 80 * 160) >> (i * 3)),
  }))
  function sample(l, x, y, z) {
    const { w, h, s, data } = grids[l],
      a = Math.floor((x + 16) * s),
      b = Math.floor((y + 2) * s),
      c = Math.floor((z + 16) * s)
    if (a < 0 || c < 0 || a >= w || c >= w || b < 0 || b >= h) return 0
    return data[(b * w + c) * w + a]
  }
  function mark(x, y, z) {
    const a = Math.floor((x + 16) * 5),
      b = Math.floor((y + 2) * 5),
      c = Math.floor((z + 16) * 5)
    if (b >= 0 && b < 80 && c >= 0 && c < 160 && a >= 0 && a < 160)
      grids[0].data[(b * 160 + c) * 160 + a] = 1
  }
  for (const m of meshes) {
    const p = m.geometry.attributes.position.array,
      idx = m.geometry.index.array
    for (let i = 0; i < p.length; i += 3) mark(p[i], p[i + 1], p[i + 2])
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i] * 3,
        b = idx[i + 1] * 3,
        c = idx[i + 2] * 3
      const x = p[a],
        y = p[a + 1],
        z = p[a + 2],
        dx = p[b] - x,
        dy = p[b + 1] - y,
        dz = p[b + 2] - z,
        ex = p[c] - x,
        ey = p[c + 1] - y,
        ez = p[c + 2] - z
      const d = Math.ceil(6 * Math.sqrt(Math.max(dx * dx + dy * dy + dz * dz, ex * ex + ey * ey + ez * ez)))
      if (d < 2) continue
      for (let j = 0; j <= d; j++)
        for (let k = 0; k <= d - j; k++)
          mark(x + (j * dx + k * ex) / d, y + (j * dy + k * ey) / d, z + (j * dz + k * ez) / d)
    }
  }
  for (let l = 1; l < 3; l++) {
    const { w, h, data } = grids[l],
      src = grids[l - 1].data
    for (let b = 0; b < h; b++)
      for (let c = 0; c < w; c++)
        for (let a = 0; a < w; a++) {
          const u = ((b * w * 2 + c) * w * 2 + a) * 2,
            v = u + 4 * w * w
          data[(b * w + c) * w + a] = Math.min(
            1,
            src[u] +
              src[u + 1] +
              src[u + 2 * w] +
              src[u + 2 * w + 1] +
              src[v] +
              src[v + 1] +
              src[v + 2 * w] +
              src[v + 2 * w + 1],
          )
        }
  }
  for (const m of meshes) {
    const {
      position: { array: p },
      normal: { array: n },
      tint: { array: t },
      fx: { array: f },
    } = m.geometry.attributes
    for (let i = 0; i < p.length; i += 3) {
      if (f[(i / 3) * 2] > 0.2) continue
      let oc = 0
      for (let l = 0; l < 3; l++) {
        const d = 0.23 * (1 << l),
          r = d * 0.82,
          x = p[i] + n[i] * d,
          y = p[i + 1] + n[i + 1] * d + 0.05,
          z = p[i + 2] + n[i + 2] * d
        oc +=
          (0.024 - l * 0.003) *
          (sample(l, x, y, z) * 1.5 +
            sample(l, x + r, y, z) +
            sample(l, x - r, y, z) +
            sample(l, x, y + r, z) +
            sample(l, x, y, z + r) +
            sample(l, x, y, z - r))
      }
      t[i] *= 1 - oc * 0.94
      t[i + 1] *= 1 - oc
      t[i + 2] *= 1 - oc * 0.86
    }
  }
}
export function lighting(renderer) {
  const sun = v(-0.64, 0.92, 0.47).normalize(),
    eye = new T.OrthographicCamera(-15, 15, 15, -15, 1, 65)
  eye.position.copy(sun).multiplyScalar(32)
  eye.lookAt(0, 0, 0)
  eye.updateMatrixWorld()
  const depth = new T.DepthTexture(2048, 2048, T.UnsignedIntType)
  depth.compareFunction = T.LessEqualCompare
  depth.magFilter = depth.minFilter = T.LinearFilter
  const map = new T.WebGLRenderTarget(2048, 2048, { depthTexture: depth })
  const u = {
    clock: { value: 0 },
    sun: { value: sun },
    dusk: { value: 0 },
    night: { value: 0 },
    lightVP: { value: eye.projectionMatrix.clone().multiply(eye.matrixWorldInverse) },
    depthMap: { value: depth },
  }
  const material = new T.ShaderMaterial({
    uniforms: u,
    side: T.DoubleSide,
    vertexShader: `
      uniform float clock;uniform mat4 lightVP;
      attribute vec3 tint;attribute vec2 fx;
      varying vec3 col,N,P,ls;varying float emission,kind;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        p.x+=max(0.,fx.y)*(sin(clock*1.65+p.z*.75+p.y*.67)+.45*sin(clock*2.75+p.x*1.8));
        col=tint;emission=fx.x;kind=fx.y;P=p.xyz;
        N=normalize(mat3(modelMatrix)*normal);
        ls=(lightVP*vec4(P+N*.024,1.)).xyz*.5+.5;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      uniform highp sampler2DShadow depthMap;
      uniform vec3 sun;uniform float night,dusk,clock;
      varying vec3 col,N,P,ls;varying float emission,kind;
      float shade(vec3 uv,float ndl){
        uv.z-=.00036+.00037*(1.-ndl);
        float s=0.;
        vec2 v=vec2(.00057,.00042);
        for(int i=0;i<6;i++){
          s+=texture(depthMap,uv+vec3(v,0.));
          v=mat2(-.808,.741,-.741,-.808)*v;
        }
        return s/6.;
      }
      void main(){
        vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
        vec3 V=normalize(cameraPosition-P);
        vec3 face=normalize(cross(dFdx(P),dFdy(P)));
        if(kind<0.)n=normalize(mix(n,face,.68));
        float L=max(dot(n,sun),0.);
        float shadow=L>.001?shade(ls,L):0.;
        float sky=n.y*.5+.5;
        vec3 fill=mix(vec3(.67,.53,.46),vec3(.79,.875,.97),sky);
        fill*=.80+.16*sky;
        fill=mix(fill,vec3(.69,.496,.55)*(.76+sky*.34),dusk);
        fill=mix(fill,vec3(.22,.33,.54)*(.63+sky*.48),night);
        vec3 key=mix(vec3(.53,.437,.30),vec3(.95,.46,.15),dusk);
        key=mix(key,vec3(.25,.35,.45),night);
        float fres=pow(1.-abs(dot(n,V)),3.);
        float spec=pow(max(0.,dot(normalize(sun+V),n)),20.);
        vec3 c=col*(fill+key*shadow*L)+key*(.12*spec*shadow+.075*fres*sky);
        c+=vec3(.028,.017,.016)*sky;
        if(emission>0.){
          float glow=(.55+night*.75+dusk*.49)*emission;
          c=mix(c,col*vec3(1.28,1.08,.87)+vec3(.1,.015,.0),min(1.,glow));
          c+=vec3(.28,.15,.04)*max(0.,glow-.75);
        }
        if(kind>.024||kind<0.){
          vec3 pc=fract(floor(P*vec3(19.,25.,19.))*.1031);
          pc+=dot(pc,pc.yzx+33.33);
          float d=fract((pc.x+pc.y)*pc.z);
          float m=sin(P.x*35.+P.z*21.)*cos(P.y*42.-P.z*27.);
          c*=1.+(d-.5)*.194+.076*m;
          if(kind>.024)c+=vec3(1.,.87,.584)*.165*smoothstep(.86,1.,d)*sky*(1.-night*.624);
        }
        gl_FragColor=vec4(c,1.);
      }`,
  })
  function bake(scene) {
    const depthOnly = new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false })
    scene.overrideMaterial = depthOnly
    renderer.setRenderTarget(map)
    renderer.render(scene, eye)
    renderer.setRenderTarget(null)
    scene.overrideMaterial = null
    depthOnly.dispose()
  }
  return { u, material, bake }
}
