import type { JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import characterUrl from '../assets/Characters/Rogue_Hooded.glb'
import generalUrl from '../assets/Animations/Rig_Medium_General.glb'
import movementBasicUrl from '../assets/Animations/Rig_Medium_MovementBasic.glb'
import movementAdvancedUrl from '../assets/Animations/Rig_Medium_MovementAdvanced.glb'
import { useCharacter } from './useCharacter'

export function RogueHooded(props: JSX.IntrinsicElements['group']) {
  const { animations: general } = useGLTF(generalUrl)
  const { animations: movementBasic } = useGLTF(movementBasicUrl)
  const { animations: movementAdvanced } = useGLTF(movementAdvancedUrl)

  const { group, scene } = useCharacter(
    characterUrl,
    [...general, ...movementBasic, ...movementAdvanced],
    { idle: 'Idle_A', walk: 'Walking_A' },
  )

  return (
    <group ref={group} {...props}>
      <primitive object={scene} />
    </group>
  )
}
