// Piso de la sala Experiencia: 14 columnas x 12 filas, una celda (2x2) por palabra.
// Cada celda es un nombre de models/floor.ts, null, o un nombre con `@90` (pieza
// girada 90°). Una pieza grande se escribe en su celda ancla (arriba a la
// izquierda) y las que tapa van en null (ver hub/floor.ts).
//
// Madera oscura de base. Elementos:
//  - CAMINO EN Z de rejillas delgadas cerradas (stoneWideGrate, 4x2), que se
//    camina y deja ver agua debajo (el agua sale sola bajo cada rejilla: ver RoomFloor): barra de arriba (fila
//    4, cols 0-3), tramo vertical (col 4, filas 4-7: dos rejillas giradas @90
//    una sobre otra, que llegan a la plaza) y barra de abajo, al este de la
//    plaza (fila 9, cols 7-12).
//  - PLAZA de 8x8 al sur-oeste (cols 3-6, filas 8-11): libre pa caminar, con
//    sus cuatro rejillas sobre el agua. No es camino: es donde la Z hace la curva.
//  - Camino de piedra de las peanas (cols 6-7, filas 2-6), que baja y sigue
//    hasta la puerta de la derecha (fila 7 y fila 8 desde la col 7).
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
