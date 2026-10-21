import { PrimitiveRoom } from './PrimitiveRoom'
import type { DoorConfig } from './PrimitiveRoom'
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

// Solo Perfil existe por ahora; el resto de puertas se pintan pero no llevan
// a ningun lado hasta que haya escena destino.
const DOORS: Record<string, DoorConfig> = {
  p: { color: '#3366cc', target: { scene: 'profile', spawn: SPAWNS.profile.fromHub } },
  e: { color: '#cc3333' },
  x: { color: '#d9b21a' },
  h: { color: '#33994d' },
  r: { color: '#e5801a' },
  c: { color: '#999999' },
}

export function HubPrimitiveScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={ROOM} doors={DOORS} onNavigate={onNavigate} />
}
