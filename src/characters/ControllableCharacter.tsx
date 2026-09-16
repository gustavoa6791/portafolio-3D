import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { Vector3, type Group } from 'three'
import { useArrowKeys } from './useArrowKeys'

type ControllableCharacterProps = {
  children: React.ReactNode
  speed?: number
}

// atan(9/10) ~= 42 grados desde la horizontal, mismo angulo, mas lejos.

//  (0, 9, 10)  (0, 11, 12.2)    (0, 16, 17.8)   (0, 20, 22.2)

const CAMERA_OFFSET = new Vector3(0, 12, 15)
const LOOK_HEIGHT = 0.6

const cameraTargetPos = new Vector3()
const lookAtPos = new Vector3()

export function ControllableCharacter({ children, speed = 3 }: ControllableCharacterProps) {
  const group = useRef<Group>(null)
  const keys = useArrowKeys()
  const { camera } = useThree()

  useFrame((_, delta) => {
    if (!group.current) return
    const { forward, backward, left, right } = keys.current

    let dx = 0
    let dz = 0
    if (forward) dz -= 1
    if (backward) dz += 1
    if (left) dx -= 1
    if (right) dx += 1

    if (dx !== 0 || dz !== 0) {
      const length = Math.hypot(dx, dz)
      dx /= length
      dz /= length

      group.current.position.x += dx * speed * delta
      group.current.position.z += dz * speed * delta
      group.current.rotation.y = Math.atan2(dx, dz)
    }

    cameraTargetPos.copy(group.current.position).add(CAMERA_OFFSET)
    const smoothing = 1 - Math.pow(0.001, delta)
    camera.position.lerp(cameraTargetPos, smoothing)

    lookAtPos.copy(group.current.position)
    lookAtPos.y += LOOK_HEIGHT
    camera.lookAt(lookAtPos)
  })

  return <group ref={group}>{children}</group>
}
