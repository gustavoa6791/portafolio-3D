// Modelos de decoracion (banderas, barriles, mesas, sillas, estantes, antorchas,
// cofres, velas...). Para agregar uno: copia el .glb a assets/Decor/, impórtalo
// aqui, ponlo en `decor` con el nombre que quieras y agrega sus medidas en
// decorSizes.ts. `DecorName` se actualiza solo. Los nombres siguen el archivo:
// table_long_tablecloth.glb -> tableLongTablecloth.
import bannerBlue from '../assets/Decor/banner_blue.glb'
import bannerBrown from '../assets/Decor/banner_brown.glb'
import bannerGreen from '../assets/Decor/banner_green.glb'
import bannerPatternABlue from '../assets/Decor/banner_patternA_blue.glb'
import bannerPatternABrown from '../assets/Decor/banner_patternA_brown.glb'
import bannerPatternAGreen from '../assets/Decor/banner_patternA_green.glb'
import bannerPatternARed from '../assets/Decor/banner_patternA_red.glb'
import bannerPatternAWhite from '../assets/Decor/banner_patternA_white.glb'
import bannerPatternAYellow from '../assets/Decor/banner_patternA_yellow.glb'
import bannerPatternBBlue from '../assets/Decor/banner_patternB_blue.glb'
import bannerPatternBBrown from '../assets/Decor/banner_patternB_brown.glb'
import bannerPatternBGreen from '../assets/Decor/banner_patternB_green.glb'
import bannerPatternBRed from '../assets/Decor/banner_patternB_red.glb'
import bannerPatternBWhite from '../assets/Decor/banner_patternB_white.glb'
import bannerPatternBYellow from '../assets/Decor/banner_patternB_yellow.glb'
import bannerPatternCBlue from '../assets/Decor/banner_patternC_blue.glb'
import bannerPatternCBrown from '../assets/Decor/banner_patternC_brown.glb'
import bannerPatternCGreen from '../assets/Decor/banner_patternC_green.glb'
import bannerPatternCRed from '../assets/Decor/banner_patternC_red.glb'
import bannerPatternCWhite from '../assets/Decor/banner_patternC_white.glb'
import bannerPatternCYellow from '../assets/Decor/banner_patternC_yellow.glb'
import bannerRed from '../assets/Decor/banner_red.glb'
import bannerShieldBlue from '../assets/Decor/banner_shield_blue.glb'
import bannerShieldBrown from '../assets/Decor/banner_shield_brown.glb'
import bannerShieldGreen from '../assets/Decor/banner_shield_green.glb'
import bannerShieldRed from '../assets/Decor/banner_shield_red.glb'
import bannerShieldWhite from '../assets/Decor/banner_shield_white.glb'
import bannerShieldYellow from '../assets/Decor/banner_shield_yellow.glb'
import bannerThinBlue from '../assets/Decor/banner_thin_blue.glb'
import bannerThinBrown from '../assets/Decor/banner_thin_brown.glb'
import bannerThinGreen from '../assets/Decor/banner_thin_green.glb'
import bannerThinRed from '../assets/Decor/banner_thin_red.glb'
import bannerThinWhite from '../assets/Decor/banner_thin_white.glb'
import bannerThinYellow from '../assets/Decor/banner_thin_yellow.glb'
import bannerTripleBlue from '../assets/Decor/banner_triple_blue.glb'
import bannerTripleBrown from '../assets/Decor/banner_triple_brown.glb'
import bannerTripleGreen from '../assets/Decor/banner_triple_green.glb'
import bannerTripleRed from '../assets/Decor/banner_triple_red.glb'
import bannerTripleWhite from '../assets/Decor/banner_triple_white.glb'
import bannerTripleYellow from '../assets/Decor/banner_triple_yellow.glb'
import bannerWhite from '../assets/Decor/banner_white.glb'
import bannerYellow from '../assets/Decor/banner_yellow.glb'
import barrelLarge from '../assets/Decor/barrel_large.glb'
import barrelLargeDecorated from '../assets/Decor/barrel_large_decorated.glb'
import barrelSmall from '../assets/Decor/barrel_small.glb'
import barrelSmallStack from '../assets/Decor/barrel_small_stack.glb'
import barrier from '../assets/Decor/barrier.glb'
import barrierColumHalf from '../assets/Decor/barrier_colum_half.glb'
import barrierColumn from '../assets/Decor/barrier_column.glb'
// Modelo propio, hecho en Blender (fuente en blender/buzon.blend).
import buzon from '../assets/Decor/buzon.glb'
import barrierCorner from '../assets/Decor/barrier_corner.glb'
import barrierHalf from '../assets/Decor/barrier_half.glb'
import bedDecorated from '../assets/Decor/bed_decorated.glb'
import bedFloor from '../assets/Decor/bed_floor.glb'
import bedFrame from '../assets/Decor/bed_frame.glb'
import bottleABrown from '../assets/Decor/bottle_A_brown.glb'
import bottleAGreen from '../assets/Decor/bottle_A_green.glb'
import bottleALabeledBrown from '../assets/Decor/bottle_A_labeled_brown.glb'
import bottleALabeledGreen from '../assets/Decor/bottle_A_labeled_green.glb'
import bottleBBrown from '../assets/Decor/bottle_B_brown.glb'
import bottleBGreen from '../assets/Decor/bottle_B_green.glb'
import bottleCBrown from '../assets/Decor/bottle_C_brown.glb'
import bottleCGreen from '../assets/Decor/bottle_C_green.glb'
import boxLarge from '../assets/Decor/box_large.glb'
import boxSmall from '../assets/Decor/box_small.glb'
import boxSmallDecorated from '../assets/Decor/box_small_decorated.glb'
import boxStacked from '../assets/Decor/box_stacked.glb'
import candle from '../assets/Decor/candle.glb'
import candleLit from '../assets/Decor/candle_lit.glb'
import candleMelted from '../assets/Decor/candle_melted.glb'
import candleThin from '../assets/Decor/candle_thin.glb'
import candleThinLit from '../assets/Decor/candle_thin_lit.glb'
import candleTriple from '../assets/Decor/candle_triple.glb'
import ceilingTile from '../assets/Decor/ceiling_tile.glb'
import chair from '../assets/Decor/chair.glb'
import chest from '../assets/Decor/chest.glb'
import chestGold from '../assets/Decor/chest_gold.glb'
import coin from '../assets/Decor/coin.glb'
import coinStackLarge from '../assets/Decor/coin_stack_large.glb'
import coinStackMedium from '../assets/Decor/coin_stack_medium.glb'
import coinStackSmall from '../assets/Decor/coin_stack_small.glb'
import column from '../assets/Decor/column.glb'
import cratesStacked from '../assets/Decor/crates_stacked.glb'
import keg from '../assets/Decor/keg.glb'
import kegDecorated from '../assets/Decor/keg_decorated.glb'
import key from '../assets/Decor/key.glb'
import keyring from '../assets/Decor/keyring.glb'
import keyringHanging from '../assets/Decor/keyring_hanging.glb'
import pillar from '../assets/Decor/pillar.glb'
import pillarDecorated from '../assets/Decor/pillar_decorated.glb'
import plate from '../assets/Decor/plate.glb'
import plateFoodA from '../assets/Decor/plate_food_A.glb'
import plateFoodB from '../assets/Decor/plate_food_B.glb'
import plateSmall from '../assets/Decor/plate_small.glb'
import plateStack from '../assets/Decor/plate_stack.glb'
import rubbleHalf from '../assets/Decor/rubble_half.glb'
import rubbleLarge from '../assets/Decor/rubble_large.glb'
import shelfLarge from '../assets/Decor/shelf_large.glb'
import shelfSmall from '../assets/Decor/shelf_small.glb'
import shelfSmallCandles from '../assets/Decor/shelf_small_candles.glb'
import shelves from '../assets/Decor/shelves.glb'
import stairs from '../assets/Decor/stairs.glb'
import stairsLong from '../assets/Decor/stairs_long.glb'
import stairsLongModularCenter from '../assets/Decor/stairs_long_modular_center.glb'
import stairsLongModularLeft from '../assets/Decor/stairs_long_modular_left.glb'
import stairsLongModularRight from '../assets/Decor/stairs_long_modular_right.glb'
import stairsModularCenter from '../assets/Decor/stairs_modular_center.glb'
import stairsModularLeft from '../assets/Decor/stairs_modular_left.glb'
import stairsModularRight from '../assets/Decor/stairs_modular_right.glb'
import stairsNarrow from '../assets/Decor/stairs_narrow.glb'
import stairsWallLeft from '../assets/Decor/stairs_wall_left.glb'
import stairsWallRight from '../assets/Decor/stairs_wall_right.glb'
import stairsWalled from '../assets/Decor/stairs_walled.glb'
import stairsWide from '../assets/Decor/stairs_wide.glb'
import stairsWood from '../assets/Decor/stairs_wood.glb'
import stairsWoodDecorated from '../assets/Decor/stairs_wood_decorated.glb'
import stool from '../assets/Decor/stool.glb'
import swordShield from '../assets/Decor/sword_shield.glb'
import swordShieldBroken from '../assets/Decor/sword_shield_broken.glb'
import swordShieldGold from '../assets/Decor/sword_shield_gold.glb'
import tableLong from '../assets/Decor/table_long.glb'
import tableLongBroken from '../assets/Decor/table_long_broken.glb'
import tableLongDecoratedA from '../assets/Decor/table_long_decorated_A.glb'
import tableLongDecoratedC from '../assets/Decor/table_long_decorated_C.glb'
import tableLongTablecloth from '../assets/Decor/table_long_tablecloth.glb'
import tableLongTableclothDecoratedA from '../assets/Decor/table_long_tablecloth_decorated_A.glb'
import tableMedium from '../assets/Decor/table_medium.glb'
import tableMediumBroken from '../assets/Decor/table_medium_broken.glb'
import tableMediumDecoratedA from '../assets/Decor/table_medium_decorated_A.glb'
import tableMediumTablecloth from '../assets/Decor/table_medium_tablecloth.glb'
import tableMediumTableclothDecoratedB from '../assets/Decor/table_medium_tablecloth_decorated_B.glb'
import tableSmall from '../assets/Decor/table_small.glb'
import tableSmallDecoratedA from '../assets/Decor/table_small_decorated_A.glb'
import tableSmallDecoratedB from '../assets/Decor/table_small_decorated_B.glb'
import torch from '../assets/Decor/torch.glb'
import torchLit from '../assets/Decor/torch_lit.glb'
import torchMounted from '../assets/Decor/torch_mounted.glb'
import trunkLargeA from '../assets/Decor/trunk_large_A.glb'
import trunkLargeB from '../assets/Decor/trunk_large_B.glb'
import trunkLargeC from '../assets/Decor/trunk_large_C.glb'
import trunkMediumA from '../assets/Decor/trunk_medium_A.glb'
import trunkMediumB from '../assets/Decor/trunk_medium_B.glb'
import trunkMediumC from '../assets/Decor/trunk_medium_C.glb'
import trunkSmallA from '../assets/Decor/trunk_small_A.glb'
import trunkSmallB from '../assets/Decor/trunk_small_B.glb'
import trunkSmallC from '../assets/Decor/trunk_small_C.glb'

export const decor = {
  bannerBlue,
  bannerBrown,
  bannerGreen,
  bannerPatternABlue,
  bannerPatternABrown,
  bannerPatternAGreen,
  bannerPatternARed,
  bannerPatternAWhite,
  bannerPatternAYellow,
  bannerPatternBBlue,
  bannerPatternBBrown,
  bannerPatternBGreen,
  bannerPatternBRed,
  bannerPatternBWhite,
  bannerPatternBYellow,
  bannerPatternCBlue,
  bannerPatternCBrown,
  bannerPatternCGreen,
  bannerPatternCRed,
  bannerPatternCWhite,
  bannerPatternCYellow,
  bannerRed,
  bannerShieldBlue,
  bannerShieldBrown,
  bannerShieldGreen,
  bannerShieldRed,
  bannerShieldWhite,
  bannerShieldYellow,
  bannerThinBlue,
  bannerThinBrown,
  bannerThinGreen,
  bannerThinRed,
  bannerThinWhite,
  bannerThinYellow,
  bannerTripleBlue,
  bannerTripleBrown,
  bannerTripleGreen,
  bannerTripleRed,
  bannerTripleWhite,
  bannerTripleYellow,
  bannerWhite,
  bannerYellow,
  barrelLarge,
  barrelLargeDecorated,
  barrelSmall,
  barrelSmallStack,
  barrier,
  barrierColumHalf,
  barrierColumn,
  buzon,
  barrierCorner,
  barrierHalf,
  bedDecorated,
  bedFloor,
  bedFrame,
  bottleABrown,
  bottleAGreen,
  bottleALabeledBrown,
  bottleALabeledGreen,
  bottleBBrown,
  bottleBGreen,
  bottleCBrown,
  bottleCGreen,
  boxLarge,
  boxSmall,
  boxSmallDecorated,
  boxStacked,
  candle,
  candleLit,
  candleMelted,
  candleThin,
  candleThinLit,
  candleTriple,
  ceilingTile,
  chair,
  chest,
  chestGold,
  coin,
  coinStackLarge,
  coinStackMedium,
  coinStackSmall,
  column,
  cratesStacked,
  keg,
  kegDecorated,
  key,
  keyring,
  keyringHanging,
  pillar,
  pillarDecorated,
  plate,
  plateFoodA,
  plateFoodB,
  plateSmall,
  plateStack,
  rubbleHalf,
  rubbleLarge,
  shelfLarge,
  shelfSmall,
  shelfSmallCandles,
  shelves,
  stairs,
  stairsLong,
  stairsLongModularCenter,
  stairsLongModularLeft,
  stairsLongModularRight,
  stairsModularCenter,
  stairsModularLeft,
  stairsModularRight,
  stairsNarrow,
  stairsWallLeft,
  stairsWallRight,
  stairsWalled,
  stairsWide,
  stairsWood,
  stairsWoodDecorated,
  stool,
  swordShield,
  swordShieldBroken,
  swordShieldGold,
  tableLong,
  tableLongBroken,
  tableLongDecoratedA,
  tableLongDecoratedC,
  tableLongTablecloth,
  tableLongTableclothDecoratedA,
  tableMedium,
  tableMediumBroken,
  tableMediumDecoratedA,
  tableMediumTablecloth,
  tableMediumTableclothDecoratedB,
  tableSmall,
  tableSmallDecoratedA,
  tableSmallDecoratedB,
  torch,
  torchLit,
  torchMounted,
  trunkLargeA,
  trunkLargeB,
  trunkLargeC,
  trunkMediumA,
  trunkMediumB,
  trunkMediumC,
  trunkSmallA,
  trunkSmallB,
  trunkSmallC,
}

export type DecorName = keyof typeof decor
