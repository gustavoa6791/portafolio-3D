// true si estan escribiendo en el formulario, pa que las teclas no muevan al
// personaje ni activen atajos.
export function isTyping(e: KeyboardEvent) {
  return e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement
}
