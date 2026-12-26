import { T, lights } from './kit.js'

// Preserve the depth of the model along with its color. Moving trains, boats and
// pedestrians can then pass behind the scenery without redrawing the skyline.
export function createRenderer(renderer, world, camera, reflect, software) {
  const sceneBuffer = new T.WebGLRenderTarget(1, 1, {
    samples: 4,
    colorSpace: T.SRGBColorSpace,
    depthTexture: new T.DepthTexture(1, 1),
  })
  const shaded = new T.WebGLRenderTarget(1, 1, { depthBuffer: false })
  const quadScene = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const uniforms = {
    ...lights,
    source: { value: sceneBuffer.texture },
    surface: { value: sceneBuffer.depthTexture },
    color: { value: shaded.texture },
    res: { value: new T.Vector2() },
    scale: { value: 1 },
  }
  const vertexShader = 'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}'
  const compose = new T.ShaderMaterial({
    uniforms,
    vertexShader,
    depthTest: false,
    depthWrite: false,
    fragmentShader: `
      varying vec2 st;
      uniform sampler2D surface,source;
      uniform vec2 res;
      uniform float scale,night,heat;
      float z(vec2 p){return texture2D(surface,p).r*229.7;}
      // Compare the horizons on both sides to cancel a planar surface's slope.
      float horizon(float dz,float r){
        return clamp(dz/(r+abs(dz)),-1.,1.) * (1.-smoothstep(.48,1.95,abs(dz)));
      }
      void main(){
        vec4 c=texture2D(source,st);
        if(c.a<.001){gl_FragColor=vec4(0.);return;}
        float depth=z(st),sum=0.;
        vec3 nearLight=vec3(0.);
        vec2 angle=vec2(1.,0.);
        float radius=clamp(.84*scale,8.,36.);
        for(int i=0;i<12;i++){
          float f=(float(i)+.5)/12.;
          float r=1.+f*f*radius;
          vec2 dir=angle*r/res;
          angle=mat2(.3623,.932,-.932,.3623)*angle;
          float a=horizon(depth-z(st+dir),r/scale);
          float b=horizon(depth-z(st-dir),r/scale);
          sum+=max(a+b-.064,0.);
          if(night+heat>.001){
            vec3 light=texture2D(source,st+dir).rgb;
            nearLight+=light*smoothstep(.42,.9,max(light.r,light.g));
          }
        }
        float ambient=clamp(1.-.085*sum,.4,1.);
        c.rgb*=mix(vec3(.89,.91,.97),vec3(1.),ambient)*ambient;
        c.rgb+=nearLight*.045*(night+.3*heat);
        gl_FragColor=vec4(pow(max(c.rgb,vec3(0.)),vec3(.46)),c.a);
      }`,
  })
  const copy = new T.ShaderMaterial({
    uniforms,
    vertexShader,
    depthFunc: T.AlwaysDepth,
    fragmentShader: `
      varying vec2 st;
      uniform sampler2D color,surface;
      void main(){
        vec4 c=texture2D(color,st);
        gl_FragColor=vec4(c.rgb*mix(c.a,1.,smoothstep(.55,1.,c.a)),c.a);
        gl_FragDepth=texture2D(surface,st).r;
      }`,
  })
  const screen = new T.Mesh(new T.PlaneGeometry(2, 2), copy)
  screen.frustumCulled = false
  quadScene.add(screen)
  let low = false,
    lastReflection = -1e4,
    first = true,
    needsReflect = false
  const drawStatic = (quality) => {
    renderer.getDrawingBufferSize(uniforms.res.value)
    const size = uniforms.res.value.multiplyScalar(quality).floor()
    uniforms.scale.value = (size.y * camera.zoom) / (camera.top - camera.bottom)
    sceneBuffer.setSize(size.x, size.y)
    shaded.setSize(size.x, size.y)
    renderer.setRenderTarget(sceneBuffer)
    renderer.render(world, camera)
    renderer.setRenderTarget(shaded)
    screen.material = compose
    renderer.render(quadScene, ortho)
    renderer.setRenderTarget(null)
  }
  return (now, changed, paused, transitioning) => {
    const fast = !first && software && (changed || transitioning)
    const refresh = first || changed || transitioning || (low && !fast)
    if (!refresh && !needsReflect && paused) return
    if (refresh) {
      camera.layers.set(0)
      drawStatic(fast ? 0.63 : 1)
      needsReflect = true
      low = fast
    }
    if (first || (needsReflect && (!fast || now - lastReflection > 900))) {
      camera.layers.set(0)
      reflect(renderer, camera)
      lastReflection = now
      needsReflect = fast
    }
    screen.material = copy
    renderer.render(quadScene, ortho)
    camera.layers.set(1)
    renderer.autoClear = false
    renderer.render(world, camera)
    renderer.autoClear = true
    first = false
  }
}
