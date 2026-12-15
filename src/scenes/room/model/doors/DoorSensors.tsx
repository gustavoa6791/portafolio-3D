import { CuboidCollider, RigidBody } from '@react-three/rapier'
import type { NavigateHandler, SceneTarget } from '../../../types'
import { Blocker } from '../../shared/primitives'
import type { computeModelDoorGeometry } from './geometry'
import { isPlayer } from '../../../../player/isPlayer'

type Geometry = ReturnType<typeof computeModelDoorGeometry>

type DoorSensorsProps = {
  geometry: Geometry
  target?: SceneTarget
  onNavigate: NavigateHandler
  // +1 cuando el jugador entra a la zona de aproximacion, -1 cuando sale.
  onApproach: (delta: 1 | -1) => void
}

// Choques invisibles de la celda de afuera y los dos sensores: uno abre la puerta
// y el de mas adentro cambia de sala. Solo los activa el personaje.
export function DoorSensors({ geometry, target, onNavigate, onApproach }: DoorSensorsProps) {
  const g = geometry.outside
  return (
    <RigidBody type="fixed" colliders={false}>
      <Blocker position={g.floorPosition} size={g.floorSize} />
      <Blocker position={g.sideA} size={g.sideSize} />
      <Blocker position={g.sideB} size={g.sideSize} />
      <Blocker position={g.endPosition} size={g.endSize} />
      <CuboidCollider
        sensor
        args={geometry.openZone.halfSize}
        position={geometry.openZone.position}
        onIntersectionEnter={(e) => isPlayer(e) && onApproach(1)}
        onIntersectionExit={(e) => isPlayer(e) && onApproach(-1)}
      />
      {target && (
        <CuboidCollider
          sensor
          args={[g.sensorSize[0] / 2, g.sensorSize[1] / 2, g.sensorSize[2] / 2]}
          position={g.sensorPosition}
          onIntersectionEnter={(e) => isPlayer(e) && onNavigate(target, g.facing)}
        />
      )}
    </RigidBody>
  )
}
