import { RigidBody } from '@react-three/rapier'
import { Model, walls } from '../../../../models'
import { Blocker } from '../../shared/primitives'
import { SIDE_LAYOUT } from './layout'
import type { SegmentName } from './pieces'
import type { WallSide } from './layout'

// Un modulo de pared de 4 en el centro `at` de su lado. `model` es un nombre
// de models/wall.ts permitido como tramo (ver pieces.ts).
export function WallSegment({ side, at, model }: { side: WallSide; at: number; model: SegmentName }) {
  const s = SIDE_LAYOUT[side]
  return (
    <RigidBody type="fixed" colliders={false} position={[s.x(at), 0, s.z(at)]} rotation={[0, s.rotY, 0]} friction={0}>
      <Model src={walls[model]} />
      <Blocker position={[0, 2, 0]} size={[4, 4, 1]} />
    </RigidBody>
  )
}
