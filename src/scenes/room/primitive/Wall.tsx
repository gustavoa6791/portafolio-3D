import { RigidBody } from '@react-three/rapier'
import { FLOOR_GRID_UNIT } from '../../../models'
import { COLORS, WALL_HEIGHT } from '../shared/constants'
import { Box } from '../shared/primitives'

// Cada pared es un cuerpo fijo con colisionador de caja generado a partir de
// la geometria. Sin friccion pa que el personaje se deslice por la pared en
// vez de quedarse pegado al empujar en diagonal.
export function Wall({ x, z }: { x: number; z: number }) {
  return (
    <RigidBody type="fixed" colliders="cuboid" friction={0}>
      <Box position={[x, WALL_HEIGHT / 2, z]} size={[FLOOR_GRID_UNIT, WALL_HEIGHT, FLOOR_GRID_UNIT]} color={COLORS.wall} />
    </RigidBody>
  )
}
