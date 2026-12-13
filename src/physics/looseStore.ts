import { useSyncExternalStore } from 'react'

// Estado de los objetos sueltos, fuera de React: lo leen la escena 3D (pa
// rearmar) y el DOM (el boton de reordenar). El contexto no cruza el <Canvas>.
const moved = new Set<string>() // los que ya no estan en su sitio
let resets = 0 // cambia al reordenar: los cuerpos se montan de nuevo
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const looseStore = {
  setMoved(id: string, isMoved: boolean) {
    if (moved.has(id) === isMoved) return
    if (isMoved) moved.add(id)
    else moved.delete(id)
    emit()
  },
  reset() {
    resets += 1
    emit()
  },
}

export const useResets = () => useSyncExternalStore(subscribe, () => resets)
export const useDisordered = () => useSyncExternalStore(subscribe, () => moved.size > 0)
