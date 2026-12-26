import * as T from 'three'
import { scene, night, time, pixelsPerUnit, mix, smooth, sin, cos } from './kit.js'

const canvas = document.querySelector('#stage')
canvas.addEventListener('webglcontextcreationerror', () => {
  document.querySelector('#loading span').textContent = 'Please open the city in a browser with WebGL 2 enabled.'
})
const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' })
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.autoClear = true
const gl = renderer.getContext()
export const software = /swiftshader|llvmpipe/i.test(
  gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL || gl.RENDERER),
)
export const camera = new T.OrthographicCamera(-50, 50, 30, -30, 1, 330)
export const eyeDistance = 152
const sky = new T.HemisphereLight(0xfff7ec, 0xc1958a)
const sun = new T.DirectionalLight()
sun.castShadow = true
sun.shadow.mapSize.setScalar(software ? 2048 : 4096)
sun.shadow.camera.left = sun.shadow.camera.bottom = -75
sun.shadow.camera.right = sun.shadow.camera.top = 75
sun.shadow.camera.near = 5
sun.shadow.camera.far = 290
sun.shadow.normalBias = 0.021
sun.shadow.bias = -0.00017
scene.add(sky, sun, sun.target)
camera.layers.enable(1)
for (const light of [sun, sky]) light.layers.enable(1)
if (software) renderer.shadowMap.autoUpdate = false
const bounce = new T.DirectionalLight(0xffe2bb, 0.4)
bounce.position.set(3, 2, -4)
scene.add(bounce)
bounce.layers.enable(1)
scene.background = new T.Color()
scene.fog = new T.Fog(0xfaf7e0, 140, 224)
const waterUniforms = {
  dusk: night,
  bay: { value: new T.Color() },
  shallow: { value: new T.Color() },
  spark: { value: new T.Color() },
  clock: time,
}
function makeWater() {
  const surface = new T.MeshLambertMaterial()
  surface.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, waterUniforms)
    shader.vertexShader =
      'varying vec3 wPos;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      wPos=position;
    `,
      )
    shader.fragmentShader =
      `
    varying vec3 wPos;
    uniform float clock,dusk;
    uniform vec3 bay, shallow, spark;
    float hash(vec2 p) {
      vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float noise(vec2 p) {
      vec2 a=floor(p),b=fract(p);
      b=b*b*(3.-2.*b);
      return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
    }
    ` +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
      vec2 coords=wPos.xz;
      float t=clock*.65;
      float n=noise(coords*.077+vec2(t*.07,0.));

      float shore=smoothstep(.0,1.1,.12+.42*n+.02*(coords.y+8.)+.12*sin(coords.x*.3));
      float w=noise(coords*vec2(.57,2.6)+vec2(t*.25,t*.48));
      float w2=noise(coords*vec2(.82,4.8)+vec2(t*.35,-t*.61));
      float ripple=smoothstep(.58,.98,.6*w+.4*w2);
      diffuseColor.rgb=mix(bay,shallow,shore)*(.92+.16*n+.13*w)+spark*(.092*ripple+.019*smoothstep(.35,.6,w*w2));
    `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
      outgoingLight+=spark*(.55*smoothstep(.67,.813,w*w2)+.016);
      if(dusk>.01) {
        vec2 uv=coords+vec2((w-.5)*2.8,w2);
        float light=0.;
        for(int i=0;i<4;i++){
          vec2 base=i==0?vec2(-32.5,-5.5):i==1?vec2(-3.3,-26.6):i==2?vec2(6.,-14.):vec2(11.,6.);
          vec2 drift=uv-base;
          float d=dot(drift*vec2(.61,.113),drift*vec2(.61,.113));
          light+=1./(1.+d*d);
        }
        outgoingLight+=dusk*light*vec3(1.,.426,.109)*(.063+1.41*ripple)*(.26+w);
      }
      #include <opaque_fragment>`,
        )
  }
  const sea = new T.Mesh(new T.PlaneGeometry(650, 650).rotateX(-Math.PI / 2), surface)
  sea.receiveShadow = true
  sea.layers.set(1)
  scene.add(sea)
}
makeWater()

// Direct light, skylight, ground bounce and water all change together.
const palettes = [
  ['#fff1d6', '#e8f5ff', '#dfbfac', '#fff2de', '#1684ae', '#4bcdc7', '#fff8da', 2.32, 1.81, 0.41, 1.18],
  ['#ffb269', '#ffd8cb', '#bc8798', '#ffd6ac', '#366c99', '#6fa6ad', '#ffe19c', 2.68, 1.36, 0.22, 0.53],
  ['#b7ceff', '#849fe4', '#4f58a4', '#3f5093', '#143264', '#128896', '#96d8ff', 1.08, 0.92, 0.13, 0.88],
].map((row) => row.map((c, i) => (i < 7 ? new T.Color(c) : c)))
let old = -1
export function mood(v) {
  if (v === old) return
  old = v
  renderer.shadowMap.needsUpdate = true
  let a = palettes[v <= 1 ? 0 : 1],
    b = palettes[v <= 1 ? 1 : 2],
    f = v <= 1 ? v : v - 1
  const n = (i) => mix(a[i], b[i], f)
  const tone = (col, i) => col.copy(a[i]).lerp(b[i], f)
  tone(sun.color, 0)
  tone(sky.color, 1)
  tone(sky.groundColor, 2)
  tone(scene.fog.color, 3)
  scene.background.copy(scene.fog.color)
  tone(waterUniforms.bay.value, 4)
  tone(waterUniforms.shallow.value, 5)
  tone(waterUniforms.spark.value, 6)
  sun.intensity = n(7)
  sky.intensity = n(8)
  bounce.intensity = n(9)
  sun.position.set(-0.83, n(10), 0.56).normalize().multiplyScalar(145)
  night.value = smooth((v - 0.55) / 1.4)
}
mood(0)

// Orthographic depth is linear. Use it for small soft contact shadows and
// optical defocus without blurring the edges of the models in focus.
const target = new T.WebGLRenderTarget(1, 1, {
  samples: software ? 0 : 4,
  depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
})
target.texture.colorSpace = T.SRGBColorSpace
const uniforms = {
  picture: { value: target.texture },
  depthTex: { value: target.depthTexture },
  pixel: { value: new T.Vector2() },
  zoomScale: { value: 1 },
  focus: { value: 0 },
  darkness: night,
}
const post = new T.Scene(),
  flatCamera = new T.Camera()
post.add(
  new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: `varying vec2 v;
    void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `varying vec2 v;
  uniform sampler2D picture, depthTex;
  uniform vec2 pixel;
  uniform float zoomScale, focus, darkness;
  float dep(vec2 uv){return texture2D(depthTex,uv).r*329.+1.;}
  void main(){
    float z=dep(v);
    float coc=smoothstep(.305,.7,abs(z-152.)*zoomScale*.83);
    vec3 color=texture2D(picture,v).rgb;
    vec3 blur=color;
    float shade=0.;
    vec2 dv=vec2(.99,.16);
    float radius=clamp(.72*zoomScale/pixel.x,3.,24.);
    for(int i=0;i<12;i++){
      float f=(float(i)+.5)/12.;
      float delta=z-dep(v+dv*pixel*(radius*f));
      shade+=smoothstep(.01,.36,delta)*(1.-smoothstep(.65,2.4,delta));
      if(coc>.01) blur+=texture2D(picture,v+pixel*dv*(3.2*coc*sqrt(f))).rgb;
      dv=mat2(-.73737,.67549,-.67549,-.73737)*dv;
    }
    if(coc>.01) color=mix(color,blur/13.,smoothstep(.01,.35,coc));
    color*=1.-max(shade/12.-.138,0.)*.81;
    color=(color-.19)*1.055+.19;
    color*=1.024-.16*dot(v-.5,v-.5);
    color+=vec3(.009,.007,.004);
    color=mix(vec3(dot(color,vec3(.23,.65,.12))),color,1.052);
    gl_FragColor=vec4(max(vec3(.0),color),1.);
    #include <colorspace_fragment>
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    gl_FragColor.rgb+=(grain-.5)*.012;
  }`,
    }),
  ),
)
// When software rendering, preserve color and depth for the static buildings.
// Water and the moving models still depth-test against this layer in 3D.
const cache = software ? target.clone() : null
let lastFrame = '',
  width = 0,
  height = 0
function renderCached(view) {
  const { yaw, pitch, center, span } = view
  const key = [yaw, pitch, center.x, center.y, center.z, span, old, width, height].map((n) => n.toFixed(4)).join('/')
  if (key !== lastFrame) {
    camera.layers.set(0)
    renderer.setRenderTarget(cache)
    renderer.render(scene, camera)
    camera.layers.set(1)
    lastFrame = key
  }
  renderer.setRenderTarget(target)
  const source = renderer.properties.get(cache).__webglFramebuffer
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, source)
  gl.blitFramebuffer(0, 0, width, height, 0, 0, width, height, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST)
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, renderer.properties.get(target).__webglFramebuffer)
  const bg = scene.background
  scene.background = null
  renderer.autoClear = false
  renderer.render(scene, camera)
  renderer.autoClear = true
  scene.background = bg
}
export function resize() {
  const scale = Math.min(devicePixelRatio, software ? 1 : 1.8, Math.sqrt(3700000 / (innerWidth * innerHeight)))
  width = Math.round(innerWidth * scale)
  height = Math.round(innerHeight * scale)
  renderer.setSize(width, height, false)
  target.setSize(width, height)
  cache?.setSize(width, height)
  uniforms.pixel.value.set(1 / width, 1 / height)
}
resize()
window.addEventListener('resize', resize)
export function paint(view, t) {
  time.value = t
  const { yaw, pitch, center, span } = view
  const aspect = width / height
  camera.left = -span / 2
  camera.right = span / 2
  camera.top = span / 2 / aspect
  camera.bottom = -camera.top
  camera.position
    .set(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch))
    .multiplyScalar(eyeDistance)
    .add(center)
  camera.lookAt(center)
  camera.updateProjectionMatrix()
  scene.fog.near = eyeDistance + mix(17, 5, smooth((span - 25) / 80))
  scene.fog.far = eyeDistance + mix(65, 69, smooth((span - 25) / 80))
  uniforms.zoomScale.value = 1 / span
  pixelsPerUnit.value = width / span
  if (cache) renderCached(view)
  else {
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
  }
  renderer.setRenderTarget(null)
  renderer.render(post, flatCamera)
  fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
  gl.flush()
}

// Don't queue more city frames while the last one is still on the GPU.
// This keeps pointer input responsive on integrated and software renderers.
let fence
export function frameReady() {
  if (!fence) return true
  if (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) return false
  gl.deleteSync(fence)
  fence = null
  return true
}
