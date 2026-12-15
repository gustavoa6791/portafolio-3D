import { useFrame } from '@react-three/fiber'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { CanvasTexture, LinearFilter, Mesh, MeshBasicMaterial, SRGBColorSpace, VideoTexture } from 'three'
import type { Texture } from 'three'
import { useGLTF } from '@react-three/drei'
import { CuboidCollider } from '@react-three/rapier'
import type { Vec3 } from '../../types'
import mac from '../../assets/Custom/mac128.glb' // mi Macintosh 1984 (blender/mac128)
import { enableShadows } from '../../lighting/enableShadows'
import { Interactable } from '../../interaction'
import { PROFILE } from './content'

// Macintosh 1984 con una pantalla viva. El modelo trae la pantalla como pieza
// aparte (`screen`, un plano con UV 0-1 y proporcion 3:2) pa ponerle textura.
// Por defecto muestra una terminal animada (canvas). Con E cerca de ella cambia a
// cada video de src/video (mp4 o webm, mejor 3:2 y sin audio) y de ahi vuelve a la
// animacion. Pa agregar un video, copialo a esa carpeta.
const videoFiles = import.meta.glob<string>('../../video/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' })
const VIDEOS = Object.entries(videoFiles)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url]) => ({ url, name: path.split('/').pop()!.replace(/\.[^.]+$/, '') }))

const W = 384
const H = 256 // 3:2, como la pantalla del modelo
const BG = '#0e1a12'
const FG = '#7dffa0'
const LINES = [
  '> hola, soy ' + PROFILE.name,
  '> ' + PROFILE.headline,
  '> portafolio 3d  -  react three fiber',
  '> cargando proyectos...',
  '> ok',
]
const CHARS_PER_SEC = 14

function drawTerminal(ctx: CanvasRenderingContext2D, t: number) {
  ctx.fillStyle = BG
  ctx.fillRect(0, 0, W, H)
  ctx.font = '16px monospace'
  ctx.textBaseline = 'top'
  ctx.fillStyle = FG
  const total = LINES.reduce((n, l) => n + l.length + 8, 0)
  // La terminal escribe todo, espera y vuelve a empezar.
  let typed = Math.floor((t * CHARS_PER_SEC) % (total + CHARS_PER_SEC * 3))
  let y = 14
  for (const line of LINES) {
    const shown = Math.max(0, Math.min(line.length, typed))
    ctx.fillText(line.slice(0, shown), 14, y)
    typed -= line.length + 8
    y += 24
    if (typed < 0) {
      if (Math.floor(t * 2) % 2 === 0) ctx.fillRect(14 + shown * 9.6, y - 24, 9, 16)
      break
    }
  }
  // Lineas de barrido, pa que parezca de tubo.
  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  for (let i = 0; i < H; i += 3) ctx.fillRect(0, i, W, 1)
}

// `position` es el punto del piso bajo el centro del modelo.
export function RetroComputer({ position, rotation = [0, 0, 0], scale = 1 }: { position: Vec3; rotation?: Vec3; scale?: number }) {
  const { scene } = useGLTF(mac)
  const clone = useMemo(() => scene.clone(), [scene])
  // 0 = terminal animada; 1.. = los videos de src/video.
  const [mode, setMode] = useState(0)
  const nextScreen = useCallback(() => setMode((m) => (m + 1) % (VIDEOS.length + 1)), [])

  const screen = useMemo(() => {
    let found: Mesh | null = null
    clone.traverse((o) => {
      if (o.name === 'screen') found = o as Mesh
    })
    return found as Mesh | null
  }, [clone])

  // La textura se crea y se libera en el mismo efecto: asi sobrevive al doble
  // montaje de StrictMode (si no, el video se queda en negro).
  const canvasRef = useRef<{ ctx: CanvasRenderingContext2D; texture: Texture } | null>(null)

  useLayoutEffect(() => enableShadows(clone, { cast: true }), [clone])

  useEffect(() => {
    if (!screen) return
    let texture: Texture
    let video: HTMLVideoElement | null = null
    if (mode > 0) {
      video = document.createElement('video')
      video.src = VIDEOS[mode - 1].url
      video.loop = true
      video.muted = true
      video.playsInline = true
      texture = new VideoTexture(video)
      void video.play().catch(() => {})
    } else {
      const canvas = document.createElement('canvas')
      canvas.width = W
      canvas.height = H
      const ctx = canvas.getContext('2d')!
      drawTerminal(ctx, 0)
      texture = new CanvasTexture(canvas)
      canvasRef.current = { ctx, texture }
    }
    texture.flipY = false // los UV de glTF tienen el origen arriba
    texture.colorSpace = SRGBColorSpace
    texture.minFilter = LinearFilter
    // Basic: la pantalla emite luz propia, no depende de las luces de la sala.
    const material = new MeshBasicMaterial({ map: texture, toneMapped: false })
    screen.material = material
    screen.castShadow = false
    return () => {
      canvasRef.current = null
      video?.pause()
      video?.removeAttribute('src')
      video?.load()
      texture.dispose()
      material.dispose()
    }
  }, [screen, mode])

  useFrame(({ clock }, delta) => {
    const c = canvasRef.current
    if (!c) return
    // ~12 fps basta pa una terminal.
    const t = clock.elapsedTime
    if (Math.floor(t * 12) === Math.floor((t - delta) * 12)) return
    drawTerminal(c.ctx, t)
    c.texture.needsUpdate = true
  })

  // Medidas del modelo sin escalar (m): alto 0.343, cuerpo 0.244 x 0.265, el teclado
  // sale 0.21 por delante. Su origen esta en el centro del alto.
  const S = scale
  return (
    <Interactable
      position={position}
      radius={Math.max(3.2, 0.35 * S)}
      ring={{ radius: Math.max(2.6, 0.27 * S) }}
      tooltipHeight={0.38 * S}
      tooltip={{ title: 'Macintosh 1984', subtitle: `Pantalla: ${mode === 0 ? 'animación' : VIDEOS[mode - 1].name}` }}
      hint="cambiar pantalla"
      onActivate={nextScreen}
    >
      <group rotation={rotation}>
        <CuboidCollider args={[0.125 * S, 0.1715 * S, 0.135 * S]} position={[0, 0.1715 * S, -0.015 * S]} />
        <CuboidCollider args={[0.16 * S, 0.012 * S, 0.075 * S]} position={[0, 0.012 * S, 0.29 * S]} />
        <primitive object={clone} position={[0, 0.1715 * S, 0]} scale={S} />
      </group>
    </Interactable>
  )
}
