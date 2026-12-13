import type { Vec3 } from '../types'
import type { SectionId } from './sections'
import type { SceneId } from './types'

// Donde aparece el jugador al entrar a cada sala, segun de donde venga.
// Las coordenadas salen del centro de las celdas (celda de 2 unidades, salas
// de 14x12 celdas centradas en el origen, y = 0.2 pa que caiga sobre el piso).
// Al salir por una puerta aparece 1.25 unidades antes de donde empieza el
// solido negro de esa puerta, o sea justo al salir de la sombra, sobre la losa.
// Se guardan aca y no en cada escena pa que las salas se puedan referenciar
// entre si sin un import circular.
//
// Salas de una sola salida: la puerta de regreso esta en la pared opuesta a
// la puerta del Hub por la que se entro (sigues avanzando en el mismo sentido):
//   puerta de arriba del Hub    -> sala con la puerta abajo (fila 11)
//   puerta izquierda del Hub    -> sala con la puerta a la derecha (columna 13)
//   puerta derecha del Hub      -> sala con la puerta a la izquierda (columna 0)
// Columna de la puerta de abajo (la sala mide 14 columnas, asi que el centro
// cae entre la 6 y la 7: Perfil usa una y Estudios la otra).
export const BOTTOM_DOOR_COLS = { profile: 7, studies: 6 }

// Aparece 1.25 antes del negro de la puerta de abajo, en su columna.
const bottomSpawn = (col: number): Vec3 => [(col + 0.5) * 2 - 14, 0.2, 10.75]

// Fila de la puerta de las salas laterales. Se usa tanto pa dibujar el mapa
// como pa calcular el spawn, asi no se pueden desfasar.
export const SIDE_DOOR_ROWS = { projects: 6, contact: 6 }

// Aparece 1.25 dentro de la puerta de la pared derecha o izquierda, en su fila.
const sideSpawn = (side: 'left' | 'right', row: number): Vec3 => [
  side === 'right' ? 11.75 : -11.75,
  0.2,
  (row + 0.5) * 2 - 12,
]

export const SPAWNS = {
  hub: {
    start: [0, 0.2, 9.5],
    // Al volver de cada sala: delante de su puerta (ver el mapa en HubScene.tsx).
    from: {
      profile: [-6, 0.2, -9.75],
      studies: [6, 0.2, -9.75],
      experience: [-11.75, 0.2, -4],
      skills: [11.75, 0.2, -4],
      projects: [-11.75, 0.2, 4],
      contact: [11.75, 0.2, 4],
    } satisfies Record<SectionId, Vec3>,
  },
  profile: { fromHub: bottomSpawn(BOTTOM_DOOR_COLS.profile) },
  studies: { fromHub: bottomSpawn(BOTTOM_DOOR_COLS.studies) },
  // Sala con paredes de modelo: su puerta cae en el centro de un modulo (z = 4).
  experience: { fromHub: [11.75, 0.2, 4] },
  // Igual que Experiencia, pero entrando por la izquierda.
  skills: { fromHub: [-11.75, 0.2, 4] },
  projects: { fromHub: sideSpawn('right', SIDE_DOOR_ROWS.projects) },
  contact: { fromHub: sideSpawn('left', SIDE_DOOR_ROWS.contact) },
} satisfies Record<SceneId, Record<string, Vec3 | Record<string, Vec3>>>
