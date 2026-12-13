import { useFrame } from '@react-three/fiber'
import { Color, ShaderMaterial } from 'three'
import type { Vec3 } from '../../../../types'
import { waterFragment, waterVertex } from './shaders'

// Un solo material pa todas las piezas de agua: el shader se compila una vez.
const waterMaterial = new ShaderMaterial({
  vertexShader: waterVertex,
  fragmentShader: waterFragment,
  transparent: true,
  uniforms: {
    uTime: { value: 0 },
    uAmplitude: { value: 0.09 },
    uDeep: { value: new Color('#0f5c73') },
    uShallow: { value: new Color('#2fb5c2') },
    uFoam: { value: new Color('#c8fbff') },
    uOpacity: { value: 0.88 },
  },
})

// Vertices por unidad de mundo
const SEGMENTS_PER_UNIT = 6

// Agua animada con GLSL (shaders.ts): un plano al nivel `position.y`, de
// `size` = [ancho en x, fondo en z]. Se ve a traves de las rejillas de los
// pisos (ver experience/floor.ts).
export function Water({ position, size }: { position: Vec3; size: [number, number] }) {
  useFrame(({ clock }) => {
    waterMaterial.uniforms.uTime.value = clock.elapsedTime
  })

  const [width, depth] = size

  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} material={waterMaterial}>
      <planeGeometry args={[width, depth, width * SEGMENTS_PER_UNIT, depth * SEGMENTS_PER_UNIT]} />
    </mesh>
  )
}
