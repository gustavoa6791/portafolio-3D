import { useFrame } from '@react-three/fiber'
import { useId, useMemo, useRef } from 'react'
import { AdditiveBlending, CanvasTexture } from 'three'
import type { Sprite } from 'three'
import type { Vec3 } from '../types'

// Textura de llama: gota con degradado (amarillo en el nucleo, naranja y rojo
// hacia afuera, transparente en el borde). Una sola pa todas las llamas.
let flameTexture: CanvasTexture | undefined
function getFlameTexture() {
  if (flameTexture) return flameTexture
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  // Gota: borde rojo, cuerpo naranja y nucleo amarillo. Colores casi opacos y
  // mezcla normal (la aditiva se vuelve blanca sobre el piso claro).
  const gradient = ctx.createRadialGradient(32, 92, 2, 32, 92, 60)
  gradient.addColorStop(0, 'rgba(255,238,140,1)')
  gradient.addColorStop(0.35, 'rgba(255,170,40,0.98)')
  gradient.addColorStop(0.75, 'rgba(235,80,10,0.9)')
  gradient.addColorStop(1, 'rgba(190,30,0,0.7)')
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.moveTo(32, 3)
  ctx.bezierCurveTo(52, 46, 60, 86, 32, 122)
  ctx.bezierCurveTo(4, 86, 12, 46, 32, 3)
  ctx.fill()
  flameTexture = new CanvasTexture(canvas)
  return flameTexture
}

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

// Llama animada: un sprite aditivo que siempre mira a la camara, con parpadeo
// (el alto y el ancho oscilan y se mece de lado) y fase propia pa que no
// parpadeen todas a la vez. Dos capas: la llama y un nucleo mas pequeño y claro.
export function Flame({ position, height = 0.4 }: FlameProps) {
  const outer = useRef<Sprite>(null)
  const core = useRef<Sprite>(null)
  const glow = useRef<Sprite>(null)
  // Fase propia, sacada del id del componente (estable y distinta en cada llama).
  const id = useId()
  const phase = useMemo(() => [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7) / 10, [id])
  const texture = getFlameTexture()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase
    const flicker = 1 + 0.12 * Math.sin(t * 9.1) + 0.07 * Math.sin(t * 17.3 + 1.7)
    const sway = 0.05 * Math.sin(t * 5.3)
    if (outer.current) {
      outer.current.scale.set(height * 0.62 * (2 - flicker), height * flicker, 1)
      outer.current.position.x = sway * height
    }
    if (glow.current) {
      const g = height * 1.8 * (1 + 0.06 * Math.sin(t * 6.1))
      glow.current.scale.set(g, g, 1)
    }
    if (core.current) {
      core.current.scale.set(height * 0.3 * (2 - flicker), height * 0.55 * flicker, 1)
      core.current.position.x = sway * height * 0.6
    }
  })

  return (
    <group position={position}>
      <sprite ref={glow} position={[0, height * 0.45, 0]} renderOrder={2}>
        <spriteMaterial map={getGlowTexture()} blending={AdditiveBlending} transparent depthWrite={false} opacity={0.28} />
      </sprite>
      <sprite ref={outer} center={[0.5, 0.05]} renderOrder={3}>
        <spriteMaterial map={texture} transparent depthWrite={false} />
      </sprite>
      <sprite ref={core} center={[0.5, 0.05]} renderOrder={4}>
        <spriteMaterial map={texture} color="#ffe27a" transparent depthWrite={false} opacity={0.95} />
      </sprite>
    </group>
  )
}
