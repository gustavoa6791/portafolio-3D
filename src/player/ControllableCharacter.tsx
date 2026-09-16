import { useFrame, useThree } from '@react-three/fiber'
import { Children, cloneElement, isValidElement, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import { Vector3, type Group } from 'three'
import { useArrowKeys } from '../input'

type ControllableCharacterProps = {
  children: React.ReactNode
  speed?: number
}

// atan(9/10) ~= 42 grados desde la horizontal, mismo angulo, mas lejos.

//  (0, 9, 10)  (0, 11, 12.2)    (0, 16, 17.8)   (0, 20, 22.2)

const CAMERA_OFFSET = new Vector3(0, 12, 15)
const LOOK_HEIGHT = 0.6
const HORIZONTAL_DOLLY_FACTOR = 0.06

const lookAtPos = new Vector3()

export function ControllableCharacter({ children, speed = 3 }: ControllableCharacterProps) {
  const group = useRef<Group>(null)
  const keys = useArrowKeys()
  const { camera } = useThree()
  const lagX = useRef<number | null>(null)
  const isMovingRef = useRef(false)
  const [isMoving, setIsMoving] = useState(false)

  useFrame((_, delta) => {
    if (!group.current) return
    const { forward, backward, left, right } = keys.current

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

    if (moving) {
      const length = Math.hypot(dx, dz)
      dx /= length
      dz /= length

      group.current.position.x += dx * speed * delta
      group.current.position.z += dz * speed * delta
      group.current.rotation.y = Math.atan2(dx, dz)
    }

    const targetX = group.current.position.x
    if (lagX.current === null) lagX.current = targetX

    const smoothing = 1 - Math.pow(0.001, delta)
    lagX.current += (targetX - lagX.current) * smoothing
    const dollyScale = 1 + Math.abs(targetX - lagX.current) * HORIZONTAL_DOLLY_FACTOR

    const idealY = group.current.position.y + CAMERA_OFFSET.y * dollyScale
    const idealZ = group.current.position.z + CAMERA_OFFSET.z * dollyScale

    camera.position.x = targetX
    camera.position.y = camera.position.y + (idealY - camera.position.y) * smoothing
    camera.position.z = camera.position.z + (idealZ - camera.position.z) * smoothing

    lookAtPos.copy(group.current.position)
    lookAtPos.y += LOOK_HEIGHT
    camera.lookAt(lookAtPos)
  })

  return (
    <group ref={group}>
      {Children.map(children, (child) =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<{ moving?: boolean }>, { moving: isMoving })
          : child,
      )}
    </group>
  )
}
