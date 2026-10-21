import { RigidBody } from '@react-three/rapier'
import { BoxProp, PrimitiveRoom } from './room'
import type { DoorConfig } from './room'
import { SPAWNS } from './spawns'
import type { SceneProps } from './types'

// Sala Perfil (wireframe 02): piso libre, salida al Hub abajo al centro
// (columna 7, con una losa clara delante) y, adentro, avatar + cartel de
// nombre + cartel de bio al fondo y un prop decorativo en la esquina inferior
// izquierda. Todo es una caja/esfera pa despues cambiarla por su modelo real.
const ROOM = [
  '##############',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '#............#',
  '#......s.....#',
  '#######b######',
]

const DOORS: Record<string, DoorConfig> = {
  b: { color: '#3366cc', target: { scene: 'hub', spawn: SPAWNS.hub.fromProfile } },
}

export function ProfilePrimitiveRoom({ onNavigate }: SceneProps) {
  return (
    <PrimitiveRoom map={ROOM} doors={DOORS} onNavigate={onNavigate}>
      <RigidBody type="fixed" colliders="ball" friction={0}>
        <mesh position={[0, 1.05, -8]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#bfbfbf" />
        </mesh>
      </RigidBody>
      <BoxProp position={[0, 0.5, -5.5]} size={[6, 1, 0.4]} color="#c7c7c7" />
      <BoxProp position={[0, 1, -3.5]} size={[10, 2, 0.4]} color="#c7c7c7" />
      <BoxProp position={[-10, 1, 7]} size={[2, 2, 2]} color="#8c7359" />
    </PrimitiveRoom>
  )
}
