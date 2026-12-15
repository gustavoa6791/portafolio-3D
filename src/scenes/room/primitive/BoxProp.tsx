import { RigidBody } from '@react-three/rapier'
import type { Vec3 } from '../../../types'
import { Box } from '../shared/primitives'

// Caja que no se atraviesa, de relleno mientras se pone el modelo real.
export function BoxProp({ position, size, color }: { position: Vec3; size: Vec3; color: string }) {
  return (
    <RigidBody type="fixed" colliders="cuboid" friction={0}>
      <Box position={position} size={size} color={color} />
    </RigidBody>
  )
}
