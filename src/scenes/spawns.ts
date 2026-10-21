import type { Vec3 } from './types'

// Donde aparece el jugador al entrar a cada sala, segun de donde venga.
// Las coordenadas salen del centro de las celdas (celda de 2 unidades, salas
// de 14x12 celdas centradas en el origen, y = 0.2 pa que caiga sobre el piso).
// Se guardan aca y no en cada escena pa que Hub y Perfil se puedan referenciar
// entre si sin un import circular.
export const SPAWNS = {
  // Camino justo delante de la puerta de Perfil del Hub (columna 3, fila 2).
  hub: { start: [0, 0.2, 0] as Vec3, fromProfile: [-7, 0.2, -7] as Vec3 },
  // Una celda arriba de la losa de salida (columna 7, fila 9).
  profile: { fromHub: [1, 0.2, 7] as Vec3 },
}
