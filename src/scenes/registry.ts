import type { ComponentType } from 'react'
import { ContactScene } from './contact'
import { ExperienceScene } from './experience'
import { HubScene } from './hub'
import { ProfileScene } from './profile'
import { ProjectsScene } from './projects'
import { SkillsScene } from './skills'
import { SPAWNS } from './spawns'
import { StudiesScene } from './studies'
import type { SceneId, SceneProps, SceneTarget } from './types'

// Aqui se registran las salas. Pa agregar una: id en types.ts, spawns en
// spawns.ts y el componente aqui. Si falta alguna, TypeScript avisa.
export const SCENES: Record<SceneId, ComponentType<SceneProps>> = {
  hub: HubScene,
  profile: ProfileScene,
  studies: StudiesScene,
  experience: ExperienceScene,
  skills: SkillsScene,
  projects: ProjectsScene,
  contact: ContactScene,
}

// En desarrollo, ?scene=profile (u otra) abre esa sala de una. En produccion
// siempre arranca en el Hub.
function initialLocation(): SceneTarget {
  if (import.meta.env.DEV) {
    const id = new URLSearchParams(window.location.search).get('scene') as SceneId | null
    const spawn = id && id !== 'hub' ? (SPAWNS[id] as { fromHub?: SceneTarget['spawn'] }).fromHub : undefined
    if (id && spawn) return { scene: id, spawn }
  }
  return { scene: 'hub', spawn: SPAWNS.hub.start }
}

export const INITIAL_LOCATION: SceneTarget = initialLocation()
