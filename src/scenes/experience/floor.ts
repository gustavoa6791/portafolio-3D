// Piso de Experiencia: 14 x 12 celdas. `@90` gira la pieza y las piezas grandes
// van una vez, con `null` en lo que tapan (ver hub/floor.ts).
//
// Base de madera oscura y encima:
// - Z de rejillas (stoneWideGrate) que se camina y deja ver el agua: arriba
//   (fila 4, cols 0-3), baja (col 4, filas 4-7, giradas) y abajo al este
//   (fila 9, cols 7-12).
// - Plaza de 8x8 abajo a la izquierda (cols 3-6, filas 8-11), con 4 rejillas:
//   ahi da la curva la Z.
// - Camino de piedra desde las peanas (cols 6-7, filas 2-6) hasta la puerta
//   derecha (filas 7 y 8).
export const EXPERIENCE_FLOOR = `
  woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          stoneSmall             stoneSmall             woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          stoneSmall             stoneSmall             woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  stoneWideGrate         null                   stoneLargeGrateOpen    null                   woodSmallDark          woodSmallDark          stoneSmall             stoneSmall             woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  woodSmallDark          woodSmallDark          null                   null                   woodSmallDark          woodSmallDark          stoneSmall             stoneSmall             woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  woodSmallDark          woodSmallDark          woodSmallDark          stoneWideGrate@90      woodSmallDark          woodSmallDark          stoneSmall             stoneSmall             woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  woodSmallDark          woodSmallDark          woodSmallDark          null                   woodSmallDark          woodSmallDark          stoneSmall             stoneSmall             stoneSmall             stoneSmall             stoneSmall             stoneSmall             stoneSmall             stoneSmall
  woodSmallDark          woodSmallDark          woodSmallDark          stoneXLGrates          null                   null                   null                   stoneSmall             stoneSmall             stoneSmall             stoneSmall             stoneSmall             stoneSmall             stoneSmall
  woodSmallDark          woodSmallDark          woodSmallDark          null                   null                   null                   null                   stoneWideGrate         null                   stoneWideGrate         null                   stoneWideGrate         null                   woodSmallDark
  woodSmallDark          woodSmallDark          woodSmallDark          null                   null                   null                   null                   woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
  woodSmallDark          woodSmallDark          woodSmallDark          null                   null                   null                   null                   woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark          woodSmallDark
`
