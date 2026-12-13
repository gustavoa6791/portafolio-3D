// true si la tecla se escribio en un campo de formulario: ahi no debe mover al
// personaje ni disparar atajos (M, H, S...).
export function isTyping(e: KeyboardEvent) {
  return e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement
}
