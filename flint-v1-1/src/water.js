import * as THREE from 'three';

// Shader-based water surface: animated shimmer bands + fresnel reflection.
// The plane geometry is flat; the "waves" come from the animated bands
// plus expanding ripple rings (see RippleField).
export function createWaterMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main(){
        vUv = uv;
        vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uCamPos;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main(){
        vec3 n = vec3(0.0, 1.0, 0.0);
        vec3 viewDir = normalize(uCamPos - vWorldPos);
        float fres = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);
        vec3 deep = vec3(0.04, 0.22, 0.32);
        vec3 shallow = vec3(0.10, 0.42, 0.52);
        vec3 col = mix(deep, shallow, 0.5);
        float band = sin(vUv.x*7.0 + uTime*2.0) * cos(vUv.y*6.0 - uTime*1.7);
        col += vec3(0.4,0.6,0.9) * band * 0.12;
        col += n * fres * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }`,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
  });
}

// Expanding ripple rings that appear on water surfaces.
export class RippleField {
  constructor(scene) { this.scene = scene; this.ripples = []; }
  spawn(x, z, max = 2.2) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.44, 28), new THREE.MeshBasicMaterial({
      color: 0x9fd8ff, transparent: true, opacity: 0, depthWrite: false,
    }));
    m.rotation.x = -Math.PI / 2; // ring lies in the XZ plane, faces the camera (+z)
    m.position.set(x, 0.06, z);
    this.scene.add(m);
    this.ripples.push({ mesh: m, t: 0, max });
  }
  update(dt) {
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.t += dt;
      const k = Math.min(1, r.t / r.max);
      r.mesh.scale.setScalar(0.5 + k * (r.max * 0.9));
      const m = r.mesh.material;
      m.opacity = (1 - k) * 0.55;
      if (r.t >= r.max) this.ripples.splice(i, 1);
    }
  }
}
