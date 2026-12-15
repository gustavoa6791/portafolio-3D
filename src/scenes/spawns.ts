import type { Vec3 } from '../types'
import type { SectionId } from './sections'
import type { SceneId } from './types'

// Donde aparece el personaje en cada sala segun de donde venga (celdas de 2,
// y = 0.2 pa que caiga). Al salir queda justo afuera de la sombra de la puerta.
// Van aqui pa que las salas no se importen entre ellas.
//
// En las salas de una puerta, la salida queda al frente de por donde entraste:
// puerta de arriba del Hub     -> puerta abajo (fila 11)
// puerta izquierda del Hub     -> puerta a la derecha (columna 13)
// puerta derecha del Hub       -> puerta a la izquierda (columna 0)
// Abajo, Perfil usa la columna 7 y Estudios la 6.
export const BOTTOM_DOOR_COLS = { profile: 7, studies: 6 }

// Aparece 1.25 antes del negro de la puerta de abajo, en su columna.
const bottomSpawn = (col: number): Vec3 => [(col + 0.5) * 2 - 14, 0.2, 10.75]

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
  projects: { fromHub: [11.75, 0.2, 4] },
  contact: { fromHub: [-11.75, 0.2, 4] },
} satisfies Record<SceneId, Record<string, Vec3 | Record<string, Vec3>>>
