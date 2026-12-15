import { useFrame } from '@react-three/fiber'
import { useId, useMemo, useRef } from 'react'
import { AdditiveBlending, CanvasTexture, Color, PlaneGeometry, ShaderMaterial } from 'three'
import type { Sprite } from 'three'
import type { Vec3 } from '../types'
import { flameFragment, flameVertex } from './flameShaders'
import { gpuMaterials, useIsGpu } from './gpu'

// Un solo material y geometria pa todas las llamas: el shader se compila una vez.
const flameMaterial = new ShaderMaterial({
  vertexShader: flameVertex,
  fragmentShader: flameFragment,
  transparent: true,
  depthWrite: false,
  uniforms: {
    uTime: { value: 0 },
    uOuter: { value: new Color('#c92a05') },
    uMiddle: { value: new Color('#ff7a0a') },
    uCore: { value: new Color('#ffe96b') },
  },
})

// Plano de 1x1 con el origen cerca de la base, pa que la llama crezca hacia arriba.
const flameGeometry = new PlaneGeometry(1, 1, 1, 8).translate(0, 0.45, 0)

// Halo: circulo difuso naranja que rodea la llama (mezcla aditiva, bajo opacidad
// pa que no se sature sobre el piso claro).
let glowTexture: CanvasTexture | undefined
function getGlowTexture() {
  if (glowTexture) return glowTexture
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,170,60,0.9)')
  gradient.addColorStop(0.4, 'rgba(255,110,20,0.4)')
  gradient.addColorStop(1, 'rgba(255,80,0,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  glowTexture = new CanvasTexture(canvas)
  return glowTexture
}

type FlameProps = {
  position: Vec3
  // Alto de la llama en unidades de mundo (el ancho es ~60% del alto).
  height?: number
}

// Llama animada con GLSL (flameShaders.ts): un plano que mira a la camara, con
// borde deformado por ruido que sube. Detras, un halo difuso aditivo.
export function Flame({ position, height = 0.4 }: FlameProps) {
  const glow = useRef<Sprite>(null)
  const material = useIsGpu() ? gpuMaterials.flame : flameMaterial
  // Fase del halo, sacada del id del componente (estable y distinta en cada uno).
  const id = useId()
  const phase = useMemo(() => [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7) / 10, [id])

  useFrame(({ clock }) => {
    flameMaterial.uniforms.uTime.value = clock.elapsedTime
    if (glow.current) {
      const g = height * 1.8 * (1 + 0.06 * Math.sin((clock.elapsedTime + phase) * 6.1))
      glow.current.scale.set(g, g, 1)
    }
  })

  return (
    <group position={position}>
      <sprite ref={glow} position={[0, height * 0.45, 0]} renderOrder={2}>
        <spriteMaterial map={getGlowTexture()} blending={AdditiveBlending} transparent depthWrite={false} opacity={0.28} />
      </sprite>
      <mesh geometry={flameGeometry} material={material} scale={[height * 0.75, height * 1.1, 1]} renderOrder={3} />
    </group>
  )
}
