import { RigidBody } from '@react-three/rapier'
import { Model, walls } from '../../../../models'
import { Blocker } from '../../shared/primitives'
import type { CornerName } from './pieces'

// Esquina: poste en (x, z) con un brazo de 2 hacia -x local y otro hacia +z
// local. `rotY` los gira pa que miren hacia adentro.
export function Corner({ x, z, rotY, model }: { x: number; z: number; rotY: number; model: CornerName }) {
  return (
    <RigidBody type="fixed" colliders={false} position={[x, 0, z]} rotation={[0, rotY, 0]} friction={0}>
      <Model src={walls[model]} />
      <Blocker position={[-0.75, 2, 0]} size={[2.5, 4, 1]} />
      <Blocker position={[0, 2, 1.25]} size={[1, 4, 1.5]} />
    </RigidBody>
  )
}
