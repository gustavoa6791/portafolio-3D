// Paredes de la sala Perfil: 8 columnas x 7 filas (ver hub/walls.ts).
// Ventanas abiertas (wallWindowOpen) en el muro de arriba y los laterales. La salida va por la fila sur (ver ProfileScene).
export const PROFILE_WALLS = `
  wallCorner     wall           wallWindowOpen wall           wall           wallWindowOpen wall           wallCorner
  wall           null           null           null           null           null           null           wall
  wallWindowOpen null           null           null           null           null           null           wallWindowOpen
  wall           null           null           null           null           null           null           wall
  wallWindowOpen null           null           null           null           null           null           wallWindowOpen
  wall           null           null           null           null           null           null           wall
  wallCorner     null           null           null           null           null           null           wallCorner
`
