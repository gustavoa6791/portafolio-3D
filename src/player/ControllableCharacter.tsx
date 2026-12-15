import { useFrame } from '@react-three/fiber'
import { CapsuleCollider, RigidBody } from '@react-three/rapier'
import type { RapierRigidBody } from '@react-three/rapier'
import { Children, cloneElement, isValidElement, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import type { Group } from 'three'
import { listener } from '../audio/listener'
import { useFootsteps } from '../audio/useFootsteps'
import { useKeyPress } from '../input'
import type { Vec3 } from '../types'
import { useFollowCamera } from './useFollowCamera'
import { PLAYER_NAME } from './isPlayer'
import { readKnockback } from './knockback'
import { useGroundSnap } from './useGroundSnap'
import { useMovementInput } from './useMovementInput'
import type { CameraBounds } from './useFollowCamera'

type ControllableCharacterProps = {
  children: React.ReactNode
  speed?: number
  // Donde aparece (y = 0.2 pa que caiga al piso). Solo cuenta al montarse; pa otra
  // sala se vuelve a montar con otro `key`.
  position?: Vec3
  // Hacia donde mira al aparecer (0 = a la camara, PI = arriba).
  facing?: number
  // Ignora el teclado y frena al personaje (ej. durante una transicion).
  disabled?: boolean
  // Limites de la sala, pa que la camara pare en los bordes (ver useFollowCamera).
  cameraBounds?: CameraBounds
  // false: la camara deja de seguir (vista libre).
  followCamera?: boolean
}

// Forma invisible del personaje: radio 0.5 y 2.2 de alto. Asi cabe por las
// puertas de 4.
const CAPSULE_RADIUS = 0.5
const CAPSULE_HALF_HEIGHT = 0.6

export function ControllableCharacter({
  children,
  speed = 3,
  position = [0, 0.2, 0],
  facing = 0,
  disabled = false,
  cameraBounds,
  followCamera = true,
}: ControllableCharacterProps) {
  const body = useRef<RapierRigidBody>(null)
  const group = useRef<Group>(null)
  const readInput = useMovementInput(disabled)
  const jumpTrigger = useKeyPress('s')
  const isMovingRef = useRef(false)
  const [isMoving, setIsMoving] = useState(false)
  useFootsteps(isMoving)
  const groundSnap = useGroundSnap()

  useFrame(() => {
    const rigidBody = body.current
    if (!rigidBody || !group.current) return
    const knock = readKnockback()
    if (knock) {
      // Rebote: manda el teclado a un lado hasta que termine.
      rigidBody.setLinvel({ x: knock.x, y: groundSnap(rigidBody, knock.x, knock.z), z: knock.z }, true)
      return
    }
    const { x, z } = readInput()
    const moving = x !== 0 || z !== 0
    if (moving !== isMovingRef.current) {
      isMovingRef.current = moving
      setIsMoving(moving)
    }

    const vx = x * speed
    const vz = z * speed
    rigidBody.setLinvel({ x: vx, y: groundSnap(rigidBody, vx, vz), z: vz }, true)
    if (moving) group.current.rotation.y = Math.atan2(x, z)
  })

  useFollowCamera(group, cameraBounds, followCamera)

  return (
    <RigidBody ref={body} name={PLAYER_NAME} colliders={false} lockRotations position={position}>
      <CapsuleCollider
        args={[CAPSULE_HALF_HEIGHT, CAPSULE_RADIUS]}
        position={[0, CAPSULE_HALF_HEIGHT + CAPSULE_RADIUS, 0]}
        friction={0}
      />
      {/* Fuera del grupo que gira, pa que el estereo no se voltee al caminar. */}
      <primitive object={listener} position={[0, 1.5, 0]} />
      <group ref={group} rotation-y={facing}>
        {Children.map(children, (child) =>
          isValidElement(child)
            ? cloneElement(child as ReactElement<{ moving?: boolean; jumpTrigger?: number }>, {
                moving: isMoving,
                jumpTrigger,
              })
            : child,
        )}
      </group>
    </RigidBody>
  )
}
