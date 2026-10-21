import { useCallback, useRef, useState } from 'react'
import { INITIAL_LOCATION } from '../scenes'
import type { NavigateHandler, SceneId } from '../scenes'
import type { Vec3 } from '../types'

// Cuanto dura el fundido a negro (ida y vuelta es el doble: sale y entra).
export const FADE_MS = 300

export type SceneNavigation = {
  scene: SceneId
  spawn: Vec3
  facing: number
  fading: boolean
  navigate: NavigateHandler
}

// Estado de "en que sala estoy" y la transicion entre salas: fundido a negro,
// cambio de escena a mitad, fundido de vuelta. `navigating` evita que un
// segundo sensor dispare otra transicion mientras la primera esta en curso.
export function useSceneNavigation(): SceneNavigation {
  const [scene, setScene] = useState<SceneId>(INITIAL_LOCATION.scene)
  const [spawn, setSpawn] = useState<Vec3>(INITIAL_LOCATION.spawn)
  const [facing, setFacing] = useState(0)
  const [fading, setFading] = useState(false)
  const navigating = useRef(false)

  const navigate = useCallback<NavigateHandler>((target, nextFacing) => {
    if (navigating.current) return
    navigating.current = true
    setFading(true)
    window.setTimeout(() => {
      setScene(target.scene)
      setSpawn(target.spawn)
      setFacing(nextFacing)
      setFading(false)
      navigating.current = false
    }, FADE_MS)
  }, [])

  return { scene, spawn, facing, fading, navigate }
}
