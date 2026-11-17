import type { FloorName } from './floor'

// Pisos con rejillas sobre un hueco (bajan ~1 bajo el suelo): RoomFloor pone un
// plano de agua debajo de cada uno. Si agregas un piso de rejilla nuevo, anotalo aqui.
export const waterFloors: ReadonlySet<FloorName> = new Set<FloorName>([
  'stoneWideGrate',
  'stoneWideGrateOpen',
  'stoneLargeGrate',
  'stoneLargeGrateOpen',
  'stoneXLGrates',
  'stoneXLGratesOpen',
])
