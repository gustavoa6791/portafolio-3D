import { PrimitiveRoom } from './room'
import { exitToHub, singleExitMap } from './room/presets'
import { SECTION_COLORS } from './sections'
import { SIDE_DOOR_ROWS } from './spawns'
import type { SceneProps } from './types'

// Sala Proyectos
const MAP = singleExitMap('right', SIDE_DOOR_ROWS.projects)
const DOORS = exitToHub(SECTION_COLORS.projects, 'fromProjects')

export function ProjectsScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
