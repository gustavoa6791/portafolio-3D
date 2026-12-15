import { COLORS } from '../../shared/constants'
import { Box, Shadow } from '../../shared/primitives'
import type { computeModelDoorGeometry } from './geometry'

type Geometry = ReturnType<typeof computeModelDoorGeometry>

// Lo de atras de la puerta: el escalon y el negro donde se "pierde" el personaje.
export function DoorShadow({ shadow, threshold }: Pick<Geometry, 'shadow' | 'threshold'>) {
  return (
    <>
      <Box position={threshold.position} size={threshold.size} color={COLORS.slab} />
      <Shadow position={shadow.position} size={shadow.size} />
    </>
  )
}
