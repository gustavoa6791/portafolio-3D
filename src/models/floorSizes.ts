import type { FloorName } from './floor'

// Tamaño real [ancho, profundidad] de cada tile, medido desde los bounds
// del mesh. La mayoria son cuadrados (2x2, 4x4, 8x8), pero los "grate"
// (no "big_grate") son rectangulares 4x2. Usar esto pa calcular posiciones
// cuando mezclas tamaños distintos en un mismo piso — no hay grid implicito
// una vez que mezclas, cada tile se posiciona por su propio centro.
export const floorSizes: Record<FloorName, [number, number]> = {
  dirtLarge: [4, 4],
  dirtLargeRocky: [4, 4],
  dirtSmallA: [2, 2],
  dirtSmallB: [2, 2],
  dirtSmallC: [2, 2],
  dirtSmallD: [2, 2],
  dirtSmallCorner: [2, 2],
  dirtSmallWeeds: [2, 2],
  foundationAllSides: [2, 2],
  foundationCorner: [2, 2],
  foundationDiagonalCorner: [2, 2],
  foundationFront: [2, 2],
  foundationFrontBack: [2, 2],
  foundationFrontSides: [2, 2],
  stoneSmall: [2, 2],
  stoneSmallBrokenA: [2, 2],
  stoneSmallBrokenB: [2, 2],
  stoneSmallCorner: [2, 2],
  stoneSmallDecorated: [2, 2],
  stoneSmallWeedsA: [2, 2],
  stoneSmallWeedsB: [2, 2],
  stoneSmallSpikes: [2, 2],
  stoneLarge: [4, 4],
  stoneLargeRocks: [4, 4],
  stoneLargeGrate: [4, 4],
  stoneLargeGrateOpen: [4, 4],
  stoneWideGrate: [4, 2],
  stoneWideGrateOpen: [4, 2],
  stoneXLGrates: [8, 8],
  stoneXLGratesOpen: [8, 8],
  woodSmall: [2, 2],
  woodSmallDark: [2, 2],
  woodLarge: [4, 4],
  woodLargeDark: [4, 4],
}
