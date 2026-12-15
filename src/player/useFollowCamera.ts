import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import type { RefObject } from 'react'
import { MathUtils, PerspectiveCamera, Vector3, type Group } from 'three'

// atan(9/12) ~= 37 grados desde la horizontal — angulo top-down tipo Zelda,
// camara cerca del personaje.
const CAMERA_OFFSET = new Vector3(0, 12, 15)
const LOOK_HEIGHT = 0.6
const HORIZONTAL_DOLLY_FACTOR = 0.06

// Cuanto sobra de piso visible por debajo del borde sur cuando la camara se
// detiene: asi el borde queda dentro de la pantalla y no pegado al margen.
const SOUTH_EDGE_MARGIN = 0.5

// Bordes de la sala pa frenar la camara:
// southEdgeZ: borde de abajo del piso.
// halfWidthX: borde de las paredes de los lados (la sala va centrada).
// wallHeight: alto de las paredes.
export type CameraBounds = {
  southEdgeZ: number
  halfWidthX: number
  wallHeight: number
}

const lookAtPos = new Vector3()
const worldPos = new Vector3()

const pitchOf = () => Math.atan2(CAMERA_OFFSET.y - LOOK_HEIGHT, CAMERA_OFFSET.z)

// Cuanto piso alcanza a ver la camara por debajo del personaje.
function visibleSouthOfTarget(fovDegrees: number) {
  const bottomRay = pitchOf() + MathUtils.degToRad(fovDegrees) / 2
  return CAMERA_OFFSET.z - CAMERA_OFFSET.y / Math.tan(bottomRay)
}

// Z hasta donde sigue la camara al sur: se detiene cuando el borde sur se ve.
function maxFollowZ(camera: PerspectiveCamera, bounds: CameraBounds) {
  return bounds.southEdgeZ + SOUTH_EDGE_MARGIN - visibleSouthOfTarget(camera.fov)
}

// Hasta donde sigue la camara de lado: hasta que se vea completa la pared.
// Depende del ancho de la ventana.
function maxFollowX(camera: PerspectiveCamera, bounds: CameraBounds) {
  const pitch = pitchOf()
  const cameraY = CAMERA_OFFSET.y
  const cameraZ = maxFollowZ(camera, bounds) + CAMERA_OFFSET.z
  // Profundidad de esa esquina medida a lo largo de la direccion de la camara.
  const depth =
    (bounds.wallHeight - cameraY) * -Math.sin(pitch) + (bounds.southEdgeZ - cameraZ) * -Math.cos(pitch)
  const halfWidthAtCorner = depth * Math.tan(MathUtils.degToRad(camera.fov) / 2) * camera.aspect
  return Math.max(0, bounds.halfWidthX - halfWidthAtCorner)
}

// Camara que sigue al personaje desde arriba. De lado va pegada (si no, se
// tuerce); hacia atras va con un poco de retraso. Con `bounds` se frena al ver
// los bordes de la sala. Va aparte pa poder usarla en otra cosa.
export function useFollowCamera(groupRef: RefObject<Group | null>, bounds?: CameraBounds, enabled = true) {
  const { camera } = useThree()
  const lagX = useRef<number | null>(null)

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group || !enabled) return

    // Se usa la posicion real en el mundo, porque el que se mueve es el cuerpo fisico.
    group.getWorldPosition(worldPos)

    let followX = worldPos.x
    let followZ = worldPos.z
    if (bounds && camera instanceof PerspectiveCamera) {
      const limitX = maxFollowX(camera, bounds)
      followX = MathUtils.clamp(followX, -limitX, limitX)
      followZ = Math.min(followZ, maxFollowZ(camera, bounds))
    }

    if (lagX.current === null) lagX.current = followX

    const smoothing = 1 - Math.pow(0.001, delta)
    lagX.current += (followX - lagX.current) * smoothing
    const dollyScale = 1 + Math.abs(followX - lagX.current) * HORIZONTAL_DOLLY_FACTOR

    const idealY = worldPos.y + CAMERA_OFFSET.y * dollyScale
    const idealZ = followZ + CAMERA_OFFSET.z * dollyScale

    camera.position.x = followX
    camera.position.y = camera.position.y + (idealY - camera.position.y) * smoothing
    camera.position.z = camera.position.z + (idealZ - camera.position.z) * smoothing

    lookAtPos.set(followX, worldPos.y + LOOK_HEIGHT, followZ)
    camera.lookAt(lookAtPos)
  })
}
