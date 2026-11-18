// Piso del hub: 14 columnas x 12 filas = 28x24 unidades, una celda (2x2) por
// palabra. Cada celda es un nombre de models/floor.ts o null. Solo el piso; las
// paredes y las puertas no van aca (ver walls.ts y doors.ts).
//
// Una pieza mas grande (Large 4x4, XL 8x8, Wide 4x2) se escribe una sola vez,
// en su celda de arriba a la izquierda, y las celdas que tapa van en null.
// Tamaños en models/floorSizes.ts.
// Las celdas de piedra llevan, repartidas, variantes rotas, con hierba y decoradas
// (stoneSmallBroken*, stoneSmallWeeds*, stoneSmallDecorated) pa que no se vea uniforme.
export const HUB_FLOOR = `
  stoneSmallBrokenA   stoneSmall          stoneSmall          woodSmallDark       woodSmallDark       stoneSmall          stoneSmall          stoneSmallBrokenA   stoneSmall          woodSmallDark       woodSmallDark       stoneSmall          stoneSmall          stoneSmallBrokenA
  stoneSmall          stoneSmallBrokenB   stoneSmall          woodSmallDark       woodSmallDark       stoneSmall          stoneSmall          stoneSmallBrokenB   stoneSmall          woodSmallDark       woodSmallDark       stoneSmallBrokenB   stoneSmall          stoneSmall
  stoneSmall          stoneSmall          stoneSmall          woodSmallDark       woodSmallDark       stoneSmallWeedsA    stoneSmallWeedsA    stoneSmall          stoneSmall          woodSmallDark       woodSmallDark       stoneSmall          stoneSmall          stoneSmall
  woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark
  woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark
  stoneSmall          stoneSmallBrokenA   stoneSmall          stoneSmall          stoneSmall          stoneSmallBrokenA   woodSmallDark       woodSmallDark       stoneSmall          stoneSmallBrokenA   stoneSmallBrokenA   stoneSmall          stoneSmall          stoneSmall
  stoneSmall          stoneSmall          stoneSmall          stoneSmallBrokenB   stoneSmall          stoneSmall          woodSmallDark       woodSmallDark       stoneSmallBrokenB   stoneSmall          stoneSmall          stoneSmallBrokenB   stoneSmall          stoneSmall
  woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark
  woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark       woodSmallDark
  stoneSmall          stoneSmallDecorated stoneSmallDecorated stoneSmall          stoneSmall          stoneSmall          woodSmallDark       woodSmallDark       stoneSmall          stoneSmall          stoneSmallDecorated stoneSmall          stoneSmall          stoneSmall
  stoneSmall          stoneSmallBrokenA   stoneSmallBrokenA   stoneSmall          stoneSmall          stoneSmall          woodSmallDark       woodSmallDark       stoneSmallBrokenA   stoneSmallBrokenA   stoneSmall          stoneSmall          stoneSmall          stoneSmall
  stoneSmallBrokenB   stoneSmall          stoneSmall          stoneSmall          stoneSmall          stoneSmall          stoneSmall          stoneSmallBrokenB   stoneSmall          stoneSmallBrokenB   stoneSmall          stoneSmallBrokenB   stoneSmall          stoneSmallBrokenB
`
