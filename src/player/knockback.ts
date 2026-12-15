// Rebote del personaje cuando algo lo golpea . Va fuera de React
// porque lo dispara la fisica y lo lee el personaje en cada cuadro.
const KNOCK_MS = 300
const KNOCK_SPEED = 9 // m/s: lo manda ~2.5 m hacia atras

let until = 0
let vx = 0
let vz = 0

// Empuja al personaje en la direccion (dx, dz) y avisa pa el destello rojo.
export function knockPlayer(dx: number, dz: number) {
  const len = Math.hypot(dx, dz) || 1
  vx = (dx / len) * KNOCK_SPEED
  vz = (dz / len) * KNOCK_SPEED
  until = performance.now() + KNOCK_MS
  window.dispatchEvent(new Event('player-hit'))
}

// Velocidad del rebote mientras dura; si no, null y el personaje obedece al teclado.
export function readKnockback(): { x: number; z: number } | null {
  return performance.now() < until ? { x: vx, z: vz } : null
}
