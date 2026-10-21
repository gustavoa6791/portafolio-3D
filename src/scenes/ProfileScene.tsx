import { RigidBody } from '@react-three/rapier'
import { BoxProp, PrimitiveRoom } from './room'
import { exitToHub, singleExitMap } from './room/presets'
import { SECTION_COLORS } from './sections'
import { BOTTOM_DOOR_COLS } from './spawns'
import type { SceneProps } from './types'

// Sala Perfil
const MAP = singleExitMap('bottom', BOTTOM_DOOR_COLS.profile)
const DOORS = exitToHub(SECTION_COLORS.profile, 'fromProfile')

export function ProfileScene({ onNavigate }: SceneProps) {
  return (
    <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate}>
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
