import { CuboidCollider, RigidBody } from '@react-three/rapier'
import type { NavigateHandler } from '../../../types'
import { ROOM_ROWS } from '../../shared/constants'
import { computeDoorGeometry } from '../../shared/doorGeometry'
import { cellCenter } from '../../shared/grid'
import { Blocker, Shadow } from '../../shared/primitives'
import type { DoorConfig } from '../../shared/types'
import { DoorLabel } from './DoorLabel'
import { isPlayer } from '../../../../player/isPlayer'

export type SouthExitConfig = DoorConfig & {
  // Columna del piso (celda de 2) de la fila sur donde esta la salida.
  col: number
}

// Salida por la fila sur, la mas cercana a la camara. Ahi no hay muro (taparia
// la vista), asi que no hay modelo de puerta: solo la zona negra al ras del
// piso, las colisiones invisibles de la celda de afuera y el sensor que cambia
// de escena. Mismas medidas que la puerta inferior de las salas de cajas.
export function SouthExit({ col, label, target, onNavigate }: SouthExitConfig & { onNavigate: NavigateHandler }) {
  const { x, z } = cellCenter(col, ROOM_ROWS - 1)
  const g = computeDoorGeometry(x, z, [0, 1])

  return (
    <>
      <Shadow position={g.floorPosition} size={g.floorSize} />
      {label && <DoorLabel position={[x, 0, z]} label={label} />}
      <RigidBody type="fixed" colliders={false}>
        <Blocker position={g.floorPosition} size={g.floorSize} />
        <Blocker position={g.sideA} size={g.sideSize} />
        <Blocker position={g.sideB} size={g.sideSize} />
        <Blocker position={g.endPosition} size={g.endSize} />
        {target && (
          <CuboidCollider
            sensor
            args={[g.sensorSize[0] / 2, g.sensorSize[1] / 2, g.sensorSize[2] / 2]}
            position={g.sensorPosition}
            onIntersectionEnter={(e) => isPlayer(e) && onNavigate(target, g.facing)}
          />
        )}
      </RigidBody>
    </>
  )
}
