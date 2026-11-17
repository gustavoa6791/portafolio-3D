import type { Vec3 } from '../../../../types'
import { FLOOR_THICKNESS, FLOOR_TOP } from '../../shared/constants'
import { computeDoorGeometry } from '../../shared/doorGeometry'
import { SIDE_LAYOUT } from '../walls/layout'
import type { WallSide } from '../walls/layout'

// Medidas de la puerta con modelo. Todo se mide desde la linea central del
// muro, hacia afuera (+) o hacia la sala (-). Funcion pura: si algo no calza,
// se revisa aca sin montar la escena.
const SHADOW_START = 0.4 // justo detras de la hoja cerrada (ocupa +-0.39)
const SHADOW_END = 1.4
const SHADOW_HEIGHT = 2.75 // no mas alto que el hueco: el muro lo tapa desde la camara
const SHADOW_BOTTOM = -0.5 // baja del piso pa no dejar borde
const SHADOW_WIDTH = 4 // mas ancho que el hueco (2): la camara lo ve en diagonal
const THRESHOLD_DEPTH = 0.5 // del eje del muro a su cara exterior
const OPEN_ZONE_IN = 3.5 // hacia la sala
const OPEN_ZONE_OUT = 1.5 // hacia afuera
const OPEN_ZONE_HALF_WIDTH = 1.5

export function computeModelDoorGeometry(side: WallSide, at: number) {
  const s = SIDE_LAYOUT[side]
  const x = s.x(at)
  const z = s.z(at)
  const out = s.out
  const alongZ = out[1] !== 0

  // [ancho a lo largo del muro, alto, fondo hacia afuera] -> x/y/z de mundo.
  const volume = (width: number, height: number, depth: number): Vec3 =>
    alongZ ? [width, height, depth] : [depth, height, width]
  // Punto a `d` del eje del muro, hacia afuera, a la altura `y`.
  const outward = (d: number, y: number): Vec3 => [x + out[0] * d, y, z + out[1] * d]

  const shadowDepth = SHADOW_END - SHADOW_START
  const shadowTotal = SHADOW_HEIGHT - SHADOW_BOTTOM
  const zoneDepth = OPEN_ZONE_IN + OPEN_ZONE_OUT

  return {
    position: [x, 0, z] as Vec3,
    rotY: s.rotY,
    // Piso, costados, fondo y sensor de la celda de afuera: salen del calculo
    // de las puertas de cajas, con el centro de la "celda de puerta" 1 hacia
    // adentro desde la linea del muro.
    outside: computeDoorGeometry(x - out[0], z - out[1], out),
    shadow: {
      position: outward((SHADOW_START + SHADOW_END) / 2, SHADOW_BOTTOM + shadowTotal / 2),
      size: volume(SHADOW_WIDTH, shadowTotal, shadowDepth),
    },
    // Losa que lleva el piso hasta la cara exterior del muro.
    threshold: {
      position: outward(THRESHOLD_DEPTH / 2, FLOOR_TOP - FLOOR_THICKNESS / 2),
      size: volume(2, FLOOR_THICKNESS, THRESHOLD_DEPTH),
    },
    openZone: {
      position: outward((OPEN_ZONE_OUT - OPEN_ZONE_IN) / 2, 2),
      halfSize: volume(OPEN_ZONE_HALF_WIDTH, 2, zoneDepth / 2),
    },
  }
}
