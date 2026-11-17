import { PrimitiveRoom } from '../room'
import { exitToHub, singleExitMap } from '../room/primitive/presets'
import { SIDE_DOOR_ROWS } from '../spawns'
import type { SceneProps } from '../types'

// Sala Habilidades
const MAP = singleExitMap('left', SIDE_DOOR_ROWS.skills)
const DOORS = exitToHub('skills')

export function SkillsScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
