// Paredes de la sala Proyectos: 8 columnas x 7 filas (ver hub/walls.ts).
// La puerta de regreso al Hub (b) va en la pared derecha.
export const PROJECTS_WALLS = `
  wallCorner  wall  wall  wallArched  wallArched  wall  wall  wallCorner
  wall        null  null  null        null        null  null  wall
  wallArched  null  null  null        null        null  null  wallArched
  wall        null  null  null        null        null  null  wall
  wallArched  null  null  null        null        null  null  b
  wall        null  null  null        null        null  null  wall
  wallCorner  null  null  null        null        null  null  wallCorner
`
