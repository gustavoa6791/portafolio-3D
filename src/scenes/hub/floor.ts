// Piso del Hub: 14 x 12 celdas de 2x2, cada una con un piso o null. Las paredes
// van en walls.ts y las puertas en doors.ts.
//
// Una pieza grande se escribe una vez, arriba a la izquierda, y lo que tapa va en
// null (tamaños en models/floorSizes.ts).
// Hay piedras rotas y con pasto pa que no se vea todo igual.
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
