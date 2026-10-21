import { PrimitiveRoom } from './room'
import { exitToHub, singleExitMap } from './room/presets'
import { SIDE_DOOR_ROWS } from './spawns'
import type { SceneProps } from './types'

// Sala Experiencia
const MAP = singleExitMap('right', SIDE_DOOR_ROWS.experience)
const DOORS = exitToHub('experience')

export function ExperienceScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
