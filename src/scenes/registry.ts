import type { ComponentType } from 'react'
import { ContactScene } from './ContactScene'
import { ExperienceScene } from './ExperienceScene'
import { HubScene } from './HubScene'
import { ProfileScene } from './ProfileScene'
import { ProjectsScene } from './ProjectsScene'
import { SkillsScene } from './SkillsScene'
import { SPAWNS } from './spawns'
import { StudiesScene } from './StudiesScene'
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

export const INITIAL_LOCATION: SceneTarget = { scene: 'hub', spawn: SPAWNS.hub.start }
