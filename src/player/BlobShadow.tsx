import { useMemo } from 'react'
import { CanvasTexture } from 'three'

// Sombra redonda y suave bajo el personaje. Es un disco con degradado radial
// (no una sombra proyectada: no cuesta nada y se ve igual desde la camara de
// arriba). Se queda en el piso aunque el personaje salte.
const HEIGHT = 0.12 // sobre los pies: libra los pisos mas altos (la plaza de 8x8 sube a 0.15)

export function BlobShadow({ radius = 0.75, opacity = 0.45 }: { radius?: number; opacity?: number }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const ctx = canvas.getContext('2d')!
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, 'rgba(0,0,0,1)')
    gradient.addColorStop(0.55, 'rgba(0,0,0,0.7)')
    gradient.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
    return new CanvasTexture(canvas)
  }, [])

  return (
    <mesh position={[0, HEIGHT, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
      <circleGeometry args={[radius, 32]} />
      <meshBasicMaterial map={texture} transparent opacity={opacity} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
    </mesh>
  )
}
