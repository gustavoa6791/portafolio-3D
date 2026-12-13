import { useLoader } from '@react-three/fiber'
import { CuboidCollider } from '@react-three/rapier'
import { useMemo } from 'react'
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js'
import { FontLoader } from 'three/addons/loaders/FontLoader.js'
import type { Font } from 'three/addons/loaders/FontLoader.js'
import fontUrl from '../../assets/fonts/helvetiker_bold.typeface.json?url'
import { LooseBody } from '../../physics/LooseBody'
import { useResets } from '../../physics/looseStore'
import { FLOOR_TOP } from '../room/shared/constants'

const SIZE = 1.15
const DEPTH = 0.45 // gruesas pa que se paren solas
const GAP = 0.1

// Una fila por palabra: la de atras y, delante de ella, la segunda.
const LINES = [
  { text: 'GUSTAVO', z: -8.8 },
  { text: 'ARANGO', z: -5.6 },
]

// Geometria de cada letra, centrada, con su tamaño y su x dentro de la palabra
// (la palabra queda centrada en x = 0).
function layout(font: Font, text: string) {
  const letters = [...text].map((char) => {
    const geometry = new TextGeometry(char, {
      font,
      size: SIZE,
      depth: DEPTH,
      bevelEnabled: true,
      bevelSize: 0.025,
      bevelThickness: 0.04,
      curveSegments: 8,
    })
    geometry.computeBoundingBox()
    const { min, max } = geometry.boundingBox!
    const size: [number, number, number] = [max.x - min.x, max.y - min.y, max.z - min.z]
    geometry.center()
    return { geometry, size }
  })

  const width = letters.reduce((sum, l) => sum + l.size[0] + GAP, -GAP)
  let left = -width / 2
  return letters.map((letter) => {
    const x = left + letter.size[0] / 2
    left += letter.size[0] + GAP
    return { ...letter, x }
  })
}

// Titulo del Hub en letras 3D (geometria extruida, material PBR dorado). Cada
// letra es un cuerpo dinamico: el personaje las puede tumbar, y con R vuelven
// a su sitio.
export function HubTitle() {
  const font = useLoader(FontLoader, fontUrl)
  const lines = useMemo(() => LINES.map((line) => ({ ...line, letters: layout(font, line.text) })), [font])
  const resets = useResets()

  return (
    <>
      {lines.map(({ text, z, letters }) =>
        letters.map(({ geometry, size, x }, i) => (
          <LooseBody key={`${text}-${i}-${resets}`} home={[x, FLOOR_TOP + size[1] / 2, z]}>
            <CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} mass={0.3} friction={0.7} />
            <mesh geometry={geometry} castShadow receiveShadow>
              <meshStandardMaterial color="#ffc94d" metalness={0.65} roughness={0.3} />
            </mesh>
          </LooseBody>
        )),
      )}
    </>
  )
}
