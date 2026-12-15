import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { RigidBody } from '@react-three/rapier'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { MathUtils } from 'three'
import type { Object3D } from 'three'
import { enableShadows } from '../../../../lighting/enableShadows'
import { walls } from '../../../../models'
import type { NavigateHandler } from '../../../types'
import { Blocker } from '../../shared/primitives'
import type { DoorConfig } from '../../shared/types'
import type { DoorPlacement } from '../types'
import { DoorLabel } from './DoorLabel'
import { DoorSensors } from './DoorSensors'
import { DoorShadow } from './DoorShadow'
import { computeModelDoorGeometry } from './geometry'

type ModelDoorProps = DoorConfig & DoorPlacement & { onNavigate: NavigateHandler }

const LEAF_NAME = 'wall_doorway_door'
const OPEN_ANGLE = Math.PI / 2
const OPEN_SPEED = 6

// Muro con puerta. La hoja gira desde la bisagra y se abre sola al acercarse,
// hacia afuera, donde ya no se ve. Medidas en geometry.ts.
export function ModelDoor({ side, at, label, target, onNavigate }: ModelDoorProps) {
  const { scene } = useGLTF(walls.wallDoorway)
  const clone = useMemo(() => scene.clone(), [scene])
  const leaf = useMemo<Object3D | undefined>(() => clone.getObjectByName(LEAF_NAME), [clone])
  const nearby = useRef(0)
  const geometry = useMemo(() => computeModelDoorGeometry(side, at), [side, at])

  useLayoutEffect(() => enableShadows(clone), [clone])

  useFrame((_, delta) => {
    if (!leaf) return
    const angle = nearby.current > 0 ? OPEN_ANGLE : 0
    leaf.rotation.y = MathUtils.damp(leaf.rotation.y, angle, OPEN_SPEED, delta)
  })

  return (
    <>
      <RigidBody type="fixed" colliders={false} position={geometry.position} rotation={[0, geometry.rotY, 0]} friction={0}>
        <primitive object={clone} />
        {/* Jambas a los lados del hueco de 2; sobre el hueco no se llega. */}
        <Blocker position={[-1.5, 2, 0]} size={[1, 4, 1]} />
        <Blocker position={[1.5, 2, 0]} size={[1, 4, 1]} />
      </RigidBody>
      <DoorShadow shadow={geometry.shadow} threshold={geometry.threshold} />
      {label && <DoorLabel position={geometry.position} label={label} />}
      <DoorSensors
        geometry={geometry}
        target={target}
        onNavigate={onNavigate}
        onApproach={(d) => {
          nearby.current = Math.max(0, nearby.current + d)
        }}
      />
    </>
  )
}
