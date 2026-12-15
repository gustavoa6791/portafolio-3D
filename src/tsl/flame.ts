import { Color, MeshBasicNodeMaterial } from 'three/webgpu'
import {
  Fn, cameraProjectionMatrix, cameraViewMatrix, float, fract, mix, modelPosition, modelScale,
  mx_noise_float, positionLocal, sin, smoothstep, time, uniform, uv, vec2, vec3, vec4,
} from 'three/tsl'

// La misma llama de effects/flameShaders.ts (GLSL), reescrita en TSL.
export function createFlameMaterial() {
  const outer = uniform(new Color('#c92a05'))
  const middle = uniform(new Color('#ff7a0a'))
  const core = uniform(new Color('#ffe96b'))

  // Fase segun la posicion en el mundo, pa que no parpadeen todas a la vez.
  const phase = fract(sin(modelPosition.dot(vec3(12.9898, 78.233, 37.719))).mul(43758.5453)).mul(20)
  const t = time.add(phase)

  const material = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false })
  material.toneMapped = false
  material.alphaTest = 0.01

  // Vertex: billboard que parpadea y mece la punta.
  material.vertexNode = Fn(() => {
    const size = modelScale.xy
    const flicker = float(1).add(sin(t.mul(9.1)).mul(0.1)).add(sin(t.mul(17.3).add(1.7)).mul(0.06))
    const sway = sin(t.mul(5.3).add(uv().y.mul(3))).mul(0.14).mul(size.x).mul(uv().y.mul(uv().y))
    const x = positionLocal.x.mul(size.x).mul(float(2).sub(flicker)).add(sway)
    const y = positionLocal.y.mul(size.y).mul(flicker)
    const center = cameraViewMatrix.mul(vec4(modelPosition, 1)).xyz
    // Se acerca a la camara sobre su rayo de vision pa que la pared no la recorte.
    const view = center.add(vec3(x, y, 0)).mul(float(1).sub(size.y.div(center.length())))
    return cameraProjectionMatrix.mul(vec4(view, 1))
  })()

  // Fragment: ruido que sube, silueta de gota y color segun el calor.
  const noiseAt = (scale: [number, number], rise: number) =>
    mx_noise_float(vec3(uv().mul(vec2(...scale)).sub(vec2(0, t.mul(rise))), 0)).mul(0.7).add(0.5)
  const n = noiseAt([4, 3], 3).mul(0.65).add(noiseAt([8, 7], 5).mul(0.35))
  const py = uv().y
  const px = uv().x.sub(0.5).mul(2).add(n.sub(0.5).mul(0.7).mul(py))
  const width = py.clamp().sqrt().mul(float(1).sub(py)).mul(1.5)
  const shape = width.sub(px.abs()).add(n.sub(0.5).mul(0.5).mul(py))
  const heat = shape.mul(float(1.25).sub(py)).add(n.sub(0.5).mul(0.25))

  material.colorNode = mix(mix(outer, middle, smoothstep(0.08, 0.3, heat)), core, smoothstep(0.35, 0.62, heat))
  material.opacityNode = smoothstep(0, 0.12, shape)

  return material
}
