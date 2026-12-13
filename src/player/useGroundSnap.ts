import { useRapier } from '@react-three/rapier'
import type { RapierRigidBody } from '@react-three/rapier'
import { useCallback } from 'react'

const RADIUS = 0.5 // el de la capsula del personaje
const RAY_START = 0.5 // altura sobre los pies desde donde sale el rayo
const RAY_LENGTH = 0.9
const CORRECTION = 15

// Pega el personaje al piso, tambien en rampas: un rayo hacia abajo encuentra
// la superficie y su normal, y de ahi sale la velocidad vertical. Sin esto
// resbala al quedarse quieto en la escalera y salta al bajarla. Devuelve la
// velocidad en y a usar; en el aire, la que ya traia (cae por gravedad).
// Los objetos sueltos no cuentan como piso: se empujan, no se pisan.
export function useGroundSnap() {
  const { world, rapier } = useRapier()

  return useCallback(
    (body: RapierRigidBody, vx: number, vz: number) => {
      const { x, y, z } = body.translation()
      const ray = new rapier.Ray({ x, y: y + RAY_START, z }, { x: 0, y: -1, z: 0 })
      const hit = world.castRayAndGetNormal(ray, RAY_LENGTH, true, rapier.QueryFilterFlags.EXCLUDE_SENSORS | rapier.QueryFilterFlags.EXCLUDE_DYNAMIC, undefined, undefined, body)

      const grounded = hit !== null && hit.normal.y > 0.5
      body.setGravityScale(grounded ? 0 : 1, true)
      if (!grounded) return body.linvel().y

      const { normal, timeOfImpact } = hit
      // En una pendiente la capsula toca un poco antes que el rayo del centro.
      const expected = RAY_START + RADIUS * (1 / normal.y - 1)
      const slope = -(normal.x * vx + normal.z * vz) / normal.y
      return slope - (timeOfImpact - expected) * CORRECTION
    },
    [world, rapier],
  )
}
