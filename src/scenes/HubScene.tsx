import { PrimitiveRoom } from './room'
import type { DoorConfig } from './room'
import { SECTION_COLORS } from './sections'
import { SPAWNS } from './spawns'
import type { SceneProps } from './types'

// Hub: 14 columnas x 12 filas = 28x24 unidades. Cada puerta ocupa 1 celda
// (2 unidades de ancho) y se abre en el centro de su pared.
//   p Perfil     e Estudios      x Experiencia
//   h Habilidades  r Proyectos   c Contacto
const ROOM = [
  '###p######e###',
  '#..+......+..#',
  '#..+......+..#',
  '#..+......+..#',
  'x++++++++++++h',
  '#.....++.....#',
  '#.....++.....#',
  '#.....++.....#',
  'r++++++++++++c',
  '#.....++.....#',
  '#.....++.....#',
  '##############',
]

const DOORS: Record<string, DoorConfig> = {
  p: { color: SECTION_COLORS.profile, target: { scene: 'profile', spawn: SPAWNS.profile.fromHub } },
  e: { color: SECTION_COLORS.studies, target: { scene: 'studies', spawn: SPAWNS.studies.fromHub } },
  x: { color: SECTION_COLORS.experience, target: { scene: 'experience', spawn: SPAWNS.experience.fromHub } },
  h: { color: SECTION_COLORS.skills, target: { scene: 'skills', spawn: SPAWNS.skills.fromHub } },
  r: { color: SECTION_COLORS.projects, target: { scene: 'projects', spawn: SPAWNS.projects.fromHub } },
  c: { color: SECTION_COLORS.contact, target: { scene: 'contact', spawn: SPAWNS.contact.fromHub } },
}

export function HubScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={ROOM} doors={DOORS} onNavigate={onNavigate} />
}
