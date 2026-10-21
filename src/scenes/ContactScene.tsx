import { PrimitiveRoom } from './room'
import { exitToHub, singleExitMap } from './room/presets'
import { SECTION_COLORS } from './sections'
import { SIDE_DOOR_ROWS } from './spawns'
import type { SceneProps } from './types'

// Sala Contacto
const MAP = singleExitMap('left', SIDE_DOOR_ROWS.contact)
const DOORS = exitToHub(SECTION_COLORS.contact, 'fromContact')

export function ContactScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
