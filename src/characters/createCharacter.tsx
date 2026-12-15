import type { ComponentType, JSX } from 'react'
import { useGLTF } from '@react-three/drei'
import { Suspense, useLayoutEffect } from 'react'
import type { SkinnedMesh } from 'three'
import { useIsGpu } from '../effects/gpu'
import { enableShadows } from '../lighting/enableShadows'
import { useCharacter } from './useCharacter'

export type CharacterProps = JSX.IntrinsicElements['group'] & {
  moving?: boolean
  jumpTrigger?: number
}

type CharacterConfig = {
  // Malla del personaje (los componentes generados en ./models).
  Mesh: ComponentType
  // Los .glb con las animaciones que usa (no importa el orden, pero la lista no
  // debe cambiar de tamaño).
  animationUrls: string[]
}

const JUMP_CLIP = 'Jump_Full_Short'
const JUMP_ARC = 1.2

// Aqui se arman los personajes: todos se mueven igual, solo cambia el cuerpo y
// las animaciones. Pa agregar otro, una linea en characters.tsx. Si no trae
// animacion de salto, no salta y ya.
export function createCharacter({ Mesh, animationUrls }: CharacterConfig) {
  function Character({ moving, jumpTrigger, ...props }: CharacterProps) {
    const clipGroups = animationUrls.map((url) => useGLTF(url).animations) // eslint-disable-line react-hooks/rules-of-hooks

    const { group } = useCharacter(
      clipGroups,
      moving ? 'Walking_A' : 'Idle_A',
      jumpTrigger ? { clip: JUMP_CLIP, id: jumpTrigger, verticalArc: JUMP_ARC } : null,
    )

    // Copia propia en la sala WebGPU: WebGPU le cambia un dato al esqueleto
    // (skinIndex) y al volver al Hub el personaje se volvia invisible.
    const gpu = useIsGpu()
    useLayoutEffect(() => {
      if (!gpu) return
      group.current?.traverse((o) => {
        const mesh = o as SkinnedMesh
        if (mesh.isSkinnedMesh) mesh.geometry = mesh.geometry.clone()
      })
    }, [gpu, group])

    useLayoutEffect(() => {
      if (group.current) enableShadows(group.current, { receive: false })
    }, [group])

    return (
      <group ref={group} {...props}>
        <Mesh />
      </group>
    )
  }
  // Suspense propio: al cambiar de personaje, mientras carga solo falta el, no
  // se queda en blanco toda la sala.
  return function LazyCharacter(props: CharacterProps) {
    return (
      <Suspense fallback={null}>
        <Character {...props} />
      </Suspense>
    )
  }
}
