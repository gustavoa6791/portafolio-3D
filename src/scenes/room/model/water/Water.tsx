import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { MeshStandardMaterial } from 'three'
import type { Vec3 } from '../../../../types'

// Agua: un plano translucido al nivel `position.y`, de `size` = [ancho en x,
// fondo en z]. Se ve a traves de las rejillas de los pisos (ver
// experience/floor.ts). El brillo late despacio pa que no se sienta muerta.
export function Water({ position, size }: { position: Vec3; size: [number, number] }) {
  const material = useRef<MeshStandardMaterial>(null)

  useFrame(({ clock }) => {
    if (material.current) material.current.emissiveIntensity = 0.35 + Math.sin(clock.elapsedTime * 1.4) * 0.12
  })

  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={size} />
      <meshStandardMaterial
        ref={material}
        color="#2fb5c2"
        emissive="#1f8fa0"
        emissiveIntensity={0.35}
        transparent
        opacity={0.82}
        roughness={0.15}
        metalness={0.1}
      />
    </mesh>
  )
}
