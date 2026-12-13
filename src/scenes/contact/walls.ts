// Paredes de la sala Contacto: 8 columnas x 7 filas (ver hub/walls.ts).
// La puerta de regreso al Hub (b) va en la pared izquierda.
export const CONTACT_WALLS = `
  wallCorner  wall  wallShelves  wallArched  wallArched  wallShelves  wall  wallCorner
  wall        null  null         null        null        null         null  wall
  wallArched  null  null         null        null        null         null  wallArched
  wall        null  null         null        null        null         null  wall
  b           null  null         null        null        null         null  wallArched
  wall        null  null         null        null        null         null  wall
  wallCorner  null  null         null        null        null         null  wallCorner
`
