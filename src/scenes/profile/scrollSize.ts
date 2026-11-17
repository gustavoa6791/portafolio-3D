// Medidas del pergamino (ProfileScroll). Todo sale de SCALE: para agrandarlo o
// achicarlo se cambia solo ese numero (el diseño base mide 8.4 x 4.3).
export const SCALE = 1.35

export const WIDTH = 8.4 * SCALE
export const HEIGHT = 4.3 * SCALE
export const BOTTOM = 0.2 // altura del borde inferior del papel
export const POST_X = WIDTH / 2 + 0.35 * SCALE
export const POST_HEIGHT = BOTTOM + HEIGHT + 0.35 * SCALE

// Distancia del centro del pergamino al borde exterior de sus bases.
export const HALF_EXTENT = POST_X + 0.35 * SCALE
