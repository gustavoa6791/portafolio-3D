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

// Unico lugar donde se da de alta una escena nueva: agregar su id en
// types.ts, sus spawns en spawns.ts y su componente aca. 
// El tipo Record obliga a no olvidar ninguna.
export const SCENES: Record<SceneId, ComponentType<SceneProps>> = {
  hub: HubScene,
  profile: ProfileScene,
  studies: StudiesScene,
  experience: ExperienceScene,
  skills: SkillsScene,
  projects: ProjectsScene,
  contact: ContactScene,
}

// En desarrollo, ?scene=profile (u otra sala) abre esa sala directo, pa revisarla
// sin caminar desde el hub. En produccion siempre arranca en el hub.
function initialLocation(): SceneTarget {
  if (import.meta.env.DEV) {
    const id = new URLSearchParams(window.location.search).get('scene') as SceneId | null
    const spawn = id && id !== 'hub' ? (SPAWNS[id] as { fromHub?: SceneTarget['spawn'] }).fromHub : undefined
    if (id && spawn) return { scene: id, spawn }
  }
  return { scene: 'hub', spawn: SPAWNS.hub.start }
}

export const INITIAL_LOCATION: SceneTarget = initialLocation()
