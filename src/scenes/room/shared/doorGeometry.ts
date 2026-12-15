import { FLOOR_GRID_UNIT } from '../../../models'
import type { Vec3 } from '../../../types'
import { DOOR_BLOCKER_THICKNESS, DOOR_HEIGHT, FLOOR_THICKNESS, FLOOR_TOP, WALL_HEIGHT } from './constants'
import type { Outward } from './grid'

const HALF = FLOOR_GRID_UNIT / 2

// Todas las medidas de la puerta salen de aqui. Es solo calculo, pa revisarlo sin
// armar la escena.
export function computeDoorGeometry(x: number, z: number, out: Outward) {
  const alongZ = out[1] !== 0

  // Centro de la celda de afuera, pegada a la puerta.
  const outsideX = x + out[0] * FLOOR_GRID_UNIT
  const outsideZ = z + out[1] * FLOOR_GRID_UNIT

  // Un volumen de FLOOR_GRID_UNIT x `depth` orientado segun la direccion de salida.
  const volume = (depth: number, height: number): Vec3 =>
    alongZ ? [FLOOR_GRID_UNIT, height, depth] : [depth, height, FLOOR_GRID_UNIT]
  const across = (width: number, depth: number, height: number): Vec3 =>
    alongZ ? [width, height, depth] : [depth, height, width]

  const blockerOffset = HALF - DOOR_BLOCKER_THICKNESS / 2
  const sideSize: Vec3 = alongZ
    ? [DOOR_BLOCKER_THICKNESS, WALL_HEIGHT, FLOOR_GRID_UNIT]
    : [FLOOR_GRID_UNIT, WALL_HEIGHT, DOOR_BLOCKER_THICKNESS]

  // El negro empieza a la mitad de la celda de la puerta.
  const shadowDepth = FLOOR_GRID_UNIT

  // El sensor se activa cuando el personaje ya esta dentro del negro, no asomado.
  const sensorOffset = FLOOR_GRID_UNIT + HALF / 2

  return {
    facing: Math.atan2(out[0], out[1]),
    floorPosition: [outsideX, FLOOR_TOP - FLOOR_THICKNESS / 2, outsideZ] as Vec3,
    floorSize: [FLOOR_GRID_UNIT, FLOOR_THICKNESS, FLOOR_GRID_UNIT] as Vec3,
    sideSize,
    sideA: (alongZ
      ? [outsideX + blockerOffset, WALL_HEIGHT / 2, outsideZ]
      : [outsideX, WALL_HEIGHT / 2, outsideZ + blockerOffset]) as Vec3,
    sideB: (alongZ
      ? [outsideX - blockerOffset, WALL_HEIGHT / 2, outsideZ]
      : [outsideX, WALL_HEIGHT / 2, outsideZ - blockerOffset]) as Vec3,
    endSize: volume(DOOR_BLOCKER_THICKNESS, WALL_HEIGHT),
    endPosition: [outsideX + out[0] * blockerOffset, WALL_HEIGHT / 2, outsideZ + out[1] * blockerOffset] as Vec3,
    shadowSize: volume(shadowDepth, DOOR_HEIGHT),
    shadowPosition: [x + out[0] * HALF, DOOR_HEIGHT / 2, z + out[1] * HALF] as Vec3,
    sensorSize: across(FLOOR_GRID_UNIT - DOOR_BLOCKER_THICKNESS * 2, HALF, WALL_HEIGHT),
    sensorPosition: [x + out[0] * sensorOffset, WALL_HEIGHT / 2, z + out[1] * sensorOffset] as Vec3,
  }
}
