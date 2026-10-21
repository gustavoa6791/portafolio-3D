import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import movementAdvancedUrl from '../assets/Animations/Rig_Medium_MovementAdvanced.glb'
import combatMeleeUrl from '../assets/Animations/Rig_Medium_CombatMelee.glb'
import combatRangedUrl from '../assets/Animations/Rig_Medium_CombatRanged.glb'
import specialUrl from '../assets/Animations/Rig_Medium_Special.glb'
import { createCharacter } from './createCharacter'
import { Model as BarbarianMesh } from './models/BarbarianModel'
import { Model as KnightMesh } from './models/KnightModel'
import { Model as MageMesh } from './models/MageModel'
import { Model as RangerMesh } from './models/RangerModel'
import { Model as RogueMesh } from './models/RogueModel'
import { Model as RogueHoodedMesh } from './models/Rogue_HoodedModel'

const BASE = [generalUrl, movementBasicUrl]

export const Barbarian = createCharacter({ Mesh: BarbarianMesh, animationUrls: [...BASE, combatMeleeUrl] })
export const Knight = createCharacter({ Mesh: KnightMesh, animationUrls: [...BASE, combatMeleeUrl] })
export const Mage = createCharacter({ Mesh: MageMesh, animationUrls: [...BASE, specialUrl] })
export const Ranger = createCharacter({ Mesh: RangerMesh, animationUrls: [...BASE, combatRangedUrl] })
export const Rogue = createCharacter({ Mesh: RogueMesh, animationUrls: [...BASE, movementAdvancedUrl] })
export const RogueHooded = createCharacter({ Mesh: RogueHoodedMesh, animationUrls: [...BASE, movementAdvancedUrl] })
