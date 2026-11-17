import { RigidBody } from '@react-three/rapier'
import { FLOOR_GRID_UNIT } from '../../../models'
import { COLORS, EDGE_HEIGHT, EDGE_THICKNESS, WALL_HEIGHT } from './constants'
import { Blocker, Box, Floor } from './primitives'

// Fila de abajo: sin muro visible. El borde se marca con un reborde bajo, y
// una colision invisible de la altura de una pared va justo en ese limite
// exterior: se puede caminar hasta el borde sin caerse. Solo el reborde y su
// colision (el piso lo pone quien lo use).
export function SouthEdgeRim({ x, z }: { x: number; z: number }) {
  const edgeZ = z + FLOOR_GRID_UNIT / 2 - EDGE_THICKNESS / 2
  return (
    <RigidBody type="fixed" colliders={false}>
      <Blocker position={[x, WALL_HEIGHT / 2, edgeZ]} size={[FLOOR_GRID_UNIT, WALL_HEIGHT, EDGE_THICKNESS]} />
      <Box position={[x, EDGE_HEIGHT / 2, edgeZ]} size={[FLOOR_GRID_UNIT, EDGE_HEIGHT, EDGE_THICKNESS]} color={COLORS.edge} />
    </RigidBody>
  )
}

// Celda de la fila sur de las salas de cajas: piso de caja + reborde.
export function SouthEdge({ x, z }: { x: number; z: number }) {
  return (
    <>
      <Floor x={x} z={z} color={COLORS.floor} />
      <SouthEdgeRim x={x} z={z} />
    </>
  )
}
