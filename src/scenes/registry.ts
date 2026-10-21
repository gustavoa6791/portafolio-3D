import type { ComponentType } from 'react'
import { HubPrimitiveRoom } from './HubPrimitiveRoom'
import { ProfilePrimitiveRoom } from './ProfilePrimitiveRoom'
import { SPAWNS } from './spawns'
import type { SceneId, SceneProps, SceneTarget } from './types'

// Unico lugar donde se da de alta una escena nueva: agregar su id en
// types.ts, sus spawns en spawns.ts y su componente aca. El tipo Record
// obliga a no olvidar ninguna.
export const SCENES: Record<SceneId, ComponentType<SceneProps>> = {
  hub: HubPrimitiveRoom,
  profile: ProfilePrimitiveRoom,
}

export const INITIAL_LOCATION: SceneTarget = { scene: 'hub', spawn: SPAWNS.hub.start }
