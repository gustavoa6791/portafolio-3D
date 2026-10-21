import type { Vec3 } from '../types'
import type { SceneId } from './types'

// Donde aparece el jugador al entrar a cada sala, segun de donde venga.
// Las coordenadas salen del centro de las celdas (celda de 2 unidades, salas
// de 14x12 celdas centradas en el origen, y = 0.2 pa que caiga sobre el piso).
// Al salir por una puerta aparece 1.25 unidades antes de donde empieza el
// solido negro de esa puerta, o sea justo al salir de la sombra, sobre la losa.
// Se guardan aca y no en cada escena pa que Hub y Perfil se puedan referenciar
// entre si sin un import circular.
export const SPAWNS = {
  // `fromProfile`: sale de la puerta de Perfil del Hub (columna 3, fila 0).
  hub: { start: [0, 0.2, 0], fromProfile: [-7, 0.2, -9.75] },
  // `fromHub`: sale de la puerta de abajo (columna 7, fila 11).
  profile: { fromHub: [1, 0.2, 10.75] },
} satisfies Record<SceneId, Record<string, Vec3>>
