import { Text } from '@react-three/drei'
import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'
import type { Vec3 } from '../types'
import { useIsGpu } from './gpu'

type LabelProps = {
  children: string
  fontSize: number
  color?: string
  outlineColor?: string
  outlineWidth?: number
  maxWidth?: number
  position?: Vec3
}

const PX = 96 // pixeles del canvas por cada `fontSize` de mundo

// Texto 2D de la escena. drei <Text> usa un shader GLSL, asi que con WebGPU se
// dibuja el texto en un canvas y se pone como textura de un sprite.
export function Label(props: LabelProps) {
  const gpu = useIsGpu()
  if (gpu) return <SpriteLabel {...props} />
  return <Text anchorX="center" anchorY="middle" textAlign="center" {...props} />
}

function SpriteLabel({ children, fontSize, color = '#ffffff', outlineColor = '#000000', outlineWidth = 0, maxWidth, position }: LabelProps) {
  const { texture, width, height } = useMemo(() => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    const font = `700 ${PX}px system-ui, sans-serif`
    ctx.font = font

    // Parte en lineas si pasa de `maxWidth`.
    const limit = maxWidth ? (maxWidth / fontSize) * PX : Infinity
    const lines: string[] = []
    for (const word of children.split(' ')) {
      const last = lines[lines.length - 1]
      if (last && ctx.measureText(`${last} ${word}`).width <= limit) lines[lines.length - 1] = `${last} ${word}`
      else lines.push(word)
    }

    const pad = PX * 0.2
    canvas.width = Math.ceil(Math.max(...lines.map((l) => ctx.measureText(l).width)) + pad * 2)
    canvas.height = Math.ceil(lines.length * PX * 1.15 + pad * 2)
    ctx.font = font // cambiar el tamaño del canvas borra el estado
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    ctx.lineWidth = (outlineWidth / fontSize) * PX * 2
    ctx.strokeStyle = outlineColor
    ctx.fillStyle = color
    lines.forEach((line, i) => {
      const y = pad + PX * 1.15 * (i + 0.5)
      if (outlineWidth) ctx.strokeText(line, canvas.width / 2, y)
      ctx.fillText(line, canvas.width / 2, y)
    })

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    return { texture, width: (canvas.width / PX) * fontSize, height: (canvas.height / PX) * fontSize }
  }, [children, fontSize, color, outlineColor, outlineWidth, maxWidth])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <sprite position={position} scale={[width, height, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </sprite>
  )
}
