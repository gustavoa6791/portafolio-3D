import { AdditiveBlending, Color, MeshStandardNodeMaterial, Sprite, SpriteNodeMaterial } from 'three/webgpu'
import type { WebGPURenderer } from 'three/webgpu'
import {
  Fn, cos, float, fract, hash, instanceIndex, instancedArray, mix, mx_noise_float, normalLocal,
  normalView, positionLocal, positionViewDirection, shapeCircle, sin, uniform, vec3,
} from 'three/tsl'

const PARTICLES = 4000
const MOTES = 800 // las que flotan por toda la sala

// La bola de energia, escrita en TSL: sirve con WebGPU y con WebGL2. Las teclas
// cambian los `uniform` (ver TslHud).
export function createOrb() {
  const amplitude = uniform(0.35)
  const speed = uniform(1)
  const phase = uniform(0) // tiempo acumulado: cambiar la velocidad no da saltos
  const colorA = uniform(new Color('#2866c8'))
  const colorB = uniform(new Color('#7df9ff'))

  // Superficie: el ruido empuja cada vertice por su normal y tambien lo colorea.
  const noise = mx_noise_float(positionLocal.mul(2.2).add(vec3(0, phase.mul(0.6), 0)))
  const blend = noise.mul(0.8).add(0.5).clamp()
  const rim = float(1).sub(normalView.dot(positionViewDirection).clamp()).pow(2.5) // brillo del borde (fresnel)

  const surface = new MeshStandardNodeMaterial({ roughness: 0.25, metalness: 0.4 })
  surface.positionNode = positionLocal.add(normalLocal.mul(noise.mul(amplitude)))
  surface.colorNode = mix(colorA, colorB, blend)
  surface.emissiveNode = colorB.mul(rim.mul(1.2).add(blend.mul(0.1)))

  // Particulas: un compute shader calcula en la GPU donde va cada una.
  const positions = instancedArray(PARTICLES, 'vec3')
  const update = Fn(() => {
    const radius = hash(instanceIndex).mul(1.3).add(1.8)
    const turn = hash(instanceIndex.add(1)).mul(Math.PI * 2)
    const angle = turn.add(phase.mul(hash(instanceIndex.add(2)).add(0.5)).div(radius))
    const height = hash(instanceIndex.add(3)).sub(0.5).mul(0.7).add(sin(angle.mul(3).add(phase)).mul(0.18))
    positions.element(instanceIndex).assign(vec3(cos(angle).mul(radius), height, sin(angle).mul(radius)))
  })().compute(PARTICLES)

  const dot = new SpriteNodeMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending })
  dot.positionNode = positions.toAttribute()
  dot.scaleNode = float(0.035)
  dot.colorNode = colorB
  dot.opacityNode = shapeCircle()

  const particles = new Sprite(dot)
  particles.count = PARTICLES
  particles.frustumCulled = false

  // Motas sueltas por la sala, del mismo color. Suben despacio y cada una solo
  // brilla un poco (la potencia de 8), asi se ven pocas a la vez. No necesitan
  // compute: con el indice basta pa saber donde va cada una.
  const seed = (n: number) => hash(instanceIndex.add(n))
  const rise = fract(seed(11).add(phase.mul(0.02)))
  const mote = new SpriteNodeMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending })
  mote.positionNode = vec3(
    seed(12).sub(0.5).mul(24).add(sin(phase.mul(0.3).add(seed(13).mul(6))).mul(0.5)),
    rise.mul(5).add(0.4),
    seed(14).sub(0.5).mul(20),
  )
  mote.scaleNode = seed(15).mul(0.05).add(0.06)
  mote.colorNode = colorB
  const twinkle = sin(phase.mul(seed(16).add(0.5)).add(seed(17).mul(6.28))).max(0).pow(8)
  mote.opacityNode = twinkle.mul(shapeCircle() as unknown as typeof twinkle) // los tipos no saben que es un numero

  const motes = new Sprite(mote)
  motes.count = MOTES
  motes.frustumCulled = false

  return {
    surface,
    particles,
    motes,
    update: (renderer: WebGPURenderer, delta: number) => {
      phase.value += delta * speed.value
      renderer.compute(update)
    },
    setAmplitude: (v: number) => {
      amplitude.value = v
    },
    setSpeed: (v: number) => {
      speed.value = v
    },
    setColors: (a: string, b: string) => {
      colorA.value.set(a)
      colorB.value.set(b)
    },
    dispose: () => {
      surface.dispose()
      dot.dispose()
      mote.dispose()
    },
  }
}

export type Orb = ReturnType<typeof createOrb>
