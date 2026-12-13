import { CanvasTexture, MeshMatcapMaterial, SRGBColorSpace } from 'three'

// Matcap: la imagen de una esfera ya iluminada. El material toma de ahi el
// color segun hacia donde mira cada cara, sin necesitar luces.
// Cada uno es [brillo, color base, sombra].
const PALETTES = {
  gold: ['#fff6c8', '#e0a526', '#5a3405'],
  silver: ['#ffffff', '#9aa6b8', '#2b3140'],
  emerald: ['#d8ffe6', '#22a860', '#06351f'],
  ruby: ['#ffd9e0', '#c8264a', '#3f0414'],
  sapphire: ['#dbe9ff', '#2866c8', '#06193f'],
} as const

export type MatcapName = keyof typeof PALETTES

function paintMatcap([light, base, dark]: readonly [string, string, string]) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  // Degradado descentrado: el brillo queda arriba a la izquierda.
  const sphere = ctx.createRadialGradient(92, 80, 4, 128, 128, 150)
  sphere.addColorStop(0, light)
  sphere.addColorStop(0.45, base)
  sphere.addColorStop(1, dark)
  ctx.fillStyle = sphere
  ctx.fillRect(0, 0, 256, 256)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

const cache: Partial<Record<MatcapName, MeshMatcapMaterial>> = {}

export function getMatcapMaterial(name: MatcapName) {
  cache[name] ??= new MeshMatcapMaterial({ matcap: paintMatcap(PALETTES[name]) })
  return cache[name]
}
