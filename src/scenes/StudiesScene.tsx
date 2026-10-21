import { PrimitiveRoom } from './room'
import { exitToHub, singleExitMap } from './room/presets'
import { BOTTOM_DOOR_COLS } from './spawns'
import type { SceneProps } from './types'

// Sala Estudios
const MAP = singleExitMap('bottom', BOTTOM_DOOR_COLS.studies)
const DOORS = exitToHub('studies')

export function StudiesScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
