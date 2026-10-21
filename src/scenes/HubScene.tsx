import { PrimitiveRoom } from './room'
import type { DoorConfig } from './room'
import { SECTIONS } from './sections'
import type { SectionId } from './sections'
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

// Puerta que lleva a la sala de una seccion: su color, su letrero y su destino.
const toSection = (section: SectionId): DoorConfig => ({
  ...SECTIONS[section],
  target: { scene: section, spawn: SPAWNS[section].fromHub },
})

const DOORS: Record<string, DoorConfig> = {
  p: toSection('profile'),
  e: toSection('studies'),
  x: toSection('experience'),
  h: toSection('skills'),
  r: toSection('projects'),
  c: toSection('contact'),
}

export function HubScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={ROOM} doors={DOORS} onNavigate={onNavigate} />
}
