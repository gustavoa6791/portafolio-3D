import { useAnimations } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { LoopOnce } from 'three'
import type { AnimationAction, AnimationClip, Group } from 'three'

// Disparo de una sola animation (salto, ataque, golpe, morir...). `id` sube
// cada vez que se quiere disparar (incluso la misma clip de nuevo — ver
// useKeyPress). `verticalArc`, si se pasa, simula despegue del piso con un
// arco de seno durante el clip (para rigs sin root motion, como este pack:
// el hueso `root` no se mueve en Y en las animations de salto, solo `hips`
// sube/baja RELATIVO al root — la pose se ve bien pero el personaje no se
// mueve en el mundo a menos que lo simulemos).
export type OneShotRequest = {
  clip: string
  id: number
  verticalArc?: number
} | null

const CROSSFADE_SECONDS = 0.1

// `loopClip` es el nombre del clip que loopea mientras no haya un one-shot
// activo — quien llama decide que nombre corresponde (idle vs walk vs run
// vs lo que sea): este hook no tiene opinion sobre estados de movimiento,
// solo sabe crossfadear hacia "el clip en loop que me estan pidiendo ahora".
// Eso es lo que lo hace servir igual para el jugador, un enemigo con IA, o
// un futuro estado "correr" — agregar un estado de loop nuevo no toca este
// archivo, solo el string que le pasa el llamador.
//
// `oneShot`, si esta activo, interrumpe el loop, reproduce esa clip una
// vez, y al terminar (evento 'finished' del mixer) vuelve solo al loop
// actual. Agregar una animation de un solo tiro nueva (ataque, golpe, morir)
// tampoco toca este archivo — el llamador arma su propio `{clip, id}`.
//
// `clipGroups` se aplana UNA sola vez (useState con inicializador perezoso,
// no useMemo) — no importa que quien llame pase un array literal nuevo en
// cada render, nunca se vuelve a calcular. useAnimations (drei) limpia
// -mixer.stopAllAction()- cada vez que el array de clips cambia de
// referencia, y eso mataba el fade justo cuando arrancaba una transicion.
export function useCharacter(clipGroups: AnimationClip[][], loopClip: string, oneShot: OneShotRequest = null) {
  const group = useRef<Group>(null)
  const [animationClips] = useState(() => clipGroups.flat())
  const { actions, mixer } = useAnimations(animationClips, group)
  const currentClip = useRef<string | null>(null)
  const prevOneShotId = useRef(oneShot?.id ?? 0)
  const activeOneShot = useRef<OneShotRequest>(null)

  // Pose inicial: en un efecto, no en el primer tick de useFrame — llamar
  // .play() antes de que useAnimations termine de configurar sus bindings
  // internos (su propio efecto, registrado antes que este) hace que el
  // .play() no pegue.
  useEffect(() => {
    currentClip.current = loopClip
    actions[loopClip]?.reset().fadeIn(CROSSFADE_SECONDS).play()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actions])

  // Cuando el one-shot termina, soltamos `currentClip` — el useFrame de
  // abajo lo detecta como "no coincide con el loop actual" y vuelve solo,
  // con el mismo crossfade de siempre.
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
