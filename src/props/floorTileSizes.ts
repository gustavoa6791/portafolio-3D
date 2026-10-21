import type { floorTiles } from './floorTiles'

// Tamaño real [ancho, profundidad] de cada tile, medido desde los bounds
// del mesh. La mayoria son cuadrados (2x2, 4x4, 8x8), pero los "grate"
// (no "big_grate") son rectangulares 4x2. Usar esto pa calcular posiciones
// cuando mezclas tamaños distintos en un mismo piso — no hay grid implicito
// una vez que mezclas, cada tile se posiciona por su propio centro.
export const floorTileSizes: Record<keyof typeof floorTiles, [number, number]> = {
  floorDirtLarge: [4, 4],
  floorDirtLargeRocky: [4, 4],
  floorDirtSmallA: [2, 2],
  floorDirtSmallB: [2, 2],
  floorDirtSmallC: [2, 2],
  floorDirtSmallD: [2, 2],
  floorDirtSmallCorner: [2, 2],
  floorDirtSmallWeeds: [2, 2],
  floorFoundationAllsides: [2, 2],
  floorFoundationCorner: [2, 2],
  floorFoundationDiagonalCorner: [2, 2],
  floorFoundationFront: [2, 2],
  floorFoundationFrontAndBack: [2, 2],
  floorFoundationFrontAndSides: [2, 2],
  floorTileBigGrate: [4, 4],
  floorTileBigGrateOpen: [4, 4],
  floorTileBigSpikes: [2, 2],
  floorTileExtralargeGrates: [8, 8],
  floorTileExtralargeGratesOpen: [8, 8],
  floorTileGrate: [4, 2],
  floorTileGrateOpen: [4, 2],
  floorTileLarge: [4, 4],
  floorTileLargeRocks: [4, 4],
  floorTileSmall: [2, 2],
  floorTileSmallBrokenA: [2, 2],
  floorTileSmallBrokenB: [2, 2],
  floorTileSmallCorner: [2, 2],
  floorTileSmallDecorated: [2, 2],
  floorTileSmallWeedsA: [2, 2],
  floorTileSmallWeedsB: [2, 2],
  floorWoodLarge: [4, 4],
  floorWoodLargeDark: [4, 4],
  floorWoodSmall: [2, 2],
  floorWoodSmallDark: [2, 2],
}
