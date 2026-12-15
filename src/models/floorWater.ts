import type { FloorName } from './floor'

// Pisos con rejilla: RoomFloor les pone agua debajo. Si agregas otro, anotalo aqui.
export const waterFloors: ReadonlySet<FloorName> = new Set<FloorName>([
  'stoneWideGrate',
  'stoneWideGrateOpen',
  'stoneLargeGrate',
  'stoneLargeGrateOpen',
  'stoneXLGrates',
  'stoneXLGratesOpen',
])
