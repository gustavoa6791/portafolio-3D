// Paredes de la sala Experiencia: 8 columnas x 7 filas (ver hub/walls.ts).
// Ventanas cerradas (wallWindowClosed). La puerta `hub` esta en la pared derecha, fila 4 (z = 4).
export const EXPERIENCE_WALLS = `
  wallCorner       wall             wallWindowClosed wall             wall             wallWindowClosed wall             wallCorner
  wall             null             null             null             null             null             null             wall
  wallWindowClosed null             null             null             null             null             null             wallWindowClosed
  wall             null             null             null             null             null             null             wall
  wallWindowClosed null             null             null             null             null             null             hub
  wall             null             null             null             null             null             null             wall
  wallCorner       null             null             null             null             null             null             wallCorner
`
