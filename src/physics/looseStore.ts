import { useSyncExternalStore } from 'react'

// Lleva la cuenta de lo que se tumbo. Va fuera de React porque lo usan la escena
// y el boton.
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
