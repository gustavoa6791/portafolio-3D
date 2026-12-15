import { useAnimations } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { LoopOnce } from 'three'
import type { AnimationAction, AnimationClip, Group } from 'three'

// Animacion de una sola vez (saltar, atacar...). Sube el `id` pa repetirla.
// `verticalArc` levanta al personaje en el aire, porque estas animaciones de
// salto no lo mueven del piso.
export type OneShotRequest = {
  clip: string
  id: number
  verticalArc?: number
} | null

const CROSSFADE_SECONDS = 0.1

// Pone en repeticion la animacion que le pidan (`loopClip`) y pasa suave de una
// a otra. Si llega un `oneShot`, lo hace una vez y vuelve.
// Pa agregar animaciones nuevas no hay que tocar este archivo.
// Ojo: `clipGroups` se junta una sola vez; si cambia, la transicion se corta.
export function useCharacter(clipGroups: AnimationClip[][], loopClip: string, oneShot: OneShotRequest = null) {
  const group = useRef<Group>(null)
  const [animationClips] = useState(() => clipGroups.flat())
  const { actions, mixer } = useAnimations(animationClips, group)
  const currentClip = useRef<string | null>(null)
  const prevOneShotId = useRef(oneShot?.id ?? 0)
  const activeOneShot = useRef<OneShotRequest>(null)

  // La primera animacion se arranca en un efecto; si se hace antes, no prende.
  useEffect(() => {
    currentClip.current = loopClip
    actions[loopClip]?.reset().fadeIn(CROSSFADE_SECONDS).play()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actions])

  // Cuando termina la de una sola vez, se vuelve a la que estaba en repeticion.
  useEffect(() => {
    const onFinished = (event: { action: AnimationAction }) => {
      if (activeOneShot.current && event.action === actions[activeOneShot.current.clip]) {
        activeOneShot.current = null
        currentClip.current = null
      }
    }
    mixer.addEventListener('finished', onFinished)
    return () => mixer.removeEventListener('finished', onFinished)
  }, [actions, mixer])

  useFrame(() => {
    if (oneShot && oneShot.id !== prevOneShotId.current) {
      prevOneShotId.current = oneShot.id
      const action = actions[oneShot.clip]
      if (action) {
        const previous = currentClip.current
        activeOneShot.current = oneShot
        currentClip.current = oneShot.clip
        if (previous) actions[previous]?.fadeOut(CROSSFADE_SECONDS)
        action.reset()
        action.setLoop(LoopOnce, 1)
        action.clampWhenFinished = true
        action.fadeIn(CROSSFADE_SECONDS).play()
      }
    }

    if (activeOneShot.current) {
      const arc = activeOneShot.current.verticalArc
      const action = actions[activeOneShot.current.clip]
      if (arc && action && group.current) {
        const duration = action.getClip().duration
        const t = Math.min(action.time / duration, 1)
        group.current.position.y = Math.sin(Math.PI * t) * arc
      }
      return
    }

    if (group.current) group.current.position.y = 0

    if (currentClip.current === loopClip) return
    const previous = currentClip.current
    currentClip.current = loopClip
    if (previous) actions[previous]?.fadeOut(CROSSFADE_SECONDS)
    actions[loopClip]?.reset().fadeIn(CROSSFADE_SECONDS).play()
  })

  return { group, actions }
}
