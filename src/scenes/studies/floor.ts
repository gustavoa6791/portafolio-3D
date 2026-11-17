// Piso de la sala Estudios: 14 columnas x 12 filas, una celda (2x2) por palabra.
// Cada celda es un nombre de models/floor.ts o null (ver hub/floor.ts).
// Piedra con un camino de madera oscura: sube desde la salida (cols 5-7,
// centrado en x = -1) y se abre en una franja delante de las peanas (fila 4,
// cols 2-11).
export const STUDIES_FLOOR = `
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
  stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    woodSmallDark woodSmallDark woodSmallDark stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall    stoneSmall
`
