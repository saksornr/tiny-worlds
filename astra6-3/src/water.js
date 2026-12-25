import * as T from 'three'
import { PI, sin, cos, rand, v, makeMesh, pick } from './geometry.js'
import { lights } from './architecture.js'
import { blossoms } from './garden.js'
const waterFS = `
uniform float clock,night,dusk;
uniform highp sampler2DShadow depthMap;
uniform sampler2D reflection;
uniform vec3 boat1,boat2,drop;
varying vec3 p,ls;
varying vec4 clip;
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
float wake(vec3 ship,vec2 coord,float t){
  float a=ship.y;
  vec2 u=mat2(cos(a),sin(a),-sin(a),cos(a))*(coord-ship.xz);
  float r=length(vec2(u.x,u.y*.315));
  return (1.-smoothstep(.005,.038,abs(r-.59-.02*sin(t*3.+u.y*6.))))*.37
    +smoothstep(.84,1.,cos(29.*abs(u.x)+u.y*9.+t*3.))*(1.-smoothstep(.0,.25,abs(abs(u.x)+u.y*.33-.25)))*smoothstep(-3.,-.65,u.y)*(1.-smoothstep(-.6,.145,u.y))*.51;
}
void main(){
  float t=clock;
  vec2 uv=clip.xy/clip.w*.5+.5;
  vec2 q=p.xz;
  float n=noise(q*vec2(2.4,5.5)+vec2(t*.522,-t*.65));
  float g=noise(q*vec2(.86,3.1)+vec2(0.,t*.768));
  float w=sin(q.y*21.+n*4.+t*2.)*.4+(n-.5)*.5+g-.5;
  vec3 reflected=texture2D(reflection,vec2(1.-uv.x,uv.y)+vec2((n-.5)*.009,w*.017)).rgb;
  float shade=texture(depthMap,ls-vec3(0.,0.,.00068));
  float r=length(q);
  float light=.32+.4*noise(q*.34)+.23*g+.055*w;
  vec3 sea=mix(vec3(.009,.356,.395),vec3(.357,.856,.775),light);
  sea*=.742+shade*.258;
  sea+=vec3(.13,.105,.02)*smoothstep(11.8,13.5,r);
  sea=mix(sea,sea*vec3(.887,.772,.688)+vec3(.112,.035,.006),dusk);
  sea=mix(sea,sea*vec3(.24,.41,.57),night);
  float fr=pow(1.-normalize(cameraPosition-p).y,2.);
  vec3 c=mix(sea,reflected,.231+fr*.35);
  float rings=0.;
  for(int i=0;i<3;i++){
    vec2 pos=i==0?vec2(6.978,-.91):i==1?vec2(-3.5,6.5):vec2(1.77,9.62);
    float d=length(q-pos),u=fract(.243*t+float(i)*.32)*1.48;
    rings+=i==0?smoothstep(.81,1.,cos(19.*d-t*5.1+n))*(1.-smoothstep(.4,2.,d))*.45:(1.-smoothstep(.0,.027,abs(d-u)))*.51*(1.-u/1.48);
  }
  float age=t-drop.y;
  float splash=length(q-drop.xz);
  rings+=smoothstep(.8,1.,cos(splash*22.-age*21.))*(1.-smoothstep(.01,.5,abs(splash-age)))*(1.-smoothstep(0.,2.55,age));
  rings+=wake(boat1,q,t)+wake(boat2,q,t);
  float boatShade=0.;
  for(int i=0;i<2;i++){
    vec3 bo=i==0?boat1:boat2;
    vec2 v=mat2(cos(bo.y),sin(bo.y),-sin(bo.y),cos(bo.y))*(q-bo.xz-vec2(.21,-.14));
    boatShade+=1.-smoothstep(.43,.82,length(v*vec2(1.,.39)));
  }
  c*=1.-.41*boatShade;
  float glitter=smoothstep(.755,.914,n*.51+g*.49)*.37+smoothstep(.9,.99,n)*.24;
  c+=mix(vec3(.939,1.,.848),vec3(1.,.571,.228),dusk)*(glitter*shade+rings)*(.97-night*.59);
  gl_FragColor=vec4(c,1.);
}`
export function pond(renderer, scene, model, u, boats) {
  const reflected = new T.WebGLRenderTarget(768, 512),
    eye = new T.PerspectiveCamera()
  const boat1 = v(),
    boat2 = v(),
    drop = v(0, -50, 0)
  const mat = new T.ShaderMaterial({
    uniforms: {
      ...u,
      reflection: { value: reflected.texture },
      boat1: { value: boat1 },
      boat2: { value: boat2 },
      drop: { value: drop },
    },
    vertexShader: `
      uniform mat4 lightVP;varying vec3 p,ls;varying vec4 clip;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;ls=(lightVP*vec4(p,1.)).xyz*.5+.5;
      gl_Position=clip=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: waterFS,
  })
  const water = new T.Mesh(new T.CircleGeometry(13.5, 180), mat)
  water.rotation.x = -PI / 2
  scene.add(water)
  const bg = new T.Color()
  function reflect(camera, target) {
    eye.copy(camera)
    eye.position.y *= -1
    eye.up.set(0, -1, 0)
    eye.lookAt(target.x, -target.y, target.z)
    bg.setRGB(
      0.88 - 0.7 * u.night.value,
      0.886 - 0.61 * u.night.value - 0.2 * u.dusk.value,
      0.801 - 0.417 * u.night.value - 0.357 * u.dusk.value,
    )
    renderer.setRenderTarget(reflected)
    renderer.setClearColor(bg, 1)
    const rim = model.children[0]
    rim.visible = false
    renderer.render(model, eye)
    rim.visible = true
    renderer.setRenderTarget(null)
    renderer.setClearColor(0, 0)
  }
  return {
    water,
    drop,
    reflect,
    tick() {
      for (let j = 0; j < 2; j++)
        (j ? boat2 : boat1).set(boats[j].position.x, boats[j].rotation.y, boats[j].position.z)
    },
  }
}
export function falls(scene, mat) {
  const water = new T.Group()
  scene.add(water)
  const trails = []
  function fall(x, y, z, width, drop, end) {
    const pts = (u, t) => [
      x + u * width + 0.052 * sin(9 * u + t * 2.7),
      y - t * t * drop,
      z + (end - z) * t,
    ]
    const stream = makeMesh(mat, (b) => {
      b.glow = 0.16
      b.surface(
        25,
        12,
        (u, t) => [
          ...pts(u - 0.5, t),
          [0.55 + u * 0.053 + 0.067 * cos(56 * u), 0.817 + 0.04 * cos(37 * u), 0.862 + 0.04 * cos(37 * u)],
        ],
        0,
        true,
      )
      for (let i = 0; i < 22; i++) {
        const u = rand(-0.5, 0.5)
        trails.push({ fn: (t) => pts(u, t), phase: rand(), s: rand(0.014, 0.053), speed: rand(0.44, 0.87) })
      }
    })
    water.add(stream)
    const foam = makeMesh(mat, (b) => {
      b.glow = 0.16
      for (let i = 0; i < 66; i++) {
        const s = rand(0.064, 0.24)
        b.ball(
          rand(-0.687, 0.687) * width,
          rand(-0.05, 0.117),
          rand(-0.218, 0.309),
          s,
          s * 0.77,
          s,
          pick([0xf9fff1, 0xcfedef, 0xa6e5d9]),
          6,
        )
      }
    })
    foam.position.set(x, y - drop, end)
    water.add(foam)
  }
  fall(7, 3.189, -2.506, 1.395, 3.129, -0.873)
  fall(6.73, 4.143, -4.241, 0.917, 0.917, -2.659)
  const lines = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 4),
    new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 }),
    trails.length,
  )
  lines.frustumCulled = false
  scene.add(lines)
  const obj = new T.Object3D()
  return (t, n) => {
    lines.material.opacity = 0.69 - n * 0.38
    trails.forEach(({ fn, phase, s, speed }, i) => {
      const u = (t * speed + phase) % 1
      obj.position.set(...fn(u))
      obj.position.z += 0.065
      obj.scale.set(s, s + u * 0.246, s)
      const dir = v(...fn(u + 0.002))
        .sub(v(...fn(u)))
        .normalize()
      obj.quaternion.setFromUnitVectors(v(0, 1, 0), dir)
      obj.updateMatrix()
      lines.setMatrixAt(i, obj.matrix)
    })
    lines.instanceMatrix.needsUpdate = true
    water.children[1].scale.y = 1 + 0.225 * sin(t * 6)
    water.children[3].scale.y = 1 + 0.262 * cos(t * 6)
  }
}
// Additive, camera-facing lights. Size is specified in garden units.
function halos(scene, items, u, flies = false) {
  const g = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1, 1))
  g.setAttribute('centerSize', new T.InstancedBufferAttribute(new Float32Array(items.flat()), 4))
  g.instanceCount = items.length
  const mat = new T.ShaderMaterial({
    uniforms: u,
    blending: T.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      attribute vec4 centerSize;varying vec2 q;varying float k;
      uniform float clock,night,dusk;
      void main(){
        vec3 p=centerSize.xyz;float s=centerSize.w;q=position.xy;
        k=.18+.59*night+.26*dusk+.044*sin(4.*clock+p.x*3.);
        ${flies ? 'p+=vec3(cos(clock+p.z),.38*sin(clock*1.7+p.x),sin(p.x+clock*.6));k=(night+.33*dusk)*(.6+.39*sin(clock*3.+p.x));' : ''}
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=q*s*${flies ? '.49' : '1.64'};mv.z+=.124*s;gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `
      varying vec2 q;varying float k;
      void main(){
        float d=length(q)*2.;
        gl_FragColor=vec4(${flies ? 'vec3(1.,.95,.35)' : 'vec3(1.,.475,.073)'},k*(exp(-d*d*5.)+.86*exp(-d*d*186.))*(1.-smoothstep(.77,1.,d)));
      }`,
  })
  const m = new T.Mesh(g, mat)
  m.frustumCulled = false
  scene.add(m)
}
export function atmosphere(scene, u, mat) {
  halos(scene, lights, u)
  halos(
    scene,
    Array.from({ length: 95 }, () => [rand(-9, 9), rand(0.72, 3.89), rand(-6, 8), rand(0.4, 1.1)]),
    u,
    true,
  )
  const petals = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 3),
    new T.MeshBasicMaterial({ color: 0xffbcc5, side: T.DoubleSide }),
    140,
  )
  scene.add(petals)
  petals.frustumCulled = false
  const drops = Array.from({ length: 140 }, () => [
    ...pick(blossoms),
    rand(),
    rand(0, 6),
    rand(0.072, 0.185),
  ])
  const o = new T.Object3D()
  const birds = []
  for (let j = 0; j < 5; j++) {
    const bird = makeMesh(mat, (b) => {
      b.ball(0, 0, 0, 0.059, 0.059, 0.196, 0xfff4dd)
      b.rod([0, 0, 0.14], [0, 0.052, 0.307], 0.037, 0xedead6, 0.026)
      b.rod([0, 0.051, 0.31], [0, 0.042, 0.41], 0.025, 0x663519, 0.002)
    })
    for (const s of [-1, 1])
      bird.add(
        makeMesh(mat, (b) => {
          b.ball(s * 0.182, 0, 0, 0.233, 0.027, 0.12, 0xfff5db, 7)
          b.ball(s * 0.412, 0, -0.049, 0.125, 0.019, 0.077, 0x342b28, 6, 0.39 * s)
        }),
      )
    scene.add(bird)
    birds.push(bird)
  }
  return (t) => {
    petals.material.color.set(0xffb5bb).multiplyScalar(1 - 0.61 * u.night.value)
    drops.forEach(([x, y, z, h, f, a, s], i) => {
      const k = (f + t * s) % 1,
        r = 0.047 + 0.033 * cos(a)
      o.position.set(
        x + cos(a) * h * 0.4 + sin(t * 1.63 + a) * 0.617 + k * 2.67,
        (1 - k) * (y + 1.65) + 0.27,
        z + 0.72 * sin(a + t) + sin(a) * 1.78,
      )
      o.rotation.set(a + t * 1.96, t + a, t * 2.46 + a)
      o.scale.set(r, r * 0.336, r * 0.728)
      o.updateMatrix()
      petals.setMatrixAt(i, o.matrix)
    })
    petals.instanceMatrix.needsUpdate = true
    birds.forEach((b, j) => {
      const a = t * 0.106 + j * 0.101 + 0.78,
        r = 10.32 + Math.abs(j - 2) * 0.756
      b.position.set(cos(a) * r, 7.914 + 0.43 * cos(t * 0.764 + j) + j * 0.197, -sin(a) * r)
      b.rotation.y = -a - PI
      b.children[0].rotation.z = 0.598 * sin(t * 6 + j)
      b.children[1].rotation.z = -0.598 * sin(t * 6 + j)
    })
  }
}
