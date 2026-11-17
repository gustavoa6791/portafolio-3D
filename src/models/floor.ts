// Modelos de piso. Para agregar uno: copia el .glb a assets/Floors/, impórtalo
// aqui y ponlo en `floors` con el nombre que quieras; tambien su tamaño en
// floorSizes.ts. `FloorName` se actualiza solo.
//
// Nombres: material (dirt, stone, wood, foundation) + tamaño + variante.
//   Small 2x2 · Large 4x4 · Wide 4x2 · XL 8x8 · Open = version abierta
import dirtLarge from '../assets/Floors/floor_dirt_large.glb'
import dirtLargeRocky from '../assets/Floors/floor_dirt_large_rocky.glb'
import dirtSmallA from '../assets/Floors/floor_dirt_small_A.glb'
import dirtSmallB from '../assets/Floors/floor_dirt_small_B.glb'
import dirtSmallC from '../assets/Floors/floor_dirt_small_C.glb'
import dirtSmallD from '../assets/Floors/floor_dirt_small_D.glb'
import dirtSmallCorner from '../assets/Floors/floor_dirt_small_corner.glb'
import dirtSmallWeeds from '../assets/Floors/floor_dirt_small_weeds.glb'
import foundationAllSides from '../assets/Floors/floor_foundation_allsides.glb'
import foundationCorner from '../assets/Floors/floor_foundation_corner.glb'
import foundationDiagonalCorner from '../assets/Floors/floor_foundation_diagonal_corner.glb'
import foundationFront from '../assets/Floors/floor_foundation_front.glb'
import foundationFrontBack from '../assets/Floors/floor_foundation_front_and_back.glb'
import foundationFrontSides from '../assets/Floors/floor_foundation_front_and_sides.glb'
import stoneSmall from '../assets/Floors/floor_tile_small.glb'
import stoneSmallBrokenA from '../assets/Floors/floor_tile_small_broken_A.glb'
import stoneSmallBrokenB from '../assets/Floors/floor_tile_small_broken_B.glb'
import stoneSmallCorner from '../assets/Floors/floor_tile_small_corner.glb'
import stoneSmallDecorated from '../assets/Floors/floor_tile_small_decorated.glb'
import stoneSmallWeedsA from '../assets/Floors/floor_tile_small_weeds_A.glb'
import stoneSmallWeedsB from '../assets/Floors/floor_tile_small_weeds_B.glb'
import stoneSmallSpikes from '../assets/Floors/floor_tile_big_spikes.glb'
import stoneLarge from '../assets/Floors/floor_tile_large.glb'
import stoneLargeRocks from '../assets/Floors/floor_tile_large_rocks.glb'
import stoneLargeGrate from '../assets/Floors/floor_tile_big_grate.glb'
import stoneLargeGrateOpen from '../assets/Floors/floor_tile_big_grate_open.glb'
import stoneWideGrate from '../assets/Floors/floor_tile_grate.glb'
import stoneWideGrateOpen from '../assets/Floors/floor_tile_grate_open.glb'
import stoneXLGrates from '../assets/Floors/floor_tile_extralarge_grates.glb'
import stoneXLGratesOpen from '../assets/Floors/floor_tile_extralarge_grates_open.glb'
import woodSmall from '../assets/Floors/floor_wood_small.glb'
import woodSmallDark from '../assets/Floors/floor_wood_small_dark.glb'
import woodLarge from '../assets/Floors/floor_wood_large.glb'
import woodLargeDark from '../assets/Floors/floor_wood_large_dark.glb'

export const floors = {
  dirtLarge,
  dirtLargeRocky,
  dirtSmallA,
  dirtSmallB,
  dirtSmallC,
  dirtSmallD,
  dirtSmallCorner,
  dirtSmallWeeds,
  foundationAllSides,
  foundationCorner,
  foundationDiagonalCorner,
  foundationFront,
  foundationFrontBack,
  foundationFrontSides,
  stoneSmall,
  stoneSmallBrokenA,
  stoneSmallBrokenB,
  stoneSmallCorner,
  stoneSmallDecorated,
  stoneSmallWeedsA,
  stoneSmallWeedsB,
  stoneSmallSpikes,
  stoneLarge,
  stoneLargeRocks,
  stoneLargeGrate,
  stoneLargeGrateOpen,
  stoneWideGrate,
  stoneWideGrateOpen,
  stoneXLGrates,
  stoneXLGratesOpen,
  woodSmall,
  woodSmallDark,
  woodLarge,
  woodLargeDark,
}

export type FloorName = keyof typeof floors
