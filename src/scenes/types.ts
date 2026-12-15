import type { Vec3 } from '../types'

export type SceneId = 'hub' | 'profile' | 'studies' | 'experience' | 'skills' | 'projects' | 'contact'

// A donde lleva una puerta: sala y punto donde aparece (a una celda de la puerta
// pa que no la active de una).
export type SceneTarget = {
  scene: SceneId
  spawn: Vec3
}

// `facing` es pa donde mira al llegar: igual a como cruzo la puerta.
export type NavigateHandler = (target: SceneTarget, facing: number) => void

export type SceneProps = {
  onNavigate: NavigateHandler
}
