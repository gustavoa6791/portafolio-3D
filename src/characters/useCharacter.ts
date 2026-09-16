import { useGLTF, useAnimations } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import type { AnimationClip, Group } from 'three'
import { useArrowKeys } from './useArrowKeys'

export type MovementClips = {
  idle: string
  walk: string
}

export function useCharacter(
  characterPath: string,
  animationClips: AnimationClip[],
  clips: MovementClips,
) {
  const group = useRef<Group>(null)
  const { scene } = useGLTF(characterPath)
  const { actions } = useAnimations(animationClips, group)
  const keys = useArrowKeys()
  const isMoving = useRef(false)

  useEffect(() => {
    const action = actions[clips.idle]
    action?.reset().fadeIn(0.3).play()
    return () => {
      action?.fadeOut(0.3)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actions])

  useFrame(() => {
    const { forward, backward, left, right } = keys.current
    const moving = forward || backward || left || right
    if (moving === isMoving.current) return
    isMoving.current = moving

    const next = moving ? clips.walk : clips.idle
    const prev = moving ? clips.idle : clips.walk
    actions[prev]?.fadeOut(0.2)
    actions[next]?.reset().fadeIn(0.2).play()
  })

  return { group, scene, actions }
}
