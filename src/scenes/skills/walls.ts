// Paredes de la sala Habilidades: 8 columnas x 7 filas (ver hub/walls.ts).
// La puerta de regreso al Hub (b) va en la pared izquierda.
export const SKILLS_WALLS = `
  wallCorner   wall   wallCracked  wallArchedwindowGated  wallArchedwindowGated  wallCracked  wall   wallCorner
  wall         null   null         null                   null                   null         null   wall
  wallCracked  null   null         null                   null                   null         null   wallCracked
  wall         null   null         null                   null                   null         null   wallArchedwindowGated
  b            null   null         null                   null                   null         null   wall
  wallCracked  null   null         null                   null                   null         null   wallShelves
  wallCorner   null   null         null                   null                   null         null   wallCorner
`
