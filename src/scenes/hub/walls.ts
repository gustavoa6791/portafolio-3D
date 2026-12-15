// Paredes del Hub: 8 x 7, cada celda es un pedazo de muro de 4. Las puntas son
// esquinas.
//
// tramo:   un muro de models/wall.ts (wall, wallCracked, wallBroken...)
// puerta:  perf estu expe habi proy cont (ver doors.ts)
// null:    sin pared (el centro y la fila de abajo)
// esquina: wallCorner, wallCornerGated o wallCornerScaffold
//
// Arriba, columnas 1-6 = x -10, -6, -2, 2, 6, 10.
// A los lados, filas 1-5 = z -8, -4, 0, 4, 8.
export const HUB_WALLS = `
  wallCorner  wall  perf  wallWindowClosed  wallShelves   estu  wallCracked   wallCornerGated
  wall        null  null  null              null          null  null          wall
  expe        null  null  null              null          null  null          habi
  wall        null  null  null              null          null  null          wall
  proy        null  null  null              null          null  null          cont
  wall        null  null  null              null          null  null          wall
  wallCorner  null  null  null              null          null  null          wallCorner
`
