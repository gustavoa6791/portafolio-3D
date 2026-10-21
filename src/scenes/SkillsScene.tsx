import { PrimitiveRoom } from './room'
import { exitToHub, singleExitMap } from './room/presets'
import { SECTION_COLORS } from './sections'
import { SIDE_DOOR_ROWS } from './spawns'
import type { SceneProps } from './types'

// Sala Habilidades
const MAP = singleExitMap('left', SIDE_DOOR_ROWS.skills)
const DOORS = exitToHub(SECTION_COLORS.skills, 'fromSkills')

export function SkillsScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
