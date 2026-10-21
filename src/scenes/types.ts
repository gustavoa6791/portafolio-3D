import type { Vec3 } from '../types'

export type SceneId = 'hub' | 'profile' | 'studies' | 'experience' | 'skills' | 'projects' | 'contact'

// A donde lleva una puerta: la escena destino y el punto donde aparece el
// jugador (dentro de la sala, a una celda de distancia de la puerta de
// regreso pa que no la vuelva a activar al aparecer).
export type SceneTarget = {
  scene: SceneId
  spawn: Vec3
}

// `facing` es el angulo (rotation.y) con el que el personaje debe aparecer en
// la escena destino: el mismo sentido en que cruzo la puerta (puerta de arriba
// -> mirando hacia arriba, de la derecha -> hacia la derecha, etc.).
export type NavigateHandler = (target: SceneTarget, facing: number) => void

export type SceneProps = {
  onNavigate: NavigateHandler
}
