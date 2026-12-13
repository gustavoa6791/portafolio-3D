import { Billboard, Sparkles, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { AdditiveBlending, DoubleSide } from 'three'
import type { Group } from 'three'
import { Model, itemDisplay, items } from '../models'
import type { ItemName, MatcapName } from '../models'
import { PedestalBase } from './PedestalBase'
import { PEDESTAL_SIZE } from './pedestalSize'

const PEDESTAL_TOP = PEDESTAL_SIZE[1] + 0.1
const CLEARANCE = 0.4 // espacio entre la peana y la parte de abajo del objeto
const GLOW = '#ffe9a8'

// Peana de piedra con un objeto que flota y gira despacio encima. El objeto se
// destaca pa que no se pierda entre la decoracion: chispas, un haz de luz
// dorado, una luz propia y, si hay `label`, su titulo flotando siempre visible.
export function Pedestal({ item, label, matcap }: { item: ItemName; label?: string; matcap?: MatcapName }) {
  const { scale, centerY, height } = itemDisplay[item]
  const itemHeight = height * scale
  const centerHeight = PEDESTAL_TOP + CLEARANCE + itemHeight / 2
  const floating = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!floating.current) return
    floating.current.rotation.y = clock.elapsedTime * 0.8
    floating.current.position.y = centerHeight + Math.sin(clock.elapsedTime * 1.6) * 0.08
  })

  return (
    <>
      <PedestalBase />

      {/* Haz de luz que sube desde la peana */}
      <mesh position={[0, PEDESTAL_TOP + 2.1, 0]}>
        <cylinderGeometry args={[0.8, 1.35, 4.2, 28, 1, true]} />
        <meshBasicMaterial color={GLOW} transparent opacity={0.11} depthWrite={false} blending={AdditiveBlending} side={DoubleSide} />
      </mesh>
      <Sparkles count={30} scale={[2.8, 2.6, 2.8]} size={5} speed={0.45} color={GLOW} position={[0, centerHeight, 0]} />
      <pointLight position={[0, centerHeight + 0.6, 0]} color="#ffd98a" intensity={9} distance={7} decay={2} />

      <group ref={floating} position={[0, centerHeight, 0]}>
        <Model src={items[item]} matcap={matcap} scale={scale} position={[0, -centerY * scale, 0]} />
      </group>

      {label && (
        <Billboard position={[0, centerHeight + itemHeight / 2 + 0.9, 0]}>
          <Text fontSize={0.45} color="#ffffff" outlineWidth={0.05} outlineColor="#000000" anchorX="center" anchorY="middle" maxWidth={6} textAlign="center">
            {label}
          </Text>
        </Billboard>
      )}
    </>
  )
}
