// Paredes del hub: 8 columnas x 7 filas, una celda por palabra. Cada celda es
// un modulo de 4 de pared sobre el borde de la sala; las 4 puntas son esquinas.
//
//   nombre de models/wall.ts permitido como tramo (walls/pieces.ts):
//     wall, wallCracked, wallBroken, wallWindowOpen, wallShelves, ...
//   nombre de puerta de doors.ts: perf estu expe habi proy cont
//   null = sin pared (interior y fila de abajo, que no lleva muro)
//   esquinas: wallCorner, wallCornerGated o wallCornerScaffold
//
// Columnas 1-6 de la fila de arriba = x -10, -6, -2, 2, 6, 10.
// Filas 1-5 de las columnas laterales = z -8, -4, 0, 4, 8.
export const HUB_WALLS = `
  wallCorner  wall  perf  wallWindowClosed  wallShelves   estu  wallCracked   wallCornerGated
  wall        null  null  null              null          null  null          wall
  expe        null  null  null              null          null  null          habi
  wall        null  null  null              null          null  null          wall
  proy        null  null  null              null          null  null          cont
  wall        null  null  null              null          null  null          wall
  wallCorner  null  null  null              null          null  null          wallCorner
`
