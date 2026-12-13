import { useGLTF } from '@react-three/drei'
import { useLayoutEffect, useMemo } from 'react'
import type { JSX } from 'react'
import type { Mesh } from 'three'
import { enableShadows } from '../lighting/enableShadows'
import { getMatcapMaterial } from './matcaps'
import type { MatcapName } from './matcaps'

type ModelProps = JSX.IntrinsicElements['group'] & {
  // URL del .glb (el valor de un mapa como `walls`).
  src: string
  // Abre la tapa (radianes) de modelos con una pieza `*_lid` con bisagra, como
  // los cofres. Sin esto la tapa queda cerrada.
  lidAngle?: number
  // Los pisos no proyectan sombra, solo la reciben.
  casts?: boolean
  // Reemplaza el material del modelo por un matcap (ver matcaps.ts).
  matcap?: MatcapName
}

// Prop estatico (sin esqueleto): carga el .glb, lo clona y lo pinta. El clon
// es necesario pa repetir el mismo modelo en varios lugares (un Object3D solo
// puede tener un padre/posicion a la vez); la geometria y los materiales se
// comparten. Los personajes con esqueleto no van aca: usan SkeletonUtils
// (ver characters/).
export function Model({ src, lidAngle, casts = true, matcap, ...props }: ModelProps) {
  const { scene } = useGLTF(src)
  const clone = useMemo(() => scene.clone(), [scene])

  useLayoutEffect(() => enableShadows(clone, { cast: casts }), [clone, casts])

  useLayoutEffect(() => {
    if (!matcap) return
    clone.traverse((o) => {
      if ((o as Mesh).isMesh) (o as Mesh).material = getMatcapMaterial(matcap)
    })
  }, [clone, matcap])

  useLayoutEffect(() => {
    if (lidAngle === undefined) return
    clone.traverse((o) => {
      if (o.name.endsWith('_lid')) o.rotation.x = -lidAngle
    })
  }, [clone, lidAngle])

  return <primitive object={clone} {...props} />
}
