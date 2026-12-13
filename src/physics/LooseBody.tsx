import { useFrame } from '@react-three/fiber'
import { RigidBody } from '@react-three/rapier'
import type { RapierRigidBody } from '@react-three/rapier'
import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import type { Vec3 } from '../types'
import { looseStore } from './looseStore'

const FAR = 0.3 // unidades fuera de su sitio pa contarlo como movido
const TILT = 0.35 // o radianes de giro

// Cuerpo dinamico que avisa cuando ya no esta donde empezo (`home`).
export function LooseBody({ home, children }: { home: Vec3; children: ReactNode }) {
  const id = useId()
  const body = useRef<RapierRigidBody>(null)

  useFrame(() => {
    if (!body.current) return
    const { x, y, z } = body.current.translation()
    const angle = 2 * Math.acos(Math.min(1, Math.abs(body.current.rotation().w)))
    looseStore.setMoved(id, Math.hypot(x - home[0], y - home[1], z - home[2]) > FAR || angle > TILT)
  })

  // Al salir de la sala o rearmar, deja de contar.
  useEffect(() => () => looseStore.setMoved(id, false), [id])

  return (
    <RigidBody ref={body} position={home} colliders={false}>
      {children}
    </RigidBody>
  )
}
