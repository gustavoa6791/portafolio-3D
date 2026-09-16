import { useAnimations } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import type { AnimationAction, AnimationClip, Group } from 'three'

export type MovementClips = {
  idle: string
  walk: string
}

const CROSSFADE_SECONDS = 0.1

function playClip(actions: Record<string, AnimationAction | null>, name: string) {
  Object.entries(actions).forEach(([clipName, action]) => {
    if (clipName !== name) action?.fadeOut(CROSSFADE_SECONDS)
  })
  actions[name]?.reset().fadeIn(CROSSFADE_SECONDS).play()
}

// `moving` decide entre `clips.idle`/`clips.walk`. No sabe de teclado ni de
// IA — eso lo decide quien llama (player/ControllableCharacter, o a futuro
// un enemyAI), asi este hook sirve igual para el jugador y para enemigos.
// El modelo (mesh+skeleton) lo carga el `Model` generado por gltfjsx, no
// este hook — solo se le pide que sea hijo del `group` que devolvemos.
export function useCharacter(animationClips: AnimationClip[], clips: MovementClips, moving = false) {
  const group = useRef<Group>(null)
  const { actions } = useAnimations(animationClips, group)

  useEffect(() => {
    playClip(actions, moving ? clips.walk : clips.idle)
  }, [moving, actions, clips.idle, clips.walk])

  return { group, actions }
}
