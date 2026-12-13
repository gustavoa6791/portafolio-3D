import { useGLTF } from '@react-three/drei'
import { useLayoutEffect, useMemo } from 'react'
import type { JSX } from 'react'
import { enableShadows } from '../lighting/enableShadows'

type ModelProps = JSX.IntrinsicElements['group'] & {
  // URL del .glb (el valor de un mapa como `walls`).
  src: string
  // Abre la tapa (radianes) de modelos con una pieza `*_lid` con bisagra, como
  // los cofres. Sin esto la tapa queda cerrada.
  lidAngle?: number
  // Los pisos no proyectan sombra, solo la reciben.
  casts?: boolean
}

// Prop estatico (sin esqueleto): carga el .glb, lo clona y lo pinta. El clon
// es necesario pa repetir el mismo modelo en varios lugares (un Object3D solo
// puede tener un padre/posicion a la vez); la geometria y los materiales se
// comparten. Los personajes con esqueleto no van aca: usan SkeletonUtils
// (ver characters/).
export function Model({ src, lidAngle, casts = true, ...props }: ModelProps) {
  const { scene } = useGLTF(src)
  const clone = useMemo(() => scene.clone(), [scene])

  useLayoutEffect(() => enableShadows(clone, { cast: casts }), [clone, casts])

  useLayoutEffect(() => {
    if (lidAngle === undefined) return
    clone.traverse((o) => {
      if (o.name.endsWith('_lid')) o.rotation.x = -lidAngle
    })
  }, [clone, lidAngle])

  return <primitive object={clone} {...props} />
}
