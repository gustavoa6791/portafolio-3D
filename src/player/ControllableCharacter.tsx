import { useFrame } from '@react-three/fiber'
import { CapsuleCollider, RigidBody } from '@react-three/rapier'
import type { RapierRigidBody } from '@react-three/rapier'
import { Children, cloneElement, isValidElement, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import type { Group } from 'three'
import { useArrowKeys, useKeyPress } from '../input'
import { useFollowCamera } from './useFollowCamera'
import type { CameraBounds } from './useFollowCamera'

type ControllableCharacterProps = {
  children: React.ReactNode
  speed?: number
  // Punto de aparicion (y = 0.2 pa que caiga sobre el piso). Solo se lee al
  // montar; pa moverlo a otra sala se remonta el componente con otro `key`.
  position?: [number, number, number]
  // Hacia donde mira al aparecer (rotation.y; 0 = hacia la camara, PI = hacia
  // arriba). Despues lo manda la direccion de movimiento.
  facing?: number
  // Ignora el teclado y frena al personaje (ej. durante una transicion).
  disabled?: boolean
  // Limites de la sala: la camara se detiene cuando se ve el borde sur del
  // piso y el muro de cada costado (ver useFollowCamera).
  cameraBounds?: CameraBounds
}

const NO_INPUT = { forward: false, backward: false, left: false, right: false }

// Capsula del personaje: radio 0.5 + 2 * 0.6 de cuerpo = 2.2 de alto total
// (el modelo mide ~2.17). Con radio 0.5 pasa por puertas de 4 unidades.
const CAPSULE_RADIUS = 0.5
const CAPSULE_HALF_HEIGHT = 0.6

export function ControllableCharacter({
  children,
  speed = 3,
  position = [0, 0.2, 0],
  facing = 0,
  disabled = false,
  cameraBounds,
}: ControllableCharacterProps) {
  const body = useRef<RapierRigidBody>(null)
  const group = useRef<Group>(null)
  const keys = useArrowKeys()
  const jumpTrigger = useKeyPress('s')
  const isMovingRef = useRef(false)
  const [isMoving, setIsMoving] = useState(false)

  useFrame(() => {
    const rigidBody = body.current
    if (!rigidBody || !group.current) return
    const { forward, backward, left, right } = disabled ? NO_INPUT : keys.current

    let dx = 0
    let dz = 0
    if (forward) dz -= 1
    if (backward) dz += 1
    if (left) dx -= 1
    if (right) dx += 1

    const moving = dx !== 0 || dz !== 0
    if (moving !== isMovingRef.current) {
      isMovingRef.current = moving
      setIsMoving(moving)
    }

    const { y: velocityY } = rigidBody.linvel()

    if (moving) {
      const length = Math.hypot(dx, dz)
      dx /= length
      dz /= length

      rigidBody.setLinvel({ x: dx * speed, y: velocityY, z: dz * speed }, true)
      group.current.rotation.y = Math.atan2(dx, dz)
    } else {
      rigidBody.setLinvel({ x: 0, y: velocityY, z: 0 }, true)
    }
  })

  useFollowCamera(group, cameraBounds)

  return (
    <RigidBody ref={body} colliders={false} lockRotations position={position}>
      <CapsuleCollider
        args={[CAPSULE_HALF_HEIGHT, CAPSULE_RADIUS]}
        position={[0, CAPSULE_HALF_HEIGHT + CAPSULE_RADIUS, 0]}
        friction={0}
      />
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
