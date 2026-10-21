import { Environment } from '@react-three/drei'
import { FloorTile, floorTiles, compileFloorGrid } from '../props'
import type { FloorGridCell } from '../props'

// Sala de 10x10 celdas (20x20 unidades) — mismo tamaño que la prueba inicial
// (5x5 de floorTileLarge a 4u cada uno). Acá en vez de un solo tipo de piso
// repetido, cada zona usa el tile que le corresponde segun su nombre:
// borde = foundation (cimiento), esquinas NO/NE = madera, esquinas SO/SE =
// tierra, franjas N/S = piso de piedra grande, centro = reja extragrande
// (boca de pozo/trampa), y alrededor del centro piezas chicas rotas/con
// maleza/decoradas + una de pinchos como peligro.
const MATRIX: FloorGridCell[][] = [
  ['floorFoundationCorner', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationCorner'],
  ['floorFoundationFrontAndSides', 'floorWoodLarge', null, 'floorTileLarge', null, 'floorTileLarge', null, 'floorWoodLargeDark', null, 'floorFoundationFrontAndSides'],
  ['floorFoundationFrontAndSides', null, null, null, null, null, null, null, null, 'floorFoundationFrontAndSides'],
  ['floorFoundationFrontAndSides', 'floorTileSmallBrokenA', 'floorTileSmallWeedsA', 'floorTileExtralargeGrates', null, null, null, 'floorTileSmallDecorated', 'floorTileBigSpikes', 'floorFoundationFrontAndSides'],
  ['floorFoundationFrontAndSides', 'floorDirtSmallWeeds', 'floorTileSmallCorner', null, null, null, null, 'floorDirtSmallB', 'floorDirtSmallC', 'floorFoundationFrontAndSides'],
  ['floorFoundationFrontAndSides', 'floorTileSmallBrokenB', 'floorDirtSmallCorner', null, null, null, null, 'floorDirtSmallD', 'floorTileSmall', 'floorFoundationFrontAndSides'],
  ['floorFoundationFrontAndSides', 'floorTileSmallWeedsB', 'floorDirtSmallA', null, null, null, null, 'floorTileSmall', 'floorDirtSmallA', 'floorFoundationFrontAndSides'],
  ['floorFoundationFrontAndSides', 'floorDirtLarge', null, 'floorTileLargeRocks', null, 'floorTileLargeRocks', null, 'floorDirtLargeRocky', null, 'floorFoundationFrontAndSides'],
  ['floorFoundationFrontAndSides', null, null, null, null, null, null, null, null, 'floorFoundationFrontAndSides'],
  ['floorFoundationCorner', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationFrontAndBack', 'floorFoundationCorner'],
]

const placements = compileFloorGrid(MATRIX)

// compileFloorGrid arranca la sala en (0,0); la centramos restando la mitad
// del lado (20/2 = 10) pa que el personaje spawnee en el medio, no en la esquina.
const ROOM_CENTER_OFFSET = 10

export function TestFloorScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Environment preset="forest" />
      {placements.map((placement, i) => (
        <FloorTile
          key={i}
          model={floorTiles[placement.model]}
          position={[placement.x - ROOM_CENTER_OFFSET, 0, placement.z - ROOM_CENTER_OFFSET]}
        />
      ))}
    </>
  )
}
