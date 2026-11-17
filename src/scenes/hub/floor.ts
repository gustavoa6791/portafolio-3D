// Piso del hub: 14 columnas x 12 filas = 28x24 unidades, una celda (2x2) por
// palabra. Cada celda es un nombre de models/floor.ts o null. Solo el piso; las
// paredes y las puertas no van aca (ver walls.ts y doors.ts).
//
// Una pieza mas grande (Large 4x4, XL 8x8, Wide 4x2) se escribe una sola vez,
// en su celda de arriba a la izquierda, y las celdas que tapa van en null.
// Tamaños en models/floorSizes.ts.
export const HUB_FLOOR = `
  stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall
  woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark
  woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark
  woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
`
