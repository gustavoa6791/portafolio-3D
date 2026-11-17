import { PrimitiveRoom } from '../room'
import { exitToHub, singleExitMap } from '../room/primitive/presets'
import { SIDE_DOOR_ROWS } from '../spawns'
import type { SceneProps } from '../types'

// Sala Proyectos
const MAP = singleExitMap('right', SIDE_DOOR_ROWS.projects)
const DOORS = exitToHub('projects')

export function ProjectsScene({ onNavigate }: SceneProps) {
  return <PrimitiveRoom map={MAP} doors={DOORS} onNavigate={onNavigate} />
}
