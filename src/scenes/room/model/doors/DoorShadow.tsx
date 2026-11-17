import { COLORS } from '../../shared/constants'
import { Box, Shadow } from '../../shared/primitives'
import type { computeModelDoorGeometry } from './geometry'

type Geometry = ReturnType<typeof computeModelDoorGeometry>

// Lo que hay detras de la hoja: la losa del umbral (el piso de la sala termina
// en la linea del muro) y el solido negro que "traga" al jugador al salir.
export function DoorShadow({ shadow, threshold }: Pick<Geometry, 'shadow' | 'threshold'>) {
  return (
    <>
      <Box position={threshold.position} size={threshold.size} color={COLORS.slab} />
      <Shadow position={shadow.position} size={shadow.size} />
    </>
  )
}
