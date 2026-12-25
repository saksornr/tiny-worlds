import * as T from 'three'

// The software renderer used by some browsers is particularly slow at
// re-rasterizing small triangles. When the camera settles, retain color AND
// depth so that the moving actors still intersect the garden correctly.
export function softwareCache(renderer, scene, model, camera) {
  const gl = renderer.getContext(),
    info = gl.getExtension('WEBGL_debug_renderer_info')
  if (
    !info ||
    !/swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  )
    return null
  const depth = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const target = new T.WebGLRenderTarget(1, 1, { samples: 4, depthTexture: depth })
  const cached = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: { image: { value: target.texture }, depth: { value: depth } },
      vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `
      uniform sampler2D image,depth;
      void main(){
        ivec2 at=ivec2(gl_FragCoord.xy);
        gl_FragColor=texelFetch(image,at,0);
        gl_FragDepth=texelFetch(depth,at,0).r;
      }`,
    }),
  )
  cached.frustumCulled = false
  cached.renderOrder = -100
  scene.add(cached)
  const size = new T.Vector2()
  return (dirty, moving) => {
    cached.visible = !moving
    model.visible = moving
    if (moving || !dirty) return
    renderer.getDrawingBufferSize(size)
    target.setSize(size.x, size.y)
    model.visible = true
    renderer.setRenderTarget(target)
    renderer.render(model, camera)
    renderer.setRenderTarget(null)
    model.visible = false
  }
}
