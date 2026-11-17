import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { Model, decor, decorSizes } from '../../../../models'
import { FLOOR_TOP } from '../../shared/constants'
import { SIDE_LAYOUT } from '../walls/layout'
import type { DecorItem } from './types'

// Un objeto de decoracion colocado en la sala: su modelo mas, si `collide`, un
// colisionador fijo con la caja medida del modelo (models/decorSizes.ts).
export function Prop({ item }: { item: DecorItem }) {
  const { size, center } = decorSizes[item.name]
  const scale = item.scale ?? 1
  const onWall = 'wall' in item

  let x: number
  let z: number
  let rotY: number
  if (onWall) {
    const s = SIDE_LAYOUT[item.wall]
    x = s.x(item.at)
    z = s.z(item.at)
    rotY = s.rotY
  } else {
    x = item.x
    z = item.z
    rotY = ((item.rot ?? 0) * Math.PI) / 180
  }
  const y = item.y ?? (onWall ? 0 : FLOOR_TOP)
  const collide = item.collide ?? !onWall

  const model = (
    <group scale={scale}>
      <Model src={decor[item.name]} lidAngle={item.open === undefined ? undefined : (item.open * Math.PI) / 180} />
    </group>
  )

  if (!collide) {
    return (
      <group position={[x, y, z]} rotation={[0, rotY, 0]}>
        {model}
      </group>
    )
  }

  return (
    <RigidBody type="fixed" colliders={false} position={[x, y, z]} rotation={[0, rotY, 0]} friction={0}>
      {model}
      <CuboidCollider
        args={[(size[0] * scale) / 2, (size[1] * scale) / 2, (size[2] * scale) / 2]}
        position={[center[0] * scale, center[1] * scale, center[2] * scale]}
        friction={0}
      />
    </RigidBody>
  )
}
