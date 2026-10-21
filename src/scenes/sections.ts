import type { SceneId } from './types'

// Color de cada seccion: el dintel de su puerta en el Hub y el de la puerta
// de regreso dentro de su sala.
export const SECTION_COLORS = {
  profile: '#3366cc',
  studies: '#cc3333',
  experience: '#d9b21a',
  skills: '#33994d',
  projects: '#e5801a',
  contact: '#999999',
} satisfies Partial<Record<SceneId, string>>
