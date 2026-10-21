import { PrimitiveRoom } from './room'
import { exitToHub, singleExitMap } from './room/presets'
import { SECTION_COLORS } from './sections'
import { BOTTOM_DOOR_COLS } from './spawns'
import type { SceneProps } from './types'

// Sala Estudios
const MAP = singleExitMap('bottom', BOTTOM_DOOR_COLS.studies)
const DOORS = exitToHub(SECTION_COLORS.studies, 'fromStudies')

export function StudiesScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
