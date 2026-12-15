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

// Limites de la sala pa que la camara se detenga en los bordes.
//  southEdgeZ: Z del borde sur del piso.
//  halfWidthX: X del borde exterior de las paredes de los costados (la sala
//              esta centrada en el origen, asi que el otro lado es -halfWidthX).
//  wallHeight: alto de las paredes.
export type CameraBounds = {
  southEdgeZ: number
  halfWidthX: number
  wallHeight: number
}

const lookAtPos = new Vector3()
const worldPos = new Vector3()

const pitchOf = () => Math.atan2(CAMERA_OFFSET.y - LOOK_HEIGHT, CAMERA_OFFSET.z)

// Distancia (en Z) que alcanza a ver la camara por debajo, al sur, del punto
// que sigue, medida a nivel del piso. Sale de la inclinacion de la camara y
// de la mitad inferior de su campo de vision vertical.
function visibleSouthOfTarget(fovDegrees: number) {
  const bottomRay = pitchOf() + MathUtils.degToRad(fovDegrees) / 2
  return CAMERA_OFFSET.z - CAMERA_OFFSET.y / Math.tan(bottomRay)
}

// Z hasta donde sigue la camara al sur: se detiene cuando el borde sur se ve.
function maxFollowZ(camera: PerspectiveCamera, bounds: CameraBounds) {
  return bounds.southEdgeZ + SOUTH_EDGE_MARGIN - visibleSouthOfTarget(camera.fov)
}

// X maxima (en valor absoluto) hasta donde sigue la camara de lado. Es la X
// en la que, con la camara ya detenida al sur, la esquina superior exterior
// de la pared del costado (la mas cercana a la camara) toca el borde de la
// pantalla: asi el muro lateral se ve completo y el personaje sigue hasta el.
// Depende de la proporcion de la ventana (camera.aspect), por eso se calcula.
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

// Camara de seguimiento top-down. X se sigue SIN lag (suavizarlo introduce
// un giro/yaw visible en el lookAt al moverse lateral). Y/Z si llevan lag,
// lo que da el efecto de "alejarse un poco" al frenar.
//
// `bounds`, si se pasa, hace que la camara se detenga cuando se ve el borde
// sur del piso y cuando se ve el muro del costado (el personaje sigue
// caminando hasta el borde); vuelve a seguirlo cuando se aleja.
//
// Separado de ControllableCharacter para poder reusarlo en otro contexto
// (una cutscene, una camara distinta por sala) sin arrastrar la logica de
// movimiento/input del jugador.
export function useFollowCamera(groupRef: RefObject<Group | null>, bounds?: CameraBounds, enabled = true) {
  const { camera } = useThree()
  const lagX = useRef<number | null>(null)

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group || !enabled) return

    // Posicion de MUNDO: el grupo vive dentro de un RigidBody, asi que su
    // position local siempre es 0 — el que se mueve es el cuerpo fisico.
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
