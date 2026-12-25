import * as T from 'three'
import { makeMesh, rand, sin, cos, clamp } from './geometry.js'

// Released at the tapped sky position. A shared mesh keeps the whole
// collection bounded even if the user taps repeatedly.
export function paperLanterns(scene, material) {
  const template = makeMesh(material, (b) => {
    b.glow = 1.36
    b.cyl(0, 0.095, 0, 0.27, 0.249, 0.46, 0xff4d15, 8)
    b.cyl(0, -0.228, 0, 0.25, 0.152, 0.193, 0xff962a, 8)
    b.cyl(0, -0.312, 0, 0.158, 0.158, 0.034, 0xffeca2, 8)
    b.ball(0, -0.341, 0, 0.041, 0.089, 0.043, 0xffde72)
    b.glow = 0.61
    b.cyl(0, 0.342, 0, 0.212, 0.269, 0.038, 0xfb5616, 8)
  })
  const halo = new T.Mesh(
    new T.PlaneGeometry(2.33, 2.33),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
      varying vec2 q;
      void main(){
        q=uv-.5;
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        p.xy+=position.xy*length(modelMatrix[0].xyz);
        p.z+=.32;
        gl_Position=projectionMatrix*p;
      }`,
      fragmentShader: `
      varying vec2 q;
      void main(){gl_FragColor=vec4(1.,.49,.072,.8*exp(-dot(q,q)*25.));}
    `,
    }),
  )
  template.add(halo)
  const pool = Array.from({ length: 16 }, () => {
    const mesh = template.clone()
    mesh.visible = false
    scene.add(mesh)
    return { mesh }
  })
  let next = 0
  function launch(ray, distance, time) {
    const p = pool[next++ % pool.length]
    p.origin = ray.at(distance, new T.Vector3())
    p.phase = rand(0, 6)
    p.size = distance * 0.021
    p.start = time
    p.mesh.visible = true
  }
  function tick(t, night) {
    pool.forEach((p) => {
      const { mesh, phase: a, size: s } = p
      if (!mesh.visible) return
      const age = t - p.start
      mesh.position.copy(p.origin)
      mesh.position.x += s * (age * 0.306 + cos(a + age) * 0.3 - cos(a) * 0.3)
      mesh.position.z += s * 0.31 * sin(age)
      mesh.position.y += s * (age * 0.81 + age * age * 0.022)
      mesh.rotation.set(0.047 * sin(age), age * 0.37 + a, 0.094 * sin(age * 1.84 + a))
      mesh.scale.setScalar(s * clamp(age * 3) * clamp((18 - age) * 0.33))
      if (!night || age >= 18) mesh.visible = false
    })
  }
  return { launch, tick }
}
